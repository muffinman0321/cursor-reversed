var Hns,
  Zre,
  t_ = W({
    "hash.js"() {
      "use strict";

      I(), Fo(), Ls(), Hns = class cKm {
        constructor() {
          this._h0 = 1732584193, this._h1 = 4023233417, this._h2 = 2562383102, this._h3 = 271733878, this._h4 = 3285377520, this._buff = new Uint8Array(67), this._buffDV = new DataView(this._buff.buffer), this._buffLen = 0, this._totalLen = 0, this._leftoverHighSurrogate = 0, this._finished = !1;
        }
        update(t) {
          const n = t.length;
          if (n === 0) return;
          const i = this._buff;
          let r = this._buffLen,
            s = this._leftoverHighSurrogate,
            o,
            a;
          for (s !== 0 ? (o = s, a = -1, s = 0) : (o = t.charCodeAt(0), a = 0);;) {
            let c = o;
            if (jO(o)) {
              if (a + 1 < n) {
                const l = t.charCodeAt(a + 1);
                egt(l) ? (a++, c = Dts(o, l)) : c = 65533;
              } else {
                s = o;
                break;
              }
            } else egt(o) && (c = 65533);
            if (r = this._push(i, r, c), a++, a < n) o = t.charCodeAt(a);else break;
          }
          this._buffLen = r, this._leftoverHighSurrogate = s;
        }
        _push(t, n, i) {
          return i < 128 ? t[n++] = i : i < 2048 ? (t[n++] = 192 | (i & 1984) >>> 6, t[n++] = 128 | (i & 63) >>> 0) : i < 65536 ? (t[n++] = 224 | (i & 61440) >>> 12, t[n++] = 128 | (i & 4032) >>> 6, t[n++] = 128 | (i & 63) >>> 0) : (t[n++] = 240 | (i & 1835008) >>> 18, t[n++] = 128 | (i & 258048) >>> 12, t[n++] = 128 | (i & 4032) >>> 6, t[n++] = 128 | (i & 63) >>> 0), n >= 64 && (this._step(), n -= 64, this._totalLen += 64, t[0] = t[64], t[1] = t[65], t[2] = t[66]), n;
        }
        digest() {
          return this._finished || (this._finished = !0, this._leftoverHighSurrogate && (this._leftoverHighSurrogate = 0, this._buffLen = this._push(this._buff, this._buffLen, 65533)), this._totalLen += this._buffLen, this._wrapUp()), mgt(this._h0) + mgt(this._h1) + mgt(this._h2) + mgt(this._h3) + mgt(this._h4);
        }
        _wrapUp() {
          this._buff[this._buffLen++] = 128, this._buff.subarray(this._buffLen).fill(0), this._buffLen > 56 && (this._step(), this._buff.fill(0));
          const t = 8 * this._totalLen;
          this._buffDV.setUint32(56, Math.floor(t / 4294967296), !1), this._buffDV.setUint32(60, t % 4294967296, !1), this._step();
        }
        _step() {
          const t = cKm._bigBlock32,
            n = this._buffDV;
          for (let h = 0; h < 64; h += 4) t.setUint32(h, n.getUint32(h, !1), !1);
          for (let h = 64; h < 320; h += 4) t.setUint32(h, $ns(t.getUint32(h - 12, !1) ^ t.getUint32(h - 32, !1) ^ t.getUint32(h - 56, !1) ^ t.getUint32(h - 64, !1), 1), !1);
          let i = this._h0,
            r = this._h1,
            s = this._h2,
            o = this._h3,
            a = this._h4,
            c,
            l,
            u;
          for (let h = 0; h < 80; h++) h < 20 ? (c = r & s | ~r & o, l = 1518500249) : h < 40 ? (c = r ^ s ^ o, l = 1859775393) : h < 60 ? (c = r & s | r & o | s & o, l = 2400959708) : (c = r ^ s ^ o, l = 3395469782), u = $ns(i, 5) + c + a + l + t.getUint32(h * 4, !1) & 4294967295, a = o, o = s, s = $ns(r, 30), r = i, i = u;
          this._h0 = this._h0 + i & 4294967295, this._h1 = this._h1 + r & 4294967295, this._h2 = this._h2 + s & 4294967295, this._h3 = this._h3 + o & 4294967295, this._h4 = this._h4 + a & 4294967295;
        }
      }, Hns._bigBlock32 = new DataView(new ArrayBuffer(320)), Zre = Hns;
    }
  });
