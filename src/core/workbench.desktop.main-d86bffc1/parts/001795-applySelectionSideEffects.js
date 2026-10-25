applySelectionSideEffects(e, t) {
          if (this._delegateEnvironment) {
            this._delegateEnvironment.applySelectionSideEffects(e, t), this._recordSelectionRecency(e);
            return;
          }
          this._recordSelectionRecency(e, t);
        }
        _recordSelectionRecency(e, t) {
          switch (e.type) {
            case "skill":
              {
                const n = e.id.startsWith("skill-") ? e.id.slice(6) : e.id;
                this._markCloudItemRecentlyUsed("skill", n), t?.(n);
                break;
              }
            case "command":
              {
                const n = e.id.startsWith("command-") ? e.id.slice(8) : e.id.startsWith("mcp-") ? e.id.slice(4) : e.id;
                this._markCloudItemRecentlyUsed("command", n);
                break;
              }
            case "subagent":
              {
                const n = e.id.startsWith("subagent-") ? e.id.slice(9) : e.id;
                this._markCloudItemRecentlyUsed("subagent", n);
                break;
              }
            default:
              break;
          }
        }
        applySkillSelectionSideEffects(e, t) {
          if (this._delegateEnvironment) {
            this._delegateEnvironment.applySkillSelectionSideEffects(e, t);
            const i = e.startsWith("skill-") ? e.slice(6) : e;
            this._markCloudItemRecentlyUsed("skill", i);
            return;
          }
          const n = e.startsWith("skill-") ? e.slice(6) : e;
          this._markCloudItemRecentlyUsed("skill", n), t?.(n);
        }
        _markCloudItemRecentlyUsed(e, t) {
          const n = this._services.cursorCommandsService;
          !n || t.trim().length === 0 || (n.markAsRecentlyUsed(e, t), this._rebuildMergedSlashMenu());
        }
        toggleMcpServer(e, t) {
          this._toggleCloudMcpServer(e, t);
        }
        async runMcpServerAttentionAction(e) {
          if (e.kind !== "retry") throw new Error(`Unsupported cloud MCP action: ${e.kind}`);
          await this._retryCloudMcpServer(e.serverId);
        }
        async fetchCloudMcpAuthStatus(e, t) {
          const n = Gzt(e);
          if (n !== void 0) try {
            const s = (await (await this._services.cursorAuthenticationService.dashboardClient()).checkHttpMcpStatus({
                serverIds: [n],
                oauthRedirectUri: H1t(this._services.productService.urlProtocol, this._services.cloudMcpOAuthLoopbackService.isEnabled()),
                forceReauth: t?.forceReauth === !0
              })).statuses.find(c => c.id === n),
              o = s && v2h(s);
            if (!o) return;
            const a = {
              ...o,
              authorizationUrl: _2h(o.authorizationUrl, n, this._cloudMcpServers.find(c => c.id === n)?.url)
            };
            if (!this._store.isDisposed) {
              const c = new Map(this._cloudMcpStatusByServerId);
              c.set(n, a), this._setCloudMcpServers(this._cloudMcpServers, c);
            }
            return s?.error ? {
              ...a,
              error: s.error
            } : a;
          } catch {
            return;
          }
        }
        async _retryCloudMcpServer(e) {
          const t = Gzt(e),
            n = this._cloudMcpServers.find(i => i.id === t);
          if (t === void 0 || !n || !lMo(n)) throw new Error(`Cloud MCP server cannot be retried: ${e}`);
          this._cloudMcpRetryRefresh || (this._cloudMcpRetryRefresh = this._refreshCloudMcpServers({
            preserveOnError: !0,
            forceRefresh: !0
          }).finally(() => {
            this._cloudMcpRetryRefresh = void 0;
          })), await this._cloudMcpRetryRefresh;
        }
        async _toggleCloudMcpServer(e, t) {
          const n = Gzt(e);
          if (n === void 0) return;
          const i = this._cloudMcpServers,
            r = i.find(l => l.id === n);
          if (!r || r.enabled === t) return;
          const s = this._cloudMcpStatusByServerId,
            o = i.map(l => l.id === n ? Yx_(l, {
              enabled: t
            }) : l),
            a = new Map(s);
          t || a.delete(n);
          const c = o.filter(l => l.enabled).map(l => l.id);
          this._setCloudMcpServers(o, a);
          try {
            await (await this._services.cursorAuthenticationService.dashboardClient()).updateUserDefaultMcpSettings({
              enabledServerIds: c
            }), oye();
          } catch {
            this._store.isDisposed || this._setCloudMcpServers(i, s);
          }
        }
        _getCloudMcpMentionItems(e) {
          return kE_(this._mcpServers.value, e);
        }
        async _getCloudPastChatMentionItems(e, t) {
          return this._services.experimentService.checkFeatureGate("cloud_agent_bc_id_attachment", {
            disableExposureLog: !0
          }) ? t.isCancellationRequested || this._store.isDisposed ? [] : [...(this._services.getAgentHeaders?.() ?? []).map(i => ({
            header: i,
            parent: void 0
          })), ...(this._services.getCloudSubagentHeaders?.() ?? [])].filter(({
            header: i
          }) => !i.isArchived.value && !fk_(i) && oRo(e, i.name.value.trim() || sNe)).sort((i, r) => (r.header.lastUpdatedAt.value ?? r.header.createdAt) - (i.header.lastUpdatedAt.value ?? i.header.createdAt)).slice(0, E2h).map(({
            header: i,
            parent: r
          }) => {
            const s = i.name.value.trim() || sNe;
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
              parentName: r === void 0 ? void 0 : r.name.value.trim() || sNe
            };
          }) : [];
        }
        _onDidChangeFileList(e, t) {
          if (!(t.kind !== "cleared" && t.agentId !== e)) {
            switch (t.kind) {
              case "cleared":
                this._publishMentionRefresh(!1);
                break;
              case "landed":
                this._publishMentionRefresh(!0);
                break;
              case "stale":
                this._mentionFilesWanted && this._loadFileList(e);
                break;
              case "released":
                this._releasedFileListAgentIds.add(e), this._fileListLoad = void 0, this._mentionFilesWanted = !1;
                break;
              case "dropped":
              case "confirmed":
              case "failed":
              case "retrying":
                break;
              default:
                eN(t);
            }
            this._syncMentionFilesLoading(e);
          }
        }
        _publishMentionRefresh(e) {
          this._mentionRefresh.set({
            keepRows: e,
            id: ++P2h
          });
        }
        _loadFileList(e) {
          const t = this._services.workspaceFileSearchCache.load(e).then(() => {}, () => {});
          this._fileListLoad = t, t.then(() => {
            this._fileListLoad === t && (this._fileListLoad = void 0, this._syncMentionFilesLoading(e));
          });
        }
        _syncMentionFilesLoading(e) {
          this._store.isDisposed || this._mentionFilesLoading.set(e !== void 0 && this._mentionFilesWanted && this._fileListLoad !== void 0 && !this._services.workspaceFileSearchCache.getServed(e).fresh);
        }
        async _getCloudWorkspaceFileMentions(e, t, n) {
          const i = this._launchContext.agentId?.trim();
          if (!i || n?.scope !== void 0 && n.scope !== "files_and_folders" || t.isCancellationRequested) return [];
          const r = this._services.workspaceFileSearchCache.getServed(i).index;
          if (!r || this._store.isDisposed) return [];
          let s = this._keystrokeFileScan;
          (s?.searchIndexRef.deref() !== r || s.query !== e || s.cancellationToken !== t) && (s = {
            searchIndexRef: new WeakRef(r),
            query: e,
            cancellationToken: t,
            mentions: Qx_({
              agentId: i,
              searchIndex: r,
              query: e,
              isBlocked: a => this._services.cursorIgnoreService?.isAdminBlockedForRepoPaths({
                repoUrls: this._targetRepoUrls,
                relativePath: a
              }) ?? !1,
              cancellationToken: t
            })
          }, this._keystrokeFileScan = s);
          const o = await s.mentions;
          return this._store.isDisposed ? [] : o;
        }
        async getMentionItems(e, t, n) {
          if (t.isCancellationRequested) return [];
          let i, r;
          if (n !== void 0) {
            const {
              onAuthoritativePartial: x,
              ...A
            } = n;
            i = A, r = x;
          }
          if (i?.scope === "past_chats") {
            const x = await this._getCloudPastChatMentionItems(e, t);
            return this._delegateEnvironment ? [...(await this._delegateEnvironment.getMentionItems(e, t, i)), ...x] : x;
          }
          const s = i?.scope === void 0,
            o = s ? this._getCloudMcpMentionItems(e) : [],
            a = i?.scope === void 0 && e.trim().length > 0 ? await this._getCloudPastChatMentionItems(e, t) : [],
            c = i?.scope === void 0 || i.scope === "branch_diff_main" ? J9n(e) : [],
            l = i?.scope === void 0 ? ARo(e) : [],
            u = x => {
              const A = s ? Kx_(x, o) : [...x],
                M = [...c, ...l].filter(L => !A.some(O => O.id === L.id));
              if (a.length === 0) return [...M, ...A];
              const D = ERo(Wzt(e), [...A, ...a], R2h).map(L => L.item);
              return [...M, ...D];
            },
            h = this._launchContext.agentId?.trim(),
            p = !!h && (i?.scope === void 0 || i.scope === "files_and_folders");
          if (i?.strategy === "fast" && !p && this._delegateEnvironment) {
            const x = await this._delegateEnvironment.getMentionItems(e, t, i);
            return u(x);
          }
          const g = h !== void 0 && this._services.workspaceFileSearchCache.getServed(h).index !== void 0,
            f = this._getCloudWorkspaceFileMentions(e, t, i);
          if (i?.strategy === "fast") {
            const x = await f;
            return u(x);
          }
          this._mentionFilesWanted = p && h !== void 0 && !this._releasedFileListAgentIds.has(h), this._mentionFilesWanted && h !== void 0 && this._loadFileList(h), this._syncMentionFilesLoading(h);
          const v = new So(t),
            b = Pk(op((this._delegateEnvironment ? this._delegateEnvironment.getMentionItems(e, v.token, i) : this._getWorkspaceCapabilityMentionItems(e, v.token, i)).catch(() => []), M2h, () => v.cancel()), t).then(x => x ?? []).finally(() => v.dispose()),
            y = this._delegateEnvironment !== void 0;
          if (r !== void 0 && p && (g || y)) {
            let x = !1;
            b.then(() => {
              x = !0;
            }), f.then(A => {
              !x && !t.isCancellationRequested && !this._store.isDisposed && r(A, D2h);
            });
          }
          const [w, E] = await Promise.all([b, f]);
          return u(Jx_({
            items: y && p && h !== void 0 ? this._withAgentPathsForCloneRows(w, h) : w,
            cloudFileItems: E
          }));
        }
        _withAgentPathsForCloneRows(e, t) {
          const n = this._services.workspaceFileSearchCache.getServed(t).index;
          let i;
          return e.flatMap(r => {
            const s = r.rawText ?? "";
            if (r.type === "file") {
              const o = n?.listedFilePath(s);
              return o !== void 0 ? [b2h({
                agentId: t,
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
        async _getWorkspaceCapabilityMentionItems(e, t, n) {
          const i = await this._awaitCloudAgentWorkspace(t);
          if (!i || this._store.isDisposed) return [];
          if (!this._mentionsCapability) {
            const r = new Fnr(i);
            if (this._store.isDisposed) return r.dispose(), [];
            this._mentionsCapability = this._register(r);
          }
          return this._mentionsCapability.getMentionItems({
            query: e,
            cancellationToken: t,
            strategy: n?.strategy,
            scope: n?.scope
          });
        }
        async resolvePastChatFirstPrompt(e) {
          return this._delegateEnvironment ? this._delegateEnvironment.resolvePastChatFirstPrompt(e) : this._mentionsCapability?.getPastChatFirstPromptSnippet(Ae.revive(e));
        }
        async resolvePastChatTranscript(e) {
          return this._delegateEnvironment ? this._delegateEnvironment.resolvePastChatTranscript?.(e) : (await this._mentionsCapability?.resolvePastChatTranscript(e))?.toJSON();
        }
        async _awaitCloudAgentWorkspace(e) {
          const t = this._workspaceFactory;
          if (!t) return;
          const n = t.workspace.value;
          if (n !== void 0) return n;
          if (e.isCancellationRequested) return;
          await t.load(P1.Unknown);
          const i = t.workspace.value;
          return i !== void 0 ? i : await new Promise(r => {
            const s = t.workspace.onChange(a => {
                a !== void 0 && (s.dispose(), o.dispose(), r(a));
              }),
              o = e.onCancellationRequested(() => {
                s.dispose(), r(void 0);
              });
          });
        }