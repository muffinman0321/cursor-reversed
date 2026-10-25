function CF_(e, t) {
  return {
    mcp: e.hasMcpAllowlist ? e.mcp : t.mcpAllowlist ?? e.mcp,
    terminal: e.hasTerminalAllowlist ? e.terminal : t.terminalAllowlist ?? e.terminal,
    approvalMode: e.hasApprovalMode ? e.approvalMode : t.approvalMode,
    autoRunInstructions: {
      allowInstructions: e.hasAutoRunAllowInstructions ? e.autoRunInstructions.allowInstructions : t.autoRun?.allowInstructions ?? e.autoRunInstructions.allowInstructions,
      blockInstructions: e.hasAutoRunBlockInstructions ? e.autoRunInstructions.blockInstructions : t.autoRun?.blockInstructions ?? e.autoRunInstructions.blockInstructions
    },
    hasMcpAllowlist: e.hasMcpAllowlist || t.mcpAllowlist !== void 0,
    hasTerminalAllowlist: e.hasTerminalAllowlist || t.terminalAllowlist !== void 0,
    hasApprovalMode: e.hasApprovalMode || t.approvalMode !== void 0,
    hasAutoRunAllowInstructions: e.hasAutoRunAllowInstructions || t.autoRun?.allowInstructions !== void 0,
    hasAutoRunBlockInstructions: e.hasAutoRunBlockInstructions || t.autoRun?.blockInstructions !== void 0
  };
}
function TF_(e, t) {
  return {
    mcpAllowlist: e.mcpAllowlist ?? t.mcpAllowlist,
    terminalAllowlist: e.terminalAllowlist ?? t.terminalAllowlist,
    approvalMode: e.approvalMode ?? t.approvalMode
  };
}
function X7h({
  isDashboardAdminControlled: e,
  isPermissionsFileAdminControlled: t,
  permissionsFileOverridesAutoRun: n,
  permissionsFileHasAllowlist: i,
  dashboardOrIdeAllowlist: r,
  permissionsFileAllowlist: s,
  permissionsFileApprovalMode: o
}) {
  return e ? n && t && i ? s : r : t ? i || o !== void 0 ? s : [] : o !== void 0 || s.length > 0 ? s : r;
}
function EF_({
  isDashboardAdminControlled: e,
  isPermissionsFileAdminControlled: t,
  permissionsFileOverridesAutoRun: n,
  permissionsFileHasAllowlist: i,
  permissionsFileHasApprovalMode: r,
  dashboardOrIdeSource: s,
  permissionsFileAllowlistSource: o,
  permissionsFileApprovalModeSource: a
}) {
  return e ? n && t && i ? o ?? "adminPermissionsFile" : "dashboard" : t ? i ? o ?? "adminPermissionsFile" : r ? a ?? "adminPermissionsFile" : "adminPermissionsFile" : i ? o ?? "userPermissionsFile" : r ? a ?? "userPermissionsFile" : s;
}
function IF_({
  isDashboardAdminControlled: e,
  isPermissionsFileAdminControlled: t,
  permissionsFileOverridesAutoRun: n,
  permissionsFileHasApprovalMode: i,
  permissionsFileApprovalMode: r
}) {
  if (!(e && (!n || !t))) return i ? r : void 0;
}
var y2o,
  Z7h,
  e2e,
  Nsr,
  irt = W({
    "composerEffectiveAllowlistService.js"() {
      "use strict";

      I(), gn(), Ct(), STt(), we(), hi(), qn(), Qt(), Wi(), nt(), Mn(), ul(), g9(), Xa(), Tu(), Na(), I1(), Ks(), B0(), mpe(), di(), aF_(), vF_(), SF_(), y2o = "remote_permissions_file_path_admin", Z7h = 256 * 1024, e2e = vn("composerEffectiveAllowlistService"), Nsr = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l) {
          super(), this._fileService = e, this._pathService = t, this._productService = n, this._uriIdentityService = i, this._reactiveStorageService = r, this._adminSettingsService = s, this._experimentService = o, this._workspaceContextService = a, this._gitContextService = c, this._jsonEditingService = l, this._onDidChangePermissionsFile = this._register(new be()), this.onDidChangePermissionsFile = this._onDidChangePermissionsFile.event, this._permissionsFileAllowlists = {
            mcp: [],
            terminal: []
          }, this._permissionsFileAutoRunInstructions = {
            allowInstructions: [],
            blockInstructions: []
          }, this._hasAdminConfiguredPermissionsFilePaths = !1, this._permissionsFileAutoRunOverrides = {}, this._permissionsFileHasAutoRunField = {
            mcp: !1,
            terminal: !1,
            approvalMode: !1
          }, this._permissionsFileAutoRunFieldSources = {}, this._projectPermissionsFileAutoRunInstructions = {
            allowInstructions: [],
            blockInstructions: []
          }, this._projectPermissionsFilePaths = [], this._userSandboxReadAccess = {}, this._repoSandboxReadAccess = {}, this._sandboxJsonFilePaths = [], this._sandboxJsonWatchers = this._register(new on()), this._permissionsFilesLoad = Promise.resolve(), this._permissionsFileWrites = new see(), this._loadPermissionsFiles(), this._register(this._fileService.onDidFilesChange(u => this._onDidFilesChange(u))), this._register(this._workspaceContextService.onDidChangeWorkspaceFolders(() => {
            this._loadPermissionsFiles();
          })), this._register(this._adminSettingsService.onDidChange(() => {
            this._loadPermissionsFiles();
          })), this._register(this._experimentService.onDidChangeGates(u => {
            (u.changedGates === void 0 || u.changedGates.has(y2o)) && this._loadPermissionsFiles();
          }));
        }
        async _onDidFilesChange(e) {
          if ((await this._getCandidatePermissionsFilePaths()).some(n => e.affects(n))) {
            await this._loadPermissionsFiles();
            return;
          }
          if (this._projectPermissionsFilePaths.some(n => e.affects(n)) || nF_(e)) {
            await this._loadPermissionsFiles();
            return;
          }
          this._sandboxJsonFilePaths.some(n => e.affects(n)) && (await this._loadPermissionsFiles());
        }
        _getWorkspaceFolderPath(e) {
          return e.scheme === ft.file && Ho ? e.fsPath : e.path;
        }
        _uriFromFilesystemPath(e, t) {
          if (e.scheme === ft.file) return Ae.file(t);
          const n = t.startsWith("/") ? t : `/${t}`;
          return e.with({
            path: n
          });
        }
        _getConfiguredPermissionsFilePaths(e) {
          const n = this._adminSettingsService.getCached()[e];
          return Array.isArray(n) ? n.filter(i => typeof i == "string" && i.trim() !== "").map(i => i.trim()) : [];
        }
        _resolveHomePath(e, t) {
          return fF_(e, t, this._uriIdentityService.extUri);
        }
        _getDefaultPermissionsFilePath(e) {
          const t = this._productService.dataFolderName ?? ".cursor";
          return this._uriIdentityService.extUri.joinPath(e, t, "permissions.json");
        }
        _isRemotePermissionsFilePathAdminEnabled() {
          return this._experimentService.checkFeatureGate(y2o, {
            disableExposureLog: !1
          });
        }
        _isPermissionsFileAutoRunOverrideEnabled() {
          return this._isRemotePermissionsFilePathAdminEnabled() ? this._adminSettingsService.getCached().permissionsFileOverridesAutoRun === !0 : !1;
        }
        async _getConfiguredCandidatePermissionsFilePaths() {
          const e = await this._pathService.userHome({
              preferLocal: !1
            }),
            t = await this._pathService.userHome({
              preferLocal: !0
            }),
            n = this._getConfiguredPermissionsFilePaths("remotePermissionsFilePaths").map(r => this._resolveHomePath(e, r)).filter(r => r !== void 0),
            i = this._getConfiguredPermissionsFilePaths("localPermissionsFilePath").map(r => this._resolveHomePath(t, r)).filter(r => r !== void 0);
          return {
            remote: n,
            local: i
          };
        }
        async _getCandidatePermissionsFilePaths() {
          const e = await this._pathService.userHome({
            preferLocal: !1
          });
          if (!this._isRemotePermissionsFilePathAdminEnabled()) return [this._getDefaultPermissionsFilePath(e)];
          const t = await this._getConfiguredCandidatePermissionsFilePaths();
          return t.remote.length === 0 && t.local.length === 0 ? [this._getDefaultPermissionsFilePath(e)] : [...t.remote, ...t.local];
        }
        async _getFirstExistingPermissionsFilePath(e) {
          for (const t of e) if (await this._fileService.exists(t)) return t;
        }
        async _getSelectedPermissionsFilePaths() {
          if (!this._isRemotePermissionsFilePathAdminEnabled()) {
            const s = await this._pathService.userHome({
                preferLocal: !1
              }),
              o = this._getDefaultPermissionsFilePath(s);
            return {
              files: (await this._fileService.exists(o)) ? [{
                filePath: o,
                source: "default"
              }] : [],
              hasAdminConfiguredPermissionsFilePaths: !1
            };
          }
          const e = await this._getConfiguredCandidatePermissionsFilePaths(),
            t = e.remote.length > 0 || e.local.length > 0;
          if (!t) {
            const s = await this._pathService.userHome({
                preferLocal: !1
              }),
              o = this._getDefaultPermissionsFilePath(s);
            return {
              files: (await this._fileService.exists(o)) ? [{
                filePath: o,
                source: "default"
              }] : [],
              hasAdminConfiguredPermissionsFilePaths: !1
            };
          }
          const n = await this._getFirstExistingPermissionsFilePath(e.remote),
            i = await this._getFirstExistingPermissionsFilePath(e.local),
            r = [];
          return n !== void 0 && r.push({
            filePath: n,
            source: "remote"
          }), i !== void 0 && r.push({
            filePath: i,
            source: "local"
          }), {
            files: r,
            hasAdminConfiguredPermissionsFilePaths: t
          };
        }
        async _getProjectPermissionsCandidateFilePathGroups() {
          const e = this._uriIdentityService.extUri,
            t = [];
          for (const n of this._workspaceContextService.getWorkspace().folders) {
            const i = this._getWorkspaceFolderPath(n.uri);
            let r = n.uri;
            try {
              const s = await this._gitContextService.getGitRoot(i);
              s !== void 0 && (r = this._uriFromFilesystemPath(n.uri, s));
            } catch {}
            t.push({
              projectRootUri: r,
              workspaceFolderUri: n.uri
            });
          }
          return tF_(t, e);
        }
        _loadPermissionsFiles() {
          return this._permissionsFilesLoad = this._permissionsFilesLoad.catch(() => {}).then(async () => {
            await Promise.all([this._loadPermissionsFile(), this._loadProjectPermissionsFiles(), this._loadSandboxReadAccessFiles()]), this._onDidChangePermissionsFile.fire();
          }), this._permissionsFilesLoad;
        }
        async _loadProjectPermissionsFiles() {
          const e = await this._getProjectPermissionsCandidateFilePathGroups(),
            t = [],
            n = [];
          for (const i of e) {
            const r = [];
            for (const s of i) try {
              if (!(await this._fileService.exists(s))) continue;
              const o = await this._fileService.readFile(s),
                a = iF_(o.value.toString());
              a !== void 0 && (r.push(a), n.push(s));
            } catch {}
            r.length > 0 && t.push(r);
          }
          this._projectPermissionsFilePaths = n, this._projectPermissionsFileAutoRunInstructions = oF_(t);
        }
        async _readSandboxReadAccessFile(e) {
          if (e === void 0 || !(await this._fileService.exists(e))) return {};
          try {
            const t = await this._fileService.readFile(e, {
              limits: {
                size: Z7h
              }
            });
            return yF_(t.value.toString()) ?? {};
          } catch {
            return {};
          }
        }
        async _loadSandboxReadAccessFiles() {
          const e = await this._pathService.userHome({
              preferLocal: !1
            }),
            t = this._productService.dataFolderName ?? ".cursor",
            n = this._uriIdentityService.extUri.joinPath(e, t, "sandbox.json"),
            i = this._workspaceContextService.getWorkspace().folders[0],
            r = i === void 0 ? void 0 : this._uriIdentityService.extUri.joinPath(i.uri, ".cursor", "sandbox.json");
          this._sandboxJsonFilePaths = r === void 0 ? [n] : [n, r];
          const s = new We();
          for (const c of this._sandboxJsonFilePaths) s.add(this._fileService.watch(this._uriIdentityService.extUri.dirname(c)));
          this._sandboxJsonWatchers.value = s;
          const [o, a] = await Promise.all([this._readSandboxReadAccessFile(n), this._readSandboxReadAccessFile(r)]);
          this._userSandboxReadAccess = o, this._repoSandboxReadAccess = a;
        }
        async _loadPermissionsFile() {
          let e = !1;
          try {
            const t = await this._getSelectedPermissionsFilePaths(),
              n = t.files;
            if (e = t.hasAdminConfiguredPermissionsFilePaths, this._hasAdminConfiguredPermissionsFilePaths = e, this._userPermissionsFilePath = n.find(o => o.source === "default")?.filePath, n.length === 0) {
              this._permissionsFileAllowlists = {
                mcp: [],
                terminal: []
              }, this._permissionsFileApprovalMode = void 0, this._permissionsFileAutoRunInstructions = {
                allowInstructions: [],
                blockInstructions: []
              }, this._permissionsFileAutoRunOverrides = {}, this._permissionsFileHasAutoRunField = {
                mcp: !1,
                terminal: !1,
                approvalMode: !1
              }, this._permissionsFileAutoRunFieldSources = {};
              return;
            }
            let i = {
                mcp: [],
                terminal: [],
                approvalMode: void 0,
                autoRunInstructions: {
                  allowInstructions: [],
                  blockInstructions: []
                },
                hasMcpAllowlist: !1,
                hasTerminalAllowlist: !1,
                hasApprovalMode: !1,
                hasAutoRunAllowInstructions: !1,
                hasAutoRunBlockInstructions: !1
              },
              r = {};
            const s = {};
            for (const {
              filePath: o,
              source: a
            } of n) {
              const c = await this._fileService.readFile(o),
                l = Qit(c.value.toString()),
                u = wF_(l);
              s.mcp === void 0 && u.mcpAllowlist !== void 0 && (s.mcp = a), s.terminal === void 0 && u.terminalAllowlist !== void 0 && (s.terminal = a), s.approvalMode === void 0 && u.approvalMode !== void 0 && (s.approvalMode = a), i = CF_(i, u), r = TF_(r, u);
            }
            this._permissionsFileAllowlists = {
              mcp: i.mcp,
              terminal: i.terminal
            }, this._permissionsFileApprovalMode = i.approvalMode, this._permissionsFileAutoRunInstructions = i.autoRunInstructions, this._permissionsFileAutoRunOverrides = r, this._permissionsFileHasAutoRunField = {
              mcp: r.mcpAllowlist !== void 0,
              terminal: r.terminalAllowlist !== void 0,
              approvalMode: r.approvalMode !== void 0
            }, this._permissionsFileAutoRunFieldSources = s;
          } catch {
            this._hasAdminConfiguredPermissionsFilePaths = e, this._userPermissionsFilePath = void 0, this._permissionsFileAllowlists = {
              mcp: [],
              terminal: []
            }, this._permissionsFileApprovalMode = void 0, this._permissionsFileAutoRunInstructions = {
              allowInstructions: [],
              blockInstructions: []
            }, this._permissionsFileAutoRunOverrides = {}, this._permissionsFileHasAutoRunField = {
              mcp: !1,
              terminal: !1,
              approvalMode: !1
            }, this._permissionsFileAutoRunFieldSources = {};
          }
        }
        getPermissionsFileMcpAllowlist() {
          return this._permissionsFileAllowlists.mcp;
        }
        getPermissionsFileTerminalAllowlist() {
          return this._permissionsFileAllowlists.terminal;
        }
        getPermissionsFileApprovalMode() {
          return this._permissionsFileApprovalMode;
        }
        getPermissionsFileAutoRunInstructions() {
          return {
            allowInstructions: [...this._permissionsFileAutoRunInstructions.allowInstructions],
            blockInstructions: [...this._permissionsFileAutoRunInstructions.blockInstructions]
          };
        }
        getProjectPermissionsFileAutoRunInstructions() {
          return {
            allowInstructions: [...this._projectPermissionsFileAutoRunInstructions.allowInstructions],
            blockInstructions: [...this._projectPermissionsFileAutoRunInstructions.blockInstructions]
          };
        }
        getEffectivePermissionsFileApprovalMode() {
          const e = lE();
          return IF_({
            isDashboardAdminControlled: e.isAdminControlled,
            isPermissionsFileAdminControlled: this._hasAdminConfiguredPermissionsFilePaths,
            permissionsFileOverridesAutoRun: this._isPermissionsFileAutoRunOverrideEnabled(),
            permissionsFileHasApprovalMode: this._permissionsFileHasAutoRunField.approvalMode,
            permissionsFileApprovalMode: e.isAdminControlled ? this._permissionsFileAutoRunOverrides.approvalMode : this._permissionsFileApprovalMode
          });
        }
        getEffectivePermissionsFileApprovalModeSource() {
          if (this.getEffectivePermissionsFileApprovalMode() !== void 0) return this._permissionsFileSourceToAutoRunControlSource(this._permissionsFileAutoRunFieldSources.approvalMode) ?? (this._hasAdminConfiguredPermissionsFilePaths ? "adminPermissionsFile" : "userPermissionsFile");
        }
        hasAdminConfiguredPermissionsFilePaths() {
          return this._hasAdminConfiguredPermissionsFilePaths;
        }
        _permissionsFileSourceToAutoRunControlSource(e) {
          switch (e) {
            case "remote":
              return "adminRemotePermissionsFile";
            case "local":
              return "adminLocalPermissionsFile";
            case "default":
              return "userPermissionsFile";
            case void 0:
              return;
          }
        }
        _getEffectiveAllowlistSource(e) {
          const t = lE(),
            n = this._permissionsFileHasAutoRunField[e],
            i = this._permissionsFileSourceToAutoRunControlSource(this._permissionsFileAutoRunFieldSources[e]),
            r = this._permissionsFileSourceToAutoRunControlSource(this._permissionsFileAutoRunFieldSources.approvalMode);
          return EF_({
            isDashboardAdminControlled: t.isAdminControlled,
            isPermissionsFileAdminControlled: this._hasAdminConfiguredPermissionsFilePaths,
            permissionsFileOverridesAutoRun: this._isPermissionsFileAutoRunOverrideEnabled(),
            permissionsFileHasAllowlist: n,
            permissionsFileHasApprovalMode: this._permissionsFileHasAutoRunField.approvalMode,
            dashboardOrIdeSource: t.isAdminControlled ? "dashboard" : "ide",
            permissionsFileAllowlistSource: i,
            permissionsFileApprovalModeSource: r
          });
        }
        getEffectiveMcpAllowlistSource() {
          return this._getEffectiveAllowlistSource("mcp");
        }
        getEffectiveTerminalAllowlistSource() {
          return this._getEffectiveAllowlistSource("terminal");
        }
        isDashboardTerminalAllowlistOverriddenByPermissionsFile() {
          return lE().isAdminControlled && this._isPermissionsFileAutoRunOverrideEnabled() && this._hasAdminConfiguredPermissionsFilePaths && this._permissionsFileHasAutoRunField.terminal;
        }
        shouldPermissionsFileConstrainUnrestrictedMode() {
          const e = lE();
          if (e.isAdminControlled && !this._isPermissionsFileAutoRunOverrideEnabled()) return !1;
          const t = e.isAdminControlled ? this._permissionsFileAutoRunOverrides.approvalMode : this._permissionsFileApprovalMode;
          if (t === "unrestricted") return !1;
          if (t === "allowlist" || t === "manual") return !0;
          const n = e.isAdminControlled ? this._permissionsFileAutoRunOverrides.mcpAllowlist ?? [] : this._permissionsFileAllowlists.mcp,
            i = e.isAdminControlled ? this._permissionsFileAutoRunOverrides.terminalAllowlist ?? [] : this._permissionsFileAllowlists.terminal;
          return n.length > 0 || i.length > 0;
        }
        getEffectiveMcpAllowlist() {
          const e = lE(),
            t = e.mcpAllowedTools ?? [],
            n = e.isAdminControlled ? this._permissionsFileAutoRunOverrides.mcpAllowlist ?? [] : this._permissionsFileAllowlists.mcp;
          return X7h({
            isDashboardAdminControlled: e.isAdminControlled,
            isPermissionsFileAdminControlled: this._hasAdminConfiguredPermissionsFilePaths,
            permissionsFileOverridesAutoRun: this._isPermissionsFileAutoRunOverrideEnabled(),
            permissionsFileHasAllowlist: this._permissionsFileHasAutoRunField.mcp,
            dashboardOrIdeAllowlist: t,
            permissionsFileAllowlist: n,
            permissionsFileApprovalMode: this._permissionsFileApprovalMode
          });
        }
        getEffectiveTerminalAllowlist() {
          const e = lE(),
            t = e.allowedCommands ?? [],
            n = this._reactiveStorageService.applicationUserPersistentStorage.composerState.yoloCommandAllowlist ?? [],
            i = e.isAdminControlled ? this._permissionsFileAutoRunOverrides.terminalAllowlist ?? [] : this._permissionsFileAllowlists.terminal;
          return X7h({
            isDashboardAdminControlled: e.isAdminControlled,
            isPermissionsFileAdminControlled: this._hasAdminConfiguredPermissionsFilePaths,
            permissionsFileOverridesAutoRun: this._isPermissionsFileAutoRunOverrideEnabled(),
            permissionsFileHasAllowlist: this._permissionsFileHasAutoRunField.terminal,
            dashboardOrIdeAllowlist: e.isAdminControlled ? t : n,
            permissionsFileAllowlist: i,
            permissionsFileApprovalMode: this._permissionsFileApprovalMode
          });
        }
        canAddToAllowlistFromIde(e) {
          return lE().isAdminControlled || this._hasAdminConfiguredPermissionsFilePaths || this._permissionsFileApprovalMode !== void 0 ? !1 : e === "mcp" ? this._permissionsFileAllowlists.mcp.length === 0 : this._permissionsFileAllowlists.terminal.length === 0;
        }
        _getTerminalAllowlistSaveTarget() {
          if (this.canAddToAllowlistFromIde("terminal")) return {
            kind: "ide"
          };
          if (!(lE().isAdminControlled || this._permissionsFileApprovalMode === "manual" || this._userPermissionsFilePath === void 0)) return {
            kind: "userPermissionsFile",
            filePath: this._userPermissionsFilePath
          };
        }
        canSaveTerminalAllowlistEntries() {
          return this._getTerminalAllowlistSaveTarget() !== void 0;
        }
        async saveTerminalAllowlistEntries(e) {
          const t = this._getTerminalAllowlistSaveTarget();
          if (t !== void 0) switch (t.kind) {
            case "ide":
              this._reactiveStorageService.setApplicationUserPersistentStorage("composerState", "yoloCommandAllowlist", n => [...new Set([...(n ?? []), ...e])]);
              return;
            case "userPermissionsFile":
              await this._permissionsFileWrites.queue(async () => {
                const n = new Set(this._permissionsFileAllowlists.terminal),
                  i = [...new Set(e)].filter(r => !n.has(r));
                i.length !== 0 && (await this._jsonEditingService.write(t.filePath, i.map(r => ({
                  path: ["terminalAllowlist", -1],
                  value: r
                })), !0), await this._loadPermissionsFiles());
              });
              return;
            default:
              {
                const n = t;
                throw new Error(`Unknown terminal allowlist save target: ${JSON.stringify(n)}`);
              }
          }
        }
        getSandboxJsonReadBoundary() {
          return this._repoSandboxReadAccess.readBoundary ?? this._userSandboxReadAccess.readBoundary;
        }
        getSandboxJsonReadAllowlist() {
          return this._repoSandboxReadAccess.additionalReadPaths ?? this._userSandboxReadAccess.additionalReadPaths;
        }
        getSandboxJsonReadBoundarySource() {
          if (this._repoSandboxReadAccess.readBoundary !== void 0) return "repoSandboxJson";
          if (this._userSandboxReadAccess.readBoundary !== void 0) return "userSandboxJson";
        }
        getSandboxJsonReadAllowlistSource() {
          if (this._repoSandboxReadAccess.additionalReadPaths !== void 0) return "repoSandboxJson";
          if (this._userSandboxReadAccess.additionalReadPaths !== void 0) return "userSandboxJson";
        }
        getUserSandboxDataFolderName() {
          return this._productService.dataFolderName ?? ".cursor";
        }
      }, Nsr = re([C(0, Mi), C(1, ql), C(2, Ko), C(3, xa), C(4, Co), C(5, kw), C(6, zr), C(7, ei), C(8, Gk), C(9, KZ)], Nsr), un(e2e, Nsr, 1);
    }
  });
