applySelectionSideEffects(t, e) {
          if (this._delegateEnvironment) {
            this._delegateEnvironment.applySelectionSideEffects(t, e), this._recordSelectionRecency(t);
            return;
          }
          this._recordSelectionRecency(t, e);
        }
        _recordSelectionRecency(t, e) {
          switch (t.type) {
            case "skill":
              {
                const n = t.id.startsWith("skill-") ? t.id.slice(6) : t.id;
                this._markCloudItemRecentlyUsed("skill", n), e?.(n);
                break;
              }
            case "command":
              {
                const n = t.id.startsWith("command-") ? t.id.slice(8) : t.id.startsWith("mcp-") ? t.id.slice(4) : t.id;
                this._markCloudItemRecentlyUsed("command", n);
                break;
              }
            case "subagent":
              {
                const n = t.id.startsWith("subagent-") ? t.id.slice(9) : t.id;
                this._markCloudItemRecentlyUsed("subagent", n);
                break;
              }
            default:
              break;
          }
        }
        applySkillSelectionSideEffects(t, e) {
          if (this._delegateEnvironment) {
            this._delegateEnvironment.applySkillSelectionSideEffects(t, e);
            const i = t.startsWith("skill-") ? t.slice(6) : t;
            this._markCloudItemRecentlyUsed("skill", i);
            return;
          }
          const n = t.startsWith("skill-") ? t.slice(6) : t;
          this._markCloudItemRecentlyUsed("skill", n), e?.(n);
        }
        _markCloudItemRecentlyUsed(t, e) {
          const n = this._services.cursorCommandsService;
          !n || e.trim().length === 0 || (n.markAsRecentlyUsed(t, e), this._rebuildMergedSlashMenu());
        }
        toggleMcpServer(t, e) {
          this._toggleCloudMcpServer(t, e);
        }
        async runMcpServerAttentionAction(t) {
          if (t.kind !== "retry") throw new Error(`Unsupported cloud MCP action: ${t.kind}`);
          await this._retryCloudMcpServer(t.serverId);
        }
        async fetchCloudMcpAuthStatus(t, e) {
          const n = Mze(t);
          if (n !== void 0) try {
            const s = (await (await this._services.cursorAuthenticationService.dashboardClient()).checkHttpMcpStatus({
                serverIds: [n],
                oauthRedirectUri: llt(this._services.productService.urlProtocol, this._services.cloudMcpOAuthLoopbackService.isEnabled()),
                forceReauth: e?.forceReauth === !0
              })).statuses.find(l => l.id === n),
              o = s && tRf(s);
            if (!o) return;
            const a = {
              ...o,
              authorizationUrl: nRf(o.authorizationUrl, n, this._cloudMcpServers.find(l => l.id === n)?.url)
            };
            if (!this._store.isDisposed) {
              const l = new Map(this._cloudMcpStatusByServerId);
              l.set(n, a), this._setCloudMcpServers(this._cloudMcpServers, l);
            }
            return s?.error ? {
              ...a,
              error: s.error
            } : a;
          } catch {
            return;
          }
        }
        async _retryCloudMcpServer(t) {
          const e = Mze(t),
            n = this._cloudMcpServers.find(i => i.id === e);
          if (e === void 0 || !n || !Vfl(n)) throw new Error(`Cloud MCP server cannot be retried: ${t}`);
          this._cloudMcpRetryRefresh || (this._cloudMcpRetryRefresh = this._refreshCloudMcpServers({
            preserveOnError: !0,
            forceRefresh: !0
          }).finally(() => {
            this._cloudMcpRetryRefresh = void 0;
          })), await this._cloudMcpRetryRefresh;
        }
        async _toggleCloudMcpServer(t, e) {
          const n = Mze(t);
          if (n === void 0) return;
          const i = this._cloudMcpServers,
            r = i.find(c => c.id === n);
          if (!r || r.enabled === e) return;
          const s = this._cloudMcpStatusByServerId,
            o = i.map(c => c.id === n ? Te0(c, {
              enabled: e
            }) : c),
            a = new Map(s);
          e || a.delete(n);
          const l = o.filter(c => c.enabled).map(c => c.id);
          this._setCloudMcpServers(o, a);
          try {
            await (await this._services.cursorAuthenticationService.dashboardClient()).updateUserDefaultMcpSettings({
              enabledServerIds: l
            }), QPe();
          } catch {
            this._store.isDisposed || this._setCloudMcpServers(i, s);
          }
        }
        _getCloudMcpMentionItems(t) {
          return XQk(this._mcpServers.value, t);
        }
        async _getCloudPastChatMentionItems(t, e) {
          return this._services.experimentService.checkFeatureGate("cloud_agent_bc_id_attachment", {
            disableExposureLog: !0
          }) ? e.isCancellationRequested || this._store.isDisposed ? [] : [...(this._services.getAgentHeaders?.() ?? []).map(i => ({
            header: i,
            parent: void 0
          })), ...(this._services.getCloudSubagentHeaders?.() ?? [])].filter(({
            header: i
          }) => !i.isArchived.value && !iRn(i) && Nml(t, i.name.value.trim() || Xqe)).sort((i, r) => (r.header.lastUpdatedAt.value ?? r.header.createdAt) - (i.header.lastUpdatedAt.value ?? i.header.createdAt)).slice(0, uRf).map(({
            header: i,
            parent: r
          }) => {
            const s = i.name.value.trim() || Xqe;
            return {
              id: `cloud-past-chat:${i.id}`,
              label: s,
              rawText: i.id,
              type: "chat",
              menuIcon: "chat-bubble",
              description: "Past Chat",
              lastUsedTime: i.lastUpdatedAt.value ?? i.createdAt,
              payload: {
                case: "pastChatSelection",
                agentId: i.id,
                name: s
              },
              parentName: r === void 0 ? void 0 : r.name.value.trim() || Xqe
            };
          }) : [];
        }
        _onDidChangeFileList(t, e) {
          if (!(e.kind !== "cleared" && e.agentId !== t)) {
            switch (e.kind) {
              case "cleared":
                this._publishMentionRefresh(!1);
                break;
              case "landed":
                this._publishMentionRefresh(!0);
                break;
              case "stale":
                this._mentionFilesWanted && this._loadFileList(t);
                break;
              case "released":
                this._releasedFileListAgentIds.add(t), this._fileListLoad = void 0, this._mentionFilesWanted = !1;
                break;
              case "dropped":
              case "confirmed":
              case "failed":
              case "retrying":
                break;
              default:
                QL(e);
            }
            this._syncMentionFilesLoading(t);
          }
        }
        _publishMentionRefresh(t) {
          this._mentionRefresh.set({
            keepRows: t,
            id: ++vRf
          });
        }
        _loadFileList(t) {
          const e = this._services.workspaceFileSearchCache.load(t).then(() => {}, () => {});
          this._fileListLoad = e, e.then(() => {
            this._fileListLoad === e && (this._fileListLoad = void 0, this._syncMentionFilesLoading(t));
          });
        }
        _syncMentionFilesLoading(t) {
          this._store.isDisposed || this._mentionFilesLoading.set(t !== void 0 && this._mentionFilesWanted && this._fileListLoad !== void 0 && !this._services.workspaceFileSearchCache.getServed(t).fresh);
        }
        async _getCloudWorkspaceFileMentions(t, e, n) {
          const i = this._launchContext.agentId?.trim();
          if (!i || n?.scope !== void 0 && n.scope !== "files_and_folders" || e.isCancellationRequested) return [];
          const r = this._services.workspaceFileSearchCache.getServed(i).index;
          if (!r || this._store.isDisposed) return [];
          let s = this._keystrokeFileScan;
          (s?.searchIndexRef.deref() !== r || s.query !== t || s.cancellationToken !== e) && (s = {
            searchIndexRef: new WeakRef(r),
            query: t,
            cancellationToken: e,
            mentions: xe0({
              agentId: i,
              searchIndex: r,
              query: t,
              isBlocked: a => this._services.cursorIgnoreService?.isAdminBlockedForRepoPaths({
                repoUrls: this._targetRepoUrls,
                relativePath: a
              }) ?? !1,
              cancellationToken: e
            })
          }, this._keystrokeFileScan = s);
          const o = await s.mentions;
          return this._store.isDisposed ? [] : o;
        }
        async getMentionItems(t, e, n) {
          if (e.isCancellationRequested) return [];
          let i, r;
          if (n !== void 0) {
            const {
              onAuthoritativePartial: k,
              ...w
            } = n;
            i = w, r = k;
          }
          if (i?.scope === "past_chats") {
            const k = await this._getCloudPastChatMentionItems(t, e);
            return this._delegateEnvironment ? [...(await this._delegateEnvironment.getMentionItems(t, e, i)), ...k] : k;
          }
          const s = i?.scope === void 0,
            o = s ? this._getCloudMcpMentionItems(t) : [],
            a = i?.scope === void 0 && t.trim().length > 0 ? await this._getCloudPastChatMentionItems(t, e) : [],
            l = i?.scope === void 0 || i.scope === "branch_diff_main" ? OAi(t) : [],
            c = i?.scope === void 0 ? dfl(t) : [],
            u = k => {
              const w = s ? Ce0(k, o) : [...k],
                T = [...l, ...c].filter(A => !w.some(P => P.id === A.id));
              if (a.length === 0) return [...T, ...w];
              const I = rfl(HRn(t), [...w, ...a], mRf).map(A => A.item);
              return [...T, ...I];
            },
            d = this._launchContext.agentId?.trim(),
            h = !!d && (i?.scope === void 0 || i.scope === "files_and_folders");
          if (i?.strategy === "fast" && !h && this._delegateEnvironment) {
            const k = await this._delegateEnvironment.getMentionItems(t, e, i);
            return u(k);
          }
          const p = d !== void 0 && this._services.workspaceFileSearchCache.getServed(d).index !== void 0,
            f = this._getCloudWorkspaceFileMentions(t, e, i);
          if (i?.strategy === "fast") {
            const k = await f;
            return u(k);
          }
          this._mentionFilesWanted = h && d !== void 0 && !this._releasedFileListAgentIds.has(d), this._mentionFilesWanted && d !== void 0 && this._loadFileList(d), this._syncMentionFilesLoading(d);
          const g = new Al(e),
            _ = QE(Xd((this._delegateEnvironment ? this._delegateEnvironment.getMentionItems(t, g.token, i) : this._getWorkspaceCapabilityMentionItems(t, g.token, i)).catch(() => []), fRf, () => g.cancel()), e).then(k => k ?? []).finally(() => g.dispose()),
            b = this._delegateEnvironment !== void 0;
          if (r !== void 0 && h && (p || b)) {
            let k = !1;
            _.then(() => {
              k = !0;
            }), f.then(w => {
              !k && !e.isCancellationRequested && !this._store.isDisposed && r(w, gRf);
            });
          }
          const [y, S] = await Promise.all([_, f]);
          return u(Ae0({
            items: b && h && d !== void 0 ? this._withAgentPathsForCloneRows(y, d) : y,
            cloudFileItems: S
          }));
        }
        _withAgentPathsForCloneRows(t, e) {
          const n = this._services.workspaceFileSearchCache.getServed(e).index;
          let i;
          return t.flatMap(r => {
            const s = r.rawText ?? "";
            if (r.type === "file") {
              const o = n?.listedFilePath(s);
              return o !== void 0 ? [iRf({
                agentId: e,
                item: {
                  relativePath: o,
                  label: r.label,
                  description: r.description
                }
              })] : [];
            }
            return r.type !== "folder" || n?.hasFolder(s) === !0 ? [r] : (i ??= this._delegateEnvironment?.workspaceFolderMentionPaths() ?? new Set(), i.has(s) ? [r] : []);
          });
        }
        async _getWorkspaceCapabilityMentionItems(t, e, n) {
          const i = await this._awaitCloudAgentWorkspace(e);
          if (!i || this._store.isDisposed) return [];
          if (!this._mentionsCapability) {
            const r = new yus(i);
            if (this._store.isDisposed) return r.dispose(), [];
            this._mentionsCapability = this._register(r);
          }
          return this._mentionsCapability.getMentionItems({
            query: t,
            cancellationToken: e,
            strategy: n?.strategy,
            scope: n?.scope
          });
        }
        async resolvePastChatFirstPrompt(t) {
          return this._delegateEnvironment ? this._delegateEnvironment.resolvePastChatFirstPrompt(t) : this._mentionsCapability?.getPastChatFirstPromptSnippet(st.revive(t));
        }
        async resolvePastChatTranscript(t) {
          return this._delegateEnvironment ? this._delegateEnvironment.resolvePastChatTranscript?.(t) : (await this._mentionsCapability?.resolvePastChatTranscript(t))?.toJSON();
        }
        async _awaitCloudAgentWorkspace(t) {
          const e = this._workspaceFactory;
          if (!e) return;
          const n = e.workspace.value;
          if (n !== void 0) return n;
          if (t.isCancellationRequested) return;
          await e.load(Oc.Unknown);
          const i = e.workspace.value;
          return i !== void 0 ? i : await new Promise(r => {
            const s = e.workspace.onChange(a => {
                a !== void 0 && (s.dispose(), o.dispose(), r(a));
              }),
              o = t.onCancellationRequested(() => {
                s.dispose(), r(void 0);
              });
          });
        }