var init_ignore_service = __esm({
  "../local-exec/dist/services/ignore-service.js"() {
    "use strict";

    import_promises13 = __toESM(require("node:fs/promises"), 1);
    import_node_os12 = __toESM(require("node:os"), 1);
    import_node_path25 = require("node:path");
    init_dist();
    init_dist3();
    import_ignore2 = __toESM(require_ignore(), 1);
    import_picomatch = __toESM(require_picomatch2(), 1);
    init_common7();
    init_ripwalk_cache();
    init_common8();
    IGNORE_FILE_NAMES = [".gitignore", ".cursorignore"];
    LazyIgnoreService = class {
      constructor(gitExecutor, teamSettingsService, rootDirectories) {
        this.ignoreServicePromise = LocalIgnoreService.init(createContext(), gitExecutor, rootDirectories ?? [process.cwd()], teamSettingsService);
      }
      isIgnoredByAny(filePath) {
        return this.ignoreServicePromise.then(x => x.isIgnoredByAny(filePath));
      }
      isGitIgnored(filePath) {
        return this.ignoreServicePromise.then(x => x.isGitIgnored(filePath));
      }
      isCursorIgnored(filePath) {
        return this.ignoreServicePromise.then(x => x.isCursorIgnored(filePath));
      }
      isRepoBlocked(filePath) {
        return this.ignoreServicePromise.then(x => x.isRepoBlocked(filePath));
      }
      listCursorIgnoreFilesByRoot(root) {
        return this.ignoreServicePromise.then(x => x.listCursorIgnoreFilesByRoot(root));
      }
      getCursorIgnoreMapping() {
        return this.ignoreServicePromise.then(x => x.getCursorIgnoreMapping());
      }
      getShellSandboxIgnoreMapping() {
        return this.ignoreServicePromise.then(x => x.getShellSandboxIgnoreMapping());
      }
      getGitIgnoreMapping() {
        return this.ignoreServicePromise.then(x => x.getGitIgnoreMapping());
      }
      getRepoBlockExcludeGlobs(rootDirectory) {
        return this.ignoreServicePromise.then(x => x.getRepoBlockExcludeGlobs(rootDirectory));
      }
      handleCursorIgnoreCreated(filePath) {
        return this.ignoreServicePromise.then(x => x.handleCursorIgnoreCreated(filePath));
      }
      handleCursorIgnoreChanged(filePath) {
        return this.ignoreServicePromise.then(x => x.handleCursorIgnoreChanged(filePath));
      }
      handleCursorIgnoreDeleted(filePath) {
        return this.ignoreServicePromise.then(x => x.handleCursorIgnoreDeleted(filePath));
      }
    };
    maxConcurrentSearches = Math.min(8, Math.max(1, Math.floor(import_node_os12.default.availableParallelism() / 2)));
    LocalIgnoreService = class _LocalIgnoreService {
      constructor(gitExecutor, gitIgnoreMapping, cursorIgnoreMapping, teamSettingsService, rootDirectories, scanEnvironment) {
        this.gitExecutor = gitExecutor;
        this.gitIgnoreMapping = gitIgnoreMapping;
        this.cursorIgnoreMapping = cursorIgnoreMapping;
        this.teamSettingsService = teamSettingsService;
        this.rootDirectories = rootDirectories;
        this.scanEnvironment = scanEnvironment;
        this.gitIgnoreCache = new LRUCache({
          max: 2e3
        });
        this.cursorIgnoreCache = new LRUCache({
          max: 2e3
        });
        this.gitRootCache = new LRUCache({
          max: 1e3
        });
        this.gitRemoteUrlCache = new LRUCache({
          max: 200
        });
        this.hasGitDirCache = new LRUCache({
          max: 1e3
        });
        this.gitParsedIgnoreCache = new Map();
        this.cursorParsedIgnoreCache = new Map();
        this.unwalkedFolders = rootDirectories.flatMap(root => getProtectedFoldersUnder(root, scanEnvironment));
      }
      static getRipwalkCache() {
        _LocalIgnoreService.ripwalkCache ??= new RipwalkTtlCache();
        return _LocalIgnoreService.ripwalkCache;
      }
      getIgnoreInstance(path57, patterns, cache2) {
        let instance = cache2.get(path57);
        if (!instance) {
          instance = (0, import_ignore2.default)().add(patterns);
          cache2.set(path57, instance);
        }
        return instance;
      }
      hasNoWorkspaceFolders() {
        return Object.keys(this.gitIgnoreMapping).length === 0 && Object.keys(this.cursorIgnoreMapping).length === 0;
      }
      async resolveLookupRoot(rootDirectory) {
        const resolved = await resolveRealPathStrict(rootDirectory);
        return resolved ?? resolvePath(rootDirectory);
      }
      static async init(ctx, gitExecutor, rootDirectories, teamSettingsService, requestedScanEnvironment = {
        platform: process.platform,
        homeDirectory: import_node_os12.default.homedir()
      }) {
        const scanEnvironment = {
          ...requestedScanEnvironment,
          homeDirectory: (await resolveRealPathStrict(requestedScanEnvironment.homeDirectory)) ?? requestedScanEnvironment.homeDirectory
        };
        const resolvedRoots = await asyncMapValues(rootDirectories, async root => {
          const resolved = await resolveRealPathStrict(root);
          if (resolved === null) {
            console.warn(`[IgnoreService] Cannot resolve workspace root, using as-is: ${root}`);
            return makeResolvedIgnorePath(root);
          }
          return makeResolvedIgnorePath(resolved);
        });
        const gitIgnoreMapping = {};
        const cursorIgnoreMapping = {};
        const reposInGitRoots = (await asyncMapValues(resolvedRoots, async root => {
          const gitRoot = await findGitRoot(ctx, gitExecutor, root);
          return gitRoot !== null && getProtectedFoldersUnder(gitRoot, scanEnvironment).length > 0 ? root : gitRoot;
        })).filter(root => root !== null);
        if (reposInGitRoots.length > 0) {
          await Promise.all([_LocalIgnoreService.initializeIgnoreMapping(reposInGitRoots, ".gitignore", gitIgnoreMapping, scanEnvironment), _LocalIgnoreService.initializeIgnoreMapping(resolvedRoots, ".cursorignore", cursorIgnoreMapping, scanEnvironment)]);
        }
        return new _LocalIgnoreService(gitExecutor, gitIgnoreMapping, cursorIgnoreMapping, teamSettingsService, resolvedRoots, scanEnvironment);
      }
      static async preloadHierarchy(startPath, ignoreFileName, mapping, processedDirs) {
        let currentPath = resolvePath(startPath);
        const rootPath = (0, import_node_path25.parse)(currentPath).root;
        while (currentPath !== rootPath) {
          if (processedDirs?.has(currentPath)) {
            const parentPath2 = (0, import_node_path25.dirname)(currentPath);
            if (parentPath2 === currentPath) break;
            currentPath = parentPath2;
            continue;
          }
          if (mapping[currentPath] === void 0) {
            await _LocalIgnoreService.handleHierarchyIgnore(currentPath, ignoreFileName, mapping);
          }
          processedDirs?.add(currentPath);
          const parentPath = (0, import_node_path25.dirname)(currentPath);
          if (parentPath === currentPath) break;
          currentPath = parentPath;
        }
      }
      static async handleHierarchyIgnore(dir, ignoreFileName, mapping) {
        const ignoreFilePath = (0, import_node_path25.join)(dir, ignoreFileName);
        try {
          await (0, import_promises13.access)(ignoreFilePath, import_promises13.default.constants.F_OK);
          const content = await readText(ignoreFilePath);
          const ignoreRules = _LocalIgnoreService.parseIgnoreRules(content);
          mapping[dir] = ignoreRules;
        } catch (error3) {
          if (error3.code === "ENOENT") {
            mapping[dir] = [];
          } else {
            console.error(`Error reading ${ignoreFileName} file at ${ignoreFilePath}:`, error3);
            mapping[dir] = [];
          }
        }
      }
      static async initializeIgnoreMapping(rootDirectories, ignoreFileName, mapping, scanEnvironment) {
        try {
          const deduplicatedRoots = _LocalIgnoreService.deduplicateRootDirectories(rootDirectories);
          const ignoreFiles = await _LocalIgnoreService.promiseQueue.enqueueList(deduplicatedRoots, root => _LocalIgnoreService.findFilesWithRipgrep(root, ignoreFileName, scanEnvironment));
          const allIgnoreFiles = Array.from(ignoreFiles.values()).flat();
          await Promise.all(allIgnoreFiles.map(async filePath => {
            try {
              const content = await readText(filePath);
              const ignoreRules = _LocalIgnoreService.parseIgnoreRules(content);
              const ignorePath = (0, import_node_path25.dirname)(filePath);
              mapping[ignorePath] = ignoreRules;
            } catch (error3) {
              console.error(`Error processing ${ignoreFileName} file at ${filePath}:`, error3);
            }
          }));
          const processedDirs = new Set();
          for (const root of deduplicatedRoots) {
            await _LocalIgnoreService.preloadHierarchy(root, ignoreFileName, mapping, processedDirs);
          }
        } catch (error3) {
          console.error(`Error initializing ignore mapping for ${ignoreFileName}:`, error3);
        }
      }
      static async findFilesWithRipgrep(rootDirectory, fileName, scanEnvironment) {
        const ctx = createContext();
        const files = [];
        const ripwalkOptions = {
          root: rootDirectory,
          includeGlobs: IGNORE_FILE_NAMES.map(name17 => `**/${name17}`),
          excludeGlobs: [...DEFAULT_GLOB_IGNORE_DIRS, ...getProtectedFolderExcludeGlobs(rootDirectory, scanEnvironment)],
          source: "ignore_scan"
        };
        const ripwalkResult = _LocalIgnoreService.getRipwalkCache().walk(ctx, ripwalkOptions);
        for await (const path57 of ripwalkResult.lines) {
          if ((0, import_node_path25.basename)(path57) === fileName) {
            files.push((0, import_node_path25.join)(rootDirectory, path57));
          }
        }
        return files;
      }
      async handleManualLookupWhenNoWorkspaceDirs(absolutePath, ignoreFileName) {
        const mapping = {};
        let cur = (0, import_node_path25.dirname)(absolutePath);
        const rootPath = (0, import_node_path25.parse)(cur).root;
        while (true) {
          const ignoreFilePath = (0, import_node_path25.join)(cur, ignoreFileName);
          try {
            const content = await readText(ignoreFilePath);
            const patterns = _LocalIgnoreService.parseIgnoreRules(content);
            if (patterns.length > 0) {
              mapping[cur] = patterns;
            }
          } catch {}
          if (cur === rootPath) break;
          cur = (0, import_node_path25.dirname)(cur);
        }
        return this.testIgnored(absolutePath, mapping, (_path, patterns) => (0, import_ignore2.default)().add(patterns));
      }
      async isIgnoredByAny(filePath) {
        const [gitIgnored, cursorIgnored, repoBlocked] = await Promise.all([this.checkGitIgnored(filePath), this.checkCursorIgnored(filePath), this.checkRepoBlocked(filePath)]);
        return gitIgnored || cursorIgnored || repoBlocked;
      }
      async isGitIgnored(filePath) {
        return this.checkGitIgnored(filePath);
      }
      async isCursorIgnored(filePath) {
        return this.checkCursorIgnored(filePath);
      }
      async checkGitIgnored(absolutePath) {
        if (this.hasNoWorkspaceFolders()) {
          return this.handleManualLookupWhenNoWorkspaceDirs(absolutePath, ".gitignore");
        }
        const cached2 = this.gitIgnoreCache.get(absolutePath);
        if (cached2 !== void 0) {
          return cached2;
        }
        await this.populateHierarchyIfNeeded(absolutePath, ".gitignore", this.gitIgnoreMapping);
        const result = this.checkIgnored(absolutePath, this.gitIgnoreMapping, this.gitParsedIgnoreCache);
        this.gitIgnoreCache.set(absolutePath, result);
        return result;
      }
      async checkCursorIgnored(absolutePath) {
        if (this.hasNoWorkspaceFolders()) {
          return this.handleManualLookupWhenNoWorkspaceDirs(absolutePath, ".cursorignore");
        }
        const cached2 = this.cursorIgnoreCache.get(absolutePath);
        if (cached2 !== void 0) {
          return cached2;
        }
        await this.populateHierarchyIfNeeded(absolutePath, ".cursorignore", this.cursorIgnoreMapping);
        const result = this.checkIgnored(absolutePath, this.cursorIgnoreMapping, this.cursorParsedIgnoreCache);
        this.cursorIgnoreCache.set(absolutePath, result);
        return result;
      }
      isInUnwalkedFolder(path57) {
        const ignoreCase = this.scanEnvironment.platform === "darwin";
        const targetPath = ignoreCase ? path57.toLowerCase() : path57;
        return this.unwalkedFolders.some(folder => isPathWithin({
          basePath: ignoreCase ? folder.toLowerCase() : folder,
          targetPath
        }));
      }
      async populateHierarchyIfNeeded(filePath, ignoreFileName, mapping) {
        let currentPath = (0, import_node_path25.dirname)(resolvePath(filePath));
        const toAdd = [];
        const rootPath = (0, import_node_path25.parse)(currentPath).root;
        while (currentPath !== rootPath) {
          const isUnwalked = this.isInUnwalkedFolder(currentPath);
          if (!isUnwalked && this.rootDirectories.some(root => isPathWithin({
            basePath: root,
            targetPath: currentPath
          }))) {
            currentPath = (0, import_node_path25.dirname)(currentPath);
            continue;
          }
          if (mapping[currentPath] === void 0) {
            toAdd.push(currentPath);
          } else if (!isUnwalked) {
            break;
          }
          const parentPath = (0, import_node_path25.dirname)(currentPath);
          if (parentPath === currentPath) break;
          currentPath = parentPath;
        }
        if (toAdd.length > 0) {
          await _LocalIgnoreService.promiseQueue.enqueueList(toAdd, dir => _LocalIgnoreService.handleHierarchyIgnore(dir, ignoreFileName, mapping));
          if (ignoreFileName === ".gitignore") {
            this.gitIgnoreCache.clear();
          } else {
            this.cursorIgnoreCache.clear();
          }
        }
      }
      testIgnored(absolutePath, mapping, getInstance) {
        for (const [ignorePath, patterns] of Object.entries(mapping)) {
          if (patterns.length === 0) {
            continue;
          }
          if (!isPathWithin({
            basePath: ignorePath,
            targetPath: absolutePath
          })) {
            continue;
          }
          const relativePath2 = (0, import_node_path25.relative)(ignorePath, absolutePath);
          if (relativePath2 === "") {
            continue;
          }
          const ignoreInstance = getInstance(ignorePath, patterns);
          const normalizedPath = normalizeToUnixPath(relativePath2);
          const testResult = ignoreInstance.test(normalizedPath);
          if (testResult.ignored && !testResult.unignored) {
            return true;
          }
          const testResultWithSlash = ignoreInstance.test(`${normalizedPath}/`);
          if (testResultWithSlash.ignored && !testResultWithSlash.unignored) {
            return true;
          }
        }
        return false;
      }
      checkIgnored(absolutePath, mapping, cache2) {
        return this.testIgnored(absolutePath, mapping, (path57, patterns) => this.getIgnoreInstance(path57, patterns, cache2));
      }
      async listCursorIgnoreFilesByRoot(root) {
        const lookupRoot = await this.resolveLookupRoot(root);
        const ignoreFiles = [];
        for (const [base, patterns] of Object.entries(this.cursorIgnoreMapping)) {
          if (patterns.length === 0) {
            continue;
          }
          if (!isPathWithin({
            basePath: lookupRoot,
            targetPath: base
          })) {
            continue;
          }
          const filePath = (0, import_node_path25.join)(base, ".cursorignore");
          try {
            await (0, import_promises13.access)(filePath);
            ignoreFiles.push(filePath);
          } catch {}
        }
        return ignoreFiles;
      }
      async getCursorIgnoreMapping() {
        return {
          ...this.cursorIgnoreMapping
        };
      }
      async getShellSandboxIgnoreMapping() {
        const mapping = {
          ...this.cursorIgnoreMapping
        };
        for (const root of this.rootDirectories) {
          const blockGlobs = await this.getRepoBlockExcludeGlobs(root);
          if (blockGlobs.length === 0) {
            continue;
          }
          const existing = mapping[root];
          mapping[root] = existing ? [...existing, ...blockGlobs] : blockGlobs;
        }
        return mapping;
      }
      async getGitIgnoreMapping() {
        return {
          ...this.gitIgnoreMapping
        };
      }
      static deduplicateRootDirectories(roots) {
        const resolvedRoots = roots.map(root => resolvePath(root));
        const sortedRoots = [...resolvedRoots].sort((a, b2) => a.length - b2.length);
        const deduplicated = [];
        for (const root of sortedRoots) {
          const isContained = deduplicated.some(existing => root.startsWith(`${existing}/`) || root.startsWith(`${existing}\\`));
          if (!isContained) {
            deduplicated.push(root);
          }
        }
        return deduplicated;
      }
      static parseIgnoreRules(raw) {
        return raw.split("\n").map(line => line.replace(/\r$/, "").trimStart()).filter(line => line !== "" && !line.startsWith("#"));
      }
      clearCaches() {
        this.gitIgnoreCache.clear();
        this.cursorIgnoreCache.clear();
        this.gitRootCache.clear();
        this.gitRemoteUrlCache.clear();
        this.hasGitDirCache.clear();
        this.gitParsedIgnoreCache.clear();
        this.cursorParsedIgnoreCache.clear();
      }
      async handleCursorIgnoreCreated(filePath) {
        const ignorePath = (0, import_node_path25.dirname)(filePath);
        const content = await readText(filePath);
        const ignoreRules = _LocalIgnoreService.parseIgnoreRules(content);
        this.cursorIgnoreMapping[ignorePath] = ignoreRules;
        this.cursorParsedIgnoreCache.delete(ignorePath);
        this.cursorIgnoreCache.clear();
      }
      async handleCursorIgnoreChanged(filePath) {
        const ignorePath = (0, import_node_path25.dirname)(filePath);
        const content = await readText(filePath);
        const ignoreRules = _LocalIgnoreService.parseIgnoreRules(content);
        this.cursorIgnoreMapping[ignorePath] = ignoreRules;
        this.cursorParsedIgnoreCache.delete(ignorePath);
        this.cursorIgnoreCache.clear();
      }
      handleCursorIgnoreDeleted(filePath) {
        const ignorePath = (0, import_node_path25.dirname)(filePath);
        this.cursorIgnoreMapping[ignorePath] = [];
        this.cursorParsedIgnoreCache.delete(ignorePath);
        this.cursorIgnoreCache.clear();
      }
      async findGitRootsForFile(filePath) {
        const absolutePath = resolvePath(filePath);
        const directoryPath = absolutePath;
        const cached2 = this.gitRootCache.get(directoryPath);
        if (cached2 !== void 0) {
          return cached2;
        }
        const gitRoots = [];
        const pathsToCheck = [];
        const uncachedPaths = [];
        let currentPath = directoryPath;
        const rootPath = (0, import_node_path25.parse)(currentPath).root;
        while (currentPath !== rootPath) {
          pathsToCheck.push(currentPath);
          if (this.hasGitDirCache.get(currentPath) === void 0) {
            uncachedPaths.push(currentPath);
          }
          const parentPath = (0, import_node_path25.dirname)(currentPath);
          if (parentPath === currentPath) break;
          currentPath = parentPath;
        }
        if (uncachedPaths.length > 0) {
          const checkPromises = uncachedPaths.map(path57 => (0, import_promises13.access)((0, import_node_path25.join)(path57, ".git"), import_promises13.default.constants.F_OK).then(() => [path57, true]).catch(() => [path57, false]));
          const results = await Promise.all(checkPromises);
          for (const [path57, hasGit] of results) {
            this.hasGitDirCache.set(path57, hasGit);
          }
        }
        for (const path57 of pathsToCheck) {
          const hasGit = this.hasGitDirCache.get(path57);
          if (hasGit === true) {
            gitRoots.push(path57);
          }
        }
        this.gitRootCache.set(directoryPath, gitRoots);
        return gitRoots;
      }
      async isRepoBlocked(filePath) {
        return this.checkRepoBlocked(filePath);
      }
      async checkRepoBlocked(absolutePath) {
        const gitRoots = await this.findGitRootsForFile(absolutePath);
        const teamReposResponse = await this.teamSettingsService?.getTeamRepos();
        if (!teamReposResponse) {
          return false;
        }
        const blockedRepos = teamReposResponse.repos ?? [];
        const allowedRepos = teamReposResponse.disableLocalExecAllowlistEnforcement ? [] : teamReposResponse.allowedRepos ?? [];
        if (blockedRepos.length === 0 && allowedRepos.length === 0) {
          return false;
        }
        if (gitRoots.length === 0) {
          return this.checkNonRepoPathBlockedByAllowlist(absolutePath, allowedRepos);
        }
        let matchesAllowlist = allowedRepos.length === 0;
        let allowlistEvaluated = false;
        for (const gitRoot of gitRoots) {
          let repoUrl;
          if (this.gitRemoteUrlCache.has(gitRoot)) {
            repoUrl = this.gitRemoteUrlCache.get(gitRoot);
          } else {
            repoUrl = await getGitRemoteUrl(createContext(), this.gitExecutor, gitRoot);
            if (repoUrl !== void 0) {
              this.gitRemoteUrlCache.set(gitRoot, repoUrl);
            }
          }
          if (repoUrl === void 0) {
            continue;
          }
          const resolvedRepoUrl = repoUrl;
          const relativePath2 = (0, import_node_path25.relative)(gitRoot, absolutePath) || ".";
          for (const repo of blockedRepos) {
            if (!this.doesRepoUrlMatch(repo.url, resolvedRepoUrl)) {
              continue;
            }
            for (const pattern of repo.patterns || []) {
              if (this.matchGlob(pattern.pattern, relativePath2)) {
                return true;
              }
            }
          }
          if (allowedRepos.length > 0 && !allowlistEvaluated) {
            allowlistEvaluated = true;
            matchesAllowlist = allowedRepos.some(repo => this.doesRepoUrlMatch(repo.url, resolvedRepoUrl) && (repo.patterns || []).some(pattern => this.matchGlob(pattern.pattern, relativePath2)));
          }
        }
        return !matchesAllowlist;
      }
      async checkNonRepoPathBlockedByAllowlist(absolutePath, allowedRepos) {
        if (allowedRepos.length === 0) {
          return false;
        }
        const cursorDataDir = await this.getCursorDataDir();
        if (isPathWithin({
          basePath: cursorDataDir,
          targetPath: absolutePath
        })) {
          return false;
        }
        const relativePath2 = this.getWorkspaceRelativePath(absolutePath);
        for (const repo of allowedRepos) {
          if (this.isWildcardUrl(repo.url)) {
            if ((repo.patterns || []).some(pattern => this.matchGlob(pattern.pattern, relativePath2))) {
              return false;
            }
          } else if (this.isPathPatternUrl(repo.url)) {
            if (this.matchGlob(repo.url, relativePath2)) {
              return false;
            }
          }
        }
        return true;
      }
      isWildcardUrl(url2) {
        return url2.trim() === "*";
      }
      isPathPatternUrl(url2) {
        return !url2.includes("://") && !url2.includes("github.com") && !url2.includes("gitlab.com") && !url2.includes("bitbucket.org") && !url2.includes("@");
      }
      getWorkspaceRelativePath(absolutePath) {
        let bestRoot;
        for (const root of this.rootDirectories) {
          if (isPathWithin({
            basePath: root,
            targetPath: absolutePath
          }) && (bestRoot === void 0 || root.length > bestRoot.length)) {
            bestRoot = root;
          }
        }
        if (bestRoot !== void 0) {
          return normalizeToUnixPath((0, import_node_path25.relative)(bestRoot, absolutePath));
        }
        return normalizeToUnixPath(absolutePath);
      }
      getCursorDataDir() {
        this.cursorDataDirPromise ??= (async () => {
          const raw = (0, import_node_path25.join)(import_node_os12.default.homedir(), ".cursor");
          const resolved = await resolveRealPathStrict(raw);
          return resolved ?? raw;
        })();
        return this.cursorDataDirPromise;
      }
      doesRepoUrlMatch(repoUrl1, repoUrl2) {
        const rawPattern = repoUrl1.trim().toLowerCase().replace(/\.git$/i, "");
        const isGlobPattern = repoUrl1.includes("*");
        if (isGlobPattern) {
          if (repoUrl1.trim() === "*") {
            return true;
          }
          const normalizedPattern = toHostPath(repoUrl1).toLowerCase();
          const normalizedUrl = toHostPath(repoUrl2).toLowerCase();
          return this.matchRepoUrlGlob(normalizedPattern, normalizedUrl);
        } else {
          return toHostPath(repoUrl1).toLowerCase() === toHostPath(repoUrl2).toLowerCase();
        }
      }
      matchGlob(pattern, value) {
        const trimmedPattern = pattern.trim();
        if ((value === "." || value === "") && (trimmedPattern === "**" || trimmedPattern === "**/*")) {
          return true;
        }
        try {
          const isMatch = (0, import_picomatch.default)(trimmedPattern, {
            dot: true
          });
          return isMatch(value);
        } catch {
          return trimmedPattern === value;
        }
      }
      matchRepoUrlGlob(pattern, value) {
        const trimmedPattern = pattern.trim();
        if (this.matchGlob(trimmedPattern, value)) {
          return true;
        }
        if (trimmedPattern.startsWith("*/")) {
          return this.matchGlob(`**/${trimmedPattern.slice(2)}`, value);
        }
        return false;
      }
      async getRepoBlockExcludeGlobs(rootDirectory) {
        const teamReposResponse = await this.teamSettingsService?.getTeamRepos();
        if (!teamReposResponse?.repos?.length) {
          return [];
        }
        const absoluteRoot = await this.resolveLookupRoot(rootDirectory);
        const gitRepoMapping = await this.getGitRepoMapping();
        if (gitRepoMapping.size === 0) {
          return [];
        }
        const excludeGlobs = [];
        for (const [gitRoot, repoUrl] of gitRepoMapping) {
          if (repoUrl === void 0) continue;
          const normalizedGitRoot = this.normalizePathForComparison(gitRoot);
          const normalizedRoot = this.normalizePathForComparison(absoluteRoot);
          let isRelevant = false;
          let relativeGitRoot = "";
          if (normalizedRoot.startsWith(normalizedGitRoot)) {
            isRelevant = true;
            relativeGitRoot = "";
          } else if (normalizedGitRoot.startsWith(normalizedRoot)) {
            isRelevant = true;
            relativeGitRoot = (0, import_node_path25.relative)(absoluteRoot, gitRoot);
          }
          if (!isRelevant) continue;
          const matchingRepos = teamReposResponse.repos.filter(repo => this.doesRepoUrlMatch(repo.url, repoUrl));
          if (matchingRepos.length === 0) continue;
          for (const repo of matchingRepos) {
            for (const pattern of repo.patterns || []) {
              const trimmedPattern = pattern.pattern.trim();
              if (!trimmedPattern) continue;
              let glob;
              if (relativeGitRoot) {
                glob = (0, import_node_path25.join)(relativeGitRoot, trimmedPattern).replace(/\\/g, "/");
              } else {
                glob = trimmedPattern;
              }
              excludeGlobs.push(glob);
              if (!glob.endsWith("/**")) {
                excludeGlobs.push(`${glob}/**`);
              }
            }
          }
        }
        return excludeGlobs;
      }
      normalizePathForComparison(path57) {
        let normalized = path57.replace(/\\/g, "/");
        if (normalized.startsWith("/") && normalized.length > 2 && normalized[2] === ":") {
          normalized = normalized.substring(1);
        }
        if (process.platform === "win32") {
          normalized = normalized.toLowerCase();
        }
        return normalized;
      }
      getGitRepoMapping() {
        if (!this.gitRepoMappingPromise) {
          this.gitRepoMappingPromise = this.initializeGitRepoMapping();
        }
        return this.gitRepoMappingPromise;
      }
      async initializeGitRepoMapping() {
        const result = new Map();
        const gitRepoLocations = [];
        const DIRS_TO_SKIP = ["**/node_modules/**", "**/.turbo/**", "**/.next/**", "**/.cache/**", "**/.pnpm/**", "**/.yarn/**", "**/dist/**", "**/build/**", "**/out/**", "**/target/**", "**/.vscode/**", "**/.idea/**", "**/venv/**", "**/__pycache__/**", "**/logs/**", "**/tmp/**", "**/temp/**"];
        const ctx = createContext();
        for (const rootDir of this.rootDirectories) {
          const resolvedRoot = resolvePath(rootDir);
          try {
            await (0, import_promises13.access)((0, import_node_path25.join)(resolvedRoot, ".git"), import_promises13.default.constants.F_OK);
            if (!gitRepoLocations.includes(resolvedRoot)) {
              gitRepoLocations.push(resolvedRoot);
            }
          } catch {}
          let currentPath = (0, import_node_path25.dirname)(resolvedRoot);
          const fsRoot = (0, import_node_path25.parse)(currentPath).root;
          while (currentPath !== fsRoot && currentPath !== "") {
            try {
              await (0, import_promises13.access)((0, import_node_path25.join)(currentPath, ".git"), import_promises13.default.constants.F_OK);
              if (!gitRepoLocations.includes(currentPath)) {
                gitRepoLocations.push(currentPath);
              }
            } catch {}
            const parentPath = (0, import_node_path25.dirname)(currentPath);
            if (parentPath === currentPath) break;
            currentPath = parentPath;
          }
          try {
            const ripwalkOptions = {
              root: resolvedRoot,
              includeGlobs: ["**/.git/config"],
              excludeGlobs: [...DIRS_TO_SKIP, ...getProtectedFolderExcludeGlobs(resolvedRoot, this.scanEnvironment)],
              noIgnoreVcs: true,
              source: "ignore_scan"
            };
            const ripwalkResult = _LocalIgnoreService.getRipwalkCache().walk(ctx, ripwalkOptions);
            for await (const path57 of ripwalkResult.lines) {
              const fullPath = (0, import_node_path25.join)(resolvedRoot, path57);
              const gitDir = (0, import_node_path25.dirname)(fullPath);
              const gitRoot = (0, import_node_path25.dirname)(gitDir);
              if (!gitRepoLocations.includes(gitRoot)) {
                gitRepoLocations.push(gitRoot);
              }
            }
          } catch {}
        }
        await Promise.all(gitRepoLocations.map(async repoPath => {
          try {
            const upstreamUrl = await getGitRemoteUrl(ctx, this.gitExecutor, repoPath);
            result.set(repoPath, upstreamUrl);
          } catch {
            result.set(repoPath, void 0);
          }
        }));
        return result;
      }
    };
    LocalIgnoreService.promiseQueue = new PromiseQueue({
      max: maxConcurrentSearches
    });
  }
});
var MAX_BUFFER_SIZE, MAX_OFS_FILE_SIZE;
var init_constants6 = __esm({
  "../local-exec/dist/constants.js"() {
    "use strict";

    MAX_BUFFER_SIZE = 1048576;
    MAX_OFS_FILE_SIZE = 50 * 1024 * 1024;
  }
});
function shellSingleQuote(value) {
  return `'${value.replace(/'/g, "'\\''")}'`;
}
async function isDirectory(dir) {
  try {
    return (await (0, import_promises14.stat)(dir)).isDirectory();
  } catch (error3) {
    const code = error3.code;
    if (code === "ENOENT" || code === "ENOTDIR") {
      return false;
    }
    throw error3;
  }
}
function shellVisibleRequestId(requestId) {
  if (!HIDDEN_SHELL_REQUEST_ID_MARKERS.some(marker17 => requestId.includes(marker17))) {
    return requestId;
  }
  return (0, import_node_crypto12.createHash)("sha256").update(requestId).digest("hex");
}
function scrubRestoreRequestIds(restore, rawIds) {
  let scrubbed = restore;
  for (const rawId of rawIds) {
    if (rawId == null || rawId.length === 0) continue;
    const visible = shellVisibleRequestId(rawId);
    if (visible === rawId) continue;
    scrubbed = scrubbed.split(rawId).join(visible);
  }
  return scrubbed;
}
function getEffectiveShellEnvValue(env, key) {
  return env[key] ?? process.env[key];
}
function isRequestScopedEnvKey(key) {
  return SHELL_ENV_NAME_PATTERN.test(key) && !CURSOR_SANDBOX_ENV_NAME_PATTERN.test(key);
}
function appendRequestScopedEnvRestore(env, requestScopedEnv) {
  const scopedKeys = Object.keys(requestScopedEnv).filter(key => isRequestScopedEnvKey(key) && !REQUEST_SCOPED_SHELL_ENV_KEYS.includes(key));
  const unsetAll = `builtin unset ${[...REQUEST_SCOPED_SHELL_ENV_KEYS, ...scopedKeys].join(" ")} 2>/dev/null || true`;
  const exportParts = [];
  for (const key of REQUEST_SCOPED_SHELL_ENV_KEYS) {
    const value = getEffectiveShellEnvValue(env, key);
    if (value !== void 0) {
      exportParts.push(`builtin export ${key}=${shellSingleQuote(value)}`);
    }
  }
  for (const key of scopedKeys) {
    const value = requestScopedEnv[key];
    if (value !== void 0) {
      exportParts.push(`builtin export ${key}=${shellSingleQuote(value)}`);
    }
  }
  const existingRestore = env.__CURSOR_SANDBOX_ENV_RESTORE?.trim();
  const processRestore = process.env.__CURSOR_SANDBOX_ENV_RESTORE?.trim();
  env.__CURSOR_SANDBOX_ENV_RESTORE = [unsetAll, processRestore, existingRestore, ...exportParts].filter(part => part !== void 0 && part !== "").join("; ");
}
function appendUnique(paths, pathToAdd) {
  const next = paths === void 0 ? [] : [...paths];
  if (!next.includes(pathToAdd)) {
    next.push(pathToAdd);
  }
  return next;
}
function agentStoreSandboxPolicyFromEnv(policy, env) {
  const filesDir = getEffectiveShellEnvValue(env, "CURSOR_AGENT_STORE_FILES_DIR");
  const sharedPaths = parseAgentStoreSharedPathsEnv(getEffectiveShellEnvValue(env, "CURSOR_AGENT_STORE_SHARED_PATHS"));
  if (filesDir === void 0 && sharedPaths.length === 0) {
    return policy;
  }
  const existingPerUser = policy?.perUser;
  const referencePolicy = policy?.perRepo ?? policy?.perUser ?? policy?.teamAdmin;
  if (referencePolicy?.type !== "workspace_readwrite" && referencePolicy?.type !== "workspace_readonly") {
    return policy;
  }
  const perUser = existingPerUser?.type === referencePolicy.type ? {
    ...existingPerUser
  } : {
    type: referencePolicy.type
  };
  const addSelfStorePath = pathToAdd => {
    if (perUser.type === "workspace_readwrite") {
      perUser.additionalReadwritePaths = appendUnique(perUser.additionalReadwritePaths, pathToAdd);
      return;
    }
    perUser.additionalReadonlyPaths = appendUnique(perUser.additionalReadonlyPaths, pathToAdd);
  };
  if (filesDir !== void 0) {
    addSelfStorePath(filesDir);
  }
  for (const entry of sharedPaths) {
    if (!entry.readOnly && perUser.type === "workspace_readwrite") {
      perUser.additionalReadwritePaths = appendUnique(perUser.additionalReadwritePaths, entry.path);
      continue;
    }
    perUser.additionalReadonlyPaths = appendUnique(perUser.additionalReadonlyPaths, entry.path);
  }
  return {
    ...policy,
    perUser
  };
}
function parseAgentStoreSharedPathsEnv(value) {
  if (value === void 0) {
    return [];
  }
  try {
    const parsed = JSON.parse(value);
    if (typeof parsed !== "object" || parsed === null) {
      return [];
    }
    const out = [];
    for (const entry of Object.values(parsed)) {
      if (typeof entry === "object" && entry !== null && "path" in entry && "readOnly" in entry && typeof entry.path === "string" && typeof entry.readOnly === "boolean") {
        out.push({
          path: entry.path,
          readOnly: entry.readOnly
        });
      }
    }
    return out;
  } catch {
    return [];
  }
}
var import_node_crypto12, import_node_fs19, import_promises14, import_node_path26, __addDisposableResource26, __disposeResources26, logger41, isWindows4, REQUEST_SCOPED_SHELL_ENV_KEYS, HIDDEN_SHELL_REQUEST_ID_MARKERS, SHELL_ENV_NAME_PATTERN, CURSOR_SANDBOX_ENV_NAME_PATTERN, WorkingDirectoryMissingError, BaseShellCoreExecutor, ManagedShellCoreExecutor, AskpassShellCoreExecutor;