function H_(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function vgt(e, t) {
  return (t + e % t) % t;
}
function m8g(e, t, n, i, r, s, o, a) {
  const c = o - n,
    l = a - i,
    u = r - n,
    h = s - i,
    p = e - n,
    g = t - i,
    f = c * c + l * l,
    v = c * u + l * h,
    b = c * p + l * g,
    y = u * u + h * h,
    w = u * p + h * g,
    E = 1 / (f * y - v * v),
    x = (y * b - v * w) * E,
    A = (f * w - v * b) * E;
  return x >= 0 && A >= 0 && x + A < 1;
}
var Wns,
  o8c,
  mA = W({
    "numbers.js"() {
      "use strict";

      I(), qC(), Wns = class {
        constructor() {
          this._n = 1, this._val = 0;
        }
        update(e) {
          return this._val = this._val + (e - this._val) / this._n, this._n += 1, this._val;
        }
        get value() {
          return this._val;
        }
      }, o8c = class {
        constructor(e) {
          this._n = 0, this._val = 0, this._values = [], this._index = 0, this._sum = 0, this._values = new Array(e), this._values.fill(0, 0, e);
        }
        update(e) {
          const t = this._values[this._index];
          return this._values[this._index] = e, this._index = (this._index + 1) % this._values.length, this._sum -= t, this._sum += e, this._n < this._values.length && (this._n += 1), this._val = this._sum / this._n, this._val;
        }
        get value() {
          return this._val;
        }
      };
    }
  });
function a8c(e) {
  return c7c.has(e);
}
var c8c,
  l8c,
  n3t,
  u8c,
  Gns,
  jns,
  i3t,
  d8c,
  h8c,
  Vns,
  p8c,
  qns,
  r3t,
  s3t,
  m8c,
  a9e,
  iYe,
  _gt,
  f_n,
  zns,
  Kns,
  Yns,
  cR,
  Xns,
  g8c,
  Zns,
  f8c,
  Qns,
  aMe,
  bgt,
  Jns,
  v8c,
  _8c,
  b8c,
  g8g,
  v_n,
  y8c,
  eis,
  S8c,
  __n,
  oSi,
  f8g,
  tis,
  nis,
  iis,
  ris,
  v8g,
  k8c,
  b_n,
  w8c,
  y_n,
  sis,
  S_n,
  C8c,
  aSi,
  cSi,
  T8c,
  E8c,
  ois,
  cMe,
  k_n,
  c9e,
  lMe,
  w_n,
  o3t,
  C_n,
  T_n,
  lSi,
  ais,
  E_n,
  I8c,
  x8c,
  A8c,
  l9e,
  ygt,
  uSi,
  dSi,
  R8c,
  Qre,
  M8c,
  uMe,
  u9e,
  rYe,
  cis,
  lis,
  hSi,
  pSi,
  D8c,
  P8c,
  L8c,
  N8c,
  O8c,
  uis,
  F8c,
  dis,
  I_n,
  B8c,
  U8c,
  $8c,
  H8c,
  mSi,
  his,
  pis,
  mis,
  gis,
  fis,
  x_n,
  A_n,
  W8c,
  vis,
  _is,
  zfe,
  _8g,
  bis,
  b8g,
  R_n,
  M_n,
  Sgt,
  yis,
  gSi,
  D_n,
  P_n,
  gA,
  cue,
  G8c,
  fSi,
  Sis,
  j8c,
  dMe,
  V8c,
  kis,
  vSi,
  L_n,
  _Si,
  wis,
  Cis,
  kgt,
  q8c,
  z8c,
  Tis,
  bSi,
  wgt,
  Eis,
  Iis,
  xis,
  ySi,
  SSi,
  kSi,
  Ais,
  Ris,
  Mis,
  Dis,
  Pis,
  Lis,
  Nis,
  K8c,
  wSi,
  Ois,
  Fis,
  CSi,
  Y8c,
  N_n,
  X8c,
  O_n,
  Z8c,
  a3t,
  Bis,
  TSi,
  ESi,
  F_n,
  Q8c,
  sYe,
  ISi,
  Uis,
  J8c,
  e7c,
  sN,
  $is,
  t7c,
  n7c,
  i7c,
  r7c,
  s7c,
  His,
  N3,
  vY,
  Fg,
  o7c,
  a7c,
  c7c,
  c3t,
  Cgt,
  xSi,
  xo = W({
    "constants.js"() {
      "use strict";

      I(), c8c = "editor.action.marker.next", l8c = "editor.action.marker.this", n3t = "hi@cursor.com", u8c = "https://cursor.com/docs/configuration/worktrees", Gns = 420, jns = 320, i3t = "workbench.view.backgroundAgent", d8c = "marker-decoration", h8c = "aichat.action.goToDefinitionFromChatResponse", Vns = 1e6, p8c = "AI connect transport unary call cancelled", qns = 1e4, r3t = "composer.createNew", s3t = "composer.createNewWithPrevContext", m8c = "cursorai.action.setQueryOnlyIndex", a9e = "workbench.contrib.onboarding.browser.gettingStarted.contribution.ts.firsttime", iYe = "workbench.contrib.onboardingAgentIntro.applyLayoutOnStartup", _gt = "workbench.contrib.onboardingAgentIntro.targetWorkspaceUri", f_n = "workbench.contrib.onboarding.browser.changePopup.03292025.shown", zns = "workbench.contrib.onboarding.browser.changeRemainingCmdBackspaceKeybindings.04012025.shown", Kns = "cursor.showTooltipActionId", Yns = "tooltip.close.register", cR = "aiSettings.action.open", Xns = "aiSettings.action.focusSearch", g8c = "aiSettings.action.openhidden", Zns = "cursor.showSubscriptionTiersModal", f8c = "cursor.preferNotificationsSameAsChat", Qns = Date.now(), aMe = {
        parentWindowId: void 0,
        parentWindowDimensions: void 0
      }, bgt = {
        isBcIdWindow: !1
      }, Jns = 15, v8c = "all-extensions-", _8c = e => {
        if (!e) return Jns;
        const t = /destroy-after-(\d+)-minutes/,
          n = e.match(t);
        return n ? parseInt(n[1], 10) : Jns;
      }, b8c = "cursor/glass.workspaceLspEnabled", g8g = 1800 * 1e3, v_n = 3, y8c = ["vscode.typescript", "vscode.javascript", "vscode.python", "vscode.json", "vscode.html", "vscode.css", "vscode.markdown", "vscode.yaml", "vscode.xml", "vscode.go", "vscode.rust", "vscode.cpp", "vscode.java", "vscode.csharp", "vscode.ruby", "vscode.sql", "vscode.shellscript", "vscode.swift", "vscode.dart", "vscode.scss", "vscode.less", "vscode.lua", "vscode.perl", "vscode.r", "vscode.php", "vscode.docker", "vscode.ini", "vscode.dotenv", "vscode.diff", "vscode.make", "vscode.log", "mechatroner.rainbow-csv"], eis = ["anysphere.cursor-resolver", "anysphere.cursor-always-local", "anysphere.cursor-agent-worker", "anysphere.cursor-agent-exec", "anysphere.cursor-agent-host", "anysphere.cursor-local-agent-runtime", "anysphere.cursor-checkout", "anysphere.cursor-explorer", "anysphere.cursor-commits", "anysphere.cursor-mcp", "anysphere.cursor-ndjson-ingest", "anysphere.cursor-retrieval", "cursor.cursor-browser-automation", "vscode.git", "vscode.git-base", "vscode.vscode-theme-seti", "undefined_publisher.cursor-themes", ...y8c, "vscodevim.vim", "asvetliakov.vscode-neovim", "tuttieee.emacs-mcx"], S8c = "typescriptteam.native-preview", __n = ["typescriptteam.vscode-typescript", S8c], oSi = ["vscode.css-language-features", "vscode.html-language-features", "vscode.json-language-features", "vscode.php-language-features", "vscode.typescript-language-features", ...__n, "dbaeumer.vscode-eslint", "esbenp.prettier-vscode", "biomejs.biome", "denoland.vscode-deno", "vue.volar", "svelte.svelte-vscode", "astro-build.astro-vscode", "angular.ng-template", "bradlc.vscode-tailwindcss", "stylelint.vscode-stylelint", "unifiedjs.vscode-mdx", "ms-python.python", "ms-python.vscode-pylance", "anysphere.cursorpyright", "charliermarsh.ruff", "golang.go", "rust-lang.rust-analyzer", "ms-vscode.cpptools", "anysphere.cpptools", "llvm-vs-code-extensions.vscode-clangd", "ms-vscode.cmake-tools", "twxs.cmake", "ms-dotnettools.csharp", "anysphere.csharp", "ms-dotnettools.vscode-dotnet-runtime", "jetbrains.resharper-code", "redhat.java", "vscjava.vscode-gradle", "jetbrains.intellij-server", "jetbrains.kotlin-server", "fwcd.kotlin", "mathiasfrohlich.kotlin", "scalameta.metals", "scala-lang.scala", "swiftlang.swift-vscode", "sswg.swift-lang", "bmewburn.vscode-intelephense-client", "devsense.phptools-vscode", "shopify.ruby-lsp", "dart-code.dart-code", "dart-code.flutter", "jakebecker.elixir-ls", "pgourlain.erlang", "betterthantomorrow.calva", "ziglang.vscode-zig", "sumneko.lua", "geequlim.godot-tools", "julialang.language-julia", "reditorsupport.r", "haskell.haskell", "ocamllabs.ocaml-platform", "fortran-lang.linter-gfortran", "ms-vscode.powershell", "timonwong.shellcheck", "mads-hartmann.bash-ide-vscode", "juanblanco.solidity", "nomicfoundation.hardhat-solidity", "james-yu.latex-workshop", "graphql.vscode-graphql", "graphql.vscode-graphql-syntax", "prisma.prisma", "hashicorp.terraform", "hashicorp.hcl", "ms-azuretools.vscode-bicep", "ms-azuretools.vscode-docker", "docker.docker", "redhat.vscode-yaml", "redhat.vscode-xml", "tamasfe.even-better-toml", "tombi-toml.tombi", "wholroyd.jinja", "samuelcolvin.jinjahtml", "zxh404.vscode-proto3", "bufbuild.vscode-buf", "jnoortheen.nix-ide", "bbenoist.nix"], f8g = [...oSi], tis = [...eis, "anysphere.cursor-deeplink", "anysphere.cursor-resolver-helper", "anysphere.cursor-socket", "cursor.cursor-computer-use", "vscode.github-authentication"], nis = [...eis, "anysphere.remote-ssh", "anysphere.remote-wsl", "anysphere.remote-containers", "anysphere.cursor-polyfills-remote"], iis = [...nis, ...oSi], ris = ["cursor.cursor-browser-automation", "anysphere.cursor-always-local", "anysphere.remote-ssh", "anysphere.remote-wsl", "anysphere.remote-containers", "anysphere.cursor-agent-exec", "anysphere.cursor-agent-host", "anysphere.cursor-agent-worker", "anysphere.cursor-mcp"], v8g = [...iis, ...tis], k8c = ["vscode.bat", "vscode.clojure", "vscode.coffeescript", "vscode.configuration-editing", "vscode.cpp", "vscode.csharp", "vscode.css", "vscode.css-language-features", "vscode.dart", "vscode.diff", "vscode.docker", "vscode.dotenv", "vscode.fsharp", "vscode.go", "vscode.groovy", "vscode.handlebars", "vscode.hlsl", "vscode.html", "vscode.html-language-features", "vscode.ini", "vscode.ipynb", "vscode.java", "vscode.javascript", "vscode.json", "vscode.json-language-features", "vscode.julia", "vscode.latex", "vscode.less", "vscode.log", "vscode.lua", "vscode.make", "vscode.markdown", "vscode.notebook-renderers", "vscode.objective-c", "vscode.ocaml", "vscode.perl", "vscode.php", "vscode.php-language-features", "vscode.powershell", "vscode.pug", "vscode.python", "vscode.r", "vscode.razor", "vscode.restructuredtext", "vscode.ruby", "vscode.rust", "vscode.scss", "vscode.shaderlab", "vscode.shellscript", "vscode.sql", "vscode.swift", "vscode.typescript", "vscode.typescript-language-features", "vscode.vb", "vscode.xml", "vscode.yaml", "ms-python.python", "ms-python.vscode-pylance", "golang.go", "Prisma.prisma", "dbaeumer.vscode-eslint", "charliermarsh.ruff", "anysphere.cursor-shadow-workspace"], b_n = "cursorai.action.switchToModel", w8c = "cursorai.action.addModelToSwitcher", y_n = "cursorai.action.generateInTerminal", sis = "cursorai.action.hideGenerateInTerminal", S_n = "cursorai.action.cancelGenerateInTerminal", C8c = "cursorai.action.acceptGenerateInTerminal", aSi = "cursorai.action.acceptAndRunGenerateInTerminal", cSi = "cursorai.action.rejectGenerateInTerminal", T8c = "cursorai.action.windowInWindowDidShow", E8c = "cursorai.action.windowInWindowDidHide", ois = "cursorai.action.windowInWindowSetZoomLevel", cMe = "aipopup.action.focusEdit", k_n = "aipopup.action.cmdKRemoveFollowup", c9e = "aipopup.action.modal.generate", lMe = "cursor.cmdk.useThemedDiffBackground2", w_n = !0, o3t = "cursor.inlineDiff.enablePerformanceProtection", C_n = !0, T_n = "cursor.terminal.usePreviewBox", lSi = !1, ais = "cursor.terminal.enableAiChecks", E_n = "cursor.cpp.enablePartialAccepts", I8c = "cursor.composer.cmdPFilePicker2", x8c = "cursor.composer.shouldShowMarkdownHoverParticipantActions2", A8c = "cursor.composer.shouldAutoSaveNonAgent", l9e = "cursor.composer.shouldChimeAfterChatFinishes", ygt = "cursor.composer.customChimeSoundPath", uSi = "cursor.composer.codeBlockWordWrap", dSi = !1, R8c = "cursor.composer.subagentModel", Qre = "cursor.composer.queueMessageDefaultBehavior", M8c = "cursor.composer.queueManualSendBehavior", uMe = "cursor.composer.queueManualSendBehavior2", u9e = "workbench.activityBar.orientation", rYe = "left", cis = "editor.action.undoLexical", lis = "editor.action.redoLexical", hSi = "editor.action.renderViewZone", pSi = "aipopup.action.closePromptBar", D8c = "editor.action.inlineDiffs.submitFix", P8c = "cursorai.action.reportBadCmdK", L8c = "cursorai.action.reportGoodCmdK", N8c = "cursorai.action.reportBadAIAction", O8c = "cursorai.action.reportGoodAIAction", uis = "cursorai.action.showUsagePricingModal", F8c = "cursorai.action.openAccountSettings", dis = "aipopup.action.nextPromptBar", I_n = "cursorai.action.importvscode", B8c = "cursorai.action.cppAfterOnboarding", U8c = "cursorai.action.disableFallbackModels", $8c = "cursorai.action.incrementShownModelFallbacksWarningCount", H8c = "aichat-container", mSi = "aichat.newchataction", his = "editor.action.addSymbolToChat", pis = "editor.action.addSymbolToNewChat", mis = "composer.newAgentChat", gis = new Map([[his, mSi], [pis, mis]]), fis = 1, x_n = "aiFeedback.action.reportBugs", A_n = "aiFeedback.action.open", W8c = "cursorai.action.takeInterpreterAction", vis = "cursor-unique-ide-action-identifier-31972ee0d628", _is = "src.vs.platform.reactivestorage.browser.reactiveStorageServiceImpl.persistentStorage", zfe = `${_is}.applicationUser`, _8g = `${_is}.applicationUser.subscription`, bis = "workbench.panel.aichat.view", b8g = bis + ".aichat.chatdata", R_n = "composer.composerData", M_n = "composer.composerHeaders", Sgt = "composer.composerHeaders.migratedToTable", yis = "glass.sharedApplicationStorage.gateEnabled", gSi = "cursor.modelCatalogOwnKey.gateEnabled", D_n = "workbench.backgroundComposer.persistentData", P_n = "workbench.backgroundComposer.workspacePersistentData", gA = bis, cue = "workbench.panel.aichat", G8c = "editor.action.updateGhostText", fSi = "THIS_IS_A_VIEW_AND_NOT_A_VIEW_CONTAINER12xpQ3:", Sis = "THIS_IS_A_VIEW_AND_NOT_A_VIEW_CONTAINERSLKDJFHS", j8c = "editor.action.enableCppGlobally", dMe = "editor.action.acceptCursorTabSuggestion", V8c = "workbench.action.disableAutocompletes", kis = 1e5, vSi = "cursorai.action.hideNotificationsForMs", L_n = "cursorPrediction", _Si = "auto (default)", wis = "workbench.action.webview.doNotIgnoreMenuShortcuts", Cis = "cursor.featureStatus.dataPrivacyOnboarding", kgt = "cursor.general.emailPrivacyEnabled", q8c = "cursor.general.reduceTransparency", z8c = "cursor.general.fontSmoothingAntialiased_v2", Tis = "cursor.general.glassShowWarningNotifications", bSi = "cursor.general.globalCursorIgnoreList", wgt = "cursor.general.indexRepositoriesForInstantGrep", Eis = "cursor.general.pinnedTitleActions", Iis = "cursor.glassWorkspaceLspMaxLocalWorkspaces", xis = "cursor.glassWorkspaceLspMaxRemoteWorkspaces", ySi = "cursor.worktreeCleanupIntervalHours", SSi = "cursor.worktreeMaxCount", kSi = "cursor.worktreesGlobalMaxSizeGb", Ais = "Refresh Github Authentication", Ris = "Rename", Mis = "Copy Request ID", Dis = "Copy Branch Name", Pis = "Delete", Lis = "Recover", Nis = "cursor.general.leakDetectionEnabled", K8c = "cursor.developer.reactPerformanceTracks", wSi = "cursor.composer.textSizeScale", Ois = "cursor.composer.planTextSizeScale", Fis = "cursor.composer.conversationDensity", CSi = "cursor.composer.editorConversationDensity", Y8c = "data-host-owns-context-menu", N_n = "detailed", X8c = "compact-shells", O_n = "compact-ungrouped", Z8c = "compact-grouped", a3t = "compact-all-grouped", Bis = a3t, TSi = N_n, ESi = [.85, 1, 1.15, 1.3], F_n = "default", Q8c = [F_n, ...ESi.map(e => `${e}`)], sYe = "cursor.chatMaxWidth", ISi = "cursor.composer.usageSummaryDisplay", Uis = "cursor.composer.showEmptyStateTips", J8c = "cursor.semanticSearch.includeCommitsWithFiles", e7c = "cursor.windowSwitcher.sidebarHoverCollapsed", sN = "workbench.editor.composer.input", $is = "workbench.editors.backgroundComposerPeekEditorInput", t7c = "workbench.editors.webviewInput", n7c = "workbench.editors.webviewEditor", i7c = "workbench.input.notebook", r7c = "workbench.input.interactive", s7c = "workbench.editorinputs.replEditorInput", His = !1, N3 = (e => (e.Agent = "agent", e.Editor = "editor", e))(N3 || {}), vY = (e => (e.Default = "default", e.Unified = "unified", e.Split = "split", e))(vY || {}), Fg = (e => (e.All = "all", e.Pending = "pending", e.DiffWithMain = "diffWithMain", e.PR = "pr", e))(Fg || {}), o7c = ["aichat.newchataction", "composer.focusComposer", "aiSettings.action.open", "workbench.action.openSettings", "workbench.action.showCommands", "workbench.action.togglePanel", "workbench.action.toggleSidebarVisibility", "workbench.action.toggleUnifiedSidebar", "workbench.action.toggleAuxiliaryBar", "workbench.action.toggleFullScreen", "workbench.action.terminal.toggleTerminal", "workbench.action.terminal.new", "workbench.action.quickOpen", "workbench.action.closeActiveEditor", "workbench.action.newBrowserTab", "workbench.action.reloadBrowserTab", "workbench.action.focusBrowserLocationBar"], a7c = ["glass.newAgentFromKeyboard", "glass.newBrowser", "glass.newTab", "glass.openEditorPanelNewTabMenu", "glass.nextTab", "glass.previousTab", "glass.goToTab1", "glass.goToTab2", "glass.goToTab3", "glass.goToTab4", "glass.goToTab5", "glass.goToTab6", "glass.goToTab7", "glass.goToTab8", "glass.goToTab9", "glass.focusBrowserLocationBar", "glass.hardReloadBrowserTab", "glass.showBrowserFind", "glass.hideBrowserFind", "glass.toggleDesignMode", "glass.togglePanel", "glass.toggleSidebar", "glass.toggleSidebarFromKeyboard", "glass.toggleTerminal", "glass.focusInput", "glass.openFilePrioritizedPalette", "glass.openActionsPalette"], c7c = new Set([...o7c, ...a7c]), c3t = 12, Cgt = 4e6, xSi = "chat-multi-diff-";
    }
  });
function l7c(e, t) {
  const n = ASi.get(e);
  if (n) return n;
  const i = y8g(e, t);
  if (i) {
    let r = Gis.get(i) ?? 0;
    r++, Gis.set(i, r);
    const s = r === 1 ? i : `${i}#${r}`;
    return ASi.set(e, s), s;
  }
}
function y8g(e, t) {
  const n = ASi.get(e);
  if (n) return n;
  const i = t.owner ? k8g(t.owner) + "." : "";
  let r;
  const s = t.debugNameSource;
  if (s !== void 0) if (typeof s == "function") {
    if (r = s(), r !== void 0) return i + r;
  } else return i + s;
  const o = t.referenceFn;
  if (o !== void 0 && (r = Wis(o), r !== void 0)) return i + r;
  if (t.owner !== void 0) {
    const a = S8g(t.owner, e);
    if (a !== void 0) return i + a;
  }
}
function S8g(e, t) {
  for (const n in e) if (e[n] === t) return n;
}
function k8g(e) {
  const t = Vis.get(e);
  if (t) return t;
  const n = u7c(e) ?? "Object";
  let i = jis.get(n) ?? 0;
  i++, jis.set(n, i);
  const r = i === 1 ? n : `${n}#${i}`;
  return Vis.set(e, r), r;
}
function u7c(e) {
  const t = e.constructor;
  if (t) return t.name === "Object" ? void 0 : t.name;
}
function Wis(e) {
  const t = e.toString(),
    i = /\/\*\*\s*@description\s*([^*]*)\*\//.exec(t);
  return (i ? i[1] : void 0)?.trim();
}
var zO,
  Gis,
  ASi,
  jis,
  Vis,
  d9e = W({
    "debugName.js"() {
      "use strict";

      I(), zO = class {
        constructor(e, t, n) {
          this.owner = e, this.debugNameSource = t, this.referenceFn = n;
        }
        getDebugName(e) {
          return l7c(e, this);
        }
      }, Gis = new Map(), ASi = new WeakMap(), jis = new Map(), Vis = new WeakMap();
    }
  });
function RSi(e = kV) {
  return (t, n) => nh(t, n, e);
}
function MSi() {
  return (e, t) => e.equals(t);
}
function oYe(e, t, n) {
  if (n !== void 0) {
    const i = e;
    return i == null || t === void 0 || t === null ? t === i : n(i, t);
  } else {
    const i = e;
    return (r, s) => r == null || s === void 0 || s === null ? s === r : i(r, s);
  }
}
function h9e(e, t) {
  if (e === t) return !0;
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length) return !1;
    for (let n = 0; n < e.length; n++) if (!h9e(e[n], t[n])) return !1;
    return !0;
  }
  if (e && typeof e == "object" && t && typeof t == "object" && Object.getPrototypeOf(e) === Object.prototype && Object.getPrototypeOf(t) === Object.prototype) {
    const n = e,
      i = t,
      r = Object.keys(n),
      s = Object.keys(i),
      o = new Set(s);
    if (r.length !== s.length) return !1;
    for (const a of r) if (!o.has(a) || !h9e(n[a], i[a])) return !1;
    return !0;
  }
  return !1;
}
function w8g(e) {
  return JSON.stringify(qis(e));
}
function qis(e) {
  if (Array.isArray(e)) return e.map(qis);
  if (e && typeof e == "object") if (Object.getPrototypeOf(e) === Object.prototype) {
    const t = e,
      n = Object.create(null);
    for (const i of Object.keys(t).sort()) n[i] = qis(t[i]);
    return n;
  } else {
    let t = zis.get(e);
    return t === void 0 && (t = d7c++, zis.set(e, t)), t + "----2b76a038c20c4bcc";
  }
  return e;
}
var kV,
  d7c,
  zis,
  Jre = W({
    "equals.js"() {
      "use strict";

      I(), br(), kV = (e, t) => e === t, d7c = 0, zis = new WeakMap();
    }
  }),
  l3t = W({
    "deps.js"() {
      "use strict";

      I(), qC(), Jre(), ii(), Ct(), we();
    }
  });
