var o$h,
  a$h,
  c$h,
  l$h,
  u$h,
  NTt,
  Bsr,
  JKt = W({
    "composerDecisionsService.js"() {
      "use strict";

      I(), E1(), Il(), ii(), we(), nt(), Mn(), one(), Na(), WI(), uu(), Vn(), PM(), rl(), eh(), ea(), g9(), kTt(), di(), wI(), ga(), qn(), YKt(), Zbe(), irt(), qZ(), b$e(), Q7h(), dB(), h$e(), GLe(), DA(), EKt(), Mit(), wo(), J7h(), $I(), Ks(), c0(), o$h = Pe.object({
        path: Pe.string(),
        reason: Pe.string(),
        isNewFile: Pe.boolean(),
        diffString: Pe.string(),
        before: Pe.string().optional(),
        after: Pe.string().optional(),
        blockReason: Pe.enum(["outOfWorkspace", "protectedConfig", "workspaceWrite"]).optional()
      }), a$h = Pe.object({
        path: Pe.string(),
        reason: Pe.string().optional()
      }), c$h = Pe.object({
        command: Pe.string(),
        workingDirectory: Pe.string().optional(),
        timeout: Pe.number().optional(),
        reason: Pe.string().optional(),
        hookSource: Pe.enum(["user", "project", "enterprise", "team"]).optional(),
        isSandboxAvailable: Pe.boolean().optional(),
        isSandboxEnabled: Pe.boolean().optional(),
        canAllowlist: Pe.boolean().optional(),
        notAllowedCommands: Pe.array(Pe.string()).optional(),
        suggestedAllowlistEntries: Pe.array(Pe.string()).optional(),
        smartModeApprovalReason: Pe.string().optional(),
        smartModeApprovalRequestId: Pe.string().optional()
      }), l$h = Pe.object({
        path: Pe.string()
      }), u$h = Pe.object({
        name: Pe.string(),
        toolName: Pe.string(),
        providerIdentifier: Pe.string(),
        source: Pe.enum(["internal"]).optional(),
        args: Pe.record(Pe.string(), Pe.any()),
        reason: Pe.string().optional(),
        hookSource: Pe.enum(["user", "project", "enterprise", "team"]).optional(),
        canAllowlist: Pe.boolean().optional(),
        smartModeApprovalReason: Pe.string().optional(),
        smartModeApprovalRequestId: Pe.string().optional()
      }), NTt = vn("composerDecisionsService"), Bsr = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b) {
          super(), this._toolCallHumanReviewService = e, this._reactiveStorageService = t, this._composerViewsService = n, this._composerDataService = i, this._aiService = r, this._analyticsService = s, this._cursorAuthenticationService = o, this._workspaceContextService = a, this._composerModesService = c, this._storageService = l, this._pendingApprovalRegistry = u, this._asyncOperationRegistry = h, this._experimentService = p, this._effectiveAllowlistService = g, this._mcpService = f, this._mcpProviderService = v, this._composerLogService = b, this._editsApprovedElsewhere = new Set();
        }
        getEffectiveMcpAllowlist() {
          return this._effectiveAllowlistService.getEffectiveMcpAllowlist();
        }
        getEffectiveTerminalAllowlist() {
          return this._effectiveAllowlistService.getEffectiveTerminalAllowlist();
        }
        isPrivacyModeEnabled() {
          const e = this._cursorAuthenticationService.granularPrivacyModeRawEnum();
          switch (e) {
            case bl.NO_STORAGE:
            case bl.NO_TRAINING:
              return !0;
            case bl.USAGE_DATA_TRAINING_ALLOWED:
            case bl.USAGE_CODEBASE_TRAINING_ALLOWED:
              return !1;
            case bl.UNSPECIFIED:
              return !0;
            default:
              return e;
          }
        }
        getFullPathForAnalytics(e) {
          try {
            return this._workspaceContextService.resolveRelativePath(e).fsPath;
          } catch {
            return e;
          }
        }
        asMcpBlockReason(e) {
          switch (e) {
            case "notInAllowlist":
            case "playwrightProtection":
            case "mcpToolsProtection":
            case "readonlyMode":
            case "hookBlocked":
            case "smartMode":
              return e;
            default:
              return;
          }
        }
        toShellReasonCodeForAnalytics(e, t) {
          const n = e.reason;
          if (typeof n == "string") {
            if (n.includes("team blocklist") || n.includes("In team blocklist")) return "shell.team_blocklisted";
            if (n.includes("Not in team allowlist")) return "shell.not_in_team_allowlist";
            if (n.includes("Not in allowlist")) return "shell.not_allowlisted";
          }
          switch (n) {
            case "notInAllowlist":
              return "shell.not_allowlisted";
            case "inBlocklist":
              return "shell.in_blocklist";
            case "notInTeamAllowlist":
              return "shell.not_in_team_allowlist";
            case "deleteProtection":
              return "shell.delete_protection";
            case "readonlyMode":
              return "shell.readonly_mode";
            case "hookBlocked":
              return "shell.blocked_by_hook";
            default:
              break;
          }
          return t && t.length > 0 ? "shell.not_allowlisted" : "shell.needs_approval";
        }
        toMcpReasonCodeForAnalytics(e) {
          switch (e) {
            case "notInAllowlist":
              return "mcp.tool_not_allowlisted";
            case "playwrightProtection":
              return "mcp.browser_protection";
            case "mcpToolsProtection":
              return "mcp.tools_protection";
            case "readonlyMode":
              return "mcp.readonly_mode";
            case "hookBlocked":
              return "mcp.blocked_by_hook";
            case "smartMode":
              return "mcp.needs_approval";
            default:
              return e;
          }
        }
        getInvocationId(e) {
          const t = this._composerDataService.getComposerData(e);
          return t?.latestChatGenerationUUID ?? t?.chatGenerationUUID ?? void 0;
        }
        toEditReasonForAnalytics(e) {
          if (e) switch (e.type) {
            case "outOfWorkspace":
              return "outOfWorkspace";
            case "cursorIgnore":
              return e.source === "globalIgnore" ? "cursorIgnore_global" : "cursorIgnore_workspace";
            case "otherThreadEdit":
              return "otherThreadEdit";
            case "restrictedFile":
              return "restrictedFile";
            case "adminBlock":
              return "adminBlock";
            default:
              return e;
          }
        }
        toWriteReasonCodeForAnalytics(e) {
          if (!e) return "write.needs_approval";
          switch (e.type) {
            case "outOfWorkspace":
              return "write.out_of_workspace";
            case "restrictedFile":
              return "write.restricted_file";
            case "cursorIgnore":
              return "write.cursor_ignore";
            case "adminBlock":
              return "write.admin_block";
            case "otherThreadEdit":
              return "write.needs_approval";
            default:
              return e;
          }
        }
        trackTrajectoryStopped(e) {
          try {
            this._analyticsService.trackEvent("composer.agent_trajectory_stopped", e);
          } catch {}
        }
        trackSmartModeApprovalCardShown(e, t, n, i) {
          try {
            this._analyticsService.trackEvent("smart_mode.approval_card_shown", {
              composerId: t.composerId,
              invocationID: this.getInvocationId(t),
              toolCallId: n,
              source: e,
              smartModeApprovalRequestId: i
            });
          } catch {}
        }
        getTerminalBubbleStats(e) {
          try {
            const t = this._composerDataService.getLoadedConversation(e);
            let n = 0,
              i = 0;
            for (const r of t) if (r.toolFormerData?.tool === ct.RUN_TERMINAL_COMMAND_V2) {
              n++;
              const s = r.toolFormerData.result,
                o = s?.output ?? s?.outputRaw;
              o && (i += o.length);
            }
            return {
              terminal_bubble_count: n,
              terminal_total_output_chars: i,
              composer_bubble_count: t.length
            };
          } catch {
            return {
              terminal_bubble_count: 0,
              terminal_total_output_chars: 0,
              composer_bubble_count: 0
            };
          }
        }
        getUserApprovedWriteFiles(e) {
          const t = this._composerDataService.getComposerData(e),
            n = new Set(t?.userApprovedWriteFiles ?? []);
          if (t?.subagentInfo?.parentComposerId) {
            const i = this._composerDataService.getHandleIfLoaded(t.subagentInfo.parentComposerId);
            if (i) {
              const r = this._composerDataService.getComposerData(i);
              for (const s of r?.userApprovedWriteFiles ?? []) n.add(s);
            }
          }
          return n;
        }
        getUserApprovedWriteDirectories(e) {
          const t = this._composerDataService.getComposerData(e),
            n = new Set(t?.userApprovedWriteDirectories ?? []);
          if (t?.subagentInfo?.parentComposerId) {
            const i = this._composerDataService.getHandleIfLoaded(t.subagentInfo.parentComposerId);
            if (i) {
              const r = this._composerDataService.getComposerData(i);
              for (const s of r?.userApprovedWriteDirectories ?? []) n.add(s);
            }
          }
          return n;
        }
        normalizeFilePath(e) {
          try {
            return this._workspaceContextService.resolveRelativePath(e).fsPath;
          } catch {
            return e;
          }
        }
        async getToolContextOrWait(e, t, n) {
          const i = e.composerId;
          let r = Osr(this._composerDataService, e, t);
          if (r || (await this._pendingApprovalRegistry.waitForBubbleCreation(i, t), r = Osr(this._composerDataService, e, t)), !r) throw new Error(`[ComposerDecisionsService] Could not find bubble for toolCallId: ${t} after waiting`);
          if (n?.aborted) throw new Ml();
          return r;
        }
        async handleApprovalRequest(e, t, n) {
          if (t.operation.type === "write" || t.operation.type === "delete") {
            const i = t.operation.details;
            if (i?.path && Jtt(i.path)) return {
              approved: !0
            };
          }
          switch (t.operation.type) {
            case "shell":
              {
                const i = c$h.parse(t.operation.details);
                return this.handleShellOperation(e, t.toolCallId, i, n);
              }
            case "write":
              {
                const i = o$h.parse(t.operation.details);
                return this.handleWriteOperation(e, t.toolCallId, i, n);
              }
            case "read":
              {
                const i = a$h.parse(t.operation.details);
                return this.handleReadOperation(e, t.toolCallId, i, n);
              }
            case "delete":
              {
                const i = l$h.parse(t.operation.details);
                return this.handleDeleteOperation(e, t.toolCallId, i, n);
              }
            case "mcp":
              {
                const i = u$h.parse(t.operation.details);
                return this.handleMcpOperation(e, t.toolCallId, i, n);
              }
            default:
              return {
                approved: !1,
                reason: "Unknown operation type"
              };
          }
        }
        settleApprovalRequest(e, t, n) {
          n.approved && n.allowlistEntries !== void 0 && n.allowlistEntries.length > 0 && this.addAllowlistEntries(t.operation.type, n.allowlistEntries);
          const i = t.toolCallId,
            r = n.approved,
            s = Osr(this._composerDataService, e, i);
          if (s === void 0) return;
          const o = this._toolCallHumanReviewService.getReviewModelForBubble(s.composerHandle, s.bubbleId);
          if (o !== void 0) {
            if (o.getHumanReviewData()?.status !== pg.REQUESTED) return;
            r ? (o instanceof XKt && this._editsApprovedElsewhere.add(i), o.completeWithRunAction()) : o.reset();
            return;
          }
          const a = this._composerDataService.getToolFormer(s.composerHandle);
          a?.getPendingDecisionBubbleIdForToolCall(i) !== void 0 && (r ? a.acceptToolCall(i) : a.rejectToolCall(i));
        }
        addAllowlistEntries(e, t) {
          e === "shell" ? this._effectiveAllowlistService.saveTerminalAllowlistEntries(t).catch(Vr) : e === "mcp" && this._effectiveAllowlistService.canAddToAllowlistFromIde("mcp") && this._reactiveStorageService.setApplicationUserPersistentStorage("composerState", "mcpAllowedTools", n => t.reduce((i, r) => {
            const s = P7h(r);
            return s === null ? i : p2o(s.toolName, s.serverId, i);
          }, n ?? []));
        }
        getMcpToolApprovalForAppCall({
          toolName: e,
          serverIdentifier: t,
          composerId: n
        }) {
          const i = lE();
          if (this._composerModesService.getComposerFullAutoRun(n)) return {
            approved: !0
          };
          const s = this._composerModesService.getComposerAutoRun(n),
            o = this.getEffectiveMcpAllowlist();
          return s && h2o({
            serverId: t,
            toolName: e,
            allowlist: o
          }) ? {
            approved: !0
          } : {
            approved: !1,
            reason: "notInAllowlist"
          };
        }
        async handleShellOperation(e, t, n, i) {
          let r;
          try {
            r = await this.getToolContextOrWait(e, t, i);
          } catch (y) {
            return {
              approved: !1,
              reason: `Failed to find tool call context: ${y instanceof Error ? y.message : String(y)}`
            };
          }
          const s = this._composerDataService.getToolFormer(r.composerHandle);
          if (!s) throw new Error("[ComposerDecisionsService] ToolFormer not found for composerHandle");
          const o = this._composerDataService.getComposerData(r.composerHandle);
          if (!o) throw new Error("[ComposerDecisionsService] Composer not found for composerHandle");
          let a;
          o.chatGenerationUUID ? a = this._aiService.streamingAbortControllers.get(o.chatGenerationUUID) ?? new AbortController() : a = new AbortController();
          const c = this._effectiveAllowlistService.canSaveTerminalAllowlistEntries(),
            l = n$h({
              canAllowlist: n.canAllowlist,
              canSaveAllowlistEntries: c,
              candidates: n.notAllowedCommands
            }),
            u = n$h({
              canAllowlist: n.canAllowlist,
              canSaveAllowlistEntries: c,
              candidates: n.suggestedAllowlistEntries
            }),
            h = t$h(n.canAllowlist, n.notAllowedCommands),
            p = this.toShellReasonCodeForAnalytics(n, h),
            g = p === "shell.blocked_by_hook" || p === "shell.readonly_mode" || p === "shell.in_blocklist" || p === "shell.team_blocklisted" ? "blocked_by_policy" : "needs_user_approval",
            f = lE(),
            v = this.getTerminalBubbleStats(r.composerHandle);
          this.trackTrajectoryStopped({
            composerId: r.composerHandle.composerId,
            invocationID: this.getInvocationId(r.composerHandle),
            toolCallId: t,
            stop_category: g,
            stop_source: "shell",
            reason_code: p,
            hook_source: n.hookSource,
            shell_approval_mode: H4h(f, n.isSandboxEnabled, this._composerModesService.getComposerSmartModeAutoRun(r.composerHandle.composerId)),
            shell_is_admin_controlled: f.isAdminControlled,
            shell_can_allowlist: n.canAllowlist,
            shell_not_allowed_commands_count: h?.length,
            shell_is_sandbox_available: n.isSandboxAvailable,
            shell_is_sandbox_enabled: n.isSandboxEnabled,
            ...v
          }), s.setBubbleData(r.bubbleId, {
            additionalData: {
              status: "pending",
              startedAtMs: void 0,
              blockReason: n.reason,
              smartModeApprovalReason: n.smartModeApprovalReason,
              smartModeApprovalRequestId: n.smartModeApprovalRequestId
            }
          });
          const b = await this.runTerminalReviewMode(s, r.bubbleId, r.composerHandle, a, t, {
            candidates: l,
            suggestedEntries: u
          }, n.smartModeApprovalRequestId);
          switch (b.type) {
            case Sz.RUN:
              return s.setBubbleData(r.bubbleId, {
                additionalData: {
                  startedAtMs: void 0,
                  status: "loading"
                }
              }), {
                approved: !0
              };
            case Sz.SKIP:
              return s.setBubbleData(r.bubbleId, {
                additionalData: {
                  status: "skipped"
                }
              }), {
                approved: !1,
                reason: "User chose to skip"
              };
            case Sz.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY:
              return s.setBubbleData(r.bubbleId, {
                additionalData: {
                  status: "rejected"
                }
              }), {
                approved: !1,
                reason: b.feedback
              };
            case Sz.ALLOWLIST_COMMANDS:
              return this.addAllowlistEntries("shell", b.commands), s.setBubbleData(r.bubbleId, {
                additionalData: {
                  startedAtMs: void 0,
                  status: "loading"
                }
              }), {
                approved: !0,
                allowlistEntries: b.commands
              };
            case Sz.NONE:
            default:
              return s.setBubbleData(r.bubbleId, {
                additionalData: {
                  status: "cancelled"
                }
              }), {
                approved: !1,
                reason: "Review cancelled or failed"
              };
          }
        }
        async handleReadOperation(e, t, n, i) {
          let r;
          try {
            r = await this.getToolContextOrWait(e, t, i);
          } catch (u) {
            return {
              approved: !1,
              reason: `Failed to find tool call context: ${u instanceof Error ? u.message : String(u)}`
            };
          }
          const s = this._composerDataService.getToolFormer(r.composerHandle);
          if (!s) throw new Error("[ComposerDecisionsService] ToolFormer not found for composerHandle");
          const o = s.getBubbleData(r.bubbleId),
            a = o?.tool,
            c = {
              approved: !1,
              reason: `Expected a content-read tool call for ${n.path}`
            };
          let l;
          switch (a) {
            case ct.READ_FILE:
            case ct.READ_FILE_V2:
              l = a;
              break;
            case ct.UNSPECIFIED:
              if (o?.toolCall?.tool.case === "piReadToolCall") {
                l = ct.READ_FILE_V2;
                break;
              }
              return c;
            default:
              return c;
          }
          return n.reason !== void 0 && s.setBubbleData(r.bubbleId, {
            additionalData: {
              blockReason: n.reason
            }
          }), this.awaitPendingDecision(s, {
            bubbleId: r.bubbleId,
            tool: l,
            toolCallId: t,
            rejectionReason: "User rejected the read operation"
          });
        }
        awaitPendingDecision(e, t) {
          return new Promise(n => {
            e.addPendingDecision(t.bubbleId, t.tool, t.toolCallId, i => {
              n(i ? {
                approved: !0
              } : {
                approved: !1,
                reason: t.rejectionReason
              });
            }, !0);
          });
        }
        async handleDeleteOperation(e, t, n, i) {
          const r = lE();
          let s;
          try {
            s = await this.getToolContextOrWait(e, t, i);
          } catch (c) {
            return {
              approved: !1,
              reason: `Failed to find tool call context: ${c instanceof Error ? c.message : String(c)}`
            };
          }
          const o = this._composerDataService.getToolFormer(s.composerHandle);
          if (!o) throw new Error("[ComposerDecisionsService] ToolFormer not found for composerHandle");
          const a = Rbe(this._workspaceContextService, n.path);
          return fM_(a) ? (o.setBubbleData(s.bubbleId, {
            userDecision: "accepted"
          }), {
            approved: !0
          }) : o.shouldAutoRun_runEverythingMode() ? (o.setBubbleData(s.bubbleId, {
            userDecision: "accepted"
          }), {
            approved: !0
          }) : r.deleteFileProtection ? (this.trackTrajectoryStopped({
            composerId: s.composerHandle.composerId,
            invocationID: this.getInvocationId(s.composerHandle),
            toolCallId: t,
            stop_category: "needs_user_approval",
            stop_source: "delete",
            reason_code: "delete.needs_approval",
            delete_file_protection_enabled: r.deleteFileProtection
          }), this.awaitPendingDecision(o, {
            bubbleId: s.bubbleId,
            tool: ct.DELETE_FILE,
            toolCallId: t,
            rejectionReason: "User rejected the delete operation"
          })) : (o.setBubbleData(s.bubbleId, {
            userDecision: "accepted"
          }), {
            approved: !0
          });
        }
        async handleWriteOperation(e, t, n, i) {
          let r;
          try {
            r = await this.getToolContextOrWait(e, t, i);
          } catch (E) {
            return {
              approved: !1,
              reason: `Failed to find tool call context: ${E instanceof Error ? E.message : String(E)}`
            };
          }
          const s = this._composerDataService.getToolFormer(r.composerHandle);
          if (!s) throw new Error("[ComposerDecisionsService] ToolFormer not found for composerHandle");
          const o = this._composerDataService.getComposerData(r.composerHandle);
          if (!o) throw new Error("[ComposerDecisionsService] Composer not found for composerHandle");
          let a;
          o.chatGenerationUUID ? a = this._aiService.streamingAbortControllers.get(o.chatGenerationUUID) ?? new AbortController() : a = new AbortController();
          const c = lE(),
            l = n.blockReason;
          if (l === "outOfWorkspace" && !c.outsideWorkspaceProtection) return s.setBubbleData(r.bubbleId, {
            userDecision: "accepted"
          }), {
            approved: !0
          };
          if (l) {
            const E = this.normalizeFilePath(n.path);
            if (this.getUserApprovedWriteFiles(r.composerHandle).has(E)) return s.setBubbleData(r.bubbleId, {
              userDecision: "accepted"
            }), {
              approved: !0
            };
            if (l === "outOfWorkspace" && [...this.getUserApprovedWriteDirectories(r.composerHandle)].some(D => tMe(E, D, Ho))) return s.setBubbleData(r.bubbleId, {
              userDecision: "accepted"
            }), {
              approved: !0
            };
          }
          const u = this._workspaceContextService.resolveRelativePath(n.path),
            h = n.before,
            p = n.after;
          let g;
          if (h !== void 0) {
            const E = t7e.serialize(h);
            g = `composer.content.${av(await Poe(E))}`, (await this._storageService.cursorDiskKVGet(g)) === void 0 && (await this._storageService.cursorDiskKVSet(g, h));
          }
          let f;
          if (p !== void 0) {
            const E = t7e.serialize(p);
            f = `composer.content.${av(await Poe(E))}`, (await this._storageService.cursorDiskKVGet(f)) === void 0 && (await this._storageService.cursorDiskKVSet(f, p));
          }
          const v = (() => {
            if (l) switch (l) {
              case "outOfWorkspace":
                return {
                  type: "outOfWorkspace"
                };
              case "protectedConfig":
                return {
                  type: "restrictedFile"
                };
              case "workspaceWrite":
                return;
              default:
                {
                  const E = l;
                  return;
                }
            }
          })();
          if (s.setBubbleData(r.bubbleId, {
            params: new ute({
              relativeWorkspacePath: n.path,
              noCodeblock: !0,
              streamingContent: p
            }),
            result: new QPe({
              beforeContentId: g,
              afterContentId: f ?? ""
            }),
            additionalData: {
              reasonForAcceptReject: v,
              blockReason: l,
              isNewFile: n.isNewFile
            }
          }), i?.aborted) return {
            approved: !1,
            reason: "Canceled"
          };
          const b = (() => {
              switch (l) {
                case "outOfWorkspace":
                  return "write.out_of_workspace";
                case "protectedConfig":
                  return "write.protected_config";
                default:
                  return this.toWriteReasonCodeForAnalytics(v);
              }
            })(),
            y = b === "write.cursor_ignore" || b === "write.admin_block" ? "blocked_by_policy" : "needs_user_approval";
          this.trackTrajectoryStopped({
            composerId: r.composerHandle.composerId,
            invocationID: this.getInvocationId(r.composerHandle),
            toolCallId: t,
            blocked_file_path: this.isPrivacyModeEnabled() || !l ? void 0 : this.getFullPathForAnalytics(n.path),
            stop_category: y,
            stop_source: "write",
            reason_code: b,
            edit_reason: this.toEditReasonForAnalytics(v) ?? (l ? "unknown" : void 0)
          });
          const w = await this.runEditReviewMode(s, r.bubbleId, r.composerHandle, u, a, t);
          if (w.type === zZ.ACCEPT) {
            const E = this._editsApprovedElsewhere.delete(t);
            if (l && !E) {
              const x = this.normalizeFilePath(n.path);
              this._composerDataService.updateComposerDataSetStore(r.composerHandle, A => {
                A("userApprovedWriteFiles", (M = []) => M.includes(x) ? M : [...M, x]);
              });
            }
            return {
              approved: !0
            };
          } else {
            if (w.type === zZ.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY) return {
              approved: !1,
              reason: w.feedback
            };
            if (w.type === zZ.SKIP) return {
              approved: !1,
              reason: "User chose to skip"
            };
            if (w.type === zZ.ACCEPT_AND_ALLOW_FOLDER) {
              const E = this.normalizeFilePath(n.path),
                x = WO(E);
              return this._composerDataService.updateComposerDataSetStore(r.composerHandle, A => {
                A("userApprovedWriteDirectories", (M = []) => M.includes(x) ? M : [...M, x]);
              }), {
                approved: !0
              };
            }
          }
          return {
            approved: !1,
            reason: "Review cancelled or rejected"
          };
        }
        async runEditReviewMode(e, t, n, i, r, s) {
          let o = this._toolCallHumanReviewService.getEditReviewModelForBubble(n, t);
          if (!o) {
            const h = e.getBubbleData(t);
            if (h) {
              const p = h.tool === ct.EDIT_FILE || h.tool === ct.EDIT_FILE_V2;
              (!h.tool || p) && (h.tool || e.setBubbleData(t, {
                tool: ct.EDIT_FILE_V2
              }), o = this._toolCallHumanReviewService.getEditReviewModelForBubble(n, t));
            }
          }
          if (!o) return Promise.resolve({
            type: zZ.NONE
          });
          const a = n.composerId;
          this._composerViewsService.focus(a), r.signal.addEventListener("abort", () => {
            o.reset();
          }, {
            once: !0
          });
          const c = i$h(o.getHumanReviewData());
          if (c) return c;
          o.setStatus(pg.REQUESTED);
          const l = e.addPendingDecision(t, ct.EDIT_FILE_V2, s, () => {}, !0),
            u = (h, p, g) => {
              if (h === void 0 || h.status === pg.NONE) {
                p.dispose(), l(), g({
                  type: zZ.NONE
                });
                return;
              }
              h.status === pg.DONE && (p.dispose(), l(), g(i$h(h) ?? {
                type: zZ.NONE
              }));
            };
          return new Promise(h => {
            const p = this._reactiveStorageService.onChangeEffectManuallyDisposed({
              deps: [() => o.getHumanReviewData()],
              onChange: ({
                deps: g
              }) => {
                try {
                  u(g[0], p, h);
                } catch (f) {
                  this._composerLogService.error("Error during processing review mode", f), p.dispose(), h({
                    type: zZ.NONE
                  });
                }
              }
            });
            r.signal.addEventListener("abort", () => {
              h({
                type: zZ.NONE
              });
            }, {
              once: !0
            });
          });
        }
        async handleMcpOperation(e, t, n, i) {
          let r;
          try {
            r = await this.getToolContextOrWait(e, t, i);
          } catch (H) {
            return {
              approved: !1,
              reason: `Failed to find tool call context: ${H instanceof Error ? H.message : String(H)}`
            };
          }
          const s = this._composerDataService.getToolFormer(r.composerHandle);
          if (!s) throw new Error("[ComposerDecisionsService] ToolFormer not found for composerHandle");
          const o = this._composerDataService.getComposerData(r.composerHandle);
          if (!o) throw new Error("[ComposerDecisionsService] Composer not found for composerHandle");
          const a = n.providerIdentifier,
            c = this._mcpService.mcpAllowlistLogger;
          c.info(`[handleMcpOperation] Tool="${n.toolName}", server="${a}", canAllowlist=${n.canAllowlist}, reason="${n.reason ?? "none"}"`);
          const l = LF_(n),
            u = lE(),
            h = g1h.includes(a),
            p = this._mcpProviderService.getMcpProvider(a);
          if (n.source === "internal" && e$h(p, n.toolName)) return s.setBubbleData(r.bubbleId, {
            userDecision: "accepted",
            additionalData: {
              status: "running"
            }
          }), {
            approved: !0
          };
          const g = this._composerModesService.getComposerFullAutoRun(r.composerHandle.composerId),
            f = n.source === "internal" && !e$h(p, n.toolName),
            v = NF_({
              isPlaywrightTool: h,
              playwrightProtection: u.playwrightProtection,
              blockedByInternalProviderPolicy: f
            });
          if (l && g && !h && !f) return s.setBubbleData(r.bubbleId, {
            userDecision: "accepted",
            additionalData: {
              status: "running"
            }
          }), {
            approved: !0
          };
          if (l && h && !u.playwrightProtection) return s.setBubbleData(r.bubbleId, {
            userDecision: "accepted",
            additionalData: {
              status: "running"
            }
          }), {
            approved: !0
          };
          const b = this._composerModesService.getComposerAutoRun(r.composerHandle.composerId),
            y = this.getEffectiveMcpAllowlist(),
            w = b && h2o({
              serverId: a,
              toolName: n.toolName,
              allowlist: y
            }),
            E = this.asMcpBlockReason(n.reason);
          if (w && !f && (l && (!E || E === "notInAllowlist") || E === "smartMode")) return s.setBubbleData(r.bubbleId, {
            userDecision: "accepted",
            additionalData: {
              status: "running"
            }
          }), {
            approved: !0
          };
          let M;
          o.chatGenerationUUID ? M = this._aiService.streamingAbortControllers.get(o.chatGenerationUUID) ?? new AbortController() : M = new AbortController();
          const D = OF_({
            canAllowlist: n.canAllowlist,
            canAddToAllowlistFromIde: this._effectiveAllowlistService.canAddToAllowlistFromIde("mcp"),
            toolName: n.toolName,
            serverName: a
          });
          let L;
          E ? L = E : h && u.playwrightProtection ? L = "playwrightProtection" : n.canAllowlist ? L = "notInAllowlist" : L = "mcpToolsProtection", s.setBubbleData(r.bubbleId, {
            additionalData: {
              status: "pending",
              blockReason: L,
              smartModeApprovalReason: PF_(n),
              smartModeApprovalRequestId: n.smartModeApprovalRequestId,
              canAutoApproveInRunEverything: v
            }
          });
          const O = L === "hookBlocked" || L === "readonlyMode" ? "blocked_by_policy" : "needs_user_approval";
          this.trackTrajectoryStopped({
            composerId: r.composerHandle.composerId,
            invocationID: this.getInvocationId(r.composerHandle),
            toolCallId: t,
            stop_category: O,
            stop_source: "mcp",
            reason_code: L ? this.toMcpReasonCodeForAnalytics(L) : "mcp.needs_approval",
            hook_source: n.hookSource,
            mcp_can_allowlist: n.canAllowlist,
            mcp_is_playwright_tool: h,
            mcp_playwright_protection_enabled: u.playwrightProtection
          });
          const F = await this.runMCPReviewMode(s, r.bubbleId, r.composerHandle, M, D, t, n.toolName, a, n.smartModeApprovalRequestId);
          switch (F.type) {
            case nj.RUN:
              return s.setBubbleData(r.bubbleId, {
                additionalData: {
                  status: "running"
                }
              }), {
                approved: !0
              };
            case nj.SKIP:
              return s.setBubbleData(r.bubbleId, {
                additionalData: {
                  status: "skipped"
                }
              }), {
                approved: !1,
                reason: "User chose to skip"
              };
            case nj.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY:
              return s.setBubbleData(r.bubbleId, {
                additionalData: {
                  status: "rejected"
                }
              }), {
                approved: !1,
                reason: F.feedback
              };
            case nj.ALLOWLIST_TOOL:
              {
                c.info(`[handleMcpOperation] User chose ALLOWLIST_TOOL. Adding "${a}:${n.toolName}" to allowlist. Current allowlist: ${JSON.stringify(this._reactiveStorageService.applicationUserPersistentStorage.composerState.mcpAllowedTools ?? [])}`), this._reactiveStorageService.setApplicationUserPersistentStorage("composerState", "mcpAllowedTools", B => p2o(n.toolName, a, B ?? [])), s.setBubbleData(r.bubbleId, {
                  additionalData: {
                    status: "running"
                  }
                });
                const H = d2o(a, n.toolName);
                return H === null ? {
                  approved: !0
                } : {
                  approved: !0,
                  allowlistEntries: [H]
                };
              }
            case nj.NONE:
            default:
              return s.setBubbleData(r.bubbleId, {
                additionalData: {
                  status: "cancelled"
                }
              }), {
                approved: !1,
                reason: "Review cancelled or failed"
              };
          }
        }
        async runTerminalReviewMode(e, t, n, i, r, s, o) {
          const a = this._toolCallHumanReviewService.getTerminalReviewModelForBubble(n, t);
          if (!a) return {
            type: Sz.NONE
          };
          a.setAllowlistCandidates({
            candidates: s.candidates,
            suggestedEntries: s.suggestedEntries
          }), this._composerViewsService.triggerScrollToBottom(n), i.signal.addEventListener("abort", () => {
            a.reset();
          }, {
            once: !0
          });
          const c = a.getHumanReviewData(),
            l = r$h(c);
          if (l) return l;
          const u = n.composerId;
          this._asyncOperationRegistry.enter(u, "terminal_user_approval"), S2o({
            existingReviewStatus: c?.status,
            smartModeApprovalRequestId: o
          }) && this.trackSmartModeApprovalCardShown("shell", n, r, o), a.setStatus(pg.REQUESTED);
          const h = e.addPendingDecision(t, ct.RUN_TERMINAL_COMMAND_V2, r, () => {}, !0),
            p = (g, f, v) => {
              g === void 0 ? (f.dispose(), h()) : g.status === pg.NONE ? (f.dispose(), h(), v({
                type: Sz.NONE
              })) : g.status === pg.DONE && (f.dispose(), v(r$h(g) ?? {
                type: Sz.NONE
              }), h());
            };
          try {
            return await new Promise(g => {
              const f = this._reactiveStorageService.onChangeEffectManuallyDisposed({
                deps: [() => a.getHumanReviewData()],
                onChange: ({
                  deps: v
                }) => {
                  try {
                    p(v[0], f, g);
                  } catch (b) {
                    this._composerLogService.error("Error during processing of terminal review mode", b), f.dispose(), g({
                      type: Sz.NONE
                    });
                  }
                }
              });
              i.signal.addEventListener("abort", () => {
                g({
                  type: Sz.NONE
                });
              }, {
                once: !0
              });
            });
          } finally {
            this._asyncOperationRegistry.exit(u, "terminal_user_approval");
          }
        }
        async runMCPReviewMode(e, t, n, i, r, s, o, a, c) {
          const l = this._toolCallHumanReviewService.getMCPReviewModelForBubble(n, t);
          if (!l) return {
            type: nj.NONE
          };
          l.updateReviewData({
            candidatesForAllowlist: r ?? [],
            toolName: o,
            serverId: a
          }), this._composerViewsService.triggerScrollToBottom(n), i.signal.addEventListener("abort", () => {
            l.reset();
          }, {
            once: !0
          });
          const u = l.getHumanReviewData(),
            h = s$h(u);
          if (h) return h;
          const p = n.composerId;
          this._asyncOperationRegistry.enter(p, "mcp_user_approval"), S2o({
            existingReviewStatus: u?.status,
            smartModeApprovalRequestId: c
          }) && this.trackSmartModeApprovalCardShown("mcp", n, s, c), l.setStatus(pg.REQUESTED);
          const g = e.addPendingDecision(t, e.getBubbleData(t)?.tool ?? ct.MCP, s, () => {}, !0),
            f = (v, b, y, w) => {
              v === void 0 ? (y.dispose(), g()) : v.status === pg.NONE ? (y.dispose(), g(), w({
                type: nj.NONE
              })) : v.status === pg.DONE ? (y.dispose(), w(s$h(v) ?? {
                type: nj.NONE
              }), g()) : v.status === pg.REQUESTED && h2o({
                serverId: a,
                toolName: o,
                allowlist: b
              }) && (y.dispose(), g(), l.setSelectedOption(KD.RUN), l.setStatus(pg.DONE), w({
                type: nj.RUN
              }));
            };
          try {
            return await new Promise(v => {
              const b = this._reactiveStorageService.onChangeEffectManuallyDisposed({
                deps: [() => l.getHumanReviewData(), () => this._reactiveStorageService.applicationUserPersistentStorage.composerState.mcpAllowedTools ?? []],
                onChange: ({
                  deps: y
                }) => {
                  try {
                    const w = this.getEffectiveMcpAllowlist();
                    f(y[0], w, b, v);
                  } catch (w) {
                    this._composerLogService.error("Error during processing of MCP review mode", w), b.dispose(), v({
                      type: nj.NONE
                    });
                  }
                }
              });
              i.signal.addEventListener("abort", () => {
                v({
                  type: nj.NONE
                });
              }, {
                once: !0
              });
            });
          } finally {
            this._asyncOperationRegistry.exit(p, "mcp_user_approval");
          }
        }
      }, Bsr = re([C(0, yz), C(1, Co), C(2, v_), C(3, Qs), C(4, ju), C(5, Yo), C(6, Xs), C(7, ei), C(8, PC), C(9, _n), C(10, mTt), C(11, l$e), C(12, zr), C(13, e2e), C(14, $0), C(15, KNe), C(16, gb)], Bsr), un(NTt, Bsr, 1);
    }
  }),
  M4n,
  d$h = W({
    "composerFileChangeHandlerTypes.js"() {
      "use strict";

      I(), nt(), M4n = vn("composerFileChangeHandlerService");
    }
  });