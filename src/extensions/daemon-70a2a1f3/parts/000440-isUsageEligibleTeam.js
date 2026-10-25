function isUsageEligibleTeam(team) {
  return team.hasBilling && team.seats > 0;
}
function isModeSwitchAllowed(team) {
  return team.privateInferenceModeSwitchAllowed === true;
}
function teamEnablement(team, configFilePresent) {
  switch (team.privateInferenceEnablement) {
    case PrivateInferenceEnablement.ENABLED:
      return isModeSwitchAllowed(team) && !configFilePresent ? "switchable" : "enabled";
    case PrivateInferenceEnablement.DISABLED:
      return "disabled";
    default:
      return "unavailable";
  }
}
function resolveDaemonDashboardEndpoint(input) {
  if (input.dashboardEndpoint !== void 0 && input.dashboardEndpoint.length > 0) {
    return input.dashboardEndpoint;
  }
  const fromEnv = input.env?.CURSOR_API_ENDPOINT;
  if (fromEnv !== void 0 && fromEnv.length > 0) {
    return fromEnv;
  }
  return DEFAULT_DAEMON_DASHBOARD_ENDPOINT;
}
async function readDaemonTeamMembership(input) {
  let accessToken;
  try {
    accessToken = await input.getAccessToken?.();
  } catch (error3) {
    if (error3 instanceof Error) {
      return "unavailable";
    }
    throw error3;
  }
  if (accessToken === void 0 || accessToken.length === 0) {
    return "pending";
  }
  const fetchTeams = input.fetchTeams ?? (token => fetchMembershipTeamsFromDashboard({
    accessToken: token,
    endpoint: resolveDaemonDashboardEndpoint(input)
  }));
  try {
    const teams = await fetchTeams(accessToken);
    return enablementFromMembershipTeams(teams, input.preferredTeamId, input.configFilePresent);
  } catch (error3) {
    if (isPreTeamsBackend(error3)) {
      return "disabled";
    }
    return "unavailable";
  }
}
async function fetchMembershipTeamsFromDashboard(input) {
  const isDev2 = process.env.NODE_ENV === "development";
  const transport = createConnectTransport({
    baseUrl: input.endpoint,
    httpVersion: "1.1",
    interceptors: [next => async req => {
      req.header.set("authorization", `Bearer ${input.accessToken}`);
      return next(req);
    }],
    nodeOptions: {
      rejectUnauthorized: !isDev2
    }
  });
  const client = createClient(DashboardService, transport);
  const response = await client.getTeams(new GetTeamsRequest({
    activeOnly: true
  }));
  return (response.teams ?? []).map(teamRecord);
}
function teamRecord(team) {
  return {
    id: team.id,
    privateInferenceEnablement: team.privateInferenceEnablement,
    privateInferenceModeSwitchAllowed: team.privateInferenceModeSwitchAllowed,
    hasBilling: team.hasBilling,
    seats: team.seats
  };
}
function isPreTeamsBackend(error3) {
  if (!(error3 instanceof ConnectError)) {
    return false;
  }
  return error3.code === Code.NotFound || error3.rawMessage.includes("404");
}
function teamEnablementAtActivation(membership, configFilePresent) {
  if (membership === "pending" && !configFilePresent) {
    return "unavailable";
  }
  return membership === "switchable" ? "pending" : membership;
}
function teamEnablementForTurn(membership) {
  switch (membership) {
    case "pending":
      return "unavailable";
    case "switchable":
      return "disabled";
    default:
      return membership;
  }
}
var DEFAULT_DAEMON_DASHBOARD_ENDPOINT;
var init_private_inference_enablement = __esm({
  "src/private-inference-enablement.ts"() {
    "use strict";

    init_dashboard_connect();
    init_dashboard_pb();
    init_esm3();
    init_esm4();
    DEFAULT_DAEMON_DASHBOARD_ENDPOINT = "https://api2.cursor.sh";
  }
});
function isDescendant(parent, descendant) {
  if (isWindows2) {
    parent = parent.toLowerCase();
    descendant = descendant.toLowerCase();
  }
  if (parent === descendant) {
    return true;
  }
  if (parent.charAt(parent.length - 1) !== path8.sep) {
    parent += path8.sep;
  }
  return descendant.startsWith(parent);
}
var path8, isWindows2, isMacintosh;
var init_util3 = __esm({
  "../git-core/dist/util.js"() {
    "use strict";

    path8 = __toESM(require("node:path"), 1);
    isWindows2 = process.platform === "win32";
    isMacintosh = process.platform === "darwin";
  }
});
async function checkFilesGenerated(options2) {
  const {
    repoRoot,
    filePaths,
    getContent
  } = options2;
  const results = new Map();
  if (filePaths.length === 0) {
    return results;
  }
  const gitattributes = await checkGitattributes(repoRoot, filePaths);
  await Promise.all(filePaths.map(async filePath => {
    const gitAttrValue = gitattributes.get(filePath);
    if (gitAttrValue === true) {
      results.set(filePath, {
        isGenerated: true,
        source: "gitattributes"
      });
      return;
    }
    if (gitAttrValue === false) {
      results.set(filePath, {
        isGenerated: false,
        source: "gitattributes"
      });
      return;
    }
    if (isGeneratedPath(filePath)) {
      results.set(filePath, {
        isGenerated: true,
        source: "path-heuristic"
      });
      return;
    }
    if (getContent) {
      const content = await getContent(filePath);
      if (content !== void 0 && isGeneratedContent(filePath, content)) {
        results.set(filePath, {
          isGenerated: true,
          source: "content-heuristic"
        });
        return;
      }
    }
    results.set(filePath, {
      isGenerated: false,
      source: "none"
    });
  }));
  return results;
}
async function checkGitattributes(repoRoot, filePaths) {
  const results = new Map();
  if (filePaths.length === 0) {
    return results;
  }
  try {
    const output = await new Promise((resolve31, reject2) => {
      const gitProcess = (0, import_node_child_process2.spawn)("git", ["check-attr", "linguist-generated", "--stdin"], {
        cwd: repoRoot
      });
      let stdout = "";
      gitProcess.stdout.on("data", data => {
        stdout += data.toString();
      });
      gitProcess.stdin.write(`${filePaths.join("\n")}
`);
      gitProcess.stdin.end();
      gitProcess.on("close", _code => {
        resolve31(stdout);
      });
      gitProcess.on("error", error3 => {
        reject2(error3);
      });
    });
    for (const line of output.trim().split("\n")) {
      const match2 = line.match(/^(.+): linguist-generated: (.+)$/);
      if (match2) {
        const filePath = match2[1];
        const value = match2[2];
        if (value === "true" || value === "set") {
          results.set(filePath, true);
        } else if (value === "false" || value === "unset") {
          results.set(filePath, false);
        }
      }
    }
  } catch {}
  return results;
}
function isGeneratedPath(filePath) {
  const checker = new GeneratedFileChecker(filePath);
  return checker.isGeneratedByPath();
}
function isGeneratedContent(filePath, content) {
  const checker = new GeneratedFileChecker(filePath, () => content);
  return checker.isGeneratedByContent();
}
var import_node_child_process2, path9, GeneratedFileChecker;
var init_generated_file_detection = __esm({
  "../git-core/dist/generated-file-detection.js"() {
    "use strict";

    import_node_child_process2 = require("node:child_process");
    path9 = __toESM(require("node:path"), 1);
    GeneratedFileChecker = class {
      constructor(filePath, getContent) {
        this.name = filePath;
        this.extname = path9.extname(filePath).toLowerCase();
        this.getContent = getContent;
      }
      get lines() {
        if (this.cachedLines === void 0) {
          const content = this.getContent?.();
          this.cachedLines = content ? content.split("\n") : [];
        }
        return this.cachedLines;
      }
      get data() {
        return this.getContent?.();
      }
      isGeneratedByPath() {
        return this.xcodeFile() || this.intellijFile() || this.cocoapods() || this.carthageBuild() || this.generatedGraphqlRelay() || this.generatedNetDesignerFile() || this.generatedNetSpecflowFeatureFile() || this.composerLock() || this.cargoLock() || this.cargoOrig() || this.denoLock() || this.flakeLock() || this.bazelLock() || this.nodeModules() || this.goVendor() || this.goLock() || this.packageResolved() || this.poetryLock() || this.pdmLock() || this.uvLock() || this.pixiLock() || this.esyLock() || this.npmShrinkwrapOrPackageLock() || this.pnpmLock() || this.bunLock() || this.terraformLock() || this.generatedYarnPlugnplay() || this.godeps() || this.generatedByZephir() || this.htmlcov() || this.gradleWrapper() || this.mavenWrapper() || this.pipenvLock() || this.generatedPascalTlb() || this.generatedSqlxQuery() || this.sourceMapByName();
      }
      isGeneratedByContent() {
        if (!this.getContent) {
          return false;
        }
        return this.minifiedFiles() || this.hasSourceMap() || this.sourceMap() || this.compiledCoffeescript() || this.generatedParser() || this.generatedNetDocfile() || this.generatedPostscript() || this.compiledCythonFile() || this.generatedGo() || this.generatedProtocolBufferFromGo() || this.generatedProtocolBuffer() || this.generatedJavascriptProtocolBuffer() || this.generatedTypescriptProtocolBuffer() || this.generatedApacheThrift() || this.generatedJniHeader() || this.vcrCassette() || this.generatedAntlr() || this.generatedModule() || this.generatedUnity3dMeta() || this.generatedRacc() || this.generatedJflex() || this.generatedGrammarkit() || this.generatedRoxygen2() || this.generatedHtml() || this.generatedJison() || this.generatedGrpcCpp() || this.generatedDart() || this.generatedPerlPpportHeader() || this.generatedGamemakerstudio() || this.generatedGimp() || this.generatedVisualstudio6() || this.generatedHaxe() || this.generatedJooq() || this.generatedSorbetRbi() || this.generatedMysqlViewDefinitionFormat();
      }
      xcodeFile() {
        return [".nib", ".xcworkspacedata", ".xcuserstate"].includes(this.extname);
      }
      intellijFile() {
        return /(?:^|\/)\.idea\//.test(this.name);
      }
      cocoapods() {
        return /(^Pods|\/Pods)\//.test(this.name);
      }
      carthageBuild() {
        return /(^|\/)Carthage\/Build\//.test(this.name);
      }
      generatedGraphqlRelay() {
        return /__generated__\//.test(this.name);
      }
      generatedNetDesignerFile() {
        return /\.designer\.(cs|vb)$/i.test(this.name);
      }
      generatedNetSpecflowFeatureFile() {
        return /\.feature\.cs$/i.test(this.name);
      }
      composerLock() {
        return /composer\.lock/.test(this.name);
      }
      cargoLock() {
        return /Cargo\.lock/.test(this.name);
      }
      cargoOrig() {
        return /Cargo\.toml\.orig/.test(this.name);
      }
      denoLock() {
        return /deno\.lock/.test(this.name);
      }
      flakeLock() {
        return /(^|\/)flake\.lock$/.test(this.name);
      }
      bazelLock() {
        return /(^|\/)MODULE\.bazel\.lock$/.test(this.name);
      }
      nodeModules() {
        return /node_modules\//.test(this.name);
      }
      goVendor() {
        return /vendor\/((?!-)[-0-9A-Za-z]+(?<!-)\.)+(com|edu|gov|in|me|net|org|fm|io)/.test(this.name);
      }
      goLock() {
        return /(Gopkg|glide)\.lock/.test(this.name);
      }
      packageResolved() {
        return /Package\.resolved/.test(this.name);
      }
      poetryLock() {
        return /poetry\.lock/.test(this.name);
      }
      pdmLock() {
        return /pdm\.lock/.test(this.name);
      }
      uvLock() {
        return /uv\.lock/.test(this.name);
      }
      pixiLock() {
        return /pixi\.lock/.test(this.name);
      }
      esyLock() {
        return /(^|\/)(\w+\.)?esy\.lock$/.test(this.name);
      }
      npmShrinkwrapOrPackageLock() {
        return /npm-shrinkwrap\.json/.test(this.name) || /package-lock\.json/.test(this.name);
      }
      pnpmLock() {
        return /pnpm-lock\.yaml/.test(this.name);
      }
      bunLock() {
        return /(?:^|\/)bun\.lockb?$/.test(this.name);
      }
      terraformLock() {
        return /(?:^|\/)\.terraform\.lock\.hcl$/.test(this.name);
      }
      generatedYarnPlugnplay() {
        return /(^|\/)\.pnp\..*$/.test(this.name);
      }
      godeps() {
        return /Godeps\//.test(this.name);
      }
      generatedByZephir() {
        return /\.zep\.(c|h|php)$/.test(this.name);
      }
      htmlcov() {
        return /(?:^|\/)htmlcov\//.test(this.name);
      }
      gradleWrapper() {
        return /(?:^|\/)gradlew(?:\.bat)?$/i.test(this.name);
      }
      mavenWrapper() {
        return /(?:^|\/)mvnw(?:\.cmd)?$/i.test(this.name);
      }
      pipenvLock() {
        return /Pipfile\.lock/.test(this.name);
      }
      generatedPascalTlb() {
        return /_tlb\.pas$/i.test(this.name);
      }
      generatedSqlxQuery() {
        return /(?:^|\/)\.sqlx\/query-[a-f\d]{64}\.json$/.test(this.name);
      }
      sourceMapByName() {
        return /\.(css|js)\.map$/i.test(this.name);
      }
      maybeMinified() {
        return [".js", ".css"].includes(this.extname);
      }
      minifiedFiles() {
        if (!this.maybeMinified() || this.lines.length === 0) {
          return false;
        }
        const totalLength = this.lines.reduce((sum, line) => sum + line.length, 0);
        return totalLength / this.lines.length > 110;
      }
      hasSourceMap() {
        if (!this.maybeMinified()) {
          return false;
        }
        const lastTwo = this.lines.slice(-2);
        return lastTwo.some(line => /^\/[*/][#@] source(?:Mapping)?URL|sourceURL=/.test(line));
      }
      sourceMap() {
        if (this.extname !== ".map") {
          return false;
        }
        if (/\.(css|js)\.map$/i.test(this.name)) {
          return true;
        }
        const firstLine = this.lines[0] || "";
        return /^{"version":\d+,/.test(firstLine) || /^\/\*\* Begin line maps\. \*\*\/{/.test(firstLine);
      }
      compiledCoffeescript() {
        if (this.extname !== ".js") {
          return false;
        }
        const firstLine = this.lines[0] || "";
        if (/^\/\/ Generated by /.test(firstLine)) {
          return true;
        }
        if (firstLine === "(function() {" && (this.lines[this.lines.length - 2] || "") === "}).call(this);" && (this.lines[this.lines.length - 1] || "") === "") {
          let score = 0;
          for (const line of this.lines) {
            if (/var /.test(line)) {
              const tempVarMatches = line.match(/_fn|_i|_len|_ref|_results/g);
              score += (tempVarMatches?.length || 0) * 1;
              const coffeeMatches = line.match(/__bind|__extends|__hasProp|__indexOf|__slice/g);
              score += (coffeeMatches?.length || 0) * 3;
            }
          }
          return score >= 3;
        }
        return false;
      }
      generatedNetDocfile() {
        if (this.extname !== ".xml") {
          return false;
        }
        if (this.lines.length <= 3) {
          return false;
        }
        return (this.lines[1] || "").includes("<doc>") && (this.lines[2] || "").includes("<assembly>") && (this.lines[this.lines.length - 2] || "").includes("</doc>");
      }
      generatedParser() {
        if (this.extname !== ".js") {
          return false;
        }
        const headerText = this.lines.slice(0, 5).join("");
        return /^(?:[^/]|\/[^*])*\/\*(?:[^*]|\*[^/])*Generated by PEG\.js/.test(headerText);
      }
      generatedPostscript() {
        if (![".ps", ".eps", ".pfa"].includes(this.extname)) {
          return false;
        }
        const content = this.data;
        if (!content) {
          return false;
        }
        if (/^\s*(?:currentfile eexec\s+|\/sfnts\s+\[\s<)/.test(content)) {
          return true;
        }
        const creatorLine = this.lines.slice(0, 10).find(line => /^%%Creator: /.test(line));
        if (!creatorLine) {
          return false;
        }
        if (/[0-9]|draw|mpage|ImageMagick|inkscape|MATLAB/.test(creatorLine) || /PCBNEW|pnmtops|\(Unknown\)|Serif Affinity|Filterimage -tops/.test(creatorLine)) {
          return true;
        }
        if (creatorLine.includes("EAGLE")) {
          return this.lines.slice(0, 5).some(line => /^%%Title: EAGLE Drawing /.test(line));
        }
        return false;
      }
      generatedGo() {
        if (this.extname !== ".go") {
          return false;
        }
        if (this.lines.length <= 1) {
          return false;
        }
        return this.lines.slice(0, 40).some(line => /^\/\/ Code generated .*/.test(line));
      }
      generatedProtocolBufferFromGo() {
        if (this.extname !== ".proto") {
          return false;
        }
        if (this.lines.length <= 1) {
          return false;
        }
        return this.lines.slice(0, 20).some(line => line.includes("This file was autogenerated by go-to-protobuf"));
      }
      generatedProtocolBuffer() {
        const extensions = [".py", ".java", ".h", ".cc", ".cpp", ".m", ".rb", ".php"];
        if (!extensions.includes(this.extname)) {
          return false;
        }
        if (this.lines.length <= 1) {
          return false;
        }
        return this.lines.slice(0, 3).some(line => line.includes("Generated by the protocol buffer compiler.  DO NOT EDIT!"));
      }
      generatedJavascriptProtocolBuffer() {
        if (this.extname !== ".js") {
          return false;
        }
        if (this.lines.length <= 6) {
          return false;
        }
        return (this.lines[5] || "").includes("GENERATED CODE -- DO NOT EDIT!");
      }
      generatedTypescriptProtocolBuffer() {
        if (this.extname !== ".ts") {
          return false;
        }
        if (this.lines.length <= 4) {
          return false;
        }
        return (this.lines[0] || "").includes("Code generated by protoc-gen-ts_proto. DO NOT EDIT.");
      }
      generatedApacheThrift() {
        const extensions = [".rb", ".py", ".go", ".js", ".m", ".java", ".h", ".cc", ".cpp", ".php"];
        if (!extensions.includes(this.extname)) {
          return false;
        }
        return this.lines.slice(0, 6).some(line => line.includes("Autogenerated by Thrift Compiler"));
      }
      generatedJniHeader() {
        if (this.extname !== ".h") {
          return false;
        }
        if (this.lines.length <= 2) {
          return false;
        }
        return (this.lines[0] || "").includes("/* DO NOT EDIT THIS FILE - it is machine generated */") && (this.lines[1] || "").includes("#include <jni.h>");
      }
      vcrCassette() {
        if (this.extname !== ".yml") {
          return false;
        }
        if (this.lines.length <= 2) {
          return false;
        }
        return (this.lines[this.lines.length - 2] || "").includes("recorded_with: VCR");
      }
      generatedAntlr() {
        if (this.extname !== ".g") {
          return false;
        }
        if (this.lines.length <= 2) {
          return false;
        }
        return (this.lines[1] || "").includes("generated by Xtest");
      }
      compiledCythonFile() {
        if (![".c", ".cpp"].includes(this.extname)) {
          return false;
        }
        if (this.lines.length <= 1) {
          return false;
        }
        return (this.lines[0] || "").includes("Generated by Cython");
      }
      generatedModule() {
        if (this.extname !== ".mod") {
          return false;
        }
        if (this.lines.length <= 1) {
          return false;
        }
        const firstLine = this.lines[0] || "";
        return firstLine.includes("PCBNEW-LibModule-V") || firstLine.includes("GFORTRAN module version '");
      }
      generatedUnity3dMeta() {
        if (this.extname !== ".meta") {
          return false;
        }
        if (this.lines.length <= 1) {
          return false;
        }
        return (this.lines[0] || "").includes("fileFormatVersion: ");
      }
      generatedRacc() {
        if (this.extname !== ".rb") {
          return false;
        }
        if (this.lines.length <= 2) {
          return false;
        }
        return (this.lines[2] || "").startsWith("# This file is automatically generated by Racc");
      }
      generatedJflex() {
        if (this.extname !== ".java") {
          return false;
        }
        if (this.lines.length <= 1) {
          return false;
        }
        return (this.lines[0] || "").startsWith("/* The following code was generated by JFlex ");
      }
      generatedGrammarkit() {
        if (this.extname !== ".java") {
          return false;
        }
        if (this.lines.length <= 1) {
          return false;
        }
        return (this.lines[0] || "").startsWith("// This is a generated file. Not intended for manual editing.");
      }
      generatedRoxygen2() {
        if (this.extname !== ".rd") {
          return false;
        }
        if (this.lines.length <= 1) {
          return false;
        }
        return (this.lines[0] || "").includes("% Generated by roxygen2: do not edit by hand");
      }
      generatedHtml() {
        if (![".html", ".htm", ".xhtml"].includes(this.extname)) {
          return false;
        }
        if (this.lines.length <= 1) {
          return false;
        }
        if (this.lines.slice(0, 2).some(line => /<!-- Generated by pkgdown: do not edit by hand -->/.test(line))) {
          return true;
        }
        if (this.lines.length > 2 && (this.lines[2] || "").startsWith("<!-- This is an automatically generated file.")) {
          return true;
        }
        if (this.lines.slice(0, 31).some(line => /<!--\s+Generated by Doxygen\s+[.0-9]+\s*-->/i.test(line))) {
          return true;
        }
        const headerText = this.lines.slice(0, 31).join(" ");
        const metaMatches = headerText.match(/<meta(\s+[^>]+)>/gi);
        if (!metaMatches) {
          return false;
        }
        for (const match2 of metaMatches) {
          const attrs = this.extractHtmlMeta(match2);
          if (attrs.name?.toLowerCase() === "generator" && (attrs.content || attrs.value)) {
            const cv = attrs.content || attrs.value || "";
            if (/^(org\s+mode|j?latex2html|groff|makeinfo|texi2html|ronn)\b/i.test(cv)) {
              return true;
            }
          }
        }
        return false;
      }
      extractHtmlMeta(metaTag) {
        const attrs = {};
        const attrRegex = /(?<=^|\s)(name|content|value)\s*=\s*("[^"]+"|'[^']+'|[^\s"']+)/gi;
        const matches = metaTag.matchAll(attrRegex);
        for (const match2 of matches) {
          const key = match2[1].toLowerCase();
          let val = match2[2];
          if (val.startsWith('"') && val.endsWith('"') || val.startsWith("'") && val.endsWith("'")) {
            val = val.slice(1, -1);
          }
          attrs[key] = val;
        }
        return attrs;
      }
      generatedJison() {
        if (this.extname !== ".js") {
          return false;
        }
        if (this.lines.length <= 1) {
          return false;
        }
        const firstLine = this.lines[0] || "";
        return firstLine.startsWith("/* parser generated by jison ") || firstLine.startsWith("/* generated by jison-lex ");
      }
      generatedGrpcCpp() {
        if (![".cpp", ".hpp", ".h", ".cc"].includes(this.extname)) {
          return false;
        }
        if (this.lines.length <= 1) {
          return false;
        }
        return (this.lines[0] || "").startsWith("// Generated by the gRPC");
      }
      generatedDart() {
        if (this.extname !== ".dart") {
          return false;
        }
        if (this.lines.length <= 1) {
          return false;
        }
        return this.lines.slice(0, 3).some(line => /generated code\W{2,3}do not modify/i.test(line));
      }
      generatedPerlPpportHeader() {
        if (!/ppport\.h$/.test(this.name)) {
          return false;
        }
        if (this.lines.length <= 10) {
          return false;
        }
        return (this.lines[8] || "").includes("Automatically created by Devel::PPPort");
      }
      generatedGamemakerstudio() {
        if (![".yy", ".yyp"].includes(this.extname)) {
          return false;
        }
        if (this.lines.length <= 3) {
          return false;
        }
        const headerText = this.lines.slice(0, 3).join("");
        return /^\s*[{[]/.test(headerText) || /^\d\.\d\.\d.+\|\{/.test(this.lines[0] || "");
      }
      generatedGimp() {
        if (![".c", ".h"].includes(this.extname)) {
          return false;
        }
        if (this.lines.length === 0) {
          return false;
        }
        const firstLine = this.lines[0] || "";
        return /^\/\* GIMP [a-zA-Z0-9- ]+ C-Source image dump \(.+?\.c\) \*\//.test(firstLine) || /^\/\* {2}GIMP header image file format \([a-zA-Z0-9- ]+\): .+?\.h {2}\*\//.test(firstLine);
      }
      generatedVisualstudio6() {
        if (this.extname !== ".dsp") {
          return false;
        }
        return this.lines.slice(0, 3).some(line => line.includes("# Microsoft Developer Studio Generated Build File"));
      }
      generatedHaxe() {
        const extensions = [".js", ".py", ".lua", ".cpp", ".h", ".java", ".cs", ".php"];
        if (!extensions.includes(this.extname)) {
          return false;
        }
        return this.lines.slice(0, 3).some(line => line.includes("Generated by Haxe"));
      }
      generatedJooq() {
        if (this.extname !== ".java") {
          return false;
        }
        return this.lines.slice(0, 2).some(line => line.includes("This file is generated by jOOQ."));
      }
      generatedSorbetRbi() {
        if (this.extname !== ".rbi") {
          return false;
        }
        if (this.lines.length < 5) {
          return false;
        }
        return /^# typed:/.test(this.lines[0] || "") && (this.lines[2] || "").includes("DO NOT EDIT MANUALLY") && /^# Please (run|instead update this file by running) `bin\/tapioca/.test(this.lines[4] || "");
      }
      generatedMysqlViewDefinitionFormat() {
        if (this.extname !== ".frm") {
          return false;
        }
        return (this.lines[0] || "").includes("TYPE=VIEW");
      }
    };
  }
});
function pinnedEntriesFor(policy) {
  const repoConfigEntries = policy === "allow-hooks" ? REPO_CONFIG_EXECUTION_GUARD_ENTRIES.filter(([key]) => key !== "core.hooksPath") : REPO_CONFIG_EXECUTION_GUARD_ENTRIES;
  return [...BARE_REPO_GUARD_ENTRIES, ...repoConfigEntries];
}
function readGitConfigCount(env) {
  const raw = env.GIT_CONFIG_COUNT;
  if (raw === void 0 || raw === "") {
    return 0;
  }
  const parsed = Number.parseInt(String(raw), 10);
  if (!Number.isFinite(parsed) || parsed < 0) {
    return 0;
  }
  return parsed;
}
function applyPinnedGitConfig(env, pinnedEntries) {
  const count2 = readGitConfigCount(env);
  const result = {
    ...env
  };
  const foundKeys = new Set();
  for (let index = 0; index < count2; index++) {
    const existingKey = result[`GIT_CONFIG_KEY_${index}`];
    for (const [pinnedKey, pinnedValue] of pinnedEntries) {
      if (existingKey === pinnedKey) {
        result[`GIT_CONFIG_VALUE_${index}`] = pinnedValue;
        foundKeys.add(pinnedKey);
      }
    }
  }
  let nextIndex = count2;
  for (const [pinnedKey, pinnedValue] of pinnedEntries) {
    if (foundKeys.has(pinnedKey)) {
      continue;
    }
    result[`GIT_CONFIG_KEY_${nextIndex}`] = pinnedKey;
    result[`GIT_CONFIG_VALUE_${nextIndex}`] = pinnedValue;
    nextIndex++;
  }
  if (nextIndex !== count2) {
    result.GIT_CONFIG_COUNT = String(nextIndex);
  }
  return result;
}
function createGitProcessEnv(options2) {
  const merged = {
    ...process.env,
    ...options2.spawnerEnv,
    LC_ALL: "en_US.UTF-8",
    LANG: "en_US.UTF-8",
    GIT_PAGER: "cat",
    ...options2.optionsEnv
  };
  if (options2.command !== void 0) {
    merged.VSCODE_GIT_COMMAND = options2.command;
  } else {
    delete merged.VSCODE_GIT_COMMAND;
  }
  return applyPinnedGitConfig(merged, pinnedEntriesFor(options2.repoConfigExecution ?? "block"));
}
var import_node_os4, BARE_REPO_GUARD_ENTRIES, REPO_CONFIG_EXECUTION_GUARD_ENTRIES;
var init_process_env = __esm({
  "../git-core/dist/process-env.js"() {
    "use strict";

    import_node_os4 = require("node:os");
    BARE_REPO_GUARD_ENTRIES = [["safe.bareRepository", "explicit"]];
    REPO_CONFIG_EXECUTION_GUARD_ENTRIES = [["core.fsmonitor", "false"], ["core.hooksPath", import_node_os4.devNull], ["core.attributesFile", import_node_os4.devNull]];
  }
});
function gitSubcommandIndex(args) {
  for (let index = 0; index < args.length; index++) {
    const arg = args[index];
    if (GIT_GLOBAL_OPTIONS_WITH_VALUE.has(arg)) {
      index++;
      continue;
    }
    if (arg.startsWith("-")) {
      continue;
    }
    return index;
  }
  return -1;
}
function gitSubcommand(args) {
  const index = gitSubcommandIndex(args);
  return index === -1 ? void 0 : args[index];
}
function hardenDiffArgs(args) {
  const subcommandIndex = gitSubcommandIndex(args);
  if (subcommandIndex === -1 || !DIFF_DRIVER_SUBCOMMANDS.has(args[subcommandIndex])) {
    return args.slice();
  }
  const hardened = [...args.slice(0, subcommandIndex + 1), "--no-ext-diff", "--no-textconv"];
  for (let index = subcommandIndex + 1; index < args.length; index++) {
    const arg = args[index];
    if (arg !== "--ext-diff" && arg !== "--no-ext-diff" && arg !== "--textconv" && arg !== "--no-textconv") {
      hardened.push(arg);
    }
  }
  return hardened;
}
function withGitEnv(args, env) {
  return createGitProcessEnv({
    command: gitSubcommand(args),
    optionsEnv: env
  });
}
async function gitExecFile(file, args, options2) {
  const {
    env,
    encoding = "utf8",
    ...rest
  } = options2 ?? {};
  const hardenedArgs = hardenDiffArgs(args);
  const result = await execFileAsync(file, hardenedArgs, {
    ...rest,
    encoding,
    env: withGitEnv(hardenedArgs, env)
  });
  return {
    stdout: String(result.stdout),
    stderr: String(result.stderr)
  };
}
function gitSpawn(file, args, options2) {
  const {
    env,
    ...rest
  } = options2 ?? {};
  const hardenedArgs = hardenDiffArgs(args);
  return (0, import_node_child_process3.spawn)(file, hardenedArgs, {
    ...rest,
    env: withGitEnv(hardenedArgs, env)
  });
}
var import_node_child_process3, import_node_util2, execFileAsync, GIT_GLOBAL_OPTIONS_WITH_VALUE, DIFF_DRIVER_SUBCOMMANDS;
var init_git_exec = __esm({
  "../git-core/dist/git-exec.js"() {
    "use strict";

    import_node_child_process3 = require("node:child_process");
    import_node_util2 = require("node:util");
    init_process_env();
    execFileAsync = (0, import_node_util2.promisify)(import_node_child_process3.execFile);
    GIT_GLOBAL_OPTIONS_WITH_VALUE = new Set(["-c", "-C", "--git-dir", "--work-tree", "--namespace", "--super-prefix", "--config-env", "--attr-source"]);
    DIFF_DRIVER_SUBCOMMANDS = new Set(["diff", "show", "blame", "log", "whatchanged"]);
  }
});
var init_dist11 = __esm({
  "../git-core/dist/index.js"() {
    "use strict";

    init_generated_file_detection();
    init_git_exec();
    init_util3();
  }
});
var __addDisposableResource8, __disposeResources8, LocalGitExecutor;
var init_local_git_executor = __esm({
  "../agent-host/dist/exec/git/local-git-executor.js"() {
    "use strict";

    init_dist();
    init_dist11();
    __addDisposableResource8 = function (env, value, async) {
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
    __disposeResources8 = (function (SuppressedError2) {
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
    LocalGitExecutor = class {
      async exec(ctx, cwd, args, options2) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource8(env_1, createSpan(ctx.withName("LocalGitExecutor.exec"), {
            attributes: {
              "git.cwd": cwd,
              "git.args": args,
              "git.caller": options2?.caller
            }
          }), false);
          const {
            stdout,
            stderr
          } = await gitExecFile("git", args, {
            cwd,
            timeout: options2?.timeout
          });
          return {
            exitCode: 0,
            stdout: stdout.toString(),
            stderr: stderr.toString()
          };
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources8(env_1);
        }
      }
    };
  }
});
var init_git = __esm({
  "../agent-host/dist/exec/git/index.js"() {
    "use strict";

    init_local_git_executor();
  }
});
var NOOP_DISPOSABLE, NoopHostMcpProvider;
var init_mcp3 = __esm({
  "../agent-host/dist/exec/mcp/index.js"() {
    "use strict";

    NOOP_DISPOSABLE = {
      dispose: () => {}
    };
    NoopHostMcpProvider = class {
      async getClients(_ctx) {
        return {};
      }
      async getClient(_ctx, _name) {
        return void 0;
      }
      async getInstructions(_ctx) {
        return [];
      }
      async getTools(_ctx) {
        return [];
      }
      async getToolsForServers(_ctx, _serverIdentifiers) {
        return [];
      }
      async getToolSet(_ctx) {
        return {
          execute: async name17 => {
            throw new Error(`MCP tool ${name17} is unavailable: this host has no MCP provider configured`);
          }
        };
      }
      onDidChange(_listener) {
        return NOOP_DISPOSABLE;
      }
      dispose() {}
    };
  }
});
function displayInfoForReason(reason, context2) {
  if (reason.startsWith("private-inference-")) {
    return {
      title: "Private inference can't run this turn",
      detail: detailForReason(reason, context2)
    };
  }
  return {
    title: "Local loop can't run this turn",
    detail: `${detailForReason(reason, context2)} Disable agent_host_local_loop to run on the backend loop.`
  };
}
function quotedModel(context2) {
  return context2.modelId === void 0 ? "" : ` "${context2.modelId}"`;
}
function continuationLabel(actionCase) {
  switch (actionCase) {
    case "backgroundTaskCompletionAction":
      return "Background wakeups";
    case "resumeAction":
      return "Resumes";
    case "summarizeAction":
      return "Summaries";
    case "goalContinuationAction":
      return "Goal continuations";
    case "asyncAskQuestionCompletionAction":
      return "Question answers";
    case "shellCommandAction":
      return "Shell commands";
    default:
      return void 0;
  }
}