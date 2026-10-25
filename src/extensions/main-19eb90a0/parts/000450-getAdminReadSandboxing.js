async getAdminReadSandboxing() {
          const [e, t] = await Promise.all([this.teamSettingsService.isReadControlEnabled?.() ?? !0, this.teamSettingsService.getSandboxingControls()]);
          return e ? {
            readBoundary: "workspace" === t.readBoundary ? "workspace" : void 0,
            readAllowlistPaths: t.readAllowlistPaths ?? [],
            allowUserOverrideReadAllowlist: t.allowUserOverrideReadAllowlist
          } : {
            readBoundary: void 0,
            readAllowlistPaths: []
          };
        }
        async buildTeamAdminNetworkPolicy(e) {
          if (!this.adminNetworkControlsEnabled) return;
          const t = await this.teamSettingsService.getNetworkAccessControls();
          if (!t.available) return fl(e, {
            networkPolicy: (0, P.Po)()
          });
          if (0 === t.allowlist.length && 0 === t.denylist.length) return;
          const r = {};
          return t.allowlist.length > 0 && (r.default = "deny", r.allow = nl(t.allowlist)), t.denylist.length > 0 && (r.deny = nl(t.denylist)), fl(e, {
            networkPolicy: r
          });
        }
        async isInShellAllowlist(e) {
          return (await this.getPermissions()).allow.some(t => this.isShellEntry(t) && e.matchForms.some(e => this.matchesShell(t, e)));
        }
        isInTeamBlocklist(e, t) {
          return e.blocked.some(e => this.matchesAutoRunCommand(t.command.fullText, e));
        }
        isInTeamAllowlist(e, t) {
          return e.allowed.some(e => this.matchesAutoRunCommand(t.command.fullText, e));
        }
        async computeRedirectAllowlistSafety(e, t, r) {
          const n = e.hasRedirects,
            s = e.parsingFailed,
            i = !0 === e.allRedirectsAreDevNull,
            a = !(!n || i || s) && (await async function ({
              parsingResult: e,
              workingDirectory: t,
              rootDirectories: r,
              allowTmpRedirects: n = !0,
              resolvePathForPermissions: s = zc,
              pathModule: i = o,
              tempPathOptions: a = {
                platform: process.platform,
                env: process.env,
                pathModule: i,
                homeDirectory: (0, fe.homedir)()
              }
            }) {
              if (!e.hasRedirects) return !0;
              const c = e.redirects;
              if (0 === c.length) return !1;
              const l = e.executableCommands.length > 1,
                u = sl();
              for (const e of c) {
                if (ll(e)) continue;
                const o = l ? sl() : u,
                  {
                    operator: c,
                    targetText: p
                  } = e,
                  m = e.destinationFds.map(e => Number(e));
                if (">&" === c) {
                  const e = cl(p),
                    t = void 0 === e ? void 0 : o.fdTargets.get(e);
                  if ("original-stdout" !== (d = t) && "original-stderr" !== d && "dev-null" !== d && "workspace-file" !== d && "tmp-file" !== d) {
                    for (const e of m) o.fdTargets.set(e, "unsafe");
                    return !1;
                  }
                  for (const e of m) o.fdTargets.set(e, t);
                  continue;
                }
                if ("<&" === c) {
                  const e = cl(p),
                    t = void 0 === e ? void 0 : o.fdTargets.get(e);
                  if ("dev-null" !== t) {
                    for (const e of m) o.fdTargets.set(e, "unsafe");
                    return !1;
                  }
                  for (const e of m) o.fdTargets.set(e, t);
                  continue;
                }
                if ("/dev/null" === p) {
                  for (const e of m) o.fdTargets.set(e, "dev-null");
                  continue;
                }
                if (!il(c) || void 0 === p) {
                  for (const e of m) o.fdTargets.set(e, "unsafe");
                  return !1;
                }
                const h = await ul({
                  targetText: p,
                  workingDirectory: t,
                  rootDirectories: r,
                  allowTmpRedirects: n,
                  resolvePathForPermissions: s,
                  pathModule: i,
                  tempPathOptions: a
                });
                if (!h) {
                  for (const e of m) o.fdTargets.set(e, "unsafe");
                  return !1;
                }
                for (const e of m) o.fdTargets.set(e, h);
              }
              var d;
              return !0;
            }({
              parsingResult: e,
              workingDirectory: t,
              rootDirectories: this.rootDirectories,
              allowTmpRedirects: r
            })),
            c = !function ({
              parsingResult: e,
              hasRedirects: t,
              parsingFailed: r,
              allRedirectsAreAllowlistSafe: n,
              allRedirectsAreWorkspaceFileSafe: s
            }) {
              return !(!t || r || n || s) && (0 === e.redirects.length || e.redirects.some(al));
            }({
              parsingResult: e,
              hasRedirects: n,
              parsingFailed: s,
              allRedirectsAreAllowlistSafe: i,
              allRedirectsAreWorkspaceFileSafe: a
            });
          return {
            allRedirectsAreAllowlistSafe: i,
            allRedirectsAreWorkspaceFileSafe: a,
            redirectsAllowlistSafe: c
          };
        }
        async cmdIsAllowedByAllowlist(e, t) {
          return !!t.redirectsAllowlistSafe && (!!(await this.isInShellAllowlist(e)) || t.applyTeamAllowlist && void 0 !== t.autoRunControls && this.isInTeamAllowlist(t.autoRunControls, e));
        }
        buildShellApprovalDecisionFacts({
          commands: e,
          softDenylistedCommands: t,
          autoRunControls: r,
          shouldApplyTeamShellAllowlist: n,
          deleteProtectionEnabled: s
        }) {
          const o = e.filter(e => "denied" === e.state),
            i = e.filter(e => "approvable" === e.state),
            a = n && r?.enabled ? e.filter(e => !this.isInTeamAllowlist(r, e)) : [],
            c = o.filter(e => void 0 !== r && this.isInTeamBlocklist(r, e)),
            l = s ? o.filter(e => "rm" === e.command.name) : [];
          return {
            hasSecurityDenies: o.length > 0,
            hasSoftDenies: t.length > 0,
            hasTeamAllowlistMisses: a.length > 0,
            allCommandsRunnable: e.every(e => e.isRunnable()),
            allCommandsAllowlisted: e.every(e => "allowlisted" === e.state),
            allCommandsPreapproved: e.every(e => "preapproved" === e.state),
            canAllowlistInPrompt: 0 === o.length && 0 === a.length,
            unapprovedCommands: i,
            deniedCommands: o,
            notInTeamAllowlist: a,
            teamBlocklistedCommands: c,
            rmDeniedByDeleteProtection: l
          };
        }
        getShellAutoApprovalPolicy({
          approvalMode: e,
          isUnrestricted: t,
          requestedPolicy: r,
          facts: n,
          preserveRequestedPolicyForAllowlistedCommands: s
        }) {
          if (!n.hasSecurityDenies && !n.hasSoftDenies && n.allCommandsRunnable) {
            if (t) return "workspace_readonly" === r.type ? r : {
              type: "insecure_none"
            };
            if ("allowlist" === e) return n.allCommandsAllowlisted && !s ? {
              type: "insecure_none",
              allowlistEscalated: !0
            } : r;
          }
        }
        async getPermissions() {
          return await this.permissionsProvider.getPermissions();
        }
        hasLocalShellControls(e) {
          return e.allow.some(e => this.isShellEntry(e)) || e.deny.some(e => this.isShellEntry(e)) || (e.smartAllowlistDenylist?.length ?? 0) > 0;
        }
        hasTeamShellControls(e, t = !0) {
          return void 0 !== e && (t && (e.enabled || e.allowed.length > 0) || e.blocked.length > 0);
        }
        async shouldPromptForEmptyPlainShellAllowlist(e, t) {
          if ("allowlist" !== t.approvalMode || "insecure_none" !== t.userConfiguredPolicy.type || 0 === e.trim().length || this.hasLocalShellControls(t)) return !1;
          const [r, n] = await Promise.all([this.teamSettingsService.getAutoRunControls(), this.teamSettingsService.getDeleteFileProtection()]);
          return !this.hasTeamShellControls(r, !t.dashboardTerminalAllowlistOverriddenByPermissionsFile) && !n;
        }
        async requestApprovalForEmptyShellAllowlist(e, t, r) {
          const n = this.getEmptyShellAllowlistCandidates(t),
            s = await this.pendingDecisionStore.requestApproval({
              type: Bs.Shell,
              toolCallId: t.toolCallId,
              details: {
                command: e,
                workingDirectory: t.workingDirectory,
                timeout: t.timeout,
                reason: t.smartModeApprovalReason ?? "Shell allowlist is empty",
                isSandboxAvailable: !1,
                isSandboxEnabled: !1,
                canAllowlist: n.length > 0,
                notAllowedCommands: n,
                smartModeApprovalReason: t.smartModeApprovalReason,
                smartModeApprovalRequestId: t.smartModeApprovalRequestId
              }
            });
          if (!s.approved) return {
            kind: "block",
            reason: {
              type: "userRejected",
              reason: s.reason
            }
          };
          return {
            kind: "allow",
            policy: await this.applyServerAndAdminPolicies(r)
          };
        }
        getEmptyShellAllowlistCandidates(e) {
          const t = e.parsingResult;
          return t.parsingFailed || 0 === t.executableCommands.length || t.hasRedirects && !0 !== t.allRedirectsAreDevNull ? [] : this.generateAllowlistPatterns(t.executableCommands);
        }
        async getAdminCommandDenylistBlock(e, t) {
          const r = (await this.teamSettingsService.getAdminCommandDenylist()).rules;
          if (0 === r.length) return;
          const n = pe({
            matchForms: t.parsingResult ? ce({
              command: t.command,
              parsingResult: t.parsingResult
            }) : [t.command],
            blockedCommands: r
          });
          return void 0 !== n ? (Xc.info(e, "Admin command denylist hard-blocked shell at execution time", {
            toolCallId: t.toolCallId,
            parsingFailed: t.parsingResult?.parsingFailed ?? !0,
            parserCommandCount: t.parsingResult?.executableCommands.length ?? 0
          }), {
            type: "adminCommandDenylist",
            pattern: n
          }) : void 0;
        }
        async hasHardDeny(e, t) {
          const r = await this.getPermissions();
          return t.some(e => r.deny.some(t => this.isShellEntry(t) && e.matchForms.some(e => this.matchesShell(t, e))));
        }
        isShellEntry(e) {
          return null !== vl(e);
        }
        isPathEntry(e, t) {
          return new RegExp(`^\\s*${e}\\s*\\(`).test(t);
        }
        matchesShell(e, t) {
          const r = vl(e);
          if (!r) return !1;
          const n = t.trim(),
            s = this.extractBaseCommand(n);
          if (null !== r.argsPattern) {
            const e = n.includes(" ") ? n.slice(n.indexOf(" ") + 1).trim() : "",
              t = this.matchGlob(r.commandPattern, s) || this.matchGlob(r.commandPattern, n),
              o = this.matchGlob(r.argsPattern, e);
            if (t && o) return !0;
          }
          return !!this.matchGlob(r.fullPattern, n) || !!n.startsWith(`${r.fullPattern} `) || !!this.matchGlob(r.fullPattern, s) || s === r.fullPattern;
        }
        async checkCursorFileProtection(e) {
          const t = await this.teamSettingsService.getDotCursorProtection();
          if (e.some(e => ".cursor" === e.toLowerCase() || ".vscode" === e.toLowerCase()) && t) {
            const t = e[e.length - 1]?.toLowerCase() ?? "";
            return t.endsWith(".md") || t.endsWith(".mdc") || ".cursorrules" === t ? null : {
              type: "permissionsConfig"
            };
          }
          return null;
        }
        extractBaseCommand(e) {
          const t = e.trim(),
            r = t.indexOf(" ");
          return -1 === r ? t : t.substring(0, r);
        }
        generateAllowlistPatterns(e) {
          const t = [],
            r = ["git", "npm", "yarn", "pnpm", "docker", "pip", "systemctl", "uv", "cargo", "bun", "npx"];
          for (const n of e) (0, Oc.hr)(n.name) || (r.includes(n.name) && n.args.length > 0 && "word" === n.args[0].type ? t.push(`${n.name} ${n.args[0].value}`) : t.push(n.name));
          return [...new Set(t)];
        }
        matchesPathEntry(e, t, r) {
          const n = new RegExp(`^\\s*${e}\\s*\\((.*)\\)\\s*$`),
            s = t.match(n);
          if (!s) return !1;
          const o = (s[1] ?? "").trim();
          return this.matchGlob((0, R.jl)(o), r);
        }
        async isPathExplicitlyDenied(e, t) {
          return (await this.getPermissions()).deny.some(r => this.isPathEntry(e, r) && this.matchesPathEntry(e, r, t));
        }
        async isPathExplicitlyAllowed(e, t) {
          return (await this.getPermissions()).allow.some(r => this.isPathEntry(e, r) && this.matchesPathEntry(e, r, t));
        }
        matchGlob(e, t) {
          return ae(e, t);
        }
        async addToAllowList(e, t, r) {
          const n = `${t}(${r})`;
          await this.permissionsProvider.updatePermissions(e => {
            const t = e.allow.includes(n) ? e.allow : [...e.allow, n];
            return {
              ...e,
              allow: t
            };
          });
        }
        async addToDenyList(e, t, r) {
          const n = `${t}(${r})`;
          await this.permissionsProvider.updatePermissions(e => {
            const t = e.deny.includes(n) ? e.deny : [...e.deny, n];
            return {
              ...e,
              deny: t
            };
          });
        }
        async shouldBlockMcp(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            Zc(n, (0, E.VI)(e.withName("InteractivePermissionsService.shouldBlockMcp")), !1);
            const {
                name: s,
                toolName: o,
                providerIdentifier: i,
                args: a
              } = t,
              c = function (e, t) {
                if (void 0 !== t) return t;
                const r = e;
                return void 0 !== r.annotations ? r.annotations : (0, io.yC)(r.annotationsJson);
              }(t, r),
              l = e => {
                this.mcpAllowlistLog?.(e);
              };
            l(`[permissions-service] shouldBlockMcp: toolName="${o}", providerIdentifier="${i}"`);
            const u = await this.getPermissions(),
              d = await this.teamSettingsService.getMcpToolControls(),
              p = !0 === d?.enabled;
            if (await this.isMcpExplicitlyDenied(e, i, o)) return l(`[permissions-service] shouldBlockMcp: BLOCKED (explicitly denied) toolName="${o}", providerIdentifier="${i}"`), {
              type: "permissionsConfig"
            };
            const m = t.smartModeApproval?.reason;
            if (void 0 !== m) {
              if ("workspace_readonly" === u.userConfiguredPolicy.type && "unrestricted" !== u.approvalMode) return l(`[permissions-service] shouldBlockMcp: BLOCKED (readonly mode, Smart Mode forced approval) toolName="${o}", providerIdentifier="${i}"`), {
                type: "permissionsConfig",
                isReadonly: !0
              };
              l(`[permissions-service] shouldBlockMcp: needsApproval (Smart Mode) toolName="${o}", providerIdentifier="${i}"`);
              return !(p ? this.isMcpInTeamAllowlist(d, {
                providerIdentifier: i,
                toolName: o,
                annotations: c
              }) : await this.isMcpExplicitlyAllowed(e, i, o)) && !("unrestricted" === u.approvalMode && !(await this.teamSettingsService.getShouldBlockMcp())) && {
                type: "needsApproval",
                approvalReason: m,
                approvalDetails: {
                  type: "mcp",
                  name: s,
                  toolName: o,
                  providerIdentifier: i,
                  args: a,
                  reason: "smartMode",
                  canAllowlist: !1,
                  smartModeApprovalReason: m,
                  smartModeApprovalRequestId: t.smartModeApproval?.requestId
                }
              };
            }
            if (p) {
              const t = this.isMcpInTeamAllowlist(d, {
                providerIdentifier: i,
                toolName: o,
                annotations: c
              });
              if (this.recordMcpAllowlistCheckResult(e, {
                allowlistScope: "team",
                outcome: t ? "pass" : "fail"
              }), t) return l(`[permissions-service] shouldBlockMcp: ALLOWED (in admin MCP allowlist) toolName="${o}", providerIdentifier="${i}"`), !1;
            } else {
              const t = await this.isMcpExplicitlyAllowed(e, i, o);
              if (this.recordMcpAllowlistCheckResult(e, {
                allowlistScope: "user",
                outcome: t ? "pass" : "fail"
              }), t) return l(`[permissions-service] shouldBlockMcp: ALLOWED (explicitly in allowlist) toolName="${o}", providerIdentifier="${i}"`), !1;
            }
            if ("workspace_readonly" === u.userConfiguredPolicy.type && "unrestricted" !== u.approvalMode) return l(`[permissions-service] shouldBlockMcp: BLOCKED (readonly mode) toolName="${o}", providerIdentifier="${i}"`), {
              type: "permissionsConfig",
              isReadonly: !0
            };
            if ("unrestricted" === u.approvalMode) {
              if (!(await this.teamSettingsService.getShouldBlockMcp())) return l(`[permissions-service] shouldBlockMcp: ALLOWED (auto-run, no team block) toolName="${o}", providerIdentifier="${i}"`), !1;
              l(`[permissions-service] shouldBlockMcp: needsApproval (auto-run but team blocks MCP) toolName="${o}", providerIdentifier="${i}"`);
            }
            return l(`[permissions-service] shouldBlockMcp: needsApproval (not in allowlist) toolName="${o}", providerIdentifier="${i}", approvalMode="${u.approvalMode}"`), {
              type: "needsApproval",
              approvalReason: `MCP tool: ${o}`,
              approvalDetails: {
                type: "mcp",
                name: s,
                toolName: o,
                providerIdentifier: i,
                args: a,
                canAllowlist: !0
              }
            };
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            Qc(n);
          }
        }
        async isMcpFullyAllowlisted(e, t) {
          const r = e.withName("InteractivePermissionsService.isMcpFullyAllowlisted"),
            {
              providerIdentifier: n,
              toolName: s
            } = t,
            o = t.annotations ?? (0, io.yC)(t.annotationsJson);
          if (await this.isMcpExplicitlyDenied(r, n, s)) return !1;
          const i = await this.teamSettingsService.getMcpToolControls();
          return !0 === i?.enabled ? !!this.isMcpInTeamAllowlist(i, {
            providerIdentifier: n,
            toolName: s,
            annotations: o
          }) : await this.isMcpExplicitlyAllowed(r, n, s);
        }
        async isWebFetchFullyAllowlisted(e, t) {
          const r = await this.getPermissions();
          if ("allowlist" !== r.approvalMode) return !1;
          let n;
          try {
            n = new URL(t.url);
          } catch {
            return !1;
          }
          const s = n.hostname;
          return !r.deny.some(e => this.matchesWebFetchEntry(e, s)) && r.allow.some(e => this.matchesWebFetchEntry(e, s));
        }
        matchesAutoRunCommand(e, t) {
          const r = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          return new RegExp(`^${r}(\\s|$)`).test(e.trim());
        }
        matchesMcpPattern({
          pattern: e,
          providerIdentifier: t,
          toolName: r,
          logLabel: n
        }) {
          const s = e.indexOf(":");
          if (-1 === s) return !1;
          const o = e.slice(0, s).trim().toLowerCase(),
            i = e.slice(s + 1).trim().toLowerCase(),
            a = t.lastIndexOf("::mcpScope:"),
            c = (-1 === a ? t : t.slice(0, a)).toLowerCase().trim(),
            l = r.toLowerCase().trim(),
            u = "*" === o || this.matchGlob(o, c),
            d = "*" === i || this.matchGlob(i, l),
            p = u && d,
            m = `[permissions-service] ${n}: serverPattern="${o}", toolPattern="${i}", normalizedProviderIdentifier="${c}", normalizedToolName="${l}", serverMatches=${u}, toolMatches=${d}, result=${p}`;
          return this.mcpAllowlistLog?.(m), p;
        }
        recordMcpAllowlistCheckResult(e, {
          allowlistScope: t,
          outcome: r
        }) {
          el.increment(e, 1, {
            allowlist_scope: t,
            outcome: r
          });
        }
        matchesMcpEntry(e, t, r) {
          const n = e.match(/^\s*Mcp\s*\((.*)\)\s*$/);
          if (!n) return !1;
          const s = n[1]?.trim() ?? "";
          return this.matchesMcpPattern({
            pattern: s,
            providerIdentifier: t,
            toolName: r,
            logLabel: "matchesMcpEntry"
          });
        }
        matchesWebFetchEntry(e, t) {
          const r = e.match(/^\s*WebFetch\s*\((.*)\)\s*$/);
          if (!r) return !1;
          return Bc(t, r[1]?.trim() ?? "");
        }
        matchesMcpEntryBare({
          pattern: e,
          providerIdentifier: t,
          toolName: r
        }) {
          return this.matchesMcpPattern({
            pattern: e,
            providerIdentifier: t,
            toolName: r,
            logLabel: "matchesMcpEntryBare"
          });
        }
        isMcpInTeamAllowlist(e, {
          providerIdentifier: t,
          toolName: r,
          annotations: n
        }) {
          if (e.mcpToolAllowlist.some(e => this.matchesMcpEntryBare({
            pattern: e,
            providerIdentifier: t,
            toolName: r
          }))) return !0;
          const s = this.findTeamMcpServerPolicy(e, t);
          return void 0 !== s && "reads" === s.mode && (0, qc.rh)(s, {
            name: r,
            annotations: n
          });
        }
        findTeamMcpServerPolicy(e, t) {
          for (const r of e.serverPolicies ?? []) if (this.matchesMcpEntryBare({
            pattern: `${r.name}:*`,
            providerIdentifier: t,
            toolName: ""
          })) return r.policy;
        }
        async isMcpExplicitlyDenied(e, t, r) {
          return (await this.getPermissions()).deny.some(e => this.matchesMcpEntry(e, t, r));
        }
        async isMcpExplicitlyAllowed(e, t, r) {
          return (await this.getPermissions()).allow.some(e => this.matchesMcpEntry(e, t, r));
        }