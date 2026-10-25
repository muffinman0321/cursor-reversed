var NFf,
  LFf,
  OFf,
  FFf,
  BFf,
  xYt,
  Hps,
  rPn = L({
    "composerDecisionsService.js"() {
      "use strict";

      E(), TE(), zo(), bi(), Ve(), kt(), Un(), Pie(), Ja(), C2(), Lu(), er(), Ng(), Hl(), jc(), Ss(), x$(), vYt(), wr(), JR(), Gl(), Ri(), ePn(), jCe(), hIt(), DV(), Yze(), EFf(), $B(), Bze(), Fqe(), ME(), I2n(), jEt(), Rs(), IFf(), aI(), bs(), cI(), NFf = Ge.object({
        path: Ge.string(),
        reason: Ge.string(),
        isNewFile: Ge.boolean(),
        diffString: Ge.string(),
        before: Ge.string().optional(),
        after: Ge.string().optional(),
        blockReason: Ge.enum(["outOfWorkspace", "protectedConfig", "workspaceWrite"]).optional()
      }), LFf = Ge.object({
        path: Ge.string(),
        reason: Ge.string().optional()
      }), OFf = Ge.object({
        command: Ge.string(),
        workingDirectory: Ge.string().optional(),
        timeout: Ge.number().optional(),
        reason: Ge.string().optional(),
        hookSource: Ge.enum(["user", "project", "enterprise", "team"]).optional(),
        isSandboxAvailable: Ge.boolean().optional(),
        isSandboxEnabled: Ge.boolean().optional(),
        canAllowlist: Ge.boolean().optional(),
        notAllowedCommands: Ge.array(Ge.string()).optional(),
        suggestedAllowlistEntries: Ge.array(Ge.string()).optional(),
        smartModeApprovalReason: Ge.string().optional(),
        smartModeApprovalRequestId: Ge.string().optional()
      }), FFf = Ge.object({
        path: Ge.string()
      }), BFf = Ge.object({
        name: Ge.string(),
        toolName: Ge.string(),
        providerIdentifier: Ge.string(),
        source: Ge.enum(["internal"]).optional(),
        args: Ge.record(Ge.string(), Ge.any()),
        reason: Ge.string().optional(),
        hookSource: Ge.enum(["user", "project", "enterprise", "team"]).optional(),
        canAllowlist: Ge.boolean().optional(),
        smartModeApprovalReason: Ge.string().optional(),
        smartModeApprovalRequestId: Ge.string().optional()
      }), xYt = Qn("composerDecisionsService"), Hps = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _) {
          super(), this._toolCallHumanReviewService = t, this._reactiveStorageService = e, this._composerViewsService = n, this._composerDataService = i, this._aiService = r, this._analyticsService = s, this._cursorAuthenticationService = o, this._workspaceContextService = a, this._composerModesService = l, this._storageService = c, this._pendingApprovalRegistry = u, this._asyncOperationRegistry = d, this._experimentService = h, this._effectiveAllowlistService = p, this._mcpService = f, this._mcpProviderService = g, this._composerLogService = _, this._editsApprovedElsewhere = new Set();
        }
        getEffectiveMcpAllowlist() {
          return this._effectiveAllowlistService.getEffectiveMcpAllowlist();
        }
        getEffectiveTerminalAllowlist() {
          return this._effectiveAllowlistService.getEffectiveTerminalAllowlist();
        }
        isPrivacyModeEnabled() {
          const t = this._cursorAuthenticationService.granularPrivacyModeRawEnum();
          switch (t) {
            case uu.NO_STORAGE:
            case uu.NO_TRAINING:
              return !0;
            case uu.USAGE_DATA_TRAINING_ALLOWED:
            case uu.USAGE_CODEBASE_TRAINING_ALLOWED:
              return !1;
            case uu.UNSPECIFIED:
              return !0;
            default:
              return t;
          }
        }
        getFullPathForAnalytics(t) {
          try {
            return this._workspaceContextService.resolveRelativePath(t).fsPath;
          } catch {
            return t;
          }
        }
        asMcpBlockReason(t) {
          switch (t) {
            case "notInAllowlist":
            case "playwrightProtection":
            case "mcpToolsProtection":
            case "readonlyMode":
            case "hookBlocked":
            case "smartMode":
              return t;
            default:
              return;
          }
        }
        toShellReasonCodeForAnalytics(t, e) {
          const n = t.reason;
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
          return e && e.length > 0 ? "shell.not_allowlisted" : "shell.needs_approval";
        }
        toMcpReasonCodeForAnalytics(t) {
          switch (t) {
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
              return t;
          }
        }
        getInvocationId(t) {
          const e = this._composerDataService.getComposerData(t);
          return e?.latestChatGenerationUUID ?? e?.chatGenerationUUID ?? void 0;
        }
        toEditReasonForAnalytics(t) {
          if (t) switch (t.type) {
            case "outOfWorkspace":
              return "outOfWorkspace";
            case "cursorIgnore":
              return t.source === "globalIgnore" ? "cursorIgnore_global" : "cursorIgnore_workspace";
            case "otherThreadEdit":
              return "otherThreadEdit";
            case "restrictedFile":
              return "restrictedFile";
            case "adminBlock":
              return "adminBlock";
            default:
              return t;
          }
        }
        toWriteReasonCodeForAnalytics(t) {
          if (!t) return "write.needs_approval";
          switch (t.type) {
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
              return t;
          }
        }
        trackTrajectoryStopped(t) {
          try {
            this._analyticsService.trackEvent("composer.agent_trajectory_stopped", t);
          } catch {}
        }
        trackSmartModeApprovalCardShown(t, e, n, i) {
          try {
            this._analyticsService.trackEvent("smart_mode.approval_card_shown", {
              composerId: e.composerId,
              invocationID: this.getInvocationId(e),
              toolCallId: n,
              source: t,
              smartModeApprovalRequestId: i
            });
          } catch {}
        }
        getTerminalBubbleStats(t) {
          try {
            const e = this._composerDataService.getLoadedConversation(t);
            let n = 0,
              i = 0;
            for (const r of e) if (r.toolFormerData?.tool === St.RUN_TERMINAL_COMMAND_V2) {
              n++;
              const s = r.toolFormerData.result,
                o = s?.output ?? s?.outputRaw;
              o && (i += o.length);
            }
            return {
              terminal_bubble_count: n,
              terminal_total_output_chars: i,
              composer_bubble_count: e.length
            };
          } catch {
            return {
              terminal_bubble_count: 0,
              terminal_total_output_chars: 0,
              composer_bubble_count: 0
            };
          }
        }
        getUserApprovedWriteFiles(t) {
          const e = this._composerDataService.getComposerData(t),
            n = new Set(e?.userApprovedWriteFiles ?? []);
          if (e?.subagentInfo?.parentComposerId) {
            const i = this._composerDataService.getHandleIfLoaded(e.subagentInfo.parentComposerId);
            if (i) {
              const r = this._composerDataService.getComposerData(i);
              for (const s of r?.userApprovedWriteFiles ?? []) n.add(s);
            }
          }
          return n;
        }
        getUserApprovedWriteDirectories(t) {
          const e = this._composerDataService.getComposerData(t),
            n = new Set(e?.userApprovedWriteDirectories ?? []);
          if (e?.subagentInfo?.parentComposerId) {
            const i = this._composerDataService.getHandleIfLoaded(e.subagentInfo.parentComposerId);
            if (i) {
              const r = this._composerDataService.getComposerData(i);
              for (const s of r?.userApprovedWriteDirectories ?? []) n.add(s);
            }
          }
          return n;
        }
        normalizeFilePath(t) {
          try {
            return this._workspaceContextService.resolveRelativePath(t).fsPath;
          } catch {
            return t;
          }
        }
        async getToolContextOrWait(t, e, n) {
          const i = t.composerId;
          let r = jps(this._composerDataService, t, e);
          if (r || (await this._pendingApprovalRegistry.waitForBubbleCreation(i, e), r = jps(this._composerDataService, t, e)), !r) throw new Error(`[ComposerDecisionsService] Could not find bubble for toolCallId: ${e} after waiting`);
          if (n?.aborted) throw new Mc();
          return r;
        }
        async handleApprovalRequest(t, e, n) {
          if (e.operation.type === "write" || e.operation.type === "delete") {
            const i = e.operation.details;
            if (i?.path && nat(i.path)) return {
              approved: !0
            };
          }
          switch (e.operation.type) {
            case "shell":
              {
                const i = OFf.parse(e.operation.details);
                return this.handleShellOperation(t, e.toolCallId, i, n);
              }
            case "write":
              {
                const i = NFf.parse(e.operation.details);
                return this.handleWriteOperation(t, e.toolCallId, i, n);
              }
            case "read":
              {
                const i = LFf.parse(e.operation.details);
                return this.handleReadOperation(t, e.toolCallId, i, n);
              }
            case "delete":
              {
                const i = FFf.parse(e.operation.details);
                return this.handleDeleteOperation(t, e.toolCallId, i, n);
              }
            case "mcp":
              {
                const i = BFf.parse(e.operation.details);
                return this.handleMcpOperation(t, e.toolCallId, i, n);
              }
            default:
              return {
                approved: !1,
                reason: "Unknown operation type"
              };
          }
        }
        settleApprovalRequest(t, e, n) {
          n.approved && n.allowlistEntries !== void 0 && n.allowlistEntries.length > 0 && this.addAllowlistEntries(e.operation.type, n.allowlistEntries);
          const i = e.toolCallId,
            r = n.approved,
            s = jps(this._composerDataService, t, i);
          if (s === void 0) return;
          const o = this._toolCallHumanReviewService.getReviewModelForBubble(s.composerHandle, s.bubbleId);
          if (o !== void 0) {
            if (o.getHumanReviewData()?.status !== fv.REQUESTED) return;
            r ? (o instanceof tPn && this._editsApprovedElsewhere.add(i), o.completeWithRunAction()) : o.reset();
            return;
          }
          const a = this._composerDataService.getToolFormer(s.composerHandle);
          a?.getPendingDecisionBubbleIdForToolCall(i) !== void 0 && (r ? a.acceptToolCall(i) : a.rejectToolCall(i));
        }
        addAllowlistEntries(t, e) {
          t === "shell" ? this._effectiveAllowlistService.saveTerminalAllowlistEntries(e).catch(Sr) : t === "mcp" && this._effectiveAllowlistService.canAddToAllowlistFromIde("mcp") && this._reactiveStorageService.setApplicationUserPersistentStorage("composerState", "mcpAllowedTools", n => e.reduce((i, r) => {
            const s = lFf(r);
            return s === null ? i : w1l(s.toolName, s.serverId, i);
          }, n ?? []));
        }
        getMcpToolApprovalForAppCall({
          toolName: t,
          serverIdentifier: e,
          composerId: n
        }) {
          const i = kR();
          if (this._composerModesService.getComposerFullAutoRun(n)) return {
            approved: !0
          };
          const s = this._composerModesService.getComposerAutoRun(n),
            o = this.getEffectiveMcpAllowlist();
          return s && k1l({
            serverId: e,
            toolName: t,
            allowlist: o
          }) ? {
            approved: !0
          } : {
            approved: !1,
            reason: "notInAllowlist"
          };
        }
        async handleShellOperation(t, e, n, i) {
          let r;
          try {
            r = await this.getToolContextOrWait(t, e, i);
          } catch (b) {
            return {
              approved: !1,
              reason: `Failed to find tool call context: ${b instanceof Error ? b.message : String(b)}`
            };
          }
          const s = this._composerDataService.getToolFormer(r.composerHandle);
          if (!s) throw new Error("[ComposerDecisionsService] ToolFormer not found for composerHandle");
          const o = this._composerDataService.getComposerData(r.composerHandle);
          if (!o) throw new Error("[ComposerDecisionsService] Composer not found for composerHandle");
          let a;
          o.chatGenerationUUID ? a = this._aiService.streamingAbortControllers.get(o.chatGenerationUUID) ?? new AbortController() : a = new AbortController();
          const l = this._effectiveAllowlistService.canSaveTerminalAllowlistEntries(),
            c = RFf({
              canAllowlist: n.canAllowlist,
              canSaveAllowlistEntries: l,
              candidates: n.notAllowedCommands
            }),
            u = RFf({
              canAllowlist: n.canAllowlist,
              canSaveAllowlistEntries: l,
              candidates: n.suggestedAllowlistEntries
            }),
            d = AFf(n.canAllowlist, n.notAllowedCommands),
            h = this.toShellReasonCodeForAnalytics(n, d),
            p = h === "shell.blocked_by_hook" || h === "shell.readonly_mode" || h === "shell.in_blocklist" || h === "shell.team_blocklisted" ? "blocked_by_policy" : "needs_user_approval",
            f = kR(),
            g = this.getTerminalBubbleStats(r.composerHandle);
          this.trackTrajectoryStopped({
            composerId: r.composerHandle.composerId,
            invocationID: this.getInvocationId(r.composerHandle),
            toolCallId: e,
            stop_category: p,
            stop_source: "shell",
            reason_code: h,
            hook_source: n.hookSource,
            shell_approval_mode: mOf(f, n.isSandboxEnabled, this._composerModesService.getComposerSmartModeAutoRun(r.composerHandle.composerId)),
            shell_is_admin_controlled: f.isAdminControlled,
            shell_can_allowlist: n.canAllowlist,
            shell_not_allowed_commands_count: d?.length,
            shell_is_sandbox_available: n.isSandboxAvailable,
            shell_is_sandbox_enabled: n.isSandboxEnabled,
            ...g
          }), s.setBubbleData(r.bubbleId, {
            additionalData: {
              status: "pending",
              startedAtMs: void 0,
              blockReason: n.reason,
              smartModeApprovalReason: n.smartModeApprovalReason,
              smartModeApprovalRequestId: n.smartModeApprovalRequestId
            }
          });
          const _ = await this.runTerminalReviewMode(s, r.bubbleId, r.composerHandle, a, e, {
            candidates: c,
            suggestedEntries: u
          }, n.smartModeApprovalRequestId);
          switch (_.type) {
            case Rie.RUN:
              return s.setBubbleData(r.bubbleId, {
                additionalData: {
                  startedAtMs: void 0,
                  status: "loading"
                }
              }), {
                approved: !0
              };
            case Rie.SKIP:
              return s.setBubbleData(r.bubbleId, {
                additionalData: {
                  status: "skipped"
                }
              }), {
                approved: !1,
                reason: "User chose to skip"
              };
            case Rie.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY:
              return s.setBubbleData(r.bubbleId, {
                additionalData: {
                  status: "rejected"
                }
              }), {
                approved: !1,
                reason: _.feedback
              };
            case Rie.ALLOWLIST_COMMANDS:
              return this.addAllowlistEntries("shell", _.commands), s.setBubbleData(r.bubbleId, {
                additionalData: {
                  startedAtMs: void 0,
                  status: "loading"
                }
              }), {
                approved: !0,
                allowlistEntries: _.commands
              };
            case Rie.NONE:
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
        async handleReadOperation(t, e, n, i) {
          let r;
          try {
            r = await this.getToolContextOrWait(t, e, i);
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
            l = {
              approved: !1,
              reason: `Expected a content-read tool call for ${n.path}`
            };
          let c;
          switch (a) {
            case St.READ_FILE:
            case St.READ_FILE_V2:
              c = a;
              break;
            case St.UNSPECIFIED:
              if (o?.toolCall?.tool.case === "piReadToolCall") {
                c = St.READ_FILE_V2;
                break;
              }
              return l;
            default:
              return l;
          }
          return n.reason !== void 0 && s.setBubbleData(r.bubbleId, {
            additionalData: {
              blockReason: n.reason
            }
          }), this.awaitPendingDecision(s, {
            bubbleId: r.bubbleId,
            tool: c,
            toolCallId: e,
            rejectionReason: "User rejected the read operation"
          });
        }
        awaitPendingDecision(t, e) {
          return new Promise(n => {
            t.addPendingDecision(e.bubbleId, e.tool, e.toolCallId, i => {
              n(i ? {
                approved: !0
              } : {
                approved: !1,
                reason: e.rejectionReason
              });
            }, !0);
          });
        }
        async handleDeleteOperation(t, e, n, i) {
          const r = kR();
          let s;
          try {
            s = await this.getToolContextOrWait(t, e, i);
          } catch (l) {
            return {
              approved: !1,
              reason: `Failed to find tool call context: ${l instanceof Error ? l.message : String(l)}`
            };
          }
          const o = this._composerDataService.getToolFormer(s.composerHandle);
          if (!o) throw new Error("[ComposerDecisionsService] ToolFormer not found for composerHandle");
          const a = ZFe(this._workspaceContextService, n.path);
          return jn0(a) ? (o.setBubbleData(s.bubbleId, {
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
            toolCallId: e,
            stop_category: "needs_user_approval",
            stop_source: "delete",
            reason_code: "delete.needs_approval",
            delete_file_protection_enabled: r.deleteFileProtection
          }), this.awaitPendingDecision(o, {
            bubbleId: s.bubbleId,
            tool: St.DELETE_FILE,
            toolCallId: e,
            rejectionReason: "User rejected the delete operation"
          })) : (o.setBubbleData(s.bubbleId, {
            userDecision: "accepted"
          }), {
            approved: !0
          });
        }
        async handleWriteOperation(t, e, n, i) {
          let r;
          try {
            r = await this.getToolContextOrWait(t, e, i);
          } catch (S) {
            return {
              approved: !1,
              reason: `Failed to find tool call context: ${S instanceof Error ? S.message : String(S)}`
            };
          }
          const s = this._composerDataService.getToolFormer(r.composerHandle);
          if (!s) throw new Error("[ComposerDecisionsService] ToolFormer not found for composerHandle");
          const o = this._composerDataService.getComposerData(r.composerHandle);
          if (!o) throw new Error("[ComposerDecisionsService] Composer not found for composerHandle");
          let a;
          o.chatGenerationUUID ? a = this._aiService.streamingAbortControllers.get(o.chatGenerationUUID) ?? new AbortController() : a = new AbortController();
          const l = kR(),
            c = n.blockReason;
          if (c === "outOfWorkspace" && !l.outsideWorkspaceProtection) return s.setBubbleData(r.bubbleId, {
            userDecision: "accepted"
          }), {
            approved: !0
          };
          if (c) {
            const S = this.normalizeFilePath(n.path);
            if (this.getUserApprovedWriteFiles(r.composerHandle).has(S)) return s.setBubbleData(r.bubbleId, {
              userDecision: "accepted"
            }), {
              approved: !0
            };
            if (c === "outOfWorkspace" && [...this.getUserApprovedWriteDirectories(r.composerHandle)].some(I => d$e(S, I, La))) return s.setBubbleData(r.bubbleId, {
              userDecision: "accepted"
            }), {
              approved: !0
            };
          }
          const u = this._workspaceContextService.resolveRelativePath(n.path),
            d = n.before,
            h = n.after;
          let p;
          if (d !== void 0) {
            const S = eat.serialize(d);
            p = `composer.content.${av(await Spe(S))}`, (await this._storageService.cursorDiskKVGet(p)) === void 0 && (await this._storageService.cursorDiskKVSet(p, d));
          }
          let f;
          if (h !== void 0) {
            const S = eat.serialize(h);
            f = `composer.content.${av(await Spe(S))}`, (await this._storageService.cursorDiskKVGet(f)) === void 0 && (await this._storageService.cursorDiskKVSet(f, h));
          }
          const g = (() => {
            if (c) switch (c) {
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
                  const S = c;
                  return;
                }
            }
          })();
          if (s.setBubbleData(r.bubbleId, {
            params: new zde({
              relativeWorkspacePath: n.path,
              noCodeblock: !0,
              streamingContent: h
            }),
            result: new U$e({
              beforeContentId: p,
              afterContentId: f ?? ""
            }),
            additionalData: {
              reasonForAcceptReject: g,
              blockReason: c,
              isNewFile: n.isNewFile
            }
          }), i?.aborted) return {
            approved: !1,
            reason: "Canceled"
          };
          const _ = (() => {
              switch (c) {
                case "outOfWorkspace":
                  return "write.out_of_workspace";
                case "protectedConfig":
                  return "write.protected_config";
                default:
                  return this.toWriteReasonCodeForAnalytics(g);
              }
            })(),
            b = _ === "write.cursor_ignore" || _ === "write.admin_block" ? "blocked_by_policy" : "needs_user_approval";
          this.trackTrajectoryStopped({
            composerId: r.composerHandle.composerId,
            invocationID: this.getInvocationId(r.composerHandle),
            toolCallId: e,
            blocked_file_path: this.isPrivacyModeEnabled() || !c ? void 0 : this.getFullPathForAnalytics(n.path),
            stop_category: b,
            stop_source: "write",
            reason_code: _,
            edit_reason: this.toEditReasonForAnalytics(g) ?? (c ? "unknown" : void 0)
          });
          const y = await this.runEditReviewMode(s, r.bubbleId, r.composerHandle, u, a, e);
          if (y.type === Tle.ACCEPT) {
            const S = this._editsApprovedElsewhere.delete(e);
            if (c && !S) {
              const k = this.normalizeFilePath(n.path);
              this._composerDataService.updateComposerDataSetStore(r.composerHandle, w => {
                w("userApprovedWriteFiles", (T = []) => T.includes(k) ? T : [...T, k]);
              });
            }
            return {
              approved: !0
            };
          } else {
            if (y.type === Tle.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY) return {
              approved: !1,
              reason: y.feedback
            };
            if (y.type === Tle.SKIP) return {
              approved: !1,
              reason: "User chose to skip"
            };
            if (y.type === Tle.ACCEPT_AND_ALLOW_FOLDER) {
              const S = this.normalizeFilePath(n.path),
                k = m4(S);
              return this._composerDataService.updateComposerDataSetStore(r.composerHandle, w => {
                w("userApprovedWriteDirectories", (T = []) => T.includes(k) ? T : [...T, k]);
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
        async runEditReviewMode(t, e, n, i, r, s) {
          let o = this._toolCallHumanReviewService.getEditReviewModelForBubble(n, e);
          if (!o) {
            const d = t.getBubbleData(e);
            if (d) {
              const h = d.tool === St.EDIT_FILE || d.tool === St.EDIT_FILE_V2;
              (!d.tool || h) && (d.tool || t.setBubbleData(e, {
                tool: St.EDIT_FILE_V2
              }), o = this._toolCallHumanReviewService.getEditReviewModelForBubble(n, e));
            }
          }
          if (!o) return Promise.resolve({
            type: Tle.NONE
          });
          const a = n.composerId;
          this._composerViewsService.focus(a), r.signal.addEventListener("abort", () => {
            o.reset();
          }, {
            once: !0
          });
          const l = PFf(o.getHumanReviewData());
          if (l) return l;
          o.setStatus(fv.REQUESTED);
          const c = t.addPendingDecision(e, St.EDIT_FILE_V2, s, () => {}, !0),
            u = (d, h, p) => {
              if (d === void 0 || d.status === fv.NONE) {
                h.dispose(), c(), p({
                  type: Tle.NONE
                });
                return;
              }
              d.status === fv.DONE && (h.dispose(), c(), p(PFf(d) ?? {
                type: Tle.NONE
              }));
            };
          return new Promise(d => {
            const h = this._reactiveStorageService.onChangeEffectManuallyDisposed({
              deps: [() => o.getHumanReviewData()],
              onChange: ({
                deps: p
              }) => {
                try {
                  u(p[0], h, d);
                } catch (f) {
                  this._composerLogService.error("Error during processing review mode", f), h.dispose(), d({
                    type: Tle.NONE
                  });
                }
              }
            });
            r.signal.addEventListener("abort", () => {
              d({
                type: Tle.NONE
              });
            }, {
              once: !0
            });
          });
        }
        async handleMcpOperation(t, e, n, i) {
          let r;
          try {
            r = await this.getToolContextOrWait(t, e, i);
          } catch (N) {
            return {
              approved: !1,
              reason: `Failed to find tool call context: ${N instanceof Error ? N.message : String(N)}`
            };
          }
          const s = this._composerDataService.getToolFormer(r.composerHandle);
          if (!s) throw new Error("[ComposerDecisionsService] ToolFormer not found for composerHandle");
          const o = this._composerDataService.getComposerData(r.composerHandle);
          if (!o) throw new Error("[ComposerDecisionsService] Composer not found for composerHandle");
          const a = n.providerIdentifier,
            l = this._mcpService.mcpAllowlistLogger;
          l.info(`[handleMcpOperation] Tool="${n.toolName}", server="${a}", canAllowlist=${n.canAllowlist}, reason="${n.reason ?? "none"}"`);
          const c = Hc0(n),
            u = kR(),
            d = fyf.includes(a),
            h = this._mcpProviderService.getMcpProvider(a);
          if (n.source === "internal" && xFf(h, n.toolName)) return s.setBubbleData(r.bubbleId, {
            userDecision: "accepted",
            additionalData: {
              status: "running"
            }
          }), {
            approved: !0
          };
          const p = this._composerModesService.getComposerFullAutoRun(r.composerHandle.composerId),
            f = n.source === "internal" && !xFf(h, n.toolName),
            g = Wc0({
              isPlaywrightTool: d,
              playwrightProtection: u.playwrightProtection,
              blockedByInternalProviderPolicy: f
            });
          if (c && p && !d && !f) return s.setBubbleData(r.bubbleId, {
            userDecision: "accepted",
            additionalData: {
              status: "running"
            }
          }), {
            approved: !0
          };
          if (c && d && !u.playwrightProtection) return s.setBubbleData(r.bubbleId, {
            userDecision: "accepted",
            additionalData: {
              status: "running"
            }
          }), {
            approved: !0
          };
          const _ = this._composerModesService.getComposerAutoRun(r.composerHandle.composerId),
            b = this.getEffectiveMcpAllowlist(),
            y = _ && k1l({
              serverId: a,
              toolName: n.toolName,
              allowlist: b
            }),
            S = this.asMcpBlockReason(n.reason);
          if (y && !f && (c && (!S || S === "notInAllowlist") || S === "smartMode")) return s.setBubbleData(r.bubbleId, {
            userDecision: "accepted",
            additionalData: {
              status: "running"
            }
          }), {
            approved: !0
          };
          let T;
          o.chatGenerationUUID ? T = this._aiService.streamingAbortControllers.get(o.chatGenerationUUID) ?? new AbortController() : T = new AbortController();
          const I = Gc0({
            canAllowlist: n.canAllowlist,
            canAddToAllowlistFromIde: this._effectiveAllowlistService.canAddToAllowlistFromIde("mcp"),
            toolName: n.toolName,
            serverName: a
          });
          let A;
          S ? A = S : d && u.playwrightProtection ? A = "playwrightProtection" : n.canAllowlist ? A = "notInAllowlist" : A = "mcpToolsProtection", s.setBubbleData(r.bubbleId, {
            additionalData: {
              status: "pending",
              blockReason: A,
              smartModeApprovalReason: $c0(n),
              smartModeApprovalRequestId: n.smartModeApprovalRequestId,
              canAutoApproveInRunEverything: g
            }
          });
          const P = A === "hookBlocked" || A === "readonlyMode" ? "blocked_by_policy" : "needs_user_approval";
          this.trackTrajectoryStopped({
            composerId: r.composerHandle.composerId,
            invocationID: this.getInvocationId(r.composerHandle),
            toolCallId: e,
            stop_category: P,
            stop_source: "mcp",
            reason_code: A ? this.toMcpReasonCodeForAnalytics(A) : "mcp.needs_approval",
            hook_source: n.hookSource,
            mcp_can_allowlist: n.canAllowlist,
            mcp_is_playwright_tool: d,
            mcp_playwright_protection_enabled: u.playwrightProtection
          });
          const M = await this.runMCPReviewMode(s, r.bubbleId, r.composerHandle, T, I, e, n.toolName, a, n.smartModeApprovalRequestId);
          switch (M.type) {
            case DJ.RUN:
              return s.setBubbleData(r.bubbleId, {
                additionalData: {
                  status: "running"
                }
              }), {
                approved: !0
              };
            case DJ.SKIP:
              return s.setBubbleData(r.bubbleId, {
                additionalData: {
                  status: "skipped"
                }
              }), {
                approved: !1,
                reason: "User chose to skip"
              };
            case DJ.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY:
              return s.setBubbleData(r.bubbleId, {
                additionalData: {
                  status: "rejected"
                }
              }), {
                approved: !1,
                reason: M.feedback
              };
            case DJ.ALLOWLIST_TOOL:
              {
                l.info(`[handleMcpOperation] User chose ALLOWLIST_TOOL. Adding "${a}:${n.toolName}" to allowlist. Current allowlist: ${JSON.stringify(this._reactiveStorageService.applicationUserPersistentStorage.composerState.mcpAllowedTools ?? [])}`), this._reactiveStorageService.setApplicationUserPersistentStorage("composerState", "mcpAllowedTools", O => w1l(n.toolName, a, O ?? [])), s.setBubbleData(r.bubbleId, {
                  additionalData: {
                    status: "running"
                  }
                });
                const N = S1l(a, n.toolName);
                return N === null ? {
                  approved: !0
                } : {
                  approved: !0,
                  allowlistEntries: [N]
                };
              }
            case DJ.NONE:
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
        async runTerminalReviewMode(t, e, n, i, r, s, o) {
          const a = this._toolCallHumanReviewService.getTerminalReviewModelForBubble(n, e);
          if (!a) return {
            type: Rie.NONE
          };
          a.setAllowlistCandidates({
            candidates: s.candidates,
            suggestedEntries: s.suggestedEntries
          }), this._composerViewsService.triggerScrollToBottom(n), i.signal.addEventListener("abort", () => {
            a.reset();
          }, {
            once: !0
          });
          const l = a.getHumanReviewData(),
            c = MFf(l);
          if (c) return c;
          const u = n.composerId;
          this._asyncOperationRegistry.enter(u, "terminal_user_approval"), M1l({
            existingReviewStatus: l?.status,
            smartModeApprovalRequestId: o
          }) && this.trackSmartModeApprovalCardShown("shell", n, r, o), a.setStatus(fv.REQUESTED);
          const d = t.addPendingDecision(e, St.RUN_TERMINAL_COMMAND_V2, r, () => {}, !0),
            h = (p, f, g) => {
              p === void 0 ? (f.dispose(), d()) : p.status === fv.NONE ? (f.dispose(), d(), g({
                type: Rie.NONE
              })) : p.status === fv.DONE && (f.dispose(), g(MFf(p) ?? {
                type: Rie.NONE
              }), d());
            };
          try {
            return await new Promise(p => {
              const f = this._reactiveStorageService.onChangeEffectManuallyDisposed({
                deps: [() => a.getHumanReviewData()],
                onChange: ({
                  deps: g
                }) => {
                  try {
                    h(g[0], f, p);
                  } catch (_) {
                    this._composerLogService.error("Error during processing of terminal review mode", _), f.dispose(), p({
                      type: Rie.NONE
                    });
                  }
                }
              });
              i.signal.addEventListener("abort", () => {
                p({
                  type: Rie.NONE
                });
              }, {
                once: !0
              });
            });
          } finally {
            this._asyncOperationRegistry.exit(u, "terminal_user_approval");
          }
        }
        async runMCPReviewMode(t, e, n, i, r, s, o, a, l) {
          const c = this._toolCallHumanReviewService.getMCPReviewModelForBubble(n, e);
          if (!c) return {
            type: DJ.NONE
          };
          c.updateReviewData({
            candidatesForAllowlist: r ?? [],
            toolName: o,
            serverId: a
          }), this._composerViewsService.triggerScrollToBottom(n), i.signal.addEventListener("abort", () => {
            c.reset();
          }, {
            once: !0
          });
          const u = c.getHumanReviewData(),
            d = DFf(u);
          if (d) return d;
          const h = n.composerId;
          this._asyncOperationRegistry.enter(h, "mcp_user_approval"), M1l({
            existingReviewStatus: u?.status,
            smartModeApprovalRequestId: l
          }) && this.trackSmartModeApprovalCardShown("mcp", n, s, l), c.setStatus(fv.REQUESTED);
          const p = t.addPendingDecision(e, t.getBubbleData(e)?.tool ?? St.MCP, s, () => {}, !0),
            f = (g, _, b, y) => {
              g === void 0 ? (b.dispose(), p()) : g.status === fv.NONE ? (b.dispose(), p(), y({
                type: DJ.NONE
              })) : g.status === fv.DONE ? (b.dispose(), y(DFf(g) ?? {
                type: DJ.NONE
              }), p()) : g.status === fv.REQUESTED && k1l({
                serverId: a,
                toolName: o,
                allowlist: _
              }) && (b.dispose(), p(), c.setSelectedOption(xO.RUN), c.setStatus(fv.DONE), y({
                type: DJ.RUN
              }));
            };
          try {
            return await new Promise(g => {
              const _ = this._reactiveStorageService.onChangeEffectManuallyDisposed({
                deps: [() => c.getHumanReviewData(), () => this._reactiveStorageService.applicationUserPersistentStorage.composerState.mcpAllowedTools ?? []],
                onChange: ({
                  deps: b
                }) => {
                  try {
                    const y = this.getEffectiveMcpAllowlist();
                    f(b[0], y, _, g);
                  } catch (y) {
                    this._composerLogService.error("Error during processing of MCP review mode", y), _.dispose(), g({
                      type: DJ.NONE
                    });
                  }
                }
              });
              i.signal.addEventListener("abort", () => {
                g({
                  type: DJ.NONE
                });
              }, {
                once: !0
              });
            });
          } finally {
            this._asyncOperationRegistry.exit(h, "mcp_user_approval");
          }
        }
      }, Hps = Ae([F(0, TX), F(1, ia), F(2, Uy), F(3, no), F(4, Ql), F(5, Zr), F(6, ts), F(7, kr), F(8, hk), F(9, yi), F(10, cYt), F(11, clt), F(12, Pr), F(13, rVe), F(14, Iw), F(15, U4e), F(16, ES)], Hps), Cn(xYt, Hps, 1);
    }
  }),
  x2i,
  UFf = L({
    "composerFileChangeHandlerTypes.js"() {
      "use strict";

      E(), kt(), x2i = Qn("composerFileChangeHandlerService");
    }
  });