function Kis(e) {
  Tgt ? Tgt instanceof Yis ? Tgt.loggers.push(e) : Tgt = new Yis([Tgt, e]) : Tgt = e;
}
function y6() {
  return Tgt;
}
function C8g(e) {
  DSi = e;
}
function T8g(e) {
  DSi && DSi(e);
}
var Tgt,
  DSi,
  Yis,
  Egt = W({
    "logging.js"() {
      "use strict";

      I(), DSi = void 0, Yis = class {
        constructor(e) {
          this.loggers = e;
        }
        handleObservableCreated(e) {
          for (const t of this.loggers) t.handleObservableCreated(e);
        }
        handleOnListenerCountChanged(e, t) {
          for (const n of this.loggers) n.handleOnListenerCountChanged(e, t);
        }
        handleObservableUpdated(e, t) {
          for (const n of this.loggers) n.handleObservableUpdated(e, t);
        }
        handleAutorunCreated(e) {
          for (const t of this.loggers) t.handleAutorunCreated(e);
        }
        handleAutorunDisposed(e) {
          for (const t of this.loggers) t.handleAutorunDisposed(e);
        }
        handleAutorunDependencyChanged(e, t, n) {
          for (const i of this.loggers) i.handleAutorunDependencyChanged(e, t, n);
        }
        handleAutorunStarted(e) {
          for (const t of this.loggers) t.handleAutorunStarted(e);
        }
        handleAutorunFinished(e) {
          for (const t of this.loggers) t.handleAutorunFinished(e);
        }
        handleDerivedDependencyChanged(e, t, n) {
          for (const i of this.loggers) i.handleDerivedDependencyChanged(e, t, n);
        }
        handleDerivedCleared(e) {
          for (const t of this.loggers) t.handleDerivedCleared(e);
        }
        handleBeginTransaction(e) {
          for (const t of this.loggers) t.handleBeginTransaction(e);
        }
        handleEndTransaction(e) {
          for (const t of this.loggers) t.handleEndTransaction(e);
        }
      };
    }
  });
