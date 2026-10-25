var MRo,
  vLh,
  _Lh,
  bLh,
  DRo,
  mEe,
  yLh,
  SLh,
  PRo,
  kLh,
  Onr,
  LRo,
  wLh,
  Fnr,
  NRo = W({
    "mentionsCapabilityService.js"() {
      "use strict";

      I(), Sc(), C9n(), gn(), Ov(), Lr(), Ube(), we(), lc(), Ui(), Wi(), tf(), Vn(), di(), T9n(), rl(), pAo(), dnr(), NA(), eRo(), KG(), Inr(), rEe(), Y9n(), pEe(), nne(), NC(), L8(), Tu(), s$e(), N_(), LPh(), FPh(), Yw(), UR(), rg(), Nc(), Eit(), rLh(), vI_(), yI_(), mLh(), MRo = "read-branch.md", vLh = "<branch_context_reference>", _Lh = "branch read-branch", bLh = "browser playwright mcp tools use-browser", DRo = "terminal", mEe = 25, yLh = class {
        constructor(e) {
          this.pending = [], this.cancellationTokenSource = new So(e), this.token = this.cancellationTokenSource.token;
        }
        async settle(e) {
          return this.pending.push(e), (await Pk(e.catch(() => {}), this.token)) ?? [];
        }
        end(e) {
          this.cancellationTokenSource.dispose(!0), e !== void 0 && Promise.allSettled(this.pending).then(e);
        }
      }, SLh = 5, PRo = 65536, kLh = 262144, Onr = 100, LRo = 1500, wLh = 15e3, Fnr = class extends Ee {
        constructor(e) {
          super(), this.workspace = e, this.readBranchCommandRefresh = this._register(new MTe()), this.didInitializeAnythingQuickAccessCaches = !1, this.resolvedPastChatTranscripts = new Map(), this.pastChatFirstPromptSnippetCache = new Map(), this.pastChatSnippetReadLimiter = new pA(SLh), this.fileCacheInvalidationDeadline = 0, this.fileCacheInvalidationScheduler = this._register(new sc(() => this.resetFileQueryCache(), LRo));
        }
        dispose() {
          this.createdAnythingQuickAccessProvider?.dispose(), this.createdAnythingQuickAccessProvider = void 0, this.pastChatFirstPromptSnippetCache.clear(), this.didInitializeAnythingQuickAccessCaches = !1, this.fileCacheInvalidationDeadline = 0, super.dispose();
        }
        resetFileQueryCache() {
          this.fileCacheInvalidationDeadline = 0, this.didInitializeAnythingQuickAccessCaches = !1;
        }
        invalidateFileQueryCache() {
          if (!this.didInitializeAnythingQuickAccessCaches) return;
          const e = Date.now();
          this.fileCacheInvalidationDeadline === 0 && (this.fileCacheInvalidationDeadline = e + wLh);
          const t = this.fileCacheInvalidationDeadline - e;
          if (t <= 0) {
            this.fileCacheInvalidationScheduler.cancel(), this.resetFileQueryCache();
            return;
          }
          this.fileCacheInvalidationScheduler.schedule(Math.min(LRo, t));
        }
        getWorkspaceServicesForWorkspace(e) {
          if (e) try {
            return e.instantiationService.invokeFunction(t => {
              const n = r => {
                try {
                  return t.get(r);
                } catch {
                  return;
                }
              };
              return {
                anythingQuickAccessProvider: n(JE) ?? (() => {
                  if (this.createdAnythingQuickAccessProvider) return this.createdAnythingQuickAccessProvider;
                  try {
                    return this.createdAnythingQuickAccessProvider = e.instantiationService.createInstance(JE), this.createdAnythingQuickAccessProvider;
                  } catch {
                    return;
                  }
                })(),
                workspaceContextService: n(ei),
                cursorCommandsService: n(FZ),
                cursorRulesService: n(BR),
                composerDataService: n(Qs),
                agentRepositoryService: n($f),
                terminalService: n(Af),
                historyService: n(h0),
                recentFilesTrackerService: n(Xtr),
                storageService: n(_n),
                environmentService: n(rv),
                fileService: n(Mi),
                pathService: n(ql),
                mcpService: n($0),
                mcpWellKnownDetectionService: n(iEe),
                hostedMcpPlacementService: n(spe),
                canvasMentionProvider: n(A1t)
              };
            });
          } catch {
            return;
          }
        }
        getWorkspaceServices() {
          return this.getWorkspaceServicesForWorkspace(this.workspace);
        }
        async getWorkspaceServicesWithFallback(e = []) {
          const t = this.getWorkspaceServices();
          if (!t || !this.workspace) return {
            services: t,
            usedFallbackWorkspace: !1
          };
          if ((t.workspaceContextService?.getWorkspace().folders.length ?? 0) > 0) return {
            services: t,
            usedFallbackWorkspace: !1
          };
          const i = this.workspace.instantiationService.invokeFunction(a => {
            try {
              return a.get(oz);
            } catch {
              return;
            }
          });
          if (!i) return {
            services: t,
            usedFallbackWorkspace: !1
          };
          const r = i.getDiagnostics(),
            s = new Set(),
            o = [];
          for (const a of e) s.has(a.id) || (s.add(a.id), o.push(a));
          for (const a of r.workspaces) s.has(a.workspaceId) || (s.add(a.workspaceId), o.push({
            id: a.workspaceId
          }));
          for (const a of o) {
            if (a.id === this.workspace.workspaceIdentifier.id) continue;
            let c;
            try {
              c = await i.createWorkspaceReference(a, P1.Unknown);
              const l = c.object,
                u = this.getWorkspaceServicesForWorkspace(l),
                h = u?.workspaceContextService?.getWorkspace().folders.length ?? 0;
              if (!u || h === 0) {
                c.dispose();
                continue;
              }
              return {
                services: u,
                dispose: () => c?.dispose(),
                usedFallbackWorkspace: !0
              };
            } catch {
              c?.dispose();
            }
          }
          return {
            services: t,
            usedFallbackWorkspace: !1
          };
        }
        async resolvePastChatTranscript(e) {
          const t = this.resolvedPastChatTranscripts.get(e);
          if (t) return t;
          const {
            services: n,
            dispose: i
          } = await this.getWorkspaceServicesWithFallback();
          try {
            if (!n?.workspaceContextService || !n.pathService || !n.fileService) return;
            const r = await o$e(n.workspaceContextService.getWorkspace(), n.pathService),
              s = n.agentRepositoryService?.agents.value.find(c => c.id === e)?.subagentParentId,
              o = [...r$e({
                transcriptsDir: r,
                conversationId: e
              }), ...(s === void 0 ? [] : r$e({
                transcriptsDir: r,
                conversationId: e,
                parentConversationId: s
              }))],
              a = await hRo(n.fileService, o);
            return a && !this._store.isDisposed && this.resolvedPastChatTranscripts.set(e, a), a;
          } catch {
            return;
          } finally {
            i?.();
          }
        }
        async getPastChatFirstPromptSnippet(e) {
          const {
            services: t,
            dispose: n
          } = await this.getWorkspaceServicesWithFallback();
          if (!t) {
            n?.();
            return;
          }
          try {
            return await this.getCachedPastChatFirstPromptSnippet(e, t);
          } finally {
            n?.();
          }
        }
        getCachedPastChatFirstPromptSnippet(e, t) {
          const n = e.toString(),
            i = this.pastChatFirstPromptSnippetCache.get(n);
          if (i) return i;
          const r = this.pastChatSnippetReadLimiter.queue(() => this.readPastChatFirstPromptSnippet(e, t));
          return this.pastChatFirstPromptSnippetCache.set(n, r), r.then(s => {
            s === void 0 && this.pastChatFirstPromptSnippetCache.get(n) === r && this.pastChatFirstPromptSnippetCache.delete(n);
          }, () => {
            this.pastChatFirstPromptSnippetCache.get(n) === r && this.pastChatFirstPromptSnippetCache.delete(n);
          }), r;
        }
        async readPastChatFirstPromptSnippet(e, t) {
          const n = t.fileService;
          if (n) try {
            const i = await n.readFile(e, {
                length: PRo
              }),
              r = dLh(i.value.toString());
            if (r !== void 0) return r;
            if (i.value.byteLength < PRo) return;
            const s = await n.readFile(e, {
              length: kLh
            });
            return dLh(s.value.toString());
          } catch {
            return;
          }
        }
        getPastChatMentionItems(e, t) {
          const n = [];
          for (const i of t.agentRepositoryService?.agents.value ?? []) {
            const r = i.source === "local",
              s = i.subagentParentId !== void 0,
              o = i.subagentTypeName === XXe;
            if (!r || s && !o) continue;
            const a = i.name.value;
            if (!oRo(e, a)) continue;
            const c = i.lastUpdatedAt.value ?? i.createdAt ?? 0;
            n.push({
              item: {
                id: `past-chat:${i.id}`,
                label: a,
                rawText: pLh({
                  name: a,
                  agentId: i.id
                }),
                type: "chat",
                menuIcon: "chat-bubble",
                description: "Past Chat",
                lastUsedTime: c,
                payload: {
                  case: "pastChatSelection",
                  agentId: i.id,
                  name: a
                }
              },
              timestamp: c
            });
          }
          return n.sort((i, r) => r.timestamp - i.timestamp), n.slice(0, mEe).map(i => i.item);
        }
        buildFileMentionItems(e, t, n, i) {
          if (!t.workspaceContextService) return [];
          const r = [],
            s = new Set();
          for (const o of i.recentResources) RRo(r, s, o, e, t.workspaceContextService);
          for (const o of n) {
            const a = o.resource;
            a && RRo(r, s, a, e, t.workspaceContextService);
          }
          for (const o of i.historyResources) RRo(r, s, o, e, t.workspaceContextService);
          return e ? ERo(e, r, i.recencyRanks).slice(0, mEe).map(o => o.item) : VPh(r, i.recencyRanks).slice(0, mEe);
        }
        buildFolderMentionItems(e, t, n) {
          if (!t.workspaceContextService) return [];
          const i = [],
            r = new Set();
          for (const s of n) {
            const o = s.resource;
            if (!o || !Q9n(o)) continue;
            const a = fl(o),
              l = t.workspaceContextService.asRelativePath(a) || _o(a);
            if (!l || r.has(l)) continue;
            r.add(l);
            const u = _o(a),
              h = l;
            if (ope(e, u, h, l) && (i.push({
              id: `folder:${l}`,
              label: u,
              rawText: l,
              type: "folder",
              description: h,
              payload: {
                case: "folderSelection",
                relativePath: l
              }
            }), i.length >= mEe)) break;
          }
          if (!e && i.length < mEe) for (const s of t.workspaceContextService.getWorkspace().folders) {
            const o = s.uri,
              [a] = gLh(t.workspaceContextService, s);
            if (!(!a || r.has(a)) && (r.add(a), i.push({
              id: `folder:${a}`,
              label: s.name || _o(o),
              rawText: a,
              type: "folder",
              description: a,
              payload: {
                case: "folderSelection",
                relativePath: a
              }
            }), i.length >= mEe)) break;
          }
          return i;
        }
        async getSharedMentionFilePicks(e, t, n) {
          if (!t.anythingQuickAccessProvider) return [];
          this.didInitializeAnythingQuickAccessCaches || (t.anythingQuickAccessProvider.initializeCaches(), this.didInitializeAnythingQuickAccessCaches = !0);
          let i = await t.anythingQuickAccessProvider.getFilePicks(Xq(e), new $c(), n);
          return !e && i.length === 0 && (i = await t.anythingQuickAccessProvider.getFilePicks(Xq("."), new $c(), n)), i;
        }
        async getCursorRuleMentionItems(e, t) {
          if (!t.cursorRulesService) return [];
          const n = await t.cursorRulesService.getAllRules(),
            i = [];
          for (const r of n) {
            const s = r.filename;
            if (!s.endsWith(".mdc")) continue;
            const o = s.replace(/\.mdc$/i, "");
            if (ope(e, o, r.description, s) && (i.push({
              id: `cursor-rule:${s}`,
              label: o,
              rawText: s,
              type: "cursorRule",
              description: r.description,
              payload: {
                case: "cursorRule",
                filename: s
              }
            }), i.length >= mEe)) break;
          }
          return i;
        }
        async getTerminalMentionItems(e, t) {
          if (!t.terminalService) return [];
          const n = [],
            i = new Set();
          for (const r of t.terminalService.instances) {
            if (r.shellLaunchConfig.hideFromUser === !0) continue;
            const s = r.resource;
            if (!s) continue;
            const o = s.toString();
            if (i.has(o)) continue;
            i.add(o);
            const a = r.title || "Terminal";
            let c;
            try {
              c = await t.terminalService.getTerminalFilePathFromResource(s);
            } catch {
              c = void 0;
            }
            const l = c || void 0;
            if (ope(e, a, l, c, DRo) && (n.push({
              id: `terminal:${o}`,
              label: a,
              rawText: c || a,
              secondaryText: DRo,
              type: "terminal",
              description: l,
              payload: {
                case: "terminalFile",
                uri: ape(s.toJSON()),
                text: a,
                terminalFilePath: c
              }
            }), n.length >= mEe)) break;
          }
          return n;
        }
        getMcpMentionItems(e, t) {
          if (!t.mcpService || !t.mcpWellKnownDetectionService) return [];
          const n = t.mcpService,
            i = KDh(n, t.mcpWellKnownDetectionService, t.hostedMcpPlacementService),
            r = new Map(n.allServers().map(l => [l.identifier, l])),
            s = q9n(n),
            o = uAo(i),
            a = dAo(i),
            c = [];
          for (const l of i) {
            const u = r.get(l.id),
              h = u ? s.isServerBlocked(u) : !1,
              g = l.isEnabled === !1 && !h ? "disabled" : l.status ?? "initializing",
              f = n.toolsCache()[l.id] ?? [],
              v = tRo({
                status: g,
                isEnabled: l.isEnabled,
                isBlocked: h,
                blockedMessage: u && h ? n.getServerBlockMessage(u) : void 0,
                enabledToolCount: u ? f.filter(w => !n.isToolDisabled(u, w.name)).length : f.length,
                promptCount: n.promptsCache()[l.id]?.length ?? 0,
                resourceCount: n.resourcesCache()[l.id]?.length ?? 0
              }),
              b = qDh(l.id),
              y = {
                id: b,
                ...zDh(l, {
                  duplicateVisibleNames: o,
                  ambiguousVisibleSourceKeys: a
                }),
                type: "mcp",
                description: l.description,
                secondaryText: v.mentionLabel,
                mcpStatusTone: v.mentionTone,
                mcpSource: l.source,
                pluginId: l.pluginId,
                iconSrc: l.iconSrc,
                payload: {
                  case: "mcpSelection",
                  status: g,
                  serverId: b
                }
              };
            if (xnr(e, y) && (c.push(y), c.length >= mEe)) break;
          }
          return c;
        }
        async getCanvasMentionItems(e, t, n, i, r) {
          if (!r) return [];
          const s = t.canvasMentionProvider;
          if (!s) return [];
          try {
            const o = await s.queryCanvases({
              query: e,
              limit: mEe,
              cancellationToken: n,
              strategy: i
            });
            return n.isCancellationRequested ? [] : rI_(o);
          } catch {
            return [];
          }
        }
        getUnscopedCanvasMentionItems(e, t, n, i, r) {
          return !r || e.length === 0 ? Promise.resolve([]) : this.getCanvasMentionItems(e, t, n, i, r);
        }
        getBranchMentionItems(e, t) {
          const n = t.cursorCommandsService;
          if (!n) return [];
          const i = this.readBranchCommand?.service === n,
            r = e.length === 0;
          return (!i || r) && this.refreshReadBranchCommand(n), this.readBranchMentionItems(e, t);
        }
        readBranchMentionItems(e, t) {
          const n = t.cursorCommandsService;
          if (!n) return [];
          const i = this.readBranchCommand;
          return i?.service !== n ? J9n(e) : i.content ? J9n(e, i.content) : [];
        }
        refreshReadBranchCommand(e) {
          this.readBranchCommandRefresh.run(async t => {
            const n = await e.getCommand(MRo);
            t.throwIfStale(), this.readBranchCommand = {
              service: e,
              content: n?.content
            };
          }).catch(() => {});
        }
        getMentionFileRecencyData(e) {
          const t = new Map(),
            n = new Map(),
            i = new Map(),
            r = [],
            s = [],
            o = new Set();
          for (const l of fI_(e.storageService)) {
            const u = l.toString();
            t.has(u) || (t.set(u, t.size), o.add(u), r.push(l));
          }
          const a = e.recentFilesTrackerService?.getRecentlyViewedFiles(Onr) ?? [];
          for (const l of a) {
            const u = l.uri;
            if (!Q9n(u)) continue;
            const h = u.toString();
            if (!n.has(h) && (n.set(h, n.size), o.has(h) || (o.add(h), r.push(u)), n.size >= Onr)) break;
          }
          const c = e.historyService?.getHistory() ?? [];
          for (const l of c) {
            const u = A$(l) ? l.resource : Cd.getOriginalUri(l);
            if (!u || !Q9n(u)) continue;
            const h = u.toString();
            if (!(t.has(h) || n.has(h) || i.has(h)) && (i.set(h, s.length), s.push(u), s.length >= Onr)) break;
          }
          return {
            recencyRanks: {
              mentionRanks: t,
              trackerRanks: n,
              historyRanks: i
            },
            recentResources: r,
            historyResources: s
          };
        }
        rankMentionItems(e, t, n) {
          if (!e) {
            const r = new Map();
            for (const s of t) r.has(s.id) || r.set(s.id, s);
            return VPh([...r.values()], n);
          }
          return ERo(e, t, n).map(r => r.item);
        }
        async getMentionItems(e) {
          const {
            services: t,
            dispose: n,
            usedFallbackWorkspace: i
          } = await this.getWorkspaceServicesWithFallback();
          if (!t) return n?.(), [];
          const r = !i,
            s = new yLh(e.cancellationToken);
          try {
            if (e.cancellationToken.isCancellationRequested) return [];
            const o = Wzt(e.query);
            if (e.scope !== void 0) switch (e.scope) {
              case "files_and_folders":
                {
                  const f = this.getMentionFileRecencyData(t),
                    v = e.strategy === "fast" ? [] : await s.settle(this.getSharedMentionFilePicks(o, t, s.token));
                  return e.cancellationToken.isCancellationRequested ? [] : this.rankMentionItems(o, [...this.buildFileMentionItems(o, t, v, f), ...this.buildFolderMentionItems(o, t, v)], f.recencyRanks);
                }
              case "terminals":
                return e.strategy === "fast" ? [] : await s.settle(this.getTerminalMentionItems(o, t));
              case "past_chats":
                {
                  const f = this.getPastChatMentionItems(o, t);
                  return this.rankMentionItems(o, f, fLh());
                }
              case "canvases":
                {
                  const f = await s.settle(this.getCanvasMentionItems(o, t, s.token, e.strategy ?? "full", r));
                  return e.cancellationToken.isCancellationRequested ? [] : this.rankMentionItems(o, f, fLh());
                }
              case "branch_diff_main":
                return e.strategy === "fast" ? J9n(o) : this.getBranchMentionItems(o, t);
              case "browser":
                return ARo(o);
              case "docs":
                return [];
              default:
                {
                  const f = e.scope;
                  return [];
                }
            }
            const a = this.getMentionFileRecencyData(t),
              c = ARo(o),
              l = this.getMcpMentionItems(o, t);
            if (e.strategy === "fast") {
              const f = J9n(o),
                v = await this.getUnscopedCanvasMentionItems(o, t, e.cancellationToken, "fast", r),
                b = this.buildFileMentionItems(o, t, [], a),
                y = this.buildFolderMentionItems(o, t, []),
                w = o.length > 0 ? this.getPastChatMentionItems(o, t) : [];
              return this.rankMentionItems(o, [...f, ...c, ...l, ...w, ...v, ...b, ...y], a.recencyRanks);
            }
            const u = s.settle(this.getUnscopedCanvasMentionItems(o, t, s.token, e.strategy ?? "full", r)),
              h = s.settle(this.getTerminalMentionItems(o, t)),
              p = s.settle(this.getSharedMentionFilePicks(o, t, s.token)).then(f => [...this.buildFileMentionItems(o, t, f, a), ...this.buildFolderMentionItems(o, t, f)]),
              g = [{
                owns: ["branch", "browser", "mcp"],
                items: Promise.resolve([...this.getBranchMentionItems(o, t), ...c, ...l]),
                readFinal: () => [...this.readBranchMentionItems(o, t), ...c, ...l]
              }, {
                owns: ["terminal"],
                items: h
              }, {
                owns: ["chat"],
                items: Promise.resolve(this.getPastChatMentionItems(o, t))
              }, {
                owns: ["canvas"],
                items: u
              }, {
                owns: ["file", "folder"],
                items: p
              }];
            return await this.publishUnscopedFullMentionItems({
              query: o,
              sources: g,
              recencyRanks: a.recencyRanks,
              cancellationToken: e.cancellationToken,
              onAuthoritativePartial: e.onAuthoritativePartial
            });
          } finally {
            s.end(n);
          }
        }
        async publishUnscopedFullMentionItems(e) {
          const {
            onAuthoritativePartial: t
          } = e;
          if (t !== void 0) for (const r of e.sources) r.items.then(s => {
            e.cancellationToken.isCancellationRequested || t(this.rankMentionItems(e.query, s, e.recencyRanks), r.owns);
          }, () => {});
          const n = await Promise.all(e.sources.map(r => r.items));
          if (e.cancellationToken.isCancellationRequested) return [];
          const i = e.sources.flatMap((r, s) => r.readFinal?.() ?? n[s]);
          return this.rankMentionItems(e.query, i, e.recencyRanks);
        }
        getMentionKindLabel(e) {
          switch (e) {
            case "file":
              return "File";
            case "code":
              return "Code";
            case "folder":
              return "Folder";
            case "doc":
              return "Doc";
            case "cursorRule":
              return "Cursor Rule";
            case "terminal":
              return "Terminal";
            case "branch":
              return "Branch";
            default:
              {
                const t = e;
                return "Unknown";
              }
          }
        }
      };
    }
  }),
  Iit,
  Bnr,
  $1t = W({
    "pushRequestContextService.js"() {
      "use strict";

      I(), Xn(), Ct(), we(), Mn(), nt(), Ks(), gn(), sz(), dEe(), Iit = vn("pushRequestContextService"), Bnr = class extends Ee {
        constructor(e, t, n, i) {
          super(), this.logService = i, this._sandboxNetworkFileEntries = [], this._onDidChangeSandboxNetworkFileEntries = this._register(new be()), this.onDidChangeSandboxNetworkFileEntries = this._onDidChangeSandboxNetworkFileEntries.event, this._envStaticDataBarrier = new L3();
          let r = !1;
          try {
            r = e.checkFeatureGate("disable_push_request_context", {
              disableExposureLog: !1
            });
          } catch (u) {
            i.error('[PushRequestContextService] Error checking feature gate "disable_push_request_context":', u);
          }
          let s = !1;
          try {
            s = e.checkFeatureGate("instant_grep_indexing", {
              disableExposureLog: !1
            });
          } catch (u) {
            i.error('[PushRequestContextService] Error checking feature gate "instant_grep_indexing":', u);
          }
          const o = t.indexingGrepEnabled;
          this._trackedStateExpected = s && o;
          const a = !r && this._trackedStateExpected,
            c = n.isCursorAgentHostEnabled(),
            l = c && !a;
          this._enabled = a || l, i.info(`[PushRequestContextService] push request context is ${this._enabled ? "enabled" : "disabled"} (killswitchActive=${r}, instantGrepEnabled=${s}, indexingGrepEnabled=${o}, agentHostEnabled=${c}, agentHostForcePush=${l})`);
        }
        getPushRequestContextEnabled() {
          return this._enabled;
        }
        isTrackedStateExpected() {
          return this._trackedStateExpected;
        }
        getSandboxNetworkFileEntries() {
          return this._sandboxNetworkFileEntries;
        }
        updateSandboxNetworkFileEntries(e) {
          this._sandboxNetworkFileEntries = Object.freeze([...e]), this.logService.info(`[PushRequestContextService] Updated sandbox network file entries (${e.length} entries)`), this._onDidChangeSandboxNetworkFileEntries.fire(this._sandboxNetworkFileEntries);
        }
        getEnvStaticData() {
          return this._envStaticData;
        }
        updateEnvStaticData(e) {
          this._envStaticData = Object.freeze({
            ...e
          }), this._envStaticDataBarrier.open();
        }
        async waitForEnvStaticData() {
          await this._envStaticDataBarrier.wait();
        }
        getGitWorkspaceCaches() {
          return this._gitWorkspaceCaches;
        }
        updateGitWorkspaceCaches(e) {
          const t = new Map();
          for (const n of e) t.set(n.workspacePath, Object.freeze({
            ...n
          }));
          this._gitWorkspaceCaches = t, this.logService.info(`[PushRequestContextService] Updated git workspace caches (${e.length} entries)`);
        }
      }, Bnr = re([C(0, zr), C(1, hH), C(2, rpe), C(3, Gn)], Bnr), un(Iit, Bnr, 0);
    }
  }),
  sye,
  CLh,
  Unr,
  FNe = W({
    "subagentsService.js"() {
      "use strict";

      I(), ii(), Ct(), we(), Yfe(), Nhe(), Qt(), wi(), W2(), Wi(), Mn(), nt(), sd(), Vn(), em(), ap(), di(), NC(), Ks(), Tu(), UR(), $1t(), sye = vn("subagentsService"), CLh = "[push_req_context]", Unr = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l) {
          super(), this.fileService = e, this.workspaceContextService = t, this.pathService = n, this.commandService = i, this.storageService = r, this.experimentService = s, this.pluginsProviderService = o, this.pushRequestContextService = a, this.structuredLogService = c, this.telemetryService = l, this._subagentsProvider = new S8(), this._rawSubagentsGeneration = 0, this._onDidSubagentsChange = this._register(new be()), this.onDidSubagentsChange = this._onDidSubagentsChange.event, this._userAgentsDirWatcher = this._register(new on()), this.firstRawSubagentsWarmStartedAt = performance.now(), this.hasLoggedFirstRawSubagentsWarm = !1, this.thirdPartyExtensibilityObservable = this._register(Rh(this.storageService, "thirdPartyExtensibilityEnabled")), this.pushRequestContextEnabled = this.pushRequestContextService.getPushRequestContextEnabled(), this._register(this.fileService.onDidFilesChange(h => this.onDidFilesChange(h))), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(() => {
            this.initializeWatchedPaths().then(() => this.reload()).then(() => {
              this._onDidSubagentsChange.fire();
            });
          }));
          const u = () => {
            this.reload().then(() => {
              this._onDidSubagentsChange.fire();
            });
          };
          this._register(this.pluginsProviderService.onDidPluginsChange(u)), this._register(this.pluginsProviderService.onDidPluginsChangeWithoutRefetch(u)), this._register(KO(this.thirdPartyExtensibilityObservable, () => {
            this.reload().then(() => {
              this._onDidSubagentsChange.fire();
            });
          })), this.initializeWatchedPaths();
        }
        invalidateRawSubagents() {
          this._rawSubagents = void 0, this._rawSubagentsFetch = void 0, this._rawSubagentsGeneration++;
        }
        logFirstRawSubagentsWarm(e) {
          !this.pushRequestContextEnabled || this.hasLoggedFirstRawSubagentsWarm || (this.hasLoggedFirstRawSubagentsWarm = !0, this.structuredLogService.info("agent_exec", `${CLh} First request-context cache warm completed`, {
            vscodeSessionId: this.telemetryService.sessionId,
            cacheName: "subagents",
            latencyMs: performance.now() - this.firstRawSubagentsWarmStartedAt,
            subagentCount: e.length
          }));
        }
        async initializeWatchedPaths() {
          const e = this.pathService.userHome({
            preferLocal: !0
          });
          this._userAgentsDir = Ae.joinPath(e, ".cursor", "agents");
          const t = this._userAgentsDir.toString();
          if (this._watchedUserAgentsDirKey !== t) {
            this._watchedUserAgentsDirKey = t;
            try {
              (await this.fileService.exists(this._userAgentsDir)) || (await this.fileService.createFolder(this._userAgentsDir));
            } catch (i) {
              this.structuredLogService.info("agent_exec", "Failed to ensure ~/.cursor/agents before watch; watch may not attach until it exists", {
                error: i instanceof Error ? i.name : "unknown"
              });
            }
            this._userAgentsDirWatcher.value = this.fileService.watch(this._userAgentsDir, {
              recursive: !0,
              excludes: []
            });
          }
          const n = this.workspaceContextService.getWorkspace();
          n.folders.length > 0 && (this._workspaceRulesDir = await uI_(n, this.pathService));
        }
        isSubagentRelatedPath(e) {
          const t = e.replace(/\\/g, "/");
          return !!(t.includes(".cursor/agents") || t.includes(".cursor/rules") || this._userAgentsDir && t.startsWith(this._userAgentsDir.path) || this._workspaceRulesDir && t.startsWith(this._workspaceRulesDir.path));
        }
        onDidFilesChange(e) {
          (e.rawAdded.some(n => this.isSubagentRelatedPath(n.path)) || e.rawUpdated.some(n => this.isSubagentRelatedPath(n.path)) || e.rawDeleted.some(n => this.isSubagentRelatedPath(n.path))) && this.reload().then(() => {
            this._onDidSubagentsChange.fire();
          });
        }
        async reload() {
          const e = await zg(this._subagentsProvider);
          if (this.invalidateRawSubagents(), this.pushRequestContextEnabled) {
            const t = this._rawSubagentsGeneration,
              n = await e.reloadAndGetAllSubagents();
            this._rawSubagentsGeneration === t && (this._rawSubagents = n, this.logFirstRawSubagentsWarm(n));
          } else await e.reload();
        }
        async refresh() {
          await this.reload(), this._onDidSubagentsChange.fire();
        }
        ensureInitialized(e) {
          if (this._rawSubagents !== void 0) return Promise.resolve(this._rawSubagents);
          if (this._rawSubagentsFetch === void 0) {
            const t = this._rawSubagentsGeneration;
            this._rawSubagentsFetch = (async () => {
              try {
                const i = await (await zg(this._subagentsProvider)).getAllSubagents();
                return this._rawSubagentsGeneration === t && (this._rawSubagents = i, this.logFirstRawSubagentsWarm(i)), i;
              } finally {
                this._rawSubagentsGeneration === t && (this._rawSubagentsFetch = void 0);
              }
            })();
          }
          return e ? j5e(this._rawSubagentsFetch, "Subagents lookup aborted", e) : this._rawSubagentsFetch;
        }
        async getRawSubagents() {
          return [...(await this.ensureInitialized())];
        }
        peekRawSubagents() {
          return this._rawSubagents ? [...this._rawSubagents] : void 0;
        }
        async getAllSubagents(e) {
          if (!e) return this._getAllSubagents();
          const t = new AbortController();
          e.isCancellationRequested && t.abort();
          const n = e.onCancellationRequested(() => t.abort());
          try {
            return await this._getAllSubagents(t.signal);
          } finally {
            n.dispose();
          }
        }
        async _getAllSubagents(e) {
          if (this.pushRequestContextEnabled) return this.filterSubagents(await this.ensureInitialized(e));
          const t = await zg(this._subagentsProvider, e);
          return this.filterSubagents(await t.getAllSubagents());
        }
        filterSubagents(e) {
          const t = this.thirdPartyExtensibilityObservable.get(),
            n = this.experimentService.checkFeatureGate("enable_cc_plugin_import", {
              disableExposureLog: !1
            }),
            i = r => r.replace(/\\/g, "/");
          return e.filter(r => {
            const s = i(r.fullPath),
              o = yit(s);
            return !(!t && o || !n && o);
          });
        }
        registerSubagentsProvider(e) {
          return this._subagentsProvider.set(e), this.invalidateRawSubagents(), en(() => {
            this.invalidateRawSubagents(), this._subagentsProvider.clear();
          });
        }
        notifyProviderReady() {
          this.pushRequestContextEnabled ? this.ensureInitialized().then(() => {
            this._onDidSubagentsChange.fire();
          }) : this._onDidSubagentsChange.fire();
        }
      }, Unr = re([C(0, Mi), C(1, ei), C(2, ql), C(3, Wn), C(4, _n), C(5, zr), C(6, mL), C(7, Iit), C(8, Yh), C(9, jh)], Unr), un(sye, Unr, 1);
    }
  });
function wI_(e, t) {
  return e.allServers().find(n => n.identifier === t || n.name === t);
}
function CI_(e, t, n) {
  const i = wI_(e, t);
  if (!(!i || zte(i) !== "plugin" || !i.pluginName)) return {
    pluginName: i.pluginName,
    location: n,
    marketplace: i.marketplace
  };
}
function e6n(e) {
  const t = CI_(e.mcpService, e.serverIdentifier, e.location);
  return t ? (e.analyticsService.trackEvent(e.eventName, t), !0) : !1;
}
var TLh = W({
  "mcpAuthAnalytics.js"() {
    "use strict";

    I(), NA();
  }
});
function TI_(e, t, n, i) {
  hy(e, "info", "[MCP UI] Opening authorization URL", void 0, {
    subkey: "oauth_ui_open",
    source: t,
    identifier: n,
    hasAuthorizationUrl: String(!!i)
  });
}
var EI_ = W({
  "mcpUiOpenLogging.js"() {
    "use strict";

    I(), S1t();
  }
});