function Osr(e, t, n) {
  const i = new Set(),
    r = t.composerId;
  return Fsr(e, t, r, n, i, void 0, !0);
}
function Fsr(e, t, n, i, r, s, o) {
  if (r.has(n)) return;
  r.add(n);
  const a = e.getComposerData(t);
  if (!a) return;
  const c = e.getToolFormer(t);
  if (!c) return;
  const l = c.getBubbleIdByToolCallId(i) ?? c.getBubbleByShortToolCallReferenceId(i)?.bubbleId;
  if (l) return {
    composerHandle: t,
    bubbleId: l,
    rootBubbleId: s
  };
  const u = e.getLoadedConversation(t) ?? [],
    h = xF_(e, t, u, i, r, s, o);
  return h || AF_(e, t, c, a, u, i, r, s, o);
}
function xF_(e, t, n, i, r, s, o) {
  if (n.length === 0) return;
  const a = [];
  for (let c = n.length - 1; c >= 0; c--) {
    const l = n[c];
    if (!(l.capabilityType === void 0 && l.text === "")) if (l.capabilityType === fs.TOOL_FORMER) a.push(l);else break;
  }
  for (const c of a) {
    const l = c.toolFormerData;
    if (!l || l.tool !== ct.TASK_V2) continue;
    const u = l.additionalData?.status;
    if (!DF_(u)) continue;
    const h = o ? c.bubbleId : s,
      p = l.additionalData?.subagentComposerId,
      g = p ? e.getHandleIfLoaded(p) : void 0;
    if (p && g) {
      const w = Fsr(e, g, p, i, r, h, !1);
      if (w) return w;
    }
    const f = l.additionalData?.composerData;
    if (!f?.composerId) continue;
    const v = l.params?.model,
      b = eer(e, t, c.bubbleId, f.composerId, v),
      y = Fsr(e, b, f.composerId, i, r, h, !1);
    if (y) return y;
  }
}
function AF_(e, t, n, i, r, s, o, a, c) {
  let l;
  for (const u of i.subagentComposerIds ?? []) {
    if (o.has(u)) continue;
    const h = e.getHandleIfLoaded(u);
    if (!h) {
      o.add(u);
      continue;
    }
    let p = a;
    c && (p = RF_(e, n, h), p === void 0 && (l ??= MF_(r), p = l.get(u)));
    const g = Fsr(e, h, u, s, o, p, !1);
    if (g) return g;
  }
}
function RF_(e, t, n) {
  const i = e.getComposerData(n)?.subagentInfo;
  if (!i) return;
  const r = [i.toolCallId, ...[...(i.toolCallIdHistory ?? [])].reverse()];
  for (const s of r) {
    if (!s) continue;
    const o = t.getBubbleIdByToolCallId(s);
    if (o) return o;
  }
}
function MF_(e) {
  const t = new Map();
  for (const n of e) {
    const i = n.toolFormerData;
    if (!i || i.tool !== ct.TASK_V2) continue;
    const r = i.additionalData;
    r?.subagentComposerId && t.set(r.subagentComposerId, n.bubbleId), r?.composerData?.composerId && t.set(r.composerData.composerId, n.bubbleId);
    for (const s of r?.supersededSubagentComposerIds ?? []) t.set(s, n.bubbleId);
  }
  return t;
}
function DF_(e) {
  return e === "pending" || e === "loading" || e === "running";
}
var Q7h = W({
  "composerToolLookup.js"() {
    "use strict";

    I(), uu(), Vqt(), qm();
  }
});
function S2o({
  existingReviewStatus: e,
  smartModeApprovalRequestId: t
}) {
  return t !== void 0 && e !== pg.REQUESTED && e !== pg.DONE;
}
var J7h = W({
  "smartModeApprovalCardTracking.js"() {
    "use strict";

    I(), n7e();
  }
});
function PF_(e) {
  return e.reason === "smartMode" ? e.smartModeApprovalReason : void 0;
}
function LF_(e) {
  return e.reason !== "smartMode";
}
function e$h(e, t) {
  return e?.shouldAutoApproveTool ? e.shouldAutoApproveTool(t) : e?.autoApprove === !0;
}
function NF_({
  isPlaywrightTool: e,
  playwrightProtection: t,
  blockedByInternalProviderPolicy: n
}) {
  return !(e && t) && !n;
}
function OF_({
  canAllowlist: e,
  canAddToAllowlistFromIde: t,
  toolName: n,
  serverName: i
}) {
  if (!(e !== !0 || !t)) return [{
    tool: n,
    server: i
  }];
}
function t$h(e, t) {
  if (e === !0) return t?.filter(n => !zVv(n));
}
function n$h({
  canAllowlist: e,
  canSaveAllowlistEntries: t,
  candidates: n
}) {
  return t ? t$h(e, n) ?? [] : [];
}
function i$h(e) {
  if (e?.status === pg.DONE) {
    if (e.selectedOption === kF.ACCEPT) return {
      type: zZ.ACCEPT
    };
    if (e.selectedOption === kF.SKIP) return {
      type: zZ.SKIP
    };
    if (e.selectedOption === kF.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY) return {
      type: zZ.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY,
      feedback: e.finalFeedbackText || "",
      bubbleId: e.finalFeedbackBubbleId || ""
    };
    if (e.selectedOption === kF.ACCEPT_AND_ALLOW_FOLDER) return {
      type: zZ.ACCEPT_AND_ALLOW_FOLDER
    };
  }
}
function r$h(e) {
  if (e?.status === pg.DONE) {
    if (e.selectedOption === cT.RUN) return {
      type: Sz.RUN
    };
    if (e.selectedOption === cT.SKIP) return {
      type: Sz.SKIP
    };
    if (e.selectedOption === cT.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY) return {
      type: Sz.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY,
      feedback: e.finalFeedbackText || "",
      bubbleId: e.finalFeedbackBubbleId || ""
    };
    if (e.selectedOption === cT.ALLOWLIST_COMMANDS) {
      const t = e.appliedAllowlistOptionIds ?? e.selectedAllowlistOptionIds ?? e.defaultAllowlistOptionIds ?? e.candidatesForAllowlist ?? [],
        n = e.allowlistOptions && e.allowlistOptions.length > 0 ? e.allowlistOptions.filter(i => t.includes(i.id)).map(i => i.value) : t;
      return {
        type: Sz.ALLOWLIST_COMMANDS,
        commands: n
      };
    }
  }
}
function s$h(e) {
  if (e?.status === pg.DONE) {
    if (e.selectedOption === KD.RUN) return {
      type: nj.RUN
    };
    if (e.selectedOption === KD.SKIP) return {
      type: nj.SKIP
    };
    if (e.selectedOption === KD.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY) return {
      type: nj.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY,
      feedback: e.finalFeedbackText || "",
      bubbleId: e.finalFeedbackBubbleId || ""
    };
    if (e.selectedOption === KD.ALLOWLIST_TOOL) return {
      type: nj.ALLOWLIST_TOOL,
      toolName: e.toolName || ""
    };
  }
}