function E8g(e) {
  p7c = e;
}
function I8g(e) {
  m7c = e;
}
function x8g(e) {
  Xis = e;
}
function Gh(e, t) {
  const n = new xgt(e, t);
  try {
    e(n);
  } finally {
    n.finish();
  }
}
function B_n(e) {
  if (U_n) e(U_n);else {
    const t = new xgt(e, void 0);
    U_n = t;
    try {
      e(t);
    } finally {
      t.finish(), U_n = void 0;
    }
  }
}
async function A8g(e, t) {
  const n = new xgt(e, t);
  try {
    await e(n);
  } finally {
    n.finish();
  }
}
function u3t(e, t, n) {
  e ? t(e) : Gh(t, n);
}
function h7c(e) {
  const t = new Error("BugIndicatingErrorRecovery: " + e);
  Vr(t), console.error("recovered from an error that indicates a bug", t);
}
function Qo(e, t) {
  let n;
  return typeof e == "string" ? n = new zO(void 0, e, void 0) : n = new zO(e, void 0, void 0), new aYe(n, t, kV);
}
function d3t(e, t) {
  let n;
  return typeof e == "string" ? n = new zO(void 0, e, void 0) : n = new zO(e, void 0, void 0), new g7c(n, t, kV);
}
var p7c,
  m7c,
  Xis,
  Zis,
  Igt,
  U_n,
  xgt,
  aYe,
  g7c,
  p9e = W({
    "base.js"() {
      "use strict";

      I(), d9e(), l3t(), Egt(), ii(), Zis = class {
        get TChange() {
          return null;
        }
        reportChanges() {
          this.get();
        }
        read(e) {
          return e ? e.readObservable(this) : this.get();
        }
        map(e, t) {
          const n = t === void 0 ? void 0 : e,
            i = t === void 0 ? e : t;
          return Xis({
            owner: n,
            debugName: () => {
              const r = Wis(i);
              if (r !== void 0) return r;
              const o = /^\s*\(?\s*([a-zA-Z_$][a-zA-Z_$0-9]*)\s*\)?\s*=>\s*\1(?:\??)\.([a-zA-Z_$][a-zA-Z_$0-9]*)\s*$/.exec(i.toString());
              if (o) return `${this.debugName}.${o[2]}`;
              if (!n) return `${this.debugName} (mapped)`;
            },
            debugReferenceFn: i
          }, r => i(this.read(r), r));
        }
        flatten() {
          return Xis({
            owner: void 0,
            debugName: () => `${this.debugName} (flattened)`
          }, e => this.read(e).read(e));
        }
        recomputeInitiallyAndOnChange(e, t) {
          return e.add(p7c(this, t)), this;
        }
        keepObserved(e) {
          return e.add(m7c(this)), this;
        }
        get debugValue() {
          return this.get();
        }
      }, Igt = class extends Zis {
        constructor() {
          super(), this._observers = new Set(), y6()?.handleObservableCreated(this);
        }
        addObserver(e) {
          const t = this._observers.size;
          this._observers.add(e), t === 0 && this.onFirstObserverAdded(), t !== this._observers.size && y6()?.handleOnListenerCountChanged(this, this._observers.size);
        }
        removeObserver(e) {
          const t = this._observers.delete(e);
          t && this._observers.size === 0 && this.onLastObserverRemoved(), t && y6()?.handleOnListenerCountChanged(this, this._observers.size);
        }
        onFirstObserverAdded() {}
        onLastObserverRemoved() {}
        log() {
          const e = !!y6();
          return T8g(this), e || y6()?.handleObservableCreated(this), this;
        }
        debugGetObservers() {
          return this._observers;
        }
      }, U_n = void 0, xgt = class {
        constructor(e, t) {
          this._fn = e, this._getDebugName = t, this._updatingObservers = [], y6()?.handleBeginTransaction(this);
        }
        getDebugName() {
          return this._getDebugName ? this._getDebugName() : Wis(this._fn);
        }
        updateObserver(e, t) {
          if (!this._updatingObservers) {
            h7c("Transaction already finished!"), Gh(n => {
              n.updateObserver(e, t);
            });
            return;
          }
          this._updatingObservers.push({
            observer: e,
            observable: t
          }), e.beginUpdate(t);
        }
        finish() {
          const e = this._updatingObservers;
          if (!e) {
            h7c("transaction.finish() has already been called!");
            return;
          }
          for (let t = 0; t < e.length; t++) {
            const {
              observer: n,
              observable: i
            } = e[t];
            n.endUpdate(i);
          }
          this._updatingObservers = null, y6()?.handleEndTransaction(this);
        }
        debugGetUpdatingObservers() {
          return this._updatingObservers;
        }
      }, aYe = class extends Igt {
        constructor(e, t, n) {
          super(), this._debugNameData = e, this._equalityComparator = n, this._value = t, y6()?.handleObservableUpdated(this, {
            hadValue: !1,
            newValue: t,
            change: void 0,
            didChange: !0,
            oldValue: void 0
          });
        }
        get debugName() {
          return this._debugNameData.getDebugName(this) ?? "ObservableValue";
        }
        get() {
          return this._value;
        }
        set(e, t, n) {
          if (n === void 0 && this._equalityComparator(this._value, e)) return;
          let i;
          t || (t = i = new xgt(() => {}, () => `Setting ${this.debugName}`));
          try {
            const r = this._value;
            this._setValue(e), y6()?.handleObservableUpdated(this, {
              oldValue: r,
              newValue: e,
              change: n,
              didChange: !0,
              hadValue: !0
            });
            for (const s of this._observers) t.updateObserver(s, this), s.handleChange(this, n);
          } finally {
            i && i.finish();
          }
        }
        toString() {
          return `${this.debugName}: ${this._value}`;
        }
        _setValue(e) {
          this._value = e;
        }
        debugGetState() {
          return {
            value: this._value
          };
        }
        debugSetValue(e) {
          this._value = e;
        }
      }, g7c = class extends aYe {
        _setValue(e) {
          this._value !== e && (this._value && this._value.dispose(), this._value = e);
        }
        dispose() {
          this._value?.dispose();
        }
      };
    }
  }),
  f7c,
  R8g = W({
    "lazyObservableValue.js"() {
      "use strict";

      I(), p9e(), Egt(), f7c = class extends Igt {
        constructor(e, t, n) {
          super(), this._debugNameData = e, this._equalityComparator = n, this._isUpToDate = !0, this._deltas = [], this._updateCounter = 0, this._value = t;
        }
        get debugName() {
          return this._debugNameData.getDebugName(this) ?? "LazyObservableValue";
        }
        get() {
          return this._update(), this._value;
        }
        _update() {
          if (!this._isUpToDate) if (this._isUpToDate = !0, this._deltas.length > 0) {
            for (const e of this._deltas) {
              y6()?.handleObservableUpdated(this, {
                change: e,
                didChange: !0,
                oldValue: "(unknown)",
                newValue: this._value,
                hadValue: !0
              });
              for (const t of this._observers) t.handleChange(this, e);
            }
            this._deltas.length = 0;
          } else {
            y6()?.handleObservableUpdated(this, {
              change: void 0,
              didChange: !0,
              oldValue: "(unknown)",
              newValue: this._value,
              hadValue: !0
            });
            for (const e of this._observers) e.handleChange(this, void 0);
          }
        }
        _beginUpdate() {
          if (this._updateCounter++, this._updateCounter === 1) for (const e of this._observers) e.beginUpdate(this);
        }
        _endUpdate() {
          if (this._updateCounter--, this._updateCounter === 0) {
            this._update();
            const e = [...this._observers];
            for (const t of e) t.endUpdate(this);
          }
        }
        addObserver(e) {
          const t = !this._observers.has(e) && this._updateCounter > 0;
          super.addObserver(e), t && e.beginUpdate(this);
        }
        removeObserver(e) {
          const t = this._observers.has(e) && this._updateCounter > 0;
          super.removeObserver(e), t && e.endUpdate(this);
        }
        set(e, t, n) {
          if (n === void 0 && this._equalityComparator(this._value, e)) return;
          let i;
          t || (t = i = new xgt(() => {}, () => `Setting ${this.debugName}`));
          try {
            if (this._isUpToDate = !1, this._setValue(e), n !== void 0 && this._deltas.push(n), t.updateObserver({
              beginUpdate: () => this._beginUpdate(),
              endUpdate: () => this._endUpdate(),
              handleChange: (r, s) => {},
              handlePossibleChange: r => {}
            }, this), this._updateCounter > 1) for (const r of this._observers) r.handlePossibleChange(this);
          } finally {
            i && i.finish();
          }
        }
        toString() {
          return `${this.debugName}: ${this._value}`;
        }
        _setValue(e) {
          this._value = e;
        }
      };
    }
  });
