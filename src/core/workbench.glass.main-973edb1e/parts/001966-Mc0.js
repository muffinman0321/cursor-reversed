function Mc0(t, e) {
  return {
    mcp: t.hasMcpAllowlist ? t.mcp : e.mcpAllowlist ?? t.mcp,
    terminal: t.hasTerminalAllowlist ? t.terminal : e.terminalAllowlist ?? t.terminal,
    approvalMode: t.hasApprovalMode ? t.approvalMode : e.approvalMode,
    autoRunInstructions: {
      allowInstructions: t.hasAutoRunAllowInstructions ? t.autoRunInstructions.allowInstructions : e.autoRun?.allowInstructions ?? t.autoRunInstructions.allowInstructions,
      blockInstructions: t.hasAutoRunBlockInstructions ? t.autoRunInstructions.blockInstructions : e.autoRun?.blockInstructions ?? t.autoRunInstructions.blockInstructions
    },
    hasMcpAllowlist: t.hasMcpAllowlist || e.mcpAllowlist !== void 0,
    hasTerminalAllowlist: t.hasTerminalAllowlist || e.terminalAllowlist !== void 0,
    hasApprovalMode: t.hasApprovalMode || e.approvalMode !== void 0,
    hasAutoRunAllowInstructions: t.hasAutoRunAllowInstructions || e.autoRun?.allowInstructions !== void 0,
    hasAutoRunBlockInstructions: t.hasAutoRunBlockInstructions || e.autoRun?.blockInstructions !== void 0
  };
}
function Dc0(t, e) {
  return {
    mcpAllowlist: t.mcpAllowlist ?? e.mcpAllowlist,
    terminalAllowlist: t.terminalAllowlist ?? e.terminalAllowlist,
    approvalMode: t.approvalMode ?? e.approvalMode
  };
}
function CFf({
  isDashboardAdminControlled: t,
  isPermissionsFileAdminControlled: e,
  permissionsFileOverridesAutoRun: n,
  permissionsFileHasAllowlist: i,
  dashboardOrIdeAllowlist: r,
  permissionsFileAllowlist: s,
  permissionsFileApprovalMode: o
}) {
  return t ? n && e && i ? s : r : e ? i || o !== void 0 ? s : [] : o !== void 0 || s.length > 0 ? s : r;
}
function Nc0({
  isDashboardAdminControlled: t,
  isPermissionsFileAdminControlled: e,
  permissionsFileOverridesAutoRun: n,
  permissionsFileHasAllowlist: i,
  permissionsFileHasApprovalMode: r,
  dashboardOrIdeSource: s,
  permissionsFileAllowlistSource: o,
  permissionsFileApprovalModeSource: a
}) {
  return t ? n && e && i ? o ?? "adminPermissionsFile" : "dashboard" : e ? i ? o ?? "adminPermissionsFile" : r ? a ?? "adminPermissionsFile" : "adminPermissionsFile" : i ? o ?? "userPermissionsFile" : r ? a ?? "userPermissionsFile" : s;
}
function Lc0({
  isDashboardAdminControlled: t,
  isPermissionsFileAdminControlled: e,
  permissionsFileOverridesAutoRun: n,
  permissionsFileHasApprovalMode: i,
  permissionsFileApprovalMode: r
}) {
  if (!(t && (!n || !e))) return i ? r : void 0;
}
var P1l,
  TFf,
  rVe,
  Ups,
  hIt = L({
    "composerEffectiveAllowlistService.js"() {
      "use strict";

      E(), Xn(), qt(), gYt(), Ve(), Yi(), Ri(), Sn(), fs(), kt(), Un(), zp(), x$(), au(), sh(), Ja(), Jy(), bs(), j1(), mMe(), wr(), fc0(), Tc0(), Ac0(), P1l = "remote_permissions_file_path_admin", TFf = 256 * 1024, rVe = Qn("composerEffectiveAllowlistService"), Ups = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c) {
          super(), this._fileService = t, this._pathService = e, this._productService = n, this._uriIdentityService = i, this._reactiveStorageService = r, this._adminSettingsService = s, this._experimentService = o, this._workspaceContextService = a, this._gitContextService = l, this._jsonEditingService = c, this._onDidChangePermissionsFile = this._register(new Ze()), this.onDidChangePermissionsFile = this._onDidChangePermissionsFile.event, this._permissionsFileAllowlists = {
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
          }, this._projectPermissionsFilePaths = [], this._userSandboxReadAccess = {}, this._repoSandboxReadAccess = {}, this._sandboxJsonFilePaths = [], this._sandboxJsonWatchers = this._register(new ei()), this._permissionsFilesLoad = Promise.resolve(), this._permissionsFileWrites = new pAe(), this._loadPermissionsFiles(), this._register(this._fileService.onDidFilesChange(u => this._onDidFilesChange(u))), this._register(this._workspaceContextService.onDidChangeWorkspaceFolders(() => {
            this._loadPermissionsFiles();
          })), this._register(this._adminSettingsService.onDidChange(() => {
            this._loadPermissionsFiles();
          })), this._register(this._experimentService.onDidChangeGates(u => {
            (u.changedGates === void 0 || u.changedGates.has(P1l)) && this._loadPermissionsFiles();
          }));
        }
        async _onDidFilesChange(t) {
          if ((await this._getCandidatePermissionsFilePaths()).some(n => t.affects(n))) {
            await this._loadPermissionsFiles();
            return;
          }
          if (this._projectPermissionsFilePaths.some(n => t.affects(n)) || uc0(t)) {
            await this._loadPermissionsFiles();
            return;
          }
          this._sandboxJsonFilePaths.some(n => t.affects(n)) && (await this._loadPermissionsFiles());
        }
        _getWorkspaceFolderPath(t) {
          return t.scheme === Mt.file && La ? t.fsPath : t.path;
        }
        _uriFromFilesystemPath(t, e) {
          if (t.scheme === Mt.file) return st.file(e);
          const n = e.startsWith("/") ? e : `/${e}`;
          return t.with({
            path: n
          });
        }
        _getConfiguredPermissionsFilePaths(t) {
          const n = this._adminSettingsService.getCached()[t];
          return Array.isArray(n) ? n.filter(i => typeof i == "string" && i.trim() !== "").map(i => i.trim()) : [];
        }
        _resolveHomePath(t, e) {
          return Cc0(t, e, this._uriIdentityService.extUri);
        }
        _getDefaultPermissionsFilePath(t) {
          const e = this._productService.dataFolderName ?? ".cursor";
          return this._uriIdentityService.extUri.joinPath(t, e, "permissions.json");
        }
        _isRemotePermissionsFilePathAdminEnabled() {
          return this._experimentService.checkFeatureGate(P1l, {
            disableExposureLog: !1
          });
        }
        _isPermissionsFileAutoRunOverrideEnabled() {
          return this._isRemotePermissionsFilePathAdminEnabled() ? this._adminSettingsService.getCached().permissionsFileOverridesAutoRun === !0 : !1;
        }
        async _getConfiguredCandidatePermissionsFilePaths() {
          const t = await this._pathService.userHome({
              preferLocal: !1
            }),
            e = await this._pathService.userHome({
              preferLocal: !0
            }),
            n = this._getConfiguredPermissionsFilePaths("remotePermissionsFilePaths").map(r => this._resolveHomePath(t, r)).filter(r => r !== void 0),
            i = this._getConfiguredPermissionsFilePaths("localPermissionsFilePath").map(r => this._resolveHomePath(e, r)).filter(r => r !== void 0);
          return {
            remote: n,
            local: i
          };
        }
        async _getCandidatePermissionsFilePaths() {
          const t = await this._pathService.userHome({
            preferLocal: !1
          });
          if (!this._isRemotePermissionsFilePathAdminEnabled()) return [this._getDefaultPermissionsFilePath(t)];
          const e = await this._getConfiguredCandidatePermissionsFilePaths();
          return e.remote.length === 0 && e.local.length === 0 ? [this._getDefaultPermissionsFilePath(t)] : [...e.remote, ...e.local];
        }
        async _getFirstExistingPermissionsFilePath(t) {
          for (const e of t) if (await this._fileService.exists(e)) return e;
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
          const t = await this._getConfiguredCandidatePermissionsFilePaths(),
            e = t.remote.length > 0 || t.local.length > 0;
          if (!e) {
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
          const n = await this._getFirstExistingPermissionsFilePath(t.remote),
            i = await this._getFirstExistingPermissionsFilePath(t.local),
            r = [];
          return n !== void 0 && r.push({
            filePath: n,
            source: "remote"
          }), i !== void 0 && r.push({
            filePath: i,
            source: "local"
          }), {
            files: r,
            hasAdminConfiguredPermissionsFilePaths: e
          };
        }
        async _getProjectPermissionsCandidateFilePathGroups() {
          const t = this._uriIdentityService.extUri,
            e = [];
          for (const n of this._workspaceContextService.getWorkspace().folders) {
            const i = this._getWorkspaceFolderPath(n.uri);
            let r = n.uri;
            try {
              const s = await this._gitContextService.getGitRoot(i);
              s !== void 0 && (r = this._uriFromFilesystemPath(n.uri, s));
            } catch {}
            e.push({
              projectRootUri: r,
              workspaceFolderUri: n.uri
            });
          }
          return cc0(e, t);
        }
        _loadPermissionsFiles() {
          return this._permissionsFilesLoad = this._permissionsFilesLoad.catch(() => {}).then(async () => {
            await Promise.all([this._loadPermissionsFile(), this._loadProjectPermissionsFiles(), this._loadSandboxReadAccessFiles()]), this._onDidChangePermissionsFile.fire();
          }), this._permissionsFilesLoad;
        }
        async _loadProjectPermissionsFiles() {
          const t = await this._getProjectPermissionsCandidateFilePathGroups(),
            e = [],
            n = [];
          for (const i of t) {
            const r = [];
            for (const s of i) try {
              if (!(await this._fileService.exists(s))) continue;
              const o = await this._fileService.readFile(s),
                a = dc0(o.value.toString());
              a !== void 0 && (r.push(a), n.push(s));
            } catch {}
            r.length > 0 && e.push(r);
          }
          this._projectPermissionsFilePaths = n, this._projectPermissionsFileAutoRunInstructions = mc0(e);
        }
        async _readSandboxReadAccessFile(t) {
          if (t === void 0 || !(await this._fileService.exists(t))) return {};
          try {
            const e = await this._fileService.readFile(t, {
              limits: {
                size: TFf
              }
            });
            return xc0(e.value.toString()) ?? {};
          } catch {
            return {};
          }
        }
        async _loadSandboxReadAccessFiles() {
          const t = await this._pathService.userHome({
              preferLocal: !1
            }),
            e = this._productService.dataFolderName ?? ".cursor",
            n = this._uriIdentityService.extUri.joinPath(t, e, "sandbox.json"),
            i = this._workspaceContextService.getWorkspace().folders[0],
            r = i === void 0 ? void 0 : this._uriIdentityService.extUri.joinPath(i.uri, ".cursor", "sandbox.json");
          this._sandboxJsonFilePaths = r === void 0 ? [n] : [n, r];
          const s = new Pt();
          for (const l of this._sandboxJsonFilePaths) s.add(this._fileService.watch(this._uriIdentityService.extUri.dirname(l)));
          this._sandboxJsonWatchers.value = s;
          const [o, a] = await Promise.all([this._readSandboxReadAccessFile(n), this._readSandboxReadAccessFile(r)]);
          this._userSandboxReadAccess = o, this._repoSandboxReadAccess = a;
        }
        async _loadPermissionsFile() {
          let t = !1;
          try {
            const e = await this._getSelectedPermissionsFilePaths(),
              n = e.files;
            if (t = e.hasAdminConfiguredPermissionsFilePaths, this._hasAdminConfiguredPermissionsFilePaths = t, this._userPermissionsFilePath = n.find(o => o.source === "default")?.filePath, n.length === 0) {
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
              const l = await this._fileService.readFile(o),
                c = sIt(l.value.toString()),
                u = Pc0(c);
              s.mcp === void 0 && u.mcpAllowlist !== void 0 && (s.mcp = a), s.terminal === void 0 && u.terminalAllowlist !== void 0 && (s.terminal = a), s.approvalMode === void 0 && u.approvalMode !== void 0 && (s.approvalMode = a), i = Mc0(i, u), r = Dc0(r, u);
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
            this._hasAdminConfiguredPermissionsFilePaths = t, this._userPermissionsFilePath = void 0, this._permissionsFileAllowlists = {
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
          const t = kR();
          return Lc0({
            isDashboardAdminControlled: t.isAdminControlled,
            isPermissionsFileAdminControlled: this._hasAdminConfiguredPermissionsFilePaths,
            permissionsFileOverridesAutoRun: this._isPermissionsFileAutoRunOverrideEnabled(),
            permissionsFileHasApprovalMode: this._permissionsFileHasAutoRunField.approvalMode,
            permissionsFileApprovalMode: t.isAdminControlled ? this._permissionsFileAutoRunOverrides.approvalMode : this._permissionsFileApprovalMode
          });
        }
        getEffectivePermissionsFileApprovalModeSource() {
          if (this.getEffectivePermissionsFileApprovalMode() !== void 0) return this._permissionsFileSourceToAutoRunControlSource(this._permissionsFileAutoRunFieldSources.approvalMode) ?? (this._hasAdminConfiguredPermissionsFilePaths ? "adminPermissionsFile" : "userPermissionsFile");
        }
        hasAdminConfiguredPermissionsFilePaths() {
          return this._hasAdminConfiguredPermissionsFilePaths;
        }
        _permissionsFileSourceToAutoRunControlSource(t) {
          switch (t) {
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
        _getEffectiveAllowlistSource(t) {
          const e = kR(),
            n = this._permissionsFileHasAutoRunField[t],
            i = this._permissionsFileSourceToAutoRunControlSource(this._permissionsFileAutoRunFieldSources[t]),
            r = this._permissionsFileSourceToAutoRunControlSource(this._permissionsFileAutoRunFieldSources.approvalMode);
          return Nc0({
            isDashboardAdminControlled: e.isAdminControlled,
            isPermissionsFileAdminControlled: this._hasAdminConfiguredPermissionsFilePaths,
            permissionsFileOverridesAutoRun: this._isPermissionsFileAutoRunOverrideEnabled(),
            permissionsFileHasAllowlist: n,
            permissionsFileHasApprovalMode: this._permissionsFileHasAutoRunField.approvalMode,
            dashboardOrIdeSource: e.isAdminControlled ? "dashboard" : "ide",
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
          return kR().isAdminControlled && this._isPermissionsFileAutoRunOverrideEnabled() && this._hasAdminConfiguredPermissionsFilePaths && this._permissionsFileHasAutoRunField.terminal;
        }
        shouldPermissionsFileConstrainUnrestrictedMode() {
          const t = kR();
          if (t.isAdminControlled && !this._isPermissionsFileAutoRunOverrideEnabled()) return !1;
          const e = t.isAdminControlled ? this._permissionsFileAutoRunOverrides.approvalMode : this._permissionsFileApprovalMode;
          if (e === "unrestricted") return !1;
          if (e === "allowlist" || e === "manual") return !0;
          const n = t.isAdminControlled ? this._permissionsFileAutoRunOverrides.mcpAllowlist ?? [] : this._permissionsFileAllowlists.mcp,
            i = t.isAdminControlled ? this._permissionsFileAutoRunOverrides.terminalAllowlist ?? [] : this._permissionsFileAllowlists.terminal;
          return n.length > 0 || i.length > 0;
        }
        getEffectiveMcpAllowlist() {
          const t = kR(),
            e = t.mcpAllowedTools ?? [],
            n = t.isAdminControlled ? this._permissionsFileAutoRunOverrides.mcpAllowlist ?? [] : this._permissionsFileAllowlists.mcp;
          return CFf({
            isDashboardAdminControlled: t.isAdminControlled,
            isPermissionsFileAdminControlled: this._hasAdminConfiguredPermissionsFilePaths,
            permissionsFileOverridesAutoRun: this._isPermissionsFileAutoRunOverrideEnabled(),
            permissionsFileHasAllowlist: this._permissionsFileHasAutoRunField.mcp,
            dashboardOrIdeAllowlist: e,
            permissionsFileAllowlist: n,
            permissionsFileApprovalMode: this._permissionsFileApprovalMode
          });
        }
        getEffectiveTerminalAllowlist() {
          const t = kR(),
            e = t.allowedCommands ?? [],
            n = this._reactiveStorageService.applicationUserPersistentStorage.composerState.yoloCommandAllowlist ?? [],
            i = t.isAdminControlled ? this._permissionsFileAutoRunOverrides.terminalAllowlist ?? [] : this._permissionsFileAllowlists.terminal;
          return CFf({
            isDashboardAdminControlled: t.isAdminControlled,
            isPermissionsFileAdminControlled: this._hasAdminConfiguredPermissionsFilePaths,
            permissionsFileOverridesAutoRun: this._isPermissionsFileAutoRunOverrideEnabled(),
            permissionsFileHasAllowlist: this._permissionsFileHasAutoRunField.terminal,
            dashboardOrIdeAllowlist: t.isAdminControlled ? e : n,
            permissionsFileAllowlist: i,
            permissionsFileApprovalMode: this._permissionsFileApprovalMode
          });
        }
        canAddToAllowlistFromIde(t) {
          return kR().isAdminControlled || this._hasAdminConfiguredPermissionsFilePaths || this._permissionsFileApprovalMode !== void 0 ? !1 : t === "mcp" ? this._permissionsFileAllowlists.mcp.length === 0 : this._permissionsFileAllowlists.terminal.length === 0;
        }
        _getTerminalAllowlistSaveTarget() {
          if (this.canAddToAllowlistFromIde("terminal")) return {
            kind: "ide"
          };
          if (!(kR().isAdminControlled || this._permissionsFileApprovalMode === "manual" || this._userPermissionsFilePath === void 0)) return {
            kind: "userPermissionsFile",
            filePath: this._userPermissionsFilePath
          };
        }
        canSaveTerminalAllowlistEntries() {
          return this._getTerminalAllowlistSaveTarget() !== void 0;
        }
        async saveTerminalAllowlistEntries(t) {
          const e = this._getTerminalAllowlistSaveTarget();
          if (e !== void 0) switch (e.kind) {
            case "ide":
              this._reactiveStorageService.setApplicationUserPersistentStorage("composerState", "yoloCommandAllowlist", n => [...new Set([...(n ?? []), ...t])]);
              return;
            case "userPermissionsFile":
              await this._permissionsFileWrites.queue(async () => {
                const n = new Set(this._permissionsFileAllowlists.terminal),
                  i = [...new Set(t)].filter(r => !n.has(r));
                i.length !== 0 && (await this._jsonEditingService.write(e.filePath, i.map(r => ({
                  path: ["terminalAllowlist", -1],
                  value: r
                })), !0), await this._loadPermissionsFiles());
              });
              return;
            default:
              {
                const n = e;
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
      }, Ups = Ae([F(0, Vr), F(1, yd), F(2, _c), F(3, rh), F(4, ia), F(5, fb), F(6, Pr), F(7, kr), F(8, ob), F(9, aTe)], Ups), Cn(rVe, Ups, 1);
    }
  });
function jps(t, e, n) {
  const i = new Set(),
    r = e.composerId;
  return $ps(t, e, r, n, i, void 0, !0);
}
function $ps(t, e, n, i, r, s, o) {
  if (r.has(n)) return;
  r.add(n);
  const a = t.getComposerData(e);
  if (!a) return;
  const l = t.getToolFormer(e);
  if (!l) return;
  const c = l.getBubbleIdByToolCallId(i) ?? l.getBubbleByShortToolCallReferenceId(i)?.bubbleId;
  if (c) return {
    composerHandle: e,
    bubbleId: c,
    rootBubbleId: s
  };
  const u = t.getLoadedConversation(e) ?? [],
    d = Oc0(t, e, u, i, r, s, o);
  return d || Fc0(t, e, l, a, u, i, r, s, o);
}
function Oc0(t, e, n, i, r, s, o) {
  if (n.length === 0) return;
  const a = [];
  for (let l = n.length - 1; l >= 0; l--) {
    const c = n[l];
    if (!(c.capabilityType === void 0 && c.text === "")) if (c.capabilityType === lo.TOOL_FORMER) a.push(c);else break;
  }
  for (const l of a) {
    const c = l.toolFormerData;
    if (!c || c.tool !== St.TASK_V2) continue;
    const u = c.additionalData?.status;
    if (!jc0(u)) continue;
    const d = o ? l.bubbleId : s,
      h = c.additionalData?.subagentComposerId,
      p = h ? t.getHandleIfLoaded(h) : void 0;
    if (h && p) {
      const y = $ps(t, p, h, i, r, d, !1);
      if (y) return y;
    }
    const f = c.additionalData?.composerData;
    if (!f?.composerId) continue;
    const g = c.params?.model,
      _ = xas(t, e, l.bubbleId, f.composerId, g),
      b = $ps(t, _, f.composerId, i, r, d, !1);
    if (b) return b;
  }
}
function Fc0(t, e, n, i, r, s, o, a, l) {
  let c;
  for (const u of i.subagentComposerIds ?? []) {
    if (o.has(u)) continue;
    const d = t.getHandleIfLoaded(u);
    if (!d) {
      o.add(u);
      continue;
    }
    let h = a;
    l && (h = Bc0(t, n, d), h === void 0 && (c ??= Uc0(r), h = c.get(u)));
    const p = $ps(t, d, u, s, o, h, !1);
    if (p) return p;
  }
}
function Bc0(t, e, n) {
  const i = t.getComposerData(n)?.subagentInfo;
  if (!i) return;
  const r = [i.toolCallId, ...[...(i.toolCallIdHistory ?? [])].reverse()];
  for (const s of r) {
    if (!s) continue;
    const o = e.getBubbleIdByToolCallId(s);
    if (o) return o;
  }
}
function Uc0(t) {
  const e = new Map();
  for (const n of t) {
    const i = n.toolFormerData;
    if (!i || i.tool !== St.TASK_V2) continue;
    const r = i.additionalData;
    r?.subagentComposerId && e.set(r.subagentComposerId, n.bubbleId), r?.composerData?.composerId && e.set(r.composerData.composerId, n.bubbleId);
    for (const s of r?.supersededSubagentComposerIds ?? []) e.set(s, n.bubbleId);
  }
  return e;
}
function jc0(t) {
  return t === "pending" || t === "loading" || t === "running";
}
var EFf = L({
  "composerToolLookup.js"() {
    "use strict";

    E(), Lu(), qAn(), og();
  }
});
function M1l({
  existingReviewStatus: t,
  smartModeApprovalRequestId: e
}) {
  return e !== void 0 && t !== fv.REQUESTED && t !== fv.DONE;
}
var IFf = L({
  "smartModeApprovalCardTracking.js"() {
    "use strict";

    E(), Dqe();
  }
});
function $c0(t) {
  return t.reason === "smartMode" ? t.smartModeApprovalReason : void 0;
}
function Hc0(t) {
  return t.reason !== "smartMode";
}
function xFf(t, e) {
  return t?.shouldAutoApproveTool ? t.shouldAutoApproveTool(e) : t?.autoApprove === !0;
}
function Wc0({
  isPlaywrightTool: t,
  playwrightProtection: e,
  blockedByInternalProviderPolicy: n
}) {
  return !(t && e) && !n;
}
function Gc0({
  canAllowlist: t,
  canAddToAllowlistFromIde: e,
  toolName: n,
  serverName: i
}) {
  if (!(t !== !0 || !e)) return [{
    tool: n,
    server: i
  }];
}
function AFf(t, e) {
  if (t === !0) return e?.filter(n => !Z0k(n));
}
function RFf({
  canAllowlist: t,
  canSaveAllowlistEntries: e,
  candidates: n
}) {
  return e ? AFf(t, n) ?? [] : [];
}
function PFf(t) {
  if (t?.status === fv.DONE) {
    if (t.selectedOption === OB.ACCEPT) return {
      type: Tle.ACCEPT
    };
    if (t.selectedOption === OB.SKIP) return {
      type: Tle.SKIP
    };
    if (t.selectedOption === OB.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY) return {
      type: Tle.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY,
      feedback: t.finalFeedbackText || "",
      bubbleId: t.finalFeedbackBubbleId || ""
    };
    if (t.selectedOption === OB.ACCEPT_AND_ALLOW_FOLDER) return {
      type: Tle.ACCEPT_AND_ALLOW_FOLDER
    };
  }
}
function MFf(t) {
  if (t?.status === fv.DONE) {
    if (t.selectedOption === EA.RUN) return {
      type: Rie.RUN
    };
    if (t.selectedOption === EA.SKIP) return {
      type: Rie.SKIP
    };
    if (t.selectedOption === EA.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY) return {
      type: Rie.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY,
      feedback: t.finalFeedbackText || "",
      bubbleId: t.finalFeedbackBubbleId || ""
    };
    if (t.selectedOption === EA.ALLOWLIST_COMMANDS) {
      const e = t.appliedAllowlistOptionIds ?? t.selectedAllowlistOptionIds ?? t.defaultAllowlistOptionIds ?? t.candidatesForAllowlist ?? [],
        n = t.allowlistOptions && t.allowlistOptions.length > 0 ? t.allowlistOptions.filter(i => e.includes(i.id)).map(i => i.value) : e;
      return {
        type: Rie.ALLOWLIST_COMMANDS,
        commands: n
      };
    }
  }
}
function DFf(t) {
  if (t?.status === fv.DONE) {
    if (t.selectedOption === xO.RUN) return {
      type: DJ.RUN
    };
    if (t.selectedOption === xO.SKIP) return {
      type: DJ.SKIP
    };
    if (t.selectedOption === xO.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY) return {
      type: DJ.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY,
      feedback: t.finalFeedbackText || "",
      bubbleId: t.finalFeedbackBubbleId || ""
    };
    if (t.selectedOption === xO.ALLOWLIST_TOOL) return {
      type: DJ.ALLOWLIST_TOOL,
      toolName: t.toolName || ""
    };
  }
}