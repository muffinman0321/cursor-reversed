function getHardcodedNetworkPolicy() {
  if (HARDCODED_NETWORK_DENYLIST.length === 0) {
    return void 0;
  }
  return {
    version: 1,
    deny: [...HARDCODED_NETWORK_DENYLIST]
  };
}
function getEffectiveSandboxReadBoundary(requested, workspaceReadEnabled) {
  if (!workspaceReadEnabled) {
    return "system";
  }
  return requested ?? "system";
}
function getHardcodedSandboxPolicy(workspaceDir) {
  const networkPolicy = getHardcodedNetworkPolicy();
  const homeDir = import_node_os9.default.homedir();
  const additionalReadonlyPaths = [];
  for (const entry of HARDCODED_WRITE_PROTECTION_PATTERNS) {
    switch (entry.type) {
      case "workspace":
        break;
      case "git":
        break;
      case "worktree":
        break;
      case "absolute":
        {
          additionalReadonlyPaths.push(entry.pattern);
          break;
        }
      case "home":
        {
          if (homeDir.length > 0) {
            additionalReadonlyPaths.push((0, import_node_path20.join)(homeDir, entry.pattern));
          }
          break;
        }
      default:
        {
          const _exhaustive = entry.type;
          throw new Error(`Unknown entry type: ${_exhaustive}`);
        }
    }
  }
  return {
    type: "workspace_readwrite",
    additionalReadonlyPaths,
    writeProtectionMapping: getWorkspaceWriteProtectionMapping(workspaceDir),
    ...(networkPolicy && {
      networkPolicy
    }),
    networkPolicyStrict: true
  };
}
function getWorkspaceIgnore() {
  if (_workspaceIgnore === null) {
    _workspaceIgnore = (0, import_ignore.default)({
      ignoreCase: true
    });
    _workspaceIgnore.add(HARDCODED_WRITE_PROTECTION_PATTERNS.filter(e => e.type === "workspace").map(e => e.pattern));
  }
  return _workspaceIgnore;
}
function getGitIgnore() {
  if (_gitIgnore === null) {
    _gitIgnore = (0, import_ignore.default)({
      ignoreCase: true
    });
    _gitIgnore.add(HARDCODED_WRITE_PROTECTION_PATTERNS.filter(e => e.type === "git").map(e => e.pattern));
  }
  return _gitIgnore;
}
async function resolveWorktreeGitDirParent(workspaceDir) {
  try {
    const commonDir = await spawnPromise("git", ["rev-parse", "--git-common-dir"], {
      cwd: workspaceDir
    });
    return (0, import_node_path20.dirname)((0, import_node_path20.resolve)(workspaceDir, commonDir.trim()));
  } catch {
    return null;
  }
}
function getAbsoluteAndHomePaths() {
  if (_absoluteAndHomePaths !== null) return _absoluteAndHomePaths;
  const homeDir = import_node_os9.default.homedir();
  const paths = [];
  for (const entry of HARDCODED_WRITE_PROTECTION_PATTERNS) {
    switch (entry.type) {
      case "absolute":
        paths.push(entry.pattern);
        break;
      case "home":
        if (homeDir.length > 0) {
          paths.push((0, import_node_path20.join)(homeDir, entry.pattern));
        }
        break;
      default:
        break;
    }
  }
  _absoluteAndHomePaths = paths;
  return paths;
}
async function resolveGitContext(workspaceDir) {
  const cached2 = _gitContextCache.get(workspaceDir);
  if (cached2) return cached2;
  const dotGitStat = await (0, import_promises7.stat)((0, import_node_path20.join)(workspaceDir, ".git")).catch(() => null);
  const isWorktree = dotGitStat?.isFile() ?? false;
  if (!isWorktree) {
    const result2 = {
      isWorktree: false,
      gitDirParent: workspaceDir
    };
    _gitContextCache.set(workspaceDir, result2);
    return result2;
  }
  const gitDirParent = await resolveWorktreeGitDirParent(workspaceDir);
  const result = {
    isWorktree: true,
    gitDirParent: gitDirParent ?? workspaceDir
  };
  _gitContextCache.set(workspaceDir, result);
  return result;
}
function normalizeRootDir(rootDir) {
  if (!rootDir.endsWith(import_node_path20.sep)) {
    return rootDir;
  }
  const withoutTrailingSep = rootDir.slice(0, -1);
  if (withoutTrailingSep === "" || process.platform === "win32" && /^[a-zA-Z]:$/.test(withoutTrailingSep)) {
    return rootDir;
  }
  return withoutTrailingSep;
}
function rootDescendantPrefix(root) {
  return root.endsWith(import_node_path20.sep) ? root : root + import_node_path20.sep;
}
function isPathUnder(absolutePath, rootDir) {
  const root = normalizeRootDir(rootDir);
  if (_caseInsensitiveFs) {
    const lower = absolutePath.toLowerCase();
    const rootLower = root.toLowerCase();
    return lower === rootLower || lower.startsWith(rootDescendantPrefix(rootLower));
  }
  return absolutePath === root || absolutePath.startsWith(rootDescendantPrefix(root));
}
function relativeForwardSlash(rootDir, absolutePath) {
  const root = normalizeRootDir(rootDir);
  if (_caseInsensitiveFs) {
    return (0, import_node_path20.relative)(root.toLowerCase(), absolutePath.toLowerCase()).replace(/\\/g, "/");
  }
  return (0, import_node_path20.relative)(root, absolutePath).replace(/\\/g, "/");
}
async function isHardcodedWriteProtected(absolutePath, workspaceDir) {
  if (isPathUnder(absolutePath, workspaceDir)) {
    const relPath = relativeForwardSlash(workspaceDir, absolutePath);
    if (getWorkspaceIgnore().ignores(relPath)) return true;
  }
  const {
    isWorktree,
    gitDirParent
  } = await resolveGitContext(workspaceDir);
  if (isPathUnder(absolutePath, gitDirParent)) {
    const gitRelPath = relativeForwardSlash(gitDirParent, absolutePath);
    if (getGitIgnore().ignores(gitRelPath)) return true;
  }
  if (isWorktree && isPathUnder(absolutePath, workspaceDir)) {
    const relPath = relativeForwardSlash(workspaceDir, absolutePath);
    if (relPath === ".git") return true;
  }
  for (const protectedPath of getAbsoluteAndHomePaths()) {
    if (isPathUnder(absolutePath, protectedPath)) return true;
  }
  return false;
}
var import_node_fs15, import_promises7, import_node_os9, import_node_path20, import_ignore, HOME_TOOLCHAIN_DIRS, PACKAGE_PREFIX_SUBDIRS, prefixEntries, NODE_CACHE_DIRS, homeToolchainEntries, HARDCODED_ALLOWED_READ_PATHS, HARDCODED_WRITE_PROTECTION_PATTERNS, HARDCODED_PROTECTED_GIT_PATTERNS, CURSOR_ALLOWED_WRITE_SUBDIRS, HARDCODED_NETWORK_DENYLIST, _workspaceIgnore, _gitIgnore, _absoluteAndHomePaths, _gitContextCache, _caseInsensitiveFs;
var init_hardcoded_policy = __esm({
  "../shell-exec/dist/sandbox/hardcoded-policy.js"() {
    "use strict";

    import_node_fs15 = require("node:fs");
    import_promises7 = require("node:fs/promises");
    import_node_os9 = __toESM(require("node:os"), 1);
    import_node_path20 = require("node:path");
    init_dist3();
    import_ignore = __toESM(require_ignore(), 1);
    HOME_TOOLCHAIN_DIRS = [".local/bin", ".local/share/mise", ".local/share/pnpm", ".nvm", ".volta", ".asdf", ".pyenv", ".rbenv", ".rustup", ".cargo/bin", ".cargo/registry", ".cargo/git"];
    PACKAGE_PREFIX_SUBDIRS = ["bin", "sbin", "lib", "opt", "Cellar", "share", "Frameworks", "etc/gitconfig", "etc/openssl@3/cert.pem", "etc/openssl@3/openssl.cnf", "etc/ca-certificates"];
    prefixEntries = (platform, prefixes) => prefixes.flatMap(prefix => PACKAGE_PREFIX_SUBDIRS.map(sub => ({
      platform,
      scope: "global",
      path: `${prefix}/${sub}`
    })));
    NODE_CACHE_DIRS = {
      linux: [".cache/node", ".cache/yarn"],
      darwin: [".cache/node", "Library/Caches/Yarn"]
    };
    homeToolchainEntries = platform => [...HOME_TOOLCHAIN_DIRS, ...NODE_CACHE_DIRS[platform]].map(path57 => ({
      platform,
      scope: "home-dir",
      path: path57
    }));
    HARDCODED_ALLOWED_READ_PATHS = [{
      platform: "linux",
      scope: "global",
      path: "/bin"
    }, {
      platform: "linux",
      scope: "global",
      path: "/sbin"
    }, {
      platform: "linux",
      scope: "global",
      path: "/usr/bin"
    }, {
      platform: "linux",
      scope: "global",
      path: "/usr/sbin"
    }, {
      platform: "linux",
      scope: "global",
      path: "/lib"
    }, {
      platform: "linux",
      scope: "global",
      path: "/lib64"
    }, {
      platform: "linux",
      scope: "global",
      path: "/usr/lib"
    }, {
      platform: "linux",
      scope: "global",
      path: "/usr/lib64"
    }, {
      platform: "linux",
      scope: "global",
      path: "/usr/libexec"
    }, {
      platform: "linux",
      scope: "global",
      path: "/usr/share"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/ld.so.cache"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/ld.so.conf"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/ld.so.conf.d"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/ssl/certs"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/ssl/openssl.cnf"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/ssl/cert.pem"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/ssl/ca-bundle.pem"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/ssl/certs/ca-certificates.crt"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/pki/tls/certs"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/pki/tls/openssl.cnf"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/pki/ca-trust/extracted"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/resolv.conf"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/hosts"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/nsswitch.conf"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/gai.conf"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/alternatives"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/mime.types"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/profile"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/bash.bashrc"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/zsh/zshenv"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/zsh/zprofile"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/zsh/zshrc"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/zsh/zlogin"
    }, {
      platform: "linux",
      scope: "global",
      path: "/etc/gitconfig"
    }, {
      platform: "linux",
      scope: "home",
      path: ".bashrc"
    }, {
      platform: "linux",
      scope: "home",
      path: ".bash_profile"
    }, {
      platform: "linux",
      scope: "home",
      path: ".profile"
    }, {
      platform: "linux",
      scope: "home",
      path: ".zshenv"
    }, {
      platform: "linux",
      scope: "home",
      path: ".zprofile"
    }, {
      platform: "linux",
      scope: "home",
      path: ".zshrc"
    }, {
      platform: "linux",
      scope: "home",
      path: ".zlogin"
    }, {
      platform: "linux",
      scope: "home",
      path: ".gitconfig"
    }, {
      platform: "linux",
      scope: "home",
      path: ".ssh/known_hosts"
    }, {
      platform: "linux",
      scope: "home",
      path: ".config/mise/config.toml"
    }, {
      platform: "linux",
      scope: "home-dir",
      path: ".cache/dotslash"
    }, ...homeToolchainEntries("linux"), ...prefixEntries("linux", ["/usr/local", "/home/linuxbrew/.linuxbrew"]), {
      platform: "linux",
      scope: "global",
      path: "/usr/local/go"
    }, {
      platform: "linux",
      scope: "global",
      path: "/nix/store"
    }, {
      platform: "linux",
      scope: "global",
      path: "/nix/var/nix/profiles"
    }, {
      platform: "linux",
      scope: "bundled",
      path: "ripgrep"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/bin"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/usr/bin"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/usr/lib"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/usr/libexec"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/usr/share"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/System/Library"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/System/Cryptexes"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/Library/Apple"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/Library/Developer/CommandLineTools"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/Applications/Xcode.app"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/Library/Preferences/com.apple.dt.Xcode.plist"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/private/etc/ssl/cert.pem"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/private/etc/ssl/certs"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/private/etc/ssl/openssl.cnf"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/private/etc/hosts"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/private/etc/resolv.conf"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/private/etc/apache2/mime.types"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/etc/profile"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/etc/bashrc"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/etc/zshenv"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/etc/zprofile"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/etc/zshrc"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/etc/zlogin"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/etc/gitconfig"
    }, {
      platform: "darwin",
      scope: "home",
      path: ".bashrc"
    }, {
      platform: "darwin",
      scope: "home",
      path: ".bash_profile"
    }, {
      platform: "darwin",
      scope: "home",
      path: ".profile"
    }, {
      platform: "darwin",
      scope: "home",
      path: ".zshenv"
    }, {
      platform: "darwin",
      scope: "home",
      path: ".zprofile"
    }, {
      platform: "darwin",
      scope: "home",
      path: ".zshrc"
    }, {
      platform: "darwin",
      scope: "home",
      path: ".zlogin"
    }, {
      platform: "darwin",
      scope: "home",
      path: ".gitconfig"
    }, {
      platform: "darwin",
      scope: "home",
      path: ".ssh/known_hosts"
    }, {
      platform: "darwin",
      scope: "home",
      path: "Library/Preferences/.GlobalPreferences.plist"
    }, {
      platform: "darwin",
      scope: "home",
      path: ".config/mise/config.toml"
    }, {
      platform: "darwin",
      scope: "home-dir",
      path: "Library/Python"
    }, {
      platform: "darwin",
      scope: "home-dir",
      path: "Library/Caches/dotslash"
    }, ...homeToolchainEntries("darwin"), ...prefixEntries("darwin", ["/opt/homebrew", "/usr/local"]), {
      platform: "darwin",
      scope: "global",
      path: "/nix/store"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/nix/var/nix/profiles"
    }, {
      platform: "darwin",
      scope: "bundled",
      path: "ripgrep"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/dev/null"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/dev/zero"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/dev/random"
    }, {
      platform: "darwin",
      scope: "global",
      path: "/dev/urandom"
    }];
    HARDCODED_WRITE_PROTECTION_PATTERNS = [{
      type: "workspace",
      pattern: "**/.cursor/*.json"
    }, {
      type: "workspace",
      pattern: "**/.cursor/**/*.json"
    }, {
      type: "workspace",
      pattern: "**/.cursor/.workspace-trusted"
    }, {
      type: "workspace",
      pattern: "!**/.cursor/rules"
    }, {
      type: "workspace",
      pattern: "!**/.cursor/rules/**"
    }, {
      type: "workspace",
      pattern: "!**/.cursor/commands"
    }, {
      type: "workspace",
      pattern: "!**/.cursor/commands/**"
    }, {
      type: "workspace",
      pattern: "!**/.cursor/worktrees"
    }, {
      type: "workspace",
      pattern: "!**/.cursor/worktrees/**"
    }, {
      type: "workspace",
      pattern: "!**/.cursor/skills"
    }, {
      type: "workspace",
      pattern: "!**/.cursor/skills/**"
    }, {
      type: "workspace",
      pattern: "!**/.cursor/agents"
    }, {
      type: "workspace",
      pattern: "!**/.cursor/agents/**"
    }, {
      type: "workspace",
      pattern: "**/.claude/*.json"
    }, {
      type: "workspace",
      pattern: "**/.claude/**/*.json"
    }, {
      type: "workspace",
      pattern: "**/.vscode/**"
    }, {
      type: "workspace",
      pattern: "**/.idea/**"
    }, {
      type: "workspace",
      pattern: "**/.venv/"
    }, {
      type: "workspace",
      pattern: "**/venv/"
    }, {
      type: "workspace",
      pattern: "**/*.code-workspace"
    }, {
      type: "workspace",
      pattern: "**/.cursorignore"
    }, {
      type: "workspace",
      pattern: "**/.workspace-trusted"
    }, {
      type: "workspace",
      pattern: "**/.cursor/**/cli.json"
    }, {
      type: "workspace",
      pattern: "**/.cursor/**/cli-config.json"
    }, {
      type: "workspace",
      pattern: "**/.cursor/**/mcp.json"
    }, {
      type: "workspace",
      pattern: "**/.cursor/**/mcp-approvals.json"
    }, {
      type: "workspace",
      pattern: "**/.cursor/**/permissions.json"
    }, {
      type: "git",
      pattern: "**/.git/hooks/**"
    }, {
      type: "git",
      pattern: "**/.git/config"
    }, {
      type: "git",
      pattern: "**/.git/config.worktree"
    }, {
      type: "git",
      pattern: "**/.git/info/attributes"
    }, {
      type: "git",
      pattern: "**/.git/commondir"
    }, {
      type: "git",
      pattern: "**/.git/worktrees/*/commondir"
    }, {
      type: "worktree",
      pattern: ".git"
    }, {
      type: "absolute",
      pattern: "/etc/ssl/cert.pem"
    }, {
      type: "absolute",
      pattern: "/etc/ssl/ca-bundle.pem"
    }, {
      type: "absolute",
      pattern: "/private/etc/ssl/cert.pem"
    }, {
      type: "absolute",
      pattern: "/etc/ssl/certs/ca-certificates.crt"
    }, {
      type: "absolute",
      pattern: "/etc/pki/tls/certs/ca-bundle.crt"
    }, {
      type: "absolute",
      pattern: "/etc/pki/ca-trust/extracted/pem/tls-ca-bundle.pem"
    }, {
      type: "home",
      pattern: ".cursor/sandbox-policies"
    }];
    HARDCODED_PROTECTED_GIT_PATTERNS = HARDCODED_WRITE_PROTECTION_PATTERNS.filter(e => e.type === "git").map(e => e.pattern);
    CURSOR_ALLOWED_WRITE_SUBDIRS = HARDCODED_WRITE_PROTECTION_PATTERNS.filter(e => e.type === "workspace" && e.pattern.startsWith("!") && !e.pattern.endsWith("/**")).map(e => e.pattern.replace(/^!(\*\*\/)?/, ""));
    HARDCODED_NETWORK_DENYLIST = [];
    _workspaceIgnore = null;
    _gitIgnore = null;
    _absoluteAndHomePaths = null;
    _gitContextCache = new Map();
    _caseInsensitiveFs = process.platform === "win32" || process.platform === "darwin";
  }
});
function getEffectiveNetworkPolicy(policy) {
  if (policy !== void 0) {
    return policy;
  }
  return {
    version: 1,
    default: "deny"
  };
}
function isNetworkEnabledByPolicy(policy) {
  if (policy === void 0) {
    return false;
  }
  if (policy.default === "allow") {
    return true;
  }
  if (policy.allow !== void 0 && policy.allow.length > 0) {
    return true;
  }
  return false;
}
function isAllowAllNetworkByPolicy(policy) {
  if (policy === void 0) {
    return false;
  }
  return policy.default === "allow";
}
function networkDisabledPolicy() {
  return {
    version: 1,
    default: "deny"
  };
}
function networkAllowAllPolicy() {
  return {
    version: 1,
    default: "allow"
  };
}
var init_network_policy_utils = __esm({
  "../shell-exec/dist/sandbox/network-policy-utils.js"() {
    "use strict";
  }
});
function parseNetworkPolicy(json2) {
  if (!json2) return void 0;
  const result = {
    version: 1
  };
  if (json2.default === "allow" || json2.default === "deny") {
    result.default = json2.default;
  }
  if (Array.isArray(json2.allow) && json2.allow.length > 0) {
    result.allow = json2.allow.filter(item => typeof item === "string");
  }
  if (Array.isArray(json2.deny) && json2.deny.length > 0) {
    result.deny = json2.deny.filter(item => typeof item === "string");
  }
  if (json2.logging) {
    const logging = {};
    if (typeof json2.logging.decisionLogPath === "string") {
      logging.decisionLogPath = json2.logging.decisionLogPath;
    }
    if (json2.logging.logFormat === "jsonl") {
      logging.logFormat = "jsonl";
    }
    if (Object.keys(logging).length > 0) {
      result.logging = logging;
    }
  }
  return result;
}
function parseSandboxPolicyJson(json2) {
  const type2 = json2.type ?? "workspace_readwrite";
  const commonFields = {
    debugOutputDir: json2.debugOutputDir,
    captureDenies: json2.captureDenies,
    enableSharedBuildCache: json2.enableSharedBuildCache
  };
  if (type2 === "insecure_none") {
    const policy2 = {
      type: "insecure_none",
      ...commonFields
    };
    return policy2;
  }
  let additionalReadonlyPaths;
  if (Array.isArray(json2.additionalReadonlyPaths)) {
    const paths = json2.additionalReadonlyPaths;
    additionalReadonlyPaths = paths.length > 0 ? paths : void 0;
  }
  const sandboxedCommon = {
    ...commonFields,
    networkAccess: json2.networkAccess,
    networkPolicy: parseNetworkPolicy(json2.networkPolicy),
    networkPolicyStrict: json2.networkPolicyStrict,
    additionalReadonlyPaths,
    readBoundary: json2.readBoundary,
    additionalReadPaths: Array.isArray(json2.additionalReadPaths) ? json2.additionalReadPaths : void 0,
    disableTmpWrite: json2.disableTmpWrite
  };
  if (type2 === "workspace_readonly") {
    const policy2 = {
      type: "workspace_readonly",
      ...sandboxedCommon
    };
    return policy2;
  }
  const policy = {
    type: "workspace_readwrite",
    ...sandboxedCommon,
    additionalReadwritePaths: json2.additionalReadwritePaths
  };
  return policy;
}
function validateSandboxPolicyJson(value) {
  if (typeof value !== "object" || value === null) {
    return "Expected an object";
  }
  const json2 = value;
  if (json2.type !== void 0) {
    const validTypes = ["insecure_none", "workspace_readwrite", "workspace_readonly"];
    if (typeof json2.type !== "string" || !validTypes.includes(json2.type)) {
      return `Invalid type: expected one of ${validTypes.join(", ")}`;
    }
  }
  const booleanFields = ["networkAccess", "networkPolicyStrict", "disableTmpWrite", "enableSharedBuildCache", "captureDenies"];
  for (const field2 of booleanFields) {
    if (json2[field2] !== void 0 && typeof json2[field2] !== "boolean") {
      return `Invalid ${field2}: expected boolean`;
    }
  }
  const stringFields = ["debugOutputDir"];
  for (const field2 of stringFields) {
    if (json2[field2] !== void 0 && typeof json2[field2] !== "string") {
      return `Invalid ${field2}: expected string`;
    }
  }
  const stringArrayFields = ["additionalReadwritePaths", "additionalReadonlyPaths", "additionalReadPaths"];
  for (const field2 of stringArrayFields) {
    if (json2[field2] !== void 0) {
      if (!Array.isArray(json2[field2])) {
        return `Invalid ${field2}: expected array`;
      }
      const arr = json2[field2];
      if (!arr.every(item => typeof item === "string")) {
        return `Invalid ${field2}: expected array of strings`;
      }
    }
  }
  if (json2.readBoundary !== void 0 && json2.readBoundary !== "system" && json2.readBoundary !== "workspace") {
    return 'Invalid readBoundary: expected "system" or "workspace"';
  }
  if (json2.networkPolicy !== void 0) {
    if (typeof json2.networkPolicy !== "object" || json2.networkPolicy === null) {
      return "Invalid networkPolicy: expected object";
    }
    const np = json2.networkPolicy;
    if (np.default !== void 0 && np.default !== "allow" && np.default !== "deny") {
      return 'Invalid networkPolicy.default: expected "allow" or "deny"';
    }
    if (np.allow !== void 0 && !Array.isArray(np.allow)) {
      return "Invalid networkPolicy.allow: expected array";
    }
    if (np.deny !== void 0 && !Array.isArray(np.deny)) {
      return "Invalid networkPolicy.deny: expected array";
    }
  }
  return void 0;
}
async function loadSandboxPolicyFromFile(filePath, baseDir) {
  try {
    const content = await (0, import_promises8.readFile)(filePath, "utf-8");
    const json2 = JSON.parse(content);
    const validationError = validateSandboxPolicyJson(json2);
    if (validationError) {
      return {
        success: false,
        error: `Invalid sandbox policy: ${validationError}`
      };
    }
    let policy = parseSandboxPolicyJson(json2);
    if (baseDir) {
      policy = resolvePolicyPaths(policy, baseDir);
    }
    return {
      success: true,
      policy
    };
  } catch (error3) {
    if (error3 instanceof Error) {
      if ("code" in error3 && error3.code === "ENOENT") {
        return {
          success: false,
          error: "File not found"
        };
      }
      if (error3 instanceof SyntaxError) {
        return {
          success: false,
          error: `Invalid JSON: ${error3.message}`
        };
      }
      return {
        success: false,
        error: error3.message
      };
    }
    return {
      success: false,
      error: "Unknown error"
    };
  }
}
async function loadSandboxPolicyFromFileOrUndefined(filePath, baseDir) {
  const result = await loadSandboxPolicyFromFile(filePath, baseDir);
  if (result.success) {
    return result.policy;
  }
  return void 0;
}
function resolvePolicyPaths(policy, baseDir) {
  if (policy.type === "insecure_none") {
    return policy;
  }
  const resolvedReadonlyPaths = policy.additionalReadonlyPaths?.map(p2 => resolvePath(p2, baseDir));
  const resolvedReadPaths = policy.additionalReadPaths?.map(p2 => resolvePath(p2, baseDir));
  if (policy.type === "workspace_readonly") {
    return {
      ...policy,
      additionalReadonlyPaths: resolvedReadonlyPaths,
      additionalReadPaths: resolvedReadPaths
    };
  }
  const resolvedReadwritePaths = policy.additionalReadwritePaths?.map(p2 => resolvePath(p2, baseDir));
  return {
    ...policy,
    additionalReadonlyPaths: resolvedReadonlyPaths,
    additionalReadPaths: resolvedReadPaths,
    additionalReadwritePaths: resolvedReadwritePaths
  };
}
var import_promises8;
var init_policy_loader = __esm({
  "../shell-exec/dist/sandbox/policy-loader.js"() {
    "use strict";

    import_promises8 = require("node:fs/promises");
    init_dist3();
  }
});
function getSandboxPolicyType(policy) {
  return policy.teamAdmin?.type ?? policy.perRepo?.type ?? policy.perUser?.type ?? "insecure_none";
}
function mergeRestrictiveBoolean(...values) {
  return values.some(v2 => v2 === true);
}
function mergePathsIntersection(...sources) {
  const definedSources = sources.filter(s3 => s3 !== void 0);
  if (definedSources.length === 0) {
    return [];
  }
  if (definedSources.some(s3 => s3.length === 0)) {
    return [];
  }
  if (definedSources.length === 1) {
    return deduplicatePaths(definedSources[0]).map(normalizePath);
  }
  let result = new Set(definedSources[0].map(normalizePath));
  for (let i = 1; i < definedSources.length; i++) {
    const sourceSet = new Set(definedSources[i].map(normalizePath));
    result = new Set([...result].filter(path57 => sourceSet.has(path57)));
  }
  return [...result];
}
function mergePathsUnion(...sources) {
  const allPaths = new Set();
  for (const source of sources) {
    if (source) {
      for (const path57 of source) {
        allPaths.add(normalizePath(path57));
      }
    }
  }
  return [...allPaths];
}
function rankedPolicyField({
  defaultValue,
  rank
}) {
  return {
    defaultValue,
    merge: (...sources) => {
      const definedSources = sources.filter(source => source !== void 0);
      if (definedSources.length === 0) {
        return defaultValue;
      }
      return definedSources.reduce((strictest, source) => rank[source] < rank[strictest] ? source : strictest);
    }
  };
}
function intersectingPathPolicyField() {
  return {
    defaultValue: [],
    merge: (...sources) => mergePathsIntersection(...sources)
  };
}
function mergeReadBoundary(...sources) {
  return readBoundaryPolicyField.merge(...sources);
}
function mergeAdditionalReadPaths(...sources) {
  return additionalReadPathsPolicyField.merge(...sources);
}
function normalizePath(path57) {
  const normalized = path57.replace(/\\/g, "/").replace(/\/+$/, "");
  if (normalized === "") {
    return "/";
  }
  if (/^[a-zA-Z]:$/.test(normalized)) {
    return `${normalized}/`;
  }
  return normalized;
}
function deduplicatePaths(paths) {
  const seen = new Set();
  const result = [];
  for (const path57 of paths) {
    const normalized = normalizePath(path57);
    if (!seen.has(normalized)) {
      seen.add(normalized);
      result.push(path57);
    }
  }
  return result;
}
function mergeNetworkPolicies(...sources) {
  const definedSources = sources.filter(s3 => s3 !== void 0);
  if (definedSources.length === 0) {
    return void 0;
  }
  let mergedDefault;
  for (const source of definedSources) {
    if (source.default === "deny") {
      mergedDefault = "deny";
      break;
    } else if (source.default === "allow" && mergedDefault === void 0) {
      mergedDefault = "allow";
    }
  }
  const mergedDeny = new Set();
  for (const source of definedSources) {
    if (source.deny) {
      for (const pattern of source.deny) {
        mergedDeny.add(pattern);
      }
    }
  }
  const mergedAllowSet = new Set();
  for (const source of definedSources) {
    if (source.allow) {
      for (const pattern of source.allow) {
        mergedAllowSet.add(pattern);
      }
    }
  }
  const mergedAllow = mergedAllowSet.size > 0 ? [...mergedAllowSet] : void 0;
  let mergedLogging;
  for (let i = definedSources.length - 1; i >= 0; i--) {
    if (definedSources[i].logging !== void 0) {
      mergedLogging = definedSources[i].logging;
      break;
    }
  }
  const merged = {
    version: 1
  };
  if (mergedDefault !== void 0) {
    merged.default = mergedDefault;
  }
  if (mergedAllow !== void 0) {
    merged.allow = mergedAllow;
  }
  if (mergedDeny.size > 0) {
    merged.deny = [...mergedDeny];
  }
  if (mergedLogging !== void 0) {
    merged.logging = mergedLogging;
  }
  if (merged.default === void 0 && (merged.allow === void 0 || merged.allow.length === 0) && (merged.deny === void 0 || merged.deny.length === 0) && merged.logging === void 0) {
    return void 0;
  }
  return merged;
}
function mergeIgnoreMappings(...sources) {
  const definedSources = sources.filter(s3 => s3 !== void 0);
  if (definedSources.length === 0) {
    return void 0;
  }
  const merged = {};
  for (const source of definedSources) {
    for (const [path57, patterns] of Object.entries(source)) {
      const existing = merged[path57];
      if (existing) {
        const patternSet = new Set(existing);
        for (const pattern of patterns) {
          if (patternSet.has(pattern)) {
            patternSet.delete(pattern);
          }
          patternSet.add(pattern);
        }
        merged[path57] = [...patternSet];
      } else {
        merged[path57] = [...patterns];
      }
    }
  }
  if (Object.keys(merged).length === 0) {
    return void 0;
  }
  return merged;
}
function takeHighestPriorityDefined(...sources) {
  for (let i = sources.length - 1; i >= 0; i--) {
    if (sources[i] !== void 0) {
      return sources[i];
    }
  }
  return void 0;
}
async function resolveSandboxPolicyForWorkspace(workspaceDir, sources, deps = {}) {
  if (!sources) return {
    policy: {
      type: "insecure_none"
    }
  };
  if (isAgentStoreFusePath(workspaceDir)) {
    return mergeSandboxPolicies(sources, {
      workspaceDir
    });
  }
  const statFn = deps.stat ?? import_promises9.stat;
  const spawnPromiseFn = deps.spawnPromise ?? spawnPromise;
  const dotGitStat = await statFn((0, import_node_path21.join)(workspaceDir, ".git")).then(s3 => s3, () => null);
  const isWorktree = dotGitStat?.isFile() ?? false;
  const isGitRepo = dotGitStat !== null;
  if (getSandboxPolicyType(sources) === "workspace_readwrite") {
    let gitDirParent = workspaceDir;
    if (isWorktree) {
      const commonDir = await spawnPromiseFn("git", ["rev-parse", "--git-common-dir"], {
        cwd: workspaceDir
      }).then(x => (0, import_node_path21.resolve)(workspaceDir, x.trim()), () => null);
      if (commonDir) {
        gitDirParent = (0, import_node_path21.dirname)(commonDir);
        const p2 = sources.perRepo;
        const ig = p2?.ignoreMapping;
        sources = {
          ...sources,
          perRepo: {
            ...p2,
            type: "workspace_readwrite",
            additionalReadwritePaths: [...(p2?.additionalReadwritePaths ?? []), commonDir],
            ignoreMapping: ig,
            writeProtectionMapping: mergeIgnoreMappings(p2?.writeProtectionMapping, getWorktreeWriteProtectionMapping(workspaceDir))
          }
        };
      }
    }
    if (isGitRepo) {
      return mergeSandboxPolicies(sources, {
        workspaceDir,
        gitDirParent
      });
    }
  }
  return mergeSandboxPolicies(sources, {
    workspaceDir
  });
}
function validateAndGetPolicyType(sources) {
  const {
    perUser,
    perRepo,
    teamAdmin
  } = sources;
  const definedPolicies = [perUser, perRepo, teamAdmin].filter(p2 => p2 !== void 0);
  if (definedPolicies.length === 0) {
    return void 0;
  }
  const firstType = definedPolicies[0].type;
  for (const policy of definedPolicies) {
    if (policy.type !== firstType) {
      throw new Error(`Cannot merge policies of different types: found "${firstType}" and "${policy.type}". All policies must be of the same type (all workspace_readwrite, all workspace_readonly, or all insecure_none).`);
    }
  }
  return firstType;
}
function mergeSandboxPolicies(sources, options2) {
  const policyType = validateAndGetPolicyType(sources);
  if (policyType === void 0) {
    return mergeWorkspaceReadWritePolicies(sources, options2);
  }
  switch (policyType) {
    case "workspace_readwrite":
      return mergeWorkspaceReadWritePolicies(sources, options2);
    case "workspace_readonly":
      return mergeWorkspaceReadOnlyPolicies(sources, options2);
    case "insecure_none":
      return mergeInsecureNonePolicies(sources, options2);
    default:
      {
        const _exhaustive = policyType;
        throw new Error(`Unknown policy type: ${policyType}`);
      }
  }
}