function cYe(e, t) {
  return e.lazy ? new f7c(new zO(e.owner, e.debugName, void 0), t, e.equalsFn ?? kV) : new aYe(new zO(e.owner, e.debugName, void 0), t, e.equalsFn ?? kV);
}
var M8g = W({
  "api.js"() {
    "use strict";

    I(), p9e(), d9e(), l3t(), R8g();
  }
});
function Kc(e) {
  return new p3t(new zO(void 0, void 0, e), e, void 0, void 0);
}
function m9e(e, t) {
  return new p3t(new zO(e.owner, e.debugName, e.debugReferenceFn ?? t), t, void 0, void 0);
}
function h3t(e, t) {
  return new p3t(new zO(e.owner, e.debugName, e.debugReferenceFn ?? t), t, e.createEmptyChangeSummary, e.handleChange);
}
function D8g(e, t) {
  const n = new We(),
    i = h3t({
      owner: e.owner,
      debugName: e.debugName,
      debugReferenceFn: e.debugReferenceFn ?? t,
      createEmptyChangeSummary: e.createEmptyChangeSummary,
      handleChange: e.handleChange
    }, (r, s) => {
      n.clear(), t(r, s, n);
    });
  return en(() => {
    i.dispose(), n.dispose();
  });
}
function aw(e) {
  const t = new We(),
    n = m9e({
      owner: void 0,
      debugName: void 0,
      debugReferenceFn: e
    }, i => {
      t.clear(), e(i, t);
    });
  return en(() => {
    n.dispose(), t.dispose();
  });
}
function P8g(e, t) {
  let n;
  return m9e({
    debugReferenceFn: t
  }, i => {
    const r = e.read(i),
      s = n;
    n = r, t({
      lastValue: s,
      newValue: r
    });
  });
}
function L8g(e, t, n = i => i) {
  const i = new Map();
  return m9e({
    debugReferenceFn: e
  }, r => {
    const s = new Map(),
      o = new Map(i);
    for (const a of e(r)) {
      const c = n(a);
      i.has(c) ? o.delete(c) : (s.set(c, a), i.set(c, a));
    }
    for (const a of o.keys()) i.delete(a);
    (s.size || o.size) && t({
      addedValues: [...s.values()],
      removedValues: [...o.values()]
    });
  });
}