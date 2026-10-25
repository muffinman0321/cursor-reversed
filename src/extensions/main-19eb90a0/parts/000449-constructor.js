constructor(e, t, r, n, o, i = !1, a) {
          this.ignoreService = e, this.pendingDecisionStore = t, this.permissionsProvider = r, this.teamSettingsService = n, this.adminNetworkControlsEnabled = i, this.rootDirectories = Array.isArray(o) ? o : [o ?? process.cwd()], this.perUserSandboxConfigPath = a?.perUserSandboxConfigPath ?? (0, s.join)((0, fe.homedir)(), ".cursor", "sandbox.json"), this.mcpAllowlistLog = a?.mcpAllowlistLog;
        }
        async shouldBlockRead(e, t = {}) {
          return this.shouldBlockReadInternal(e, t, !1);
        }
        async shouldBlockFileRead(e, t = {}) {
          return this.shouldBlockReadInternal(e, t, !0);
        }
        async getFileReadBoundaryBlocker() {
          const {
              perms: e,
              setting: t
            } = await this.readControlSetting(),
            r = e.deny.filter(e => this.isPathEntry("Read", e)),
            n = "workspace" === t.boundary && "unrestricted" !== e.approvalMode;
          if (!n && 0 === r.length) return;
          const [s, o] = n ? await Promise.all([this.resolveWorkspaceReadRoots(e.userSandboxDataFolderName), this.resolvedReadAllowFolders(t.allowPaths)]) : [[], []],
            i = e => r.some(t => this.matchesPathEntry("Read", t, e));
          return async (e, r) => i(e) || i(r) || n && Kc({
            requestedAbsolutePath: e,
            realAbsolutePath: r,
            setting: t,
            resolvedWorkspaceRoots: s,
            resolvedAllowFolders: o
          });
        }
        async readControlSetting() {
          const [e, t, r] = await Promise.all([this.teamSettingsService.isReadControlEnabled?.() ?? !0, this.teamSettingsService.getSandboxingControls(), this.getPermissions()]);
          return {
            perms: r,
            setting: function (e) {
              if (!e.enabled) return {
                boundary: "system",
                allowPaths: [],
                enforcedByAdmin: !1
              };
              const t = "workspace" === e.admin.boundary,
                r = t || "workspace" === e.local.boundary ? "workspace" : "system",
                n = t ? e.admin.allowPaths : [];
              return {
                boundary: r,
                allowPaths: t && !1 === e.admin.allowUserOverride ? [...n] : [...new Set([...n, ...e.local.allowPaths])],
                enforcedByAdmin: t
              };
            }({
              enabled: e,
              admin: {
                boundary: t.readBoundary,
                allowPaths: t.readAllowlistPaths ?? [],
                allowUserOverride: t.allowUserOverrideReadAllowlist
              },
              local: {
                boundary: r.readBoundary,
                allowPaths: gl(r.allow)
              }
            })
          };
        }
        resolvedReadAllowFolders(e) {
          return tl([...Vc(e), ...(0, P.r5)()]);
        }
        async resolveWorkspaceReadRoots(e) {
          const t = (0, s.join)((0, fe.homedir)(), void 0 !== e && e.length > 0 ? e : ".cursor"),
            r = [...this.rootDirectories.map(e => (0, s.join)(t, "projects", (0, st.r_)(e))), ...Il.map(e => (0, s.join)(t, e))],
            n = this.rootDirectories.flatMap(e => (0, P.W1)(e) ?? []);
          return tl([...this.rootDirectories, ...r, ...n]);
        }
        async shouldBlockReadInternal(e, {
          cursorIgnoreChecked: t = !1
        }, r) {
          const n = (0, R.o1)(e),
            s = await Ve(n);
          if (null === s) return {
            type: "unsafeResolution",
            message: rl("Read", "path", n)
          };
          if (await this.ignoreService.isRepoBlocked(s)) return {
            type: "adminBlock",
            source: "Team repo blocklist"
          };
          if (await this.isPathExplicitlyDenied("Read", n)) return {
            type: "permissionsConfig"
          };
          if (!(Fc(s) || $c(s)) && !t && (await this.ignoreService.isCursorIgnored(s))) return {
            type: "cursorIgnore"
          };
          if (r) {
            const e = await this.shouldBlockReadForBoundary({
              realAbsolutePath: s,
              requestedAbsolutePath: n
            });
            if (e) return e;
          }
          return !1;
        }
        async shouldBlockReadForBoundary({
          realAbsolutePath: e,
          requestedAbsolutePath: t
        }) {
          const {
            perms: r,
            setting: n
          } = await this.readControlSetting();
          if ("workspace" !== n.boundary || "unrestricted" === r.approvalMode) return !1;
          const [s, o] = await Promise.all([this.resolveWorkspaceReadRoots(r.userSandboxDataFolderName), this.resolvedReadAllowFolders(n.allowPaths)]);
          return !!Kc({
            requestedAbsolutePath: t,
            realAbsolutePath: e,
            setting: n,
            resolvedWorkspaceRoots: s,
            resolvedAllowFolders: o
          }) && {
            type: "needsApproval",
            approvalReason: n.enforcedByAdmin ? "This reads a file outside your workspace and requires approval under your team's read policy." : "This reads a file outside your workspace.",
            approvalDetails: {
              type: "fileRead",
              path: e
            }
          };
        }
        async shouldBlockWrite(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            Zc(n, (0, E.VI)(e.withName("InteractivePermissionsService.shouldBlockWrite")), !1).ctx;
            const i = await zc(t);
            if (!Hc(i.resolution)) return {
              type: "unsafeResolution",
              message: Wc(i.originalPath, i.resolution)
            };
            const a = i.resolvedPath,
              c = a;
            if (await this.ignoreService.isRepoBlocked(c)) return {
              type: "adminBlock",
              source: "Team repo blocklist"
            };
            if (await this.isPathExplicitlyDenied("Write", a)) return {
              type: "permissionsConfig"
            };
            const l = i.originalPath.split(s.sep).pop()?.toLowerCase() ?? "",
              u = a.split(s.sep).pop()?.toLowerCase() ?? "";
            if (".cursorignore" === l || ".cursorignore" === u) return {
              type: "permissionsConfig"
            };
            const d = Fc(c),
              p = $c(c),
              m = !d && !p && (await this.ignoreService.isCursorIgnored(c));
            if (d || p) ;else if (m) return {
              type: "cursorIgnore"
            };
            if (await this.isPathExplicitlyAllowed("Write", a)) return !1;
            if (function (e) {
              const t = e.replace(/\\/g, "/");
              return /(^|\/)\.cursor\/debug(?:-[a-zA-Z0-9-]+)?\.log$/i.test(t);
            }(a)) return !1;
            const h = await this.getPermissions();
            if ("workspace_readonly" === h.userConfiguredPolicy.type) return {
              type: "permissionsConfig",
              isReadonly: !0
            };
            if ("unrestricted" === h.approvalMode) return !1;
            for (const e of this.rootDirectories) {
              const t = await zc(e);
              if (!Hc(t.resolution)) continue;
              const r = t.resolvedPath;
              if ((0, R.BJ)(a, r)) {
                const e = (0, s.relative)(r, a).split(s.sep).map(e => "win32" === process.platform && e.includes(":") ? e.split(":")[0] : e),
                  t = await this.checkCursorFileProtection(e);
                if (t) return t;
                break;
              }
            }
            const f = async () => {
              let e = !1,
                t = "";
              try {
                t = await (0, ke.yR)(a), e = !1;
              } catch {
                e = !0;
              }
              let n = "";
              if (e) n = r;else {
                const e = e => e.endsWith("\n") ? e : `${e}\n`,
                  {
                    hunks: s
                  } = (0, Yi.YB)("a", "b", e(t), e(r), "", "", {
                    context: 2
                  });
                n = s.map(e => e.lines.map(e => e.length > 0 ? `${e[0]} ${e.slice(1)}` : e).join("\n")).join("\n...\n");
              }
              return {
                isNewFile: e,
                diffString: n
              };
            };
            let g,
              y = !1;
            for (const e of this.rootDirectories) {
              const t = await zc(e);
              if (!Hc(t.resolution)) continue;
              const r = t.resolvedPath;
              if ((0, R.BJ)(a, r)) {
                y = !0, g = r;
                break;
              }
            }
            const w = y ? void 0 : function (e) {
              if (!$c(e)) return;
              const t = (0, s.relative)(Uc, e).split(s.sep).filter(Boolean);
              return 0 !== t.length ? (0, s.join)(Uc, t[0]) : void 0;
            }(a);
            if (!y && void 0 === w) {
              if (function (e) {
                return _l(e, {
                  platform: process.platform,
                  env: process.env,
                  pathModule: o,
                  homeDirectory: (0, fe.homedir)()
                });
              }(a)) return !1;
              if (Lc(a, ["assets", "agent-notes", "agent-tools", "swarm-agents"])) return !1;
              const e = `${(0, fe.homedir)()}${s.sep}.cursor${s.sep}`;
              if (a.startsWith(e)) {
                const e = a.split(s.sep).pop()?.toLowerCase() ?? "";
                if (e.endsWith(".md") || e.endsWith(".mdc") || ".cursorrules" === e) return !1;
              }
              const {
                isNewFile: t,
                diffString: r
              } = await f();
              return {
                type: "needsApproval",
                approvalReason: "Out of workspace",
                approvalDetails: {
                  type: "fileEdit",
                  isNewFile: t,
                  diffString: r,
                  blockReason: "outOfWorkspace"
                }
              };
            }
            const v = g ?? w,
              _ = a;
            let b = (0, s.relative)(v, _).split(s.sep);
            if (b = b.map(e => "win32" === process.platform && e.includes(":") ? e.split(":")[0] : e), "win32" === process.platform && b.some(e => e.includes("~"))) {
              const {
                isNewFile: e,
                diffString: t
              } = await f();
              return {
                type: "needsApproval",
                approvalReason: `Protected config file: ${b[b.length - 1] ?? ""}`,
                approvalDetails: {
                  type: "fileEdit",
                  isNewFile: e,
                  diffString: t,
                  blockReason: "protectedConfig"
                }
              };
            }
            if (await (0, P.OK)(a, v)) {
              const e = b[b.length - 1]?.toLowerCase() ?? "",
                {
                  isNewFile: t,
                  diffString: r
                } = await f();
              return {
                type: "needsApproval",
                approvalReason: `Protected config file: ${e}`,
                approvalDetails: {
                  type: "fileEdit",
                  isNewFile: t,
                  diffString: r,
                  blockReason: "protectedConfig"
                }
              };
            }
            const S = await this.checkCursorFileProtection(b);
            if (S) return S;
            if (!0 === h.promptWorkspaceWrites) {
              const {
                isNewFile: e,
                diffString: t
              } = await f();
              return {
                type: "needsApproval",
                approvalReason: "Workspace write",
                approvalDetails: {
                  type: "fileEdit",
                  isNewFile: e,
                  diffString: t,
                  blockReason: "workspaceWrite"
                }
              };
            }
            return !1;
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            Qc(n);
          }
        }
        async shouldEnforceShellInvariantBlocks(e, t, r) {
          const n = await this.getAdminCommandDenylistBlock(e, {
            command: t.command,
            parsingResult: t.parsingResult,
            toolCallId: t.toolCallId
          });
          if (void 0 !== n) return {
            kind: "block",
            reason: n
          };
          const s = await Ve(t.workingDirectory);
          if (null === s) {
            if (!0 !== t.skipUnsafeWorkingDirectoryBlock) return {
              kind: "block",
              reason: {
                type: "unsafeResolution",
                message: rl("Command", "working directory", t.workingDirectory)
              }
            };
          } else if (await this.ignoreService.isRepoBlocked(s)) return {
            kind: "block",
            reason: {
              type: "adminBlock",
              source: "Team repo blocklist"
            }
          };
          const o = (await this.getPermissions()).userConfiguredPolicy,
            i = r ?? o;
          return "workspace_readonly" === o.type && "workspace_readonly" !== i.type ? {
            kind: "block",
            reason: {
              type: "permissionsConfig",
              isReadonly: !0
            }
          } : {
            kind: "allow"
          };
        }
        async shouldBlockShellCommand(e, t, r, n) {
          const s = "insecure_none" === n?.type,
            o = await this.shouldEnforceShellInvariantBlocks(e, {
              workingDirectory: r.workingDirectory,
              command: t,
              parsingResult: r.parsingResult,
              toolCallId: r.toolCallId
            }, n);
          if ("block" === o.kind) return o;
          const i = await this.getPermissions(),
            a = i.approvalMode,
            c = "unrestricted" === a,
            l = i.userConfiguredPolicy,
            u = !i.dashboardTerminalAllowlistOverriddenByPermissionsFile;
          if (Xc.info(e, "Shell permissions: evaluating shell command", {
            toolCallId: r.toolCallId,
            approvalMode: a,
            userConfiguredPolicyType: kl(l),
            requestedPolicyType: kl(n),
            effectiveRequestedPolicyType: kl(n ?? l),
            smartAllowlistEnabled: !0 === i.smartAllowlistEnabled,
            hasSmartModeApprovalReason: void 0 !== r.smartModeApprovalReason,
            hasSmartModeApprovalRequestId: void 0 !== r.smartModeApprovalRequestId,
            hookForcesPrompt: (0, d.zNu)(r.hookApprovalRequirement),
            classifierClassificationFailed: !0 === r.classifierResult?.classificationFailed,
            classifierCommandCount: r.classifierResult?.commands.length ?? 0,
            parserCommandCount: r.parsingResult.executableCommands.length,
            parsingFailed: r.parsingResult.parsingFailed,
            hasRedirects: r.parsingResult.hasRedirects,
            commandLength: t.length
          }), await this.shouldPromptForEmptyPlainShellAllowlist(t, i)) return Xc.info(e, "Shell permissions: prompting for empty allowlist", {
            toolCallId: r.toolCallId,
            approvalMode: a,
            userConfiguredPolicyType: kl(l),
            requestedPolicyType: kl(n),
            hasSmartModeApprovalReason: void 0 !== r.smartModeApprovalReason,
            hasSmartModeApprovalRequestId: void 0 !== r.smartModeApprovalRequestId
          }), await this.requestApprovalForEmptyShellAllowlist(t, r, n ?? l);
          const p = r.parsingResult.executableCommands,
            m = r.parsingResult.hasRedirects,
            h = !0 === r.parsingResult.allRedirectsAreDevNull,
            f = r.parsingResult.parsingFailed,
            g = r.classifierResult,
            y = r.smartModeApprovalReason,
            w = r.smartModeApprovalRequestId,
            v = void 0 !== g && !g.classificationFailed && g.commands.length > 0 ? g : void 0,
            _ = "allowlist" === a && i.smartAllowlistEnabled ? v?.commands : void 0,
            b = void 0 !== _,
            S = _ ? _.map(hl) : p,
            k = void 0 !== _ ? _.map(pl) : S.map(e => [e.fullText.trim()].filter(Boolean)),
            I = void 0 !== v ? v.commands.map(pl) : k;
          if (n || (n = i.userConfiguredPolicy), "insecure_none" !== n.type && void 0 === n.skipStatsigDefaults && "insecure_none" !== l.type && (n = {
            ...n,
            skipStatsigDefaults: l.skipStatsigDefaults ?? !0
          }), "insecure_none" !== l.type && (0, P.$b)(l.networkPolicy) && "insecure_none" !== n.type && !(0, P._B)(n.networkPolicy)) {
            const e = l.networkPolicy,
              t = n.networkPolicy?.allow;
            if (void 0 !== t && t.length > 0 && e) {
              const r = [...new Set([...(e.allow ?? []), ...t])];
              n = {
                ...n,
                networkPolicy: {
                  ...e,
                  allow: r
                }
              };
            } else n = {
              ...n,
              networkPolicy: e
            };
          }
          n = function ({
            requestedPolicy: e,
            userConfiguredPolicy: t
          }) {
            if ("insecure_none" === e.type || "insecure_none" === t.type) return e;
            const r = (0, P.XX)(e.readBoundary, t.readBoundary),
              n = "workspace" === r ? (0, P.wG)(yl(e.readBoundary, e.additionalReadPaths), yl(t.readBoundary, t.additionalReadPaths)) : void 0;
            return {
              ...e,
              readBoundary: r,
              additionalReadPaths: n
            };
          }({
            requestedPolicy: n,
            userConfiguredPolicy: l
          }), g && Xc.info(e, "Smart allowlist: classifier result received", {
            classificationFailed: g.classificationFailed,
            suggestedSandboxMode: g.suggestedSandboxMode,
            commandCount: g.commands.length,
            suggestedAllowlistEntryCount: g.commands.filter(e => e.suggestedAllowlistEntry).length
          });
          let x = !1;
          const E = [],
            C = [];
          let T = [],
            A = [],
            J = [];
          const R = dl(i.smartAllowlistDenylist ?? []);
          if (R.length > 0) {
            A = [];
            const t = I.map(e => e[0] ?? "");
            for (let e = 0; e < I.length; e++) {
              const r = I[e];
              if (!r || 0 === r.length) continue;
              if (R.some(e => ml(r, e))) {
                const r = t[e];
                r && A.push(r);
              }
            }
            A.length > 0 && (Xc.info(e, "Command blocklist: commands require approval", {
              count: A.length
            }), E.push(`In blocklist: ${A.join(", ")}`));
          }
          if (b && g) {
            const t = k.map(e => e[0] ?? ""),
              r = i.allow.filter(e => this.isShellEntry(e));
            Xc.info(e, "Smart allowlist: checking commands against lists", {
              commandCount: t.length,
              allowlistCount: r.length,
              commandBlocklistCount: R.length
            });
            const n = k.map(e => r.some(t => e.some(e => this.matchesShell(t, e)))),
              s = n.every(Boolean),
              o = [];
            for (let e = 0; e < g.commands.length; e++) {
              if (n[e]) continue;
              const t = g.commands[e];
              t && o.push(t);
            }
            if (T = dl(o.flatMap(e => function (e) {
              const t = e.name.trim();
              if (!t) return [];
              if ((0, Oc.hr)(t)) return [];
              const r = e.subcommandTokens.map(e => e.trim()).filter(Boolean),
                n = e.arguments.map(e => e.trim()).filter(Boolean),
                s = [t],
                o = [t];
              for (const e of r) o.push(e), s.push(o.join(" "));
              const i = [t, ...n].join(" ");
              return s.includes(i) || s.push(i), dl(s);
            }(e))), J = o.map(e => e.suggestedAllowlistEntry).filter(e => "string" == typeof e).filter(e => T.includes(e)), T.length > 0) {
              const e = (0, Oc.kM)(T, J),
                t = e.length > 0 ? e.join(", ") : T.join(", ");
              C.push(`Not in allowlist: ${t}`);
            }
            x = s && 0 === A.length, x && Xc.info(e, "Smart allowlist: all commands in allowlist, will check security", {
              commandCount: t.length
            });
          }
          const B = "ask-every-time" === a || "insecure_none" === n.type && "allowlist" === a ? void 0 : l,
            M = S.map((e, t) => new Sl(e, n, B, k[t]));
          if ((0 === S.length || f && !b) && !c) {
            Xc.info(e, "Shell permissions: prompting after parser miss", {
              toolCallId: r.toolCallId,
              approvalMode: a,
              requestedPolicyType: kl(n),
              userConfiguredPolicyType: kl(l),
              isSmartAllowlistActive: b,
              parsingFailed: f,
              parserCommandCount: S.length,
              hasSmartModeApprovalReason: void 0 !== y,
              hasSmartModeApprovalRequestId: void 0 !== w
            });
            const s = {
                type: Bs.Shell,
                toolCallId: r.toolCallId,
                details: {
                  command: t,
                  workingDirectory: r.workingDirectory,
                  timeout: r.timeout,
                  reason: y ?? (f ? "Parser failed to parse command (possible bypass)" : "Parser found no commands (possible bypass)"),
                  isSandboxAvailable: !1,
                  isSandboxEnabled: !1,
                  canAllowlist: !1,
                  notAllowedCommands: [],
                  smartModeApprovalReason: y,
                  smartModeApprovalRequestId: w
                }
              },
              o = await this.pendingDecisionStore.requestApproval(s);
            if (o.approved) {
              return {
                kind: "allow",
                policy: await this.applyServerAndAdminPolicies(n)
              };
            }
            return {
              kind: "block",
              reason: {
                type: "userRejected",
                reason: o.reason
              }
            };
          }
          if (await this.hasHardDeny(e, M)) return {
            kind: "block",
            reason: {
              type: "permissionsConfig",
              ...("workspace_readonly" === l.type ? {
                isReadonly: !0
              } : {})
            }
          };
          const {
              allRedirectsAreWorkspaceFileSafe: q,
              redirectsAllowlistSafe: O
            } = await this.computeRedirectAllowlistSafety(r.parsingResult, r.workingDirectory, "insecure_none" === l.type || "workspace" !== l.readBoundary),
            D = await this.teamSettingsService.getAutoRunControls(),
            N = {
              type: "insecure_none"
            };
          for (const e of M) {
            (await this.cmdIsAllowedByAllowlist(e, {
              redirectsAllowlistSafe: O,
              autoRunControls: D,
              applyTeamAllowlist: u
            })) && e.approveWithPolicy(N);
          }
          for (const e of M) D && this.isInTeamBlocklist(D, e) && e.deny();
          const U = await this.teamSettingsService.getDeleteFileProtection();
          if (U) for (const e of M) "rm" === e.command.name && e.deny();
          const F = this.buildShellApprovalDecisionFacts({
            commands: M,
            autoRunControls: D,
            shouldApplyTeamShellAllowlist: u,
            deleteProtectionEnabled: U,
            softDenylistedCommands: A
          });
          if ("workspace_readonly" === l.type && "workspace_readonly" !== n.type) return Xc.info(e, "Shell permissions: blocked by readonly mode"), {
            kind: "block",
            reason: {
              type: "permissionsConfig",
              isReadonly: !0
            }
          };
          const $ = (0, d.zNu)(r.hookApprovalRequirement),
            L = r.hookApprovalRequirement?.reason;
          let j = $ ? void 0 : this.getShellAutoApprovalPolicy({
            approvalMode: a,
            isUnrestricted: c,
            requestedPolicy: n,
            facts: F,
            preserveRequestedPolicyForAllowlistedCommands: b
          });
          const G = void 0 !== j && F.allCommandsAllowlisted && "insecure_none" === j.type && "allowlistEscalated" in j && !0 === j.allowlistEscalated;
          if ("insecure_none" === j?.type) {
            const {
              readBoundary: e
            } = await this.getAdminReadSandboxing();
            "workspace" === e && (s ? j = void 0 : "insecure_none" !== n.type && (j = n));
          }
          const z = void 0 !== j && G;
          if (j && (c || void 0 === y || z)) {
            b && F.allCommandsPreapproved && !F.allCommandsAllowlisted && Xc.info(e, "Shell permissions: all commands allowed by sandbox policy");
            const t = await this.applyServerAndAdminPolicies(j);
            return Xc.info(e, "Shell permissions: auto-approved shell command", {
              toolCallId: r.toolCallId,
              approvalMode: a,
              requestedPolicyType: kl(n),
              userConfiguredPolicyType: kl(l),
              autoApprovalPolicyType: kl(j),
              mergedPolicyType: kl(t),
              isSmartAllowlistActive: b,
              smartModeApprovalBypassedByAllowlist: z,
              allCommandsRunnable: F.allCommandsRunnable,
              allCommandsAllowlisted: F.allCommandsAllowlisted,
              allCommandsPreapproved: F.allCommandsPreapproved,
              hasSmartModeApprovalReason: void 0 !== y,
              commandCount: M.length
            }), {
              kind: "allow",
              policy: t
            };
          }
          let H = (b || (!m || h || q) && !f) && ("allowlist" === a || "ask-every-time" === a) && F.canAllowlistInPrompt;
          const W = [],
            K = void 0 !== y,
            V = F.notInTeamAllowlist.length > 0 && (F.hasSecurityDenies || F.hasSoftDenies || !F.allCommandsRunnable);
          if (void 0 !== y && W.push(y), $ && (K || W.push(L ? `Hook requested approval: ${L}` : "Hook requested approval"), H = !1), E.length > 0 && (K || W.push(...E), H = !1), !K) if (b && C.length > 0) W.push(...C);else if (F.unapprovedCommands.length > 0) {
            const e = this.generateAllowlistPatterns(F.unapprovedCommands.map(e => e.command)),
              t = (0, Oc.kM)(e),
              r = t.length > 0 ? t.join(", ") : F.unapprovedCommands.map(e => e.command.fullText).join(", ");
            W.push(`Not in allowlist: ${r}`);
          }
          if (F.hasSecurityDenies && (K || (F.rmDeniedByDeleteProtection.length > 0 && W.push("Delete protection is enabled"), F.teamBlocklistedCommands.length > 0 && W.push(`In team blocklist: ${F.teamBlocklistedCommands.map(e => e.command.name).join(", ")}`)), H = !1), V) {
            const t = F.notInTeamAllowlist.map(e => e.command.fullText).join(", ");
            Xc.info(e, "Shell permissions: commands not in team allowlist", {
              commandCount: F.notInTeamAllowlist.length
            }), K || W.push(`Not in team allowlist: ${t}`), H = !1;
          }
          const Y = W.join(" • "),
            Z = [];
          if (H) {
            const e = void 0 !== y ? M.filter(e => "allowlisted" !== e.state) : F.unapprovedCommands;
            Z.push(...this.generateAllowlistPatterns(e.map(e => e.command)));
          }
          const Q = b && C.length > 0,
            X = Q ? T : Z,
            ee = Q && J.length > 0 ? J : void 0,
            te = "insecure_none" !== n.type && "insecure_none" !== l.type,
            re = "insecure_none" !== n.type,
            ne = [void 0 !== y ? "smart_mode_approval" : void 0, $ ? "hook_forces_prompt" : void 0, E.length > 0 ? "command_blocklist" : void 0, b && C.length > 0 ? "smart_allowlist_miss" : void 0, F.unapprovedCommands.length > 0 ? "unapproved_commands" : void 0, F.hasSecurityDenies ? "security_denies" : void 0, V ? "team_allowlist_miss" : void 0].filter(e => void 0 !== e);
          Xc.info(e, "Shell permissions: requesting shell approval", {
            toolCallId: r.toolCallId,
            approvalMode: a,
            requestedPolicyType: kl(n),
            userConfiguredPolicyType: kl(l),
            isSandboxAvailable: te,
            isSandboxEnabled: re,
            canAllowlist: H,
            isSmartAllowlistActive: b,
            hasSmartModeApprovalReason: void 0 !== y,
            hasSmartModeApprovalRequestId: void 0 !== w,
            hookForcesPrompt: $,
            approvalReasonTypes: ne,
            commandCount: M.length,
            unapprovedCommandCount: F.unapprovedCommands.length,
            deniedCommandCount: F.deniedCommands.length,
            notInTeamAllowlistCount: F.notInTeamAllowlist.length,
            notAllowedCommandCount: X.length,
            suggestedAllowlistEntryCount: ee?.length ?? 0,
            allCommandsRunnable: F.allCommandsRunnable,
            allCommandsAllowlisted: F.allCommandsAllowlisted,
            allCommandsPreapproved: F.allCommandsPreapproved,
            hasSecurityDenies: F.hasSecurityDenies,
            hasSoftDenies: F.hasSoftDenies
          });
          const se = {
              type: Bs.Shell,
              toolCallId: r.toolCallId,
              details: {
                command: t,
                workingDirectory: r.workingDirectory,
                timeout: r.timeout,
                reason: Y,
                isSandboxAvailable: "allowlist" === a && te,
                isSandboxEnabled: "allowlist" === a && re,
                canAllowlist: H,
                notAllowedCommands: X,
                suggestedAllowlistEntries: ee,
                smartModeApprovalReason: y,
                smartModeApprovalRequestId: w
              }
            },
            oe = await this.pendingDecisionStore.requestApproval(se);
          if (oe.approved) {
            const e = "unrestricted" === a ? {
              type: "insecure_none"
            } : n;
            return {
              kind: "allow",
              policy: await this.applyServerAndAdminPolicies(e)
            };
          }
          return {
            kind: "block",
            reason: {
              type: "userRejected",
              reason: oe.reason
            }
          };
        }
        async isShellCommandFullyAllowlisted(e, t, r) {
          const n = e.withName("InteractivePermissionsService.isShellCommandFullyAllowlisted"),
            s = await this.getPermissions(),
            o = !s.dashboardTerminalAllowlistOverriddenByPermissionsFile;
          if ("allowlist" !== s.approvalMode) return !1;
          if ("workspace_readonly" === s.userConfiguredPolicy.type) return !1;
          const {
            redirectsAllowlistSafe: i
          } = await this.computeRedirectAllowlistSafety(r.parsingResult, r.workingDirectory, "insecure_none" === s.userConfiguredPolicy.type || "workspace" !== s.userConfiguredPolicy.readBoundary);
          if (!i) return !1;
          const a = r.classifierResult,
            c = void 0 !== a && !a.classificationFailed && a.commands.length > 0 ? a : void 0,
            l = (s.smartAllowlistEnabled ?? !1) && void 0 !== c;
          if (r.parsingResult.parsingFailed && !l) return !1;
          const u = r.parsingResult.executableCommands,
            d = l ? c.commands.map(hl) : u;
          if (0 === d.length) return !1;
          const p = l ? c.commands.map(pl) : d.map(e => [e.fullText.trim()].filter(Boolean)),
            m = void 0 !== c ? c.commands.map(pl) : p,
            h = {
              type: "insecure_none"
            },
            f = d.map((e, t) => new Sl(e, h, void 0, p[t]));
          if (await this.hasHardDeny(n, f)) return !1;
          const g = dl(s.smartAllowlistDenylist ?? []);
          if (g.length > 0) for (const e of m) if (e && 0 !== e.length && g.some(t => ml(e, t))) return !1;
          if ((await this.teamSettingsService.getDeleteFileProtection()) && f.some(e => "rm" === e.command.name)) return !1;
          const y = await this.teamSettingsService.getAutoRunControls();
          if (void 0 !== y && f.some(e => this.isInTeamBlocklist(y, e))) return !1;
          for (const e of f) {
            if (!(await this.cmdIsAllowedByAllowlist(e, {
              redirectsAllowlistSafe: i,
              autoRunControls: y,
              applyTeamAllowlist: o
            }))) return !1;
          }
          return !0;
        }
        async applyServerAndAdminPolicies(e) {
          if ("insecure_none" === e.type) return e;
          const {
              userSandboxDataFolderName: t
            } = await this.getPermissions(),
            r = void 0 !== t && t.length > 0 ? (0, s.join)((0, fe.homedir)(), t, "sandbox.json") : this.perUserSandboxConfigPath,
            n = await this.foldPerUserFilePolicy(e, r),
            o = n.skipStatsigDefaults ? n : await this.applyStatsigDefaults(n),
            i = await this.loadPerRepoFilePolicy(o.type),
            a = await this.buildTeamAdminPolicy(o.type),
            c = (0, P._B)(e.networkPolicy),
            {
              policy: l
            } = await (0, P.resolveSandboxPolicyForWorkspace)(this.rootDirectories[0], {
              perUser: o,
              perRepo: i,
              teamAdmin: a
            });
          return c ? {
            ...l,
            networkPolicy: (0, P.T6)()
          } : l;
        }
        async foldPerUserFilePolicy(e, t = this.perUserSandboxConfigPath) {
          const r = await (0, P.tv)(t, (0, fe.homedir)());
          if (!r || "insecure_none" === r.type) return e;
          let n = (0, P.fZ)(r.networkPolicy, e.networkPolicy);
          n && void 0 !== e.networkPolicy?.default && (n = {
            ...n,
            default: e.networkPolicy.default
          });
          const s = (0, P.s9)(r.additionalReadonlyPaths, e.additionalReadonlyPaths),
            o = {
              ...e,
              networkPolicy: n,
              additionalReadonlyPaths: s.length > 0 ? s : void 0,
              readBoundary: r.readBoundary ?? e.readBoundary,
              additionalReadPaths: void 0 !== r.additionalReadPaths ? r.additionalReadPaths : e.additionalReadPaths
            };
          if ("workspace_readwrite" === e.type && "workspace_readwrite" === r.type) {
            const t = (0, P.s9)(r.additionalReadwritePaths, e.additionalReadwritePaths);
            return {
              ...o,
              additionalReadwritePaths: t.length > 0 ? t : void 0
            };
          }
          return o;
        }
        async applyStatsigDefaults(e) {
          const t = await this.teamSettingsService.getDefaultNetworkAllowlist();
          if (!t.available || 0 === t.allowlist.length) return e;
          if ((0, P._B)(e.networkPolicy)) return e;
          const r = {
            default: "deny",
            allow: nl(t.allowlist)
          };
          return {
            ...e,
            networkPolicy: (0, P.fZ)(e.networkPolicy, r)
          };
        }
        async loadPerRepoFilePolicy(e) {
          const t = this.rootDirectories[0];
          if (!t) return;
          const r = await (0, P.tv)((0, s.join)(t, ".cursor", "sandbox.json"), t);
          return r && "insecure_none" !== r.type ? r.type !== e ? fl(e, {
            networkPolicy: r.networkPolicy,
            additionalReadonlyPaths: r.additionalReadonlyPaths,
            ...("additionalReadwritePaths" in r ? {
              additionalReadwritePaths: r.additionalReadwritePaths
            } : {}),
            disableTmpWrite: r.disableTmpWrite,
            networkPolicyStrict: r.networkPolicyStrict,
            readBoundary: r.readBoundary,
            additionalReadPaths: r.additionalReadPaths
          }) : r : void 0;
        }
        async buildTeamAdminPolicy(e) {
          const t = await this.buildTeamAdminNetworkPolicy(e),
            {
              readBoundary: r,
              readAllowlistPaths: n,
              allowUserOverrideReadAllowlist: s
            } = await this.getAdminReadSandboxing();
          return void 0 === r ? t : {
            ...(t ?? fl(e)),
            readBoundary: r,
            additionalReadPaths: n,
            allowUserOverrideReadPaths: s
          };
        }