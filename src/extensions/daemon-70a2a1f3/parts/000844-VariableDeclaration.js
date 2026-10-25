var init_cursor_marketplace = __esm({
  "../cursor-plugins/dist/cursor-marketplace.js"() {
    "use strict";

    init_index_min();
  }
});
var init_github_plugins_store = __esm({
  "../cursor-plugins/dist/github-plugins-store.js"() {
    "use strict";
  }
});
var init_local_marketplace_store = __esm({
  "../cursor-plugins/dist/local-marketplace-store.js"() {
    "use strict";
  }
});
var init_cloud_manifest = __esm({
  "../cursor-plugins/dist/cloud-manifest.js"() {
    "use strict";
  }
});
function gitNonInteractiveLeadingArgs() {
  const args = ["-c", "credential.interactive=false", "-c", "core.fsmonitor=false"];
  if (process.platform === "win32") {
    args.push("-c", "core.longpaths=true");
  }
  return args;
}
function gitNonInteractiveExecOptions(extra) {
  const env = {
    ...process.env,
    GIT_TERMINAL_PROMPT: "0",
    GIT_ASKPASS: void 0,
    VSCODE_GIT_ASKPASS_NODE: void 0,
    VSCODE_GIT_ASKPASS_MAIN: void 0,
    VSCODE_GIT_ASKPASS_EXTRA_ARGS: void 0,
    GCM_INTERACTIVE: "Never"
  };
  env.GIT_CONFIG_NOSYSTEM = void 0;
  if (extra?.sshBatchMode === true) {
    const baseSshCommand = process.env.GIT_SSH_COMMAND?.trim() || "ssh";
    env.GIT_SSH_COMMAND = `${baseSshCommand} -oBatchMode=yes`;
  }
  if (extra?.extraGitConfig !== void 0) {
    const entries = Object.entries(extra.extraGitConfig).flatMap(([key, value]) => Array.isArray(value) ? value.map(v2 => [key, v2]) : [[key, value]]);
    env.GIT_CONFIG_COUNT = String(entries.length);
    for (const [index, [key, value]] of entries.entries()) {
      env[`GIT_CONFIG_KEY_${index}`] = key;
      env[`GIT_CONFIG_VALUE_${index}`] = value;
    }
  }
  return {
    cwd: extra?.cwd,
    env
  };
}
function resolveExtraGitConfig(provider) {
  return typeof provider === "function" ? provider() : provider;
}
async function execGitNonInteractive(args, options2) {
  const execOptions = gitNonInteractiveExecOptions({
    cwd: options2?.cwd,
    sshBatchMode: options2?.sshBatchMode,
    extraGitConfig: options2?.extraGitConfig
  });
  return gitExecFile("git", [...gitNonInteractiveLeadingArgs(), ...args], {
    ...execOptions,
    ...(options2?.timeoutMs !== void 0 && {
      timeout: options2.timeoutMs,
      killSignal: "SIGTERM"
    })
  });
}
var init_git_subprocess_env = __esm({
  "../cursor-plugins/dist/git-subprocess-env.js"() {
    "use strict";

    init_dist11();
  }
});
function parseResolvedCommitSha(stdout) {
  if (stdout === void 0 || stdout === "") {
    return void 0;
  }
  const shaLines = stdout.split(/\r?\n/).map(line => {
    const [sha, refName] = line.split("	");
    if (!sha || !refName || !/^[0-9a-f]{40}$/i.test(sha)) {
      return void 0;
    }
    return {
      sha,
      refName
    };
  }).filter(line => line !== void 0);
  if (shaLines.length === 0) {
    return void 0;
  }
  return shaLines.find(line => line.refName.endsWith("^{}"))?.sha ?? shaLines[0].sha;
}
async function resolveExactRemoteNamedHexRef(gitUrl, ref, options2) {
  const {
    stdout
  } = await execGitNonInteractive(["ls-remote", gitUrl, `refs/heads/${ref}`, `refs/tags/${ref}`, `refs/tags/${ref}^{}`], {
    sshBatchMode: options2?.sshBatchMode,
    extraGitConfig: options2?.extraGitConfig,
    timeoutMs: options2?.timeoutMs
  });
  return parseResolvedCommitSha(stdout)?.toLowerCase();
}
async function resolveGitRemoteRef(gitUrl, ref, options2) {
  const r = ref.trim();
  if (FULL_SHA_REGEX.test(r)) {
    return {
      fullSha: r.toLowerCase()
    };
  }
  if (SHA_REF_REGEX.test(r)) {
    try {
      const namedRefSha = await resolveExactRemoteNamedHexRef(gitUrl, r, options2);
      if (namedRefSha) {
        return {
          fullSha: namedRefSha
        };
      }
    } catch {}
    return {
      fullSha: r.toLowerCase()
    };
  }
  let stdout;
  try {
    if (r.toUpperCase() === "HEAD") {
      const result2 = await execGitNonInteractive(["ls-remote", "--symref", gitUrl, "HEAD"], {
        sshBatchMode: options2?.sshBatchMode,
        extraGitConfig: options2?.extraGitConfig,
        timeoutMs: options2?.timeoutMs
      });
      const commitSha2 = parseResolvedCommitSha(result2.stdout);
      if (!commitSha2) {
        throw new Error(`git ls-remote did not return a resolvable commit for HEAD (${gitUrl})`);
      }
      return {
        fullSha: commitSha2.toLowerCase(),
        headSymrefStdout: result2.stdout
      };
    }
    const result = await execGitNonInteractive(["ls-remote", gitUrl, r], {
      sshBatchMode: options2?.sshBatchMode,
      extraGitConfig: options2?.extraGitConfig,
      timeoutMs: options2?.timeoutMs
    });
    stdout = result.stdout;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    const wrappedError = new Error(`Failed to resolve git ref "${r}" for ${gitUrl}: ${message}`);
    wrappedError.cause = err;
    throw wrappedError;
  }
  const commitSha = parseResolvedCommitSha(stdout);
  if (!commitSha) {
    throw new Error(`git ls-remote did not return a resolvable commit for ref "${r}" (${gitUrl})`);
  }
  return {
    fullSha: commitSha.toLowerCase()
  };
}
var SHA_REF_REGEX, FULL_SHA_REGEX;
var init_git_remote_ref_resolve = __esm({
  "../cursor-plugins/dist/git-remote-ref-resolve.js"() {
    "use strict";

    init_git_subprocess_env();
    SHA_REF_REGEX = /^[0-9a-f]{7,40}$/i;
    FULL_SHA_REGEX = /^[0-9a-f]{40}$/i;
  }
});
function parseGitVersion(stdout) {
  const match2 = /git version (\d+)\.(\d+)/.exec(stdout);
  if (!match2) {
    return null;
  }
  return {
    major: Number(match2[1]),
    minor: Number(match2[2])
  };
}
function isSparseCloneSupported() {
  if (process.env[DISABLE_SPARSE_PLUGIN_CLONES_ENV]) {
    return Promise.resolve(false);
  }
  sparseSupportPromise ??= (async () => {
    try {
      const {
        stdout
      } = await execGitNonInteractive(["--version"]);
      const version4 = parseGitVersion(stdout);
      if (version4 === null) {
        return false;
      }
      return version4.major > MIN_SPARSE_GIT.major || version4.major === MIN_SPARSE_GIT.major && version4.minor >= MIN_SPARSE_GIT.minor;
    } catch {
      return false;
    }
  })();
  return sparseSupportPromise;
}
function normalizeSparseCheckoutDir(dir) {
  let normalized = dir.trim().replaceAll("\\", "/");
  while (normalized.startsWith("./")) {
    normalized = normalized.slice(2);
  }
  normalized = normalized.replace(/\/+$/, "");
  if (normalized === "" || normalized === ".") {
    return null;
  }
  if (normalized.startsWith("/") || /^[a-zA-Z]:/.test(normalized)) {
    return null;
  }
  const segments = normalized.split("/");
  if (segments.some(s3 => s3 === "" || s3 === "." || s3 === "..")) {
    return null;
  }
  return normalized;
}
function materializeSpecForGitPaths(gitPaths) {
  const dirs = [];
  for (const gitPath of gitPaths) {
    const normalized = normalizeSparseCheckoutDir(gitPath);
    if (normalized === null) {
      return "all";
    }
    dirs.push(normalized);
  }
  return dirs;
}
function sparseDirsForInitialCheckout(dirs) {
  return [...new Set([...ALWAYS_SPARSE_DIRS, ...dirs])];
}
async function resolveSparseClonePlan(requested, sparsePluginClones) {
  const materialize2 = requested === "all" ? "all" : materializeSpecForGitPaths(requested);
  const sparse = sparsePluginClones && materialize2 !== "all" && (await isSparseCloneSupported());
  return {
    materialize: materialize2,
    sparse,
    sparseDirs: sparse ? sparseDirsForInitialCheckout(materialize2) : []
  };
}
function serverIgnoredFilter(stderr) {
  return stderr.toLowerCase().includes("filtering not recognized by server");
}
async function setSparseCheckoutDirs(repoDir, dirs, execOpts) {
  await execGitNonInteractive(["sparse-checkout", "set", "--cone", "--", ...dirs], {
    ...execOpts,
    cwd: repoDir
  });
}
async function isSparseCheckoutRepo(repoDir) {
  try {
    await (0, import_promises17.access)((0, import_node_path37.join)(repoDir, ".git", "info", "sparse-checkout"));
  } catch {
    return false;
  }
  try {
    const {
      stdout
    } = await execGitNonInteractive(["config", "--bool", "--get", "core.sparseCheckout"], {
      cwd: repoDir
    });
    return stdout.trim() === "true";
  } catch {
    return false;
  }
}
async function materializeSparseDirs(repoDir, spec, execOpts) {
  if (spec !== "all" && spec.length === 0) {
    return;
  }
  if (!(await isSparseCheckoutRepo(repoDir))) {
    return;
  }
  const gitOpts = {
    ...execOpts,
    cwd: repoDir,
    sshBatchMode: true
  };
  if (spec === "all") {
    await execGitNonInteractive(["sparse-checkout", "disable"], gitOpts);
    return;
  }
  const dirs = materializeSpecForGitPaths(spec);
  if (dirs === "all") {
    await execGitNonInteractive(["sparse-checkout", "disable"], gitOpts);
    return;
  }
  await execGitNonInteractive(["sparse-checkout", "add", "--", ...dirs], gitOpts);
}
var import_promises17, import_node_path37, DISABLE_SPARSE_PLUGIN_CLONES_ENV, ALWAYS_SPARSE_DIRS, MIN_SPARSE_GIT, sparseSupportPromise;
var init_git_sparse_clone = __esm({
  "../cursor-plugins/dist/git-sparse-clone.js"() {
    "use strict";

    import_promises17 = require("node:fs/promises");
    import_node_path37 = require("node:path");
    init_git_subprocess_env();
    init_manifest_parser();
    DISABLE_SPARSE_PLUGIN_CLONES_ENV = "CURSOR_DISABLE_SPARSE_PLUGIN_CLONES";
    ALWAYS_SPARSE_DIRS = MARKETPLACE_MANIFEST_PATHS.map(p2 => p2.split("/")[0]);
    MIN_SPARSE_GIT = {
      major: 2,
      minor: 28
    };
  }
});
function detectNonGitHubProvider(host) {
  const lowerHost = host.toLowerCase();
  if (isGitLabHost(host)) {
    return "GitLab";
  }
  if (lowerHost.includes("bitbucket")) {
    return "Bitbucket";
  }
  if (lowerHost.includes("gitea") || lowerHost.includes("codeberg")) {
    return "Gitea/Codeberg";
  }
  if (lowerHost.includes("azure") && lowerHost.includes("dev")) {
    return "Azure DevOps";
  }
  return null;
}
function getProvider(host) {
  if (isGitHubDotComHost(host)) {
    return "github";
  }
  if (isGitLabHost(host)) {
    return "gitlab";
  }
  if (isBitbucketCloudHost(host)) {
    return "bitbucket";
  }
  if (isAzureDevopsServicesHost(host)) {
    return "azure_devops";
  }
  return "generic";
}
function parseGitUrl2(gitUrl) {
  let url2;
  try {
    const normalized = gitUrl.startsWith("git@") ? `ssh://${gitUrl.replace(":", "/")}` : gitUrl;
    url2 = new URL(normalized.includes("://") ? normalized : `https://${normalized}`);
  } catch {
    return null;
  }
  const host = url2.hostname;
  let pathSegments = url2.pathname.split("/").filter(Boolean);
  if (isOriginGitHost(host) && pathSegments[0]?.toLowerCase() === "git") {
    pathSegments = pathSegments.slice(1);
  }
  if (pathSegments.length >= 3 && pathSegments[0].toLowerCase() === "scm") {
    pathSegments = pathSegments.slice(1);
  }
  const repositoryPath = parseGitHubRepositoryPathSegments(pathSegments);
  if (repositoryPath === void 0) {
    return null;
  }
  return {
    provider: getProvider(host),
    owner: repositoryPath.owner,
    repo: repositoryPath.repo,
    host
  };
}
function hasBitbucketServerScmPrefix(input) {
  const url2 = normalizeToUrl(input);
  if (url2 === null) {
    return false;
  }
  const segments = url2.pathname.split("/").filter(Boolean);
  return segments.length >= 3 && segments[0].toLowerCase() === "scm";
}
function normalizeToUrl(gitUrl) {
  try {
    const normalized = gitUrl.startsWith("git@") ? `ssh://${gitUrl.replace(":", "/")}` : gitUrl;
    return new URL(normalized.includes("://") ? normalized : `https://${normalized}`);
  } catch {
    return null;
  }
}
function bitbucketPathSegments(url2) {
  const segments = url2.pathname.split("/");
  if (segments[0] === "") {
    segments.shift();
  }
  if (segments[segments.length - 1] === "") {
    segments.pop();
  }
  return segments;
}
function parseBitbucketRepositoryUrl(input) {
  const url2 = normalizeToUrl(input.trim());
  if (url2 === null || !isBitbucketCloudHost(url2.hostname)) {
    return void 0;
  }
  return parseBitbucketRepositoryPathSegments(bitbucketPathSegments(url2));
}
function parseAndValidateScmUrl(input) {
  const trimmed = input.trim();
  if (trimmed === "") {
    return {
      error: "URL cannot be empty"
    };
  }
  const parsed = parseGitUrl2(trimmed);
  if (parsed === null) {
    return {
      error: "Invalid URL format. Expected: github.com/owner/repo or gitlab.com/namespace/repo"
    };
  }
  if (isGitLabHost(parsed.host)) {
    const url2 = normalizeToUrl(trimmed);
    const repositoryPath = url2 === null ? void 0 : parseGitLabRepositoryPathSegments(url2.pathname.split("/").filter(Boolean));
    if (url2 === null || repositoryPath === void 0) {
      return {
        error: "Invalid GitLab repository URL format. Expected: https://gitlab.com/namespace/repo"
      };
    }
    const host = url2.host.replace(/^www\./i, "");
    return {
      url: `https://${host}/${repositoryPath.repositorySegments.join("/")}`,
      owner: repositoryPath.repositorySegments[0],
      repo: repositoryPath.repositorySegments[repositoryPath.repositorySegments.length - 1],
      host,
      provider: "gitlab"
    };
  }
  if (parsed.provider === "bitbucket") {
    const repositoryPath = parseBitbucketRepositoryUrl(trimmed);
    if (repositoryPath === void 0) {
      return {
        error: "Invalid Bitbucket repository URL format. Expected: https://bitbucket.org/{workspace}/{repo}"
      };
    }
    const host = parsed.host.replace(/^www\./i, "");
    return {
      url: `https://${host}/${repositoryPath.workspace}/${repositoryPath.repo}`,
      owner: repositoryPath.workspace,
      repo: repositoryPath.repo,
      host,
      provider: "bitbucket"
    };
  }
  if (parsed.provider === "azure_devops") {
    const url2 = normalizeToUrl(trimmed);
    const repositoryPath = url2 === null ? void 0 : parseAzureDevopsRepositoryPathSegments(url2.pathname.split("/").filter(Boolean));
    if (url2 === null || repositoryPath === void 0) {
      return {
        error: "Invalid Azure DevOps repository URL format. Expected: https://dev.azure.com/{organization}/{project}/_git/{repo}"
      };
    }
    const host = parsed.host.replace(/^www\./i, "");
    return {
      url: `https://${host}/${repositoryPath.organization}/${repositoryPath.project}/_git/${repositoryPath.repo}`,
      owner: repositoryPath.organization,
      repo: repositoryPath.repo,
      host,
      provider: "azure_devops",
      project: repositoryPath.project
    };
  }
  if (isGitHubCompatibleHost(parsed)) {
    const host = canonicalRepoHost(parsed.host.replace(/^www\./i, ""));
    const pathPrefix = hasBitbucketServerScmPrefix(trimmed) ? "scm/" : "";
    return {
      url: `https://${host}/${pathPrefix}${parsed.owner}/${parsed.repo}`,
      owner: parsed.owner,
      repo: parsed.repo,
      host,
      provider: "github"
    };
  }
  const nonGitHubProvider = detectNonGitHubProvider(parsed.host);
  return {
    error: `Only GitHub, GitLab, Bitbucket, and Azure DevOps URLs are currently supported.${nonGitHubProvider !== null ? ` ${nonGitHubProvider} is not supported yet.` : ""}`
  };
}
function isGitHubCompatibleHost(parsed) {
  switch (parsed.provider) {
    case "github":
      return true;
    case "generic":
      if (isOriginGitHost(parsed.host)) {
        return false;
      }
      return detectNonGitHubProvider(parsed.host) === null;
    case "gitlab":
    case "bitbucket":
    case "azure_devops":
      return false;
    default:
      {
        const _exhaustive = parsed.provider;
        return false;
      }
  }
}
function toScmSshUrl(gitUrl) {
  const scm = parseAndValidateScmUrl(gitUrl);
  if ("error" in scm) {
    return null;
  }
  switch (scm.provider) {
    case "github":
      return `git@${scm.host}:${scm.owner}/${scm.repo}.git`;
    case "gitlab":
      return gitlabScmToSshUrl(scm);
    case "bitbucket":
    case "azure_devops":
      return null;
    default:
      {
        const _exhaustive = scm.provider;
        return null;
      }
  }
}
function gitlabScmToSshUrl(scm) {
  let pathname;
  try {
    pathname = new URL(scm.url).pathname.replace(/^\//, "").replace(/\.git$/i, "");
  } catch {
    return null;
  }
  if (pathname.length === 0) {
    return null;
  }
  const hostWithoutPort = scm.host.replace(/:\d+$/, "");
  return `git@${hostWithoutPort}:${pathname}.git`;
}
function canonicalRepoHost(host) {
  if (isGitHubDotComHost(host)) {
    return "github.com";
  }
  return host;
}
var init_git_url_parsing = __esm({
  "../cursor-plugins/dist/git-url-parsing.js"() {
    "use strict";

    init_dist3();
  }
});
var init_inline_plugin_synthesizer = __esm({
  "../cursor-plugins/dist/inline-plugin-synthesizer.js"() {
    "use strict";
  }
});
function validateAndResolveSubpath(baseDir, subPath) {
  const resolvedBase = (0, import_node_path38.resolve)(baseDir);
  const resolved = (0, import_node_path38.resolve)(baseDir, subPath);
  const rel = (0, import_node_path38.relative)(resolvedBase, resolved);
  if (rel.startsWith("..") || (0, import_node_path38.isAbsolute)(rel)) {
    throw new Error(`Invalid subPath: path traversal not allowed (${JSON.stringify(subPath)})`);
  }
  return resolved;
}
var import_node_path38;
var init_validate_subpath = __esm({
  "../cursor-plugins/dist/validate-subpath.js"() {
    "use strict";

    import_node_path38 = require("node:path");
  }
});
function sanitize(value) {
  const sanitized = sanitizeFilename(value).replace(/[. ]+$/g, "");
  if (sanitized === "" || sanitized === "." || sanitized === "..") {
    return "_";
  }
  if (WINDOWS_RESERVED_PATH_NAMES.has(sanitized.toLowerCase())) {
    return `_${sanitized}`;
  }
  return sanitized;
}
function classifyCloneError(error3) {
  const msg = String(error3).toLowerCase().replaceAll("\\", "/");
  if (USER_GIT_ACCESS_PATTERNS.some(p2 => msg.includes(p2))) {
    return "user_git_access";
  }
  if (LOCAL_CACHE_PATTERNS.every(p2 => msg.includes(p2))) {
    return "local_cache_race";
  }
  if (STALE_PINNED_REF_PATTERNS.some(p2 => msg.includes(p2))) {
    return "stale_pinned_ref";
  }
  return "infrastructure";
}
function isKilledSubprocessError(error3) {
  if (typeof error3 !== "object" || error3 === null) {
    return false;
  }
  if (error3.killed === true) {
    return true;
  }
  return isKilledSubprocessError(error3.cause);
}
function cloneErrorTag(error3) {
  return isKilledSubprocessError(error3) ? "killed_by_budget" : classifyCloneError(error3);
}
function getCanonicalMarketplacePathSegments(gitUrl) {
  const scm = parseAndValidateScmUrl(gitUrl);
  if (!("error" in scm) && scm.provider === "gitlab") {
    let pathname;
    try {
      pathname = new URL(scm.url).pathname.replace(/^\//, "");
    } catch {
      throw new Error(`Invalid git URL: ${gitUrl}`);
    }
    const pathSegments = pathname.split("/").filter(Boolean).map(segment => segment.toLowerCase());
    if (pathSegments.length < 2) {
      throw new Error(`Invalid git URL: ${gitUrl}`);
    }
    return {
      host: scm.host.toLowerCase(),
      pathSegments
    };
  }
  const parsed = parseGitUrl2(gitUrl);
  if (parsed === null) {
    throw new Error(`Invalid git URL: ${gitUrl}`);
  }
  return {
    host: canonicalRepoHost(parsed.host.replace(/^www\./i, "")).toLowerCase(),
    pathSegments: [parsed.owner.toLowerCase(), parsed.repo.toLowerCase()]
  };
}
function manifestCacheKey(clonePath, options2) {
  return JSON.stringify({
    clonePath,
    repoName: options2.repoName ?? null,
    fallbackId: options2.fallbackId ?? null
  });
}
async function readMarketplaceManifestFromDir(dir, options2 = {}) {
  for (const manifestRelPath of MARKETPLACE_MANIFEST_PATHS) {
    const manifestPath = (0, import_node_path39.join)(dir, manifestRelPath);
    let content;
    try {
      content = await (0, import_promises18.readFile)(manifestPath, "utf-8");
    } catch {
      continue;
    }
    const result = parseMarketplaceManifest(content, options2);
    if (result.success) {
      return result.data;
    }
  }
  return null;
}
function discoverPluginsFromManifest(manifest) {
  const plugins = [];
  const classified = parseAndClassifyManifestEntries(manifest.plugins, manifest.metadata?.pluginRoot);
  for (const c of classified) {
    const {
      name: name17,
      displayName,
      description: description3,
      version: version4
    } = c.entry;
    const common2 = {
      name: name17,
      displayName,
      description: description3,
      version: version4
    };
    switch (c.kind) {
      case "local":
        if (isPathSafe(c.localPath)) {
          plugins.push({
            ...common2,
            sourceType: "local",
            gitPath: c.localPath
          });
        }
        break;
      case "external-github":
        plugins.push({
          ...common2,
          sourceType: "github",
          gitUrl: c.externalUrl,
          gitRef: c.externalRef,
          sha: c.externalSha
        });
        break;
      case "external-url":
        plugins.push({
          ...common2,
          sourceType: "url",
          gitUrl: c.externalUrl,
          gitRef: c.externalRef,
          sha: c.externalSha
        });
        break;
      case "external-git-subdir":
        plugins.push({
          ...common2,
          sourceType: "git-subdir",
          gitUrl: c.externalUrl,
          gitRef: c.externalRef,
          sha: c.externalSha,
          subdirPath: c.subdirPath
        });
        break;
      case "unresolvable":
        break;
      default:
        {
          const _exhaustive = c;
          void _exhaustive;
        }
    }
  }
  return plugins;
}
var import_node_crypto15, import_promises18, import_node_path39, WINDOWS_RESERVED_PATH_NAMES, LS_REMOTE_TIMEOUT_MS, REMOTE_GIT_TIMEOUT_MS, LOCAL_GIT_TIMEOUT_MS, RECURSIVE_RM_OPTIONS, USER_GIT_ACCESS_PATTERNS, LOCAL_CACHE_PATTERNS, STALE_PINNED_REF_PATTERNS, _globalInFlight, MarketplaceCacheManager;