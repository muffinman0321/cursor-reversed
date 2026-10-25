function OAi(t, e) {
  const n = "Branch",
    i = hxf,
    r = "Reference the current branch diff";
  return QCe(t, n, i, r, "read-branch") ? [{
    id: "branch:read-branch",
    label: n,
    rawText: i,
    secondaryText: pxf,
    type: "branch",
    description: r,
    payload: {
      case: "branch",
      commandFilename: pfl,
      content: e ?? ""
    }
  }] : [];
}
function dfl(t) {
  const e = "Browser",
    i = {
      id: "browser:connection",
      label: e,
      rawText: e,
      secondaryText: mxf,
      type: "browser",
      description: "Enable browser tools",
      payload: AZk()
    };
  return cus(t, i) ? [i] : [];
}
function dxf() {
  return {
    mentionRanks: new Map(),
    trackerRanks: new Map(),
    historyRanks: new Map()
  };
}
function XZk(t, e) {
  if (!GRn(t)) return;
  const n = Ta(t),
    i = e.asRelativePath(Dc(t)),
    r = e.asRelativePath(t),
    s = i || void 0,
    o = r || t.path || n;
  return {
    id: `file:${t.toString()}`,
    label: n,
    rawText: o,
    type: "file",
    description: s,
    payload: {
      case: "fileSelection",
      uri: EV(t.toJSON())
    }
  };
}
function hfl(t, e, n, i, r) {
  const s = XZk(n, r);
  if (!s) return;
  const o = n.toString();
  e.has(o) || QCe(i, s.label, s.description, s.rawText) && (e.add(o), t.push(s));
}
var pfl,
  hxf,
  pxf,
  mxf,
  mfl,
  L4e,
  fxf,
  gxf,
  ffl,
  vxf,
  bus,
  gfl,
  _xf,
  yus,
  vfl = L({
    "mentionsCapabilityService.js"() {
      "use strict";

      E(), _a(), ERn(), Xn(), Kg(), fo(), vJ(), Ve(), hu(), Rr(), fs(), hb(), er(), wr(), IRn(), Hl(), Upl(), qcs(), I2(), Cml(), EJ(), lus(), WPe(), AEt(), D4e(), kie(), xw(), CV(), sh(), N4e(), ul(), Vml(), DIf(), zd(), A2(), xv(), cd(), xEt(), sfl(), nxf(), YZk(), ufl(), pfl = "read-branch.md", hxf = "<branch_context_reference>", pxf = "branch read-branch", mxf = "browser playwright mcp tools use-browser", mfl = "terminal", L4e = 25, fxf = class {
        constructor(t) {
          this.pending = [], this.cancellationTokenSource = new Al(t), this.token = this.cancellationTokenSource.token;
        }
        async settle(t) {
          return this.pending.push(t), (await QE(t.catch(() => {}), this.token)) ?? [];
        }
        end(t) {
          this.cancellationTokenSource.dispose(!0), t !== void 0 && Promise.allSettled(this.pending).then(t);
        }
      }, gxf = 5, ffl = 65536, vxf = 262144, bus = 100, gfl = 1500, _xf = 15e3, yus = class extends at {
        constructor(t) {
          super(), this.workspace = t, this.readBranchCommandRefresh = this._register(new hJ()), this.didInitializeAnythingQuickAccessCaches = !1, this.resolvedPastChatTranscripts = new Map(), this.pastChatFirstPromptSnippetCache = new Map(), this.pastChatSnippetReadLimiter = new Rx(gxf), this.fileCacheInvalidationDeadline = 0, this.fileCacheInvalidationScheduler = this._register(new Wu(() => this.resetFileQueryCache(), gfl));
        }
        dispose() {
          this.createdAnythingQuickAccessProvider?.dispose(), this.createdAnythingQuickAccessProvider = void 0, this.pastChatFirstPromptSnippetCache.clear(), this.didInitializeAnythingQuickAccessCaches = !1, this.fileCacheInvalidationDeadline = 0, super.dispose();
        }
        resetFileQueryCache() {
          this.fileCacheInvalidationDeadline = 0, this.didInitializeAnythingQuickAccessCaches = !1;
        }
        invalidateFileQueryCache() {
          if (!this.didInitializeAnythingQuickAccessCaches) return;
          const t = Date.now();
          this.fileCacheInvalidationDeadline === 0 && (this.fileCacheInvalidationDeadline = t + _xf);
          const e = this.fileCacheInvalidationDeadline - t;
          if (e <= 0) {
            this.fileCacheInvalidationScheduler.cancel(), this.resetFileQueryCache();
            return;
          }
          this.fileCacheInvalidationScheduler.schedule(Math.min(gfl, e));
        }
        getWorkspaceServicesForWorkspace(t) {
          if (t) try {
            return t.instantiationService.invokeFunction(e => {
              const n = r => {
                try {
                  return e.get(r);
                } catch {
                  return;
                }
              };
              return {
                anythingQuickAccessProvider: n(RP) ?? (() => {
                  if (this.createdAnythingQuickAccessProvider) return this.createdAnythingQuickAccessProvider;
                  try {
                    return this.createdAnythingQuickAccessProvider = t.instantiationService.createInstance(RP), this.createdAnythingQuickAccessProvider;
                  } catch {
                    return;
                  }
                })(),
                workspaceContextService: n(kr),
                cursorCommandsService: n(TV),
                cursorRulesService: n(SR),
                composerDataService: n(no),
                agentRepositoryService: n(oa),
                terminalService: n(uy),
                historyService: n(hI),
                recentFilesTrackerService: n(Lcs),
                storageService: n(yi),
                environmentService: n(oy),
                fileService: n(Vr),
                pathService: n(yd),
                mcpService: n(Iw),
                mcpWellKnownDetectionService: n(qCe),
                hostedMcpPlacementService: n(XCe),
                canvasMentionProvider: n(TEt)
              };
            });
          } catch {
            return;
          }
        }
        getWorkspaceServices() {
          return this.getWorkspaceServicesForWorkspace(this.workspace);
        }
        async getWorkspaceServicesWithFallback(t = []) {
          const e = this.getWorkspaceServices();
          if (!e || !this.workspace) return {
            services: e,
            usedFallbackWorkspace: !1
          };
          if ((e.workspaceContextService?.getWorkspace().folders.length ?? 0) > 0) return {
            services: e,
            usedFallbackWorkspace: !1
          };
          const i = this.workspace.instantiationService.invokeFunction(a => {
            try {
              return a.get(i0);
            } catch {
              return;
            }
          });
          if (!i) return {
            services: e,
            usedFallbackWorkspace: !1
          };
          const r = i.getDiagnostics(),
            s = new Set(),
            o = [];
          for (const a of t) s.has(a.id) || (s.add(a.id), o.push(a));
          for (const a of r.workspaces) s.has(a.workspaceId) || (s.add(a.workspaceId), o.push({
            id: a.workspaceId
          }));
          for (const a of o) {
            if (a.id === this.workspace.workspaceIdentifier.id) continue;
            let l;
            try {
              l = await i.createWorkspaceReference(a, Oc.Unknown);
              const c = l.object,
                u = this.getWorkspaceServicesForWorkspace(c),
                d = u?.workspaceContextService?.getWorkspace().folders.length ?? 0;
              if (!u || d === 0) {
                l.dispose();
                continue;
              }
              return {
                services: u,
                dispose: () => l?.dispose(),
                usedFallbackWorkspace: !0
              };
            } catch {
              l?.dispose();
            }
          }
          return {
            services: e,
            usedFallbackWorkspace: !1
          };
        }
        async resolvePastChatTranscript(t) {
          const e = this.resolvedPastChatTranscripts.get(t);
          if (e) return e;
          const {
            services: n,
            dispose: i
          } = await this.getWorkspaceServicesWithFallback();
          try {
            if (!n?.workspaceContextService || !n.pathService || !n.fileService) return;
            const r = await Dze(n.workspaceContextService.getWorkspace(), n.pathService),
              s = n.agentRepositoryService?.agents.value.find(l => l.id === t)?.subagentParentId,
              o = [...olt({
                transcriptsDir: r,
                conversationId: t
              }), ...(s === void 0 ? [] : olt({
                transcriptsDir: r,
                conversationId: t,
                parentConversationId: s
              }))],
              a = await $ml(n.fileService, o);
            return a && !this._store.isDisposed && this.resolvedPastChatTranscripts.set(t, a), a;
          } catch {
            return;
          } finally {
            i?.();
          }
        }
        async getPastChatFirstPromptSnippet(t) {
          const {
            services: e,
            dispose: n
          } = await this.getWorkspaceServicesWithFallback();
          if (!e) {
            n?.();
            return;
          }
          try {
            return await this.getCachedPastChatFirstPromptSnippet(t, e);
          } finally {
            n?.();
          }
        }
        getCachedPastChatFirstPromptSnippet(t, e) {
          const n = t.toString(),
            i = this.pastChatFirstPromptSnippetCache.get(n);
          if (i) return i;
          const r = this.pastChatSnippetReadLimiter.queue(() => this.readPastChatFirstPromptSnippet(t, e));
          return this.pastChatFirstPromptSnippetCache.set(n, r), r.then(s => {
            s === void 0 && this.pastChatFirstPromptSnippetCache.get(n) === r && this.pastChatFirstPromptSnippetCache.delete(n);
          }, () => {
            this.pastChatFirstPromptSnippetCache.get(n) === r && this.pastChatFirstPromptSnippetCache.delete(n);
          }), r;
        }
        async readPastChatFirstPromptSnippet(t, e) {
          const n = e.fileService;
          if (n) try {
            const i = await n.readFile(t, {
                length: ffl
              }),
              r = oxf(i.value.toString());
            if (r !== void 0) return r;
            if (i.value.byteLength < ffl) return;
            const s = await n.readFile(t, {
              length: vxf
            });
            return oxf(s.value.toString());
          } catch {
            return;
          }
        }
        getPastChatMentionItems(t, e) {
          const n = [];
          for (const i of e.agentRepositoryService?.agents.value ?? []) {
            const r = i.source === "local",
              s = i.subagentParentId !== void 0,
              o = i.subagentTypeName === Oke;
            if (!r || s && !o) continue;
            const a = i.name.value;
            if (!Nml(t, a)) continue;
            const l = i.lastUpdatedAt.value ?? i.createdAt ?? 0;
            n.push({
              item: {
                id: `past-chat:${i.id}`,
                label: a,
                rawText: lxf({
                  name: a,
                  agentId: i.id
                }),
                type: "chat",
                menuIcon: "chat-bubble",
                description: "Past Chat",
                lastUsedTime: l,
                payload: {
                  case: "pastChatSelection",
                  agentId: i.id,
                  name: a
                }
              },
              timestamp: l
            });
          }
          return n.sort((i, r) => r.timestamp - i.timestamp), n.slice(0, L4e).map(i => i.item);
        }
        buildFileMentionItems(t, e, n, i) {
          if (!e.workspaceContextService) return [];
          const r = [],
            s = new Set();
          for (const o of i.recentResources) hfl(r, s, o, t, e.workspaceContextService);
          for (const o of n) {
            const a = o.resource;
            a && hfl(r, s, a, t, e.workspaceContextService);
          }
          for (const o of i.historyResources) hfl(r, s, o, t, e.workspaceContextService);
          return t ? rfl(t, r, i.recencyRanks).slice(0, L4e).map(o => o.item) : jIf(r, i.recencyRanks).slice(0, L4e);
        }
        buildFolderMentionItems(t, e, n) {
          if (!e.workspaceContextService) return [];
          const i = [],
            r = new Set();
          for (const s of n) {
            const o = s.resource;
            if (!o || !GRn(o)) continue;
            const a = Dc(o),
              c = e.workspaceContextService.asRelativePath(a) || Ta(a);
            if (!c || r.has(c)) continue;
            r.add(c);
            const u = Ta(a),
              d = c;
            if (QCe(t, u, d, c) && (i.push({
              id: `folder:${c}`,
              label: u,
              rawText: c,
              type: "folder",
              description: d,
              payload: {
                case: "folderSelection",
                relativePath: c
              }
            }), i.length >= L4e)) break;
          }
          if (!t && i.length < L4e) for (const s of e.workspaceContextService.getWorkspace().folders) {
            const o = s.uri,
              [a] = uxf(e.workspaceContextService, s);
            if (!(!a || r.has(a)) && (r.add(a), i.push({
              id: `folder:${a}`,
              label: s.name || Ta(o),
              rawText: a,
              type: "folder",
              description: a,
              payload: {
                case: "folderSelection",
                relativePath: a
              }
            }), i.length >= L4e)) break;
          }
          return i;
        }
        async getSharedMentionFilePicks(t, e, n) {
          if (!e.anythingQuickAccessProvider) return [];
          this.didInitializeAnythingQuickAccessCaches || (e.anythingQuickAccessProvider.initializeCaches(), this.didInitializeAnythingQuickAccessCaches = !0);
          let i = await e.anythingQuickAccessProvider.getFilePicks(qB(t), new od(), n);
          return !t && i.length === 0 && (i = await e.anythingQuickAccessProvider.getFilePicks(qB("."), new od(), n)), i;
        }
        async getCursorRuleMentionItems(t, e) {
          if (!e.cursorRulesService) return [];
          const n = await e.cursorRulesService.getAllRules(),
            i = [];
          for (const r of n) {
            const s = r.filename;
            if (!s.endsWith(".mdc")) continue;
            const o = s.replace(/\.mdc$/i, "");
            if (QCe(t, o, r.description, s) && (i.push({
              id: `cursor-rule:${s}`,
              label: o,
              rawText: s,
              type: "cursorRule",
              description: r.description,
              payload: {
                case: "cursorRule",
                filename: s
              }
            }), i.length >= L4e)) break;
          }
          return i;
        }
        async getTerminalMentionItems(t, e) {
          if (!e.terminalService) return [];
          const n = [],
            i = new Set();
          for (const r of e.terminalService.instances) {
            if (r.shellLaunchConfig.hideFromUser === !0) continue;
            const s = r.resource;
            if (!s) continue;
            const o = s.toString();
            if (i.has(o)) continue;
            i.add(o);
            const a = r.title || "Terminal";
            let l;
            try {
              l = await e.terminalService.getTerminalFilePathFromResource(s);
            } catch {
              l = void 0;
            }
            const c = l || void 0;
            if (QCe(t, a, c, l, mfl) && (n.push({
              id: `terminal:${o}`,
              label: a,
              rawText: l || a,
              secondaryText: mfl,
              type: "terminal",
              description: c,
              payload: {
                case: "terminalFile",
                uri: EV(s.toJSON()),
                text: a,
                terminalFilePath: l
              }
            }), n.length >= L4e)) break;
          }
          return n;
        }
        getMcpMentionItems(t, e) {
          if (!e.mcpService || !e.mcpWellKnownDetectionService) return [];
          const n = e.mcpService,
            i = qEf(n, e.mcpWellKnownDetectionService, e.hostedMcpPlacementService),
            r = new Map(n.allServers().map(c => [c.identifier, c])),
            s = PAi(n),
            o = Lpl(i),
            a = Opl(i),
            l = [];
          for (const c of i) {
            const u = r.get(c.id),
              d = u ? s.isServerBlocked(u) : !1,
              p = c.isEnabled === !1 && !d ? "disabled" : c.status ?? "initializing",
              f = n.toolsCache()[c.id] ?? [],
              g = Tml({
                status: p,
                isEnabled: c.isEnabled,
                isBlocked: d,
                blockedMessage: u && d ? n.getServerBlockMessage(u) : void 0,
                enabledToolCount: u ? f.filter(y => !n.isToolDisabled(u, y.name)).length : f.length,
                promptCount: n.promptsCache()[c.id]?.length ?? 0,
                resourceCount: n.resourcesCache()[c.id]?.length ?? 0
              }),
              _ = TKt(c.id),
              b = {
                id: _,
                ...GEf(c, {
                  duplicateVisibleNames: o,
                  ambiguousVisibleSourceKeys: a
                }),
                type: "mcp",
                description: c.description,
                secondaryText: g.mentionLabel,
                mcpStatusTone: g.mentionTone,
                mcpSource: c.source,
                pluginId: c.pluginId,
                iconSrc: c.iconSrc,
                payload: {
                  case: "mcpSelection",
                  status: p,
                  serverId: _
                }
              };
            if (cus(t, b) && (l.push(b), l.length >= L4e)) break;
          }
          return l;
        }
        async getCanvasMentionItems(t, e, n, i, r) {
          if (!r) return [];
          const s = e.canvasMentionProvider;
          if (!s) return [];
          try {
            const o = await s.queryCanvases({
              query: t,
              limit: L4e,
              cancellationToken: n,
              strategy: i
            });
            return n.isCancellationRequested ? [] : DZk(o);
          } catch {
            return [];
          }
        }
        getUnscopedCanvasMentionItems(t, e, n, i, r) {
          return !r || t.length === 0 ? Promise.resolve([]) : this.getCanvasMentionItems(t, e, n, i, r);
        }
        getBranchMentionItems(t, e) {
          const n = e.cursorCommandsService;
          if (!n) return [];
          const i = this.readBranchCommand?.service === n,
            r = t.length === 0;
          return (!i || r) && this.refreshReadBranchCommand(n), this.readBranchMentionItems(t, e);
        }
        readBranchMentionItems(t, e) {
          const n = e.cursorCommandsService;
          if (!n) return [];
          const i = this.readBranchCommand;
          return i?.service !== n ? OAi(t) : i.content ? OAi(t, i.content) : [];
        }
        refreshReadBranchCommand(t) {
          this.readBranchCommandRefresh.run(async e => {
            const n = await t.getCommand(pfl);
            e.throwIfStale(), this.readBranchCommand = {
              service: t,
              content: n?.content
            };
          }).catch(() => {});
        }
        getMentionFileRecencyData(t) {
          const e = new Map(),
            n = new Map(),
            i = new Map(),
            r = [],
            s = [],
            o = new Set();
          for (const c of JIf(t.storageService)) {
            const u = c.toString();
            e.has(u) || (e.set(u, e.size), o.add(u), r.push(c));
          }
          const a = t.recentFilesTrackerService?.getRecentlyViewedFiles(bus) ?? [];
          for (const c of a) {
            const u = c.uri;
            if (!GRn(u)) continue;
            const d = u.toString();
            if (!n.has(d) && (n.set(d, n.size), o.has(d) || (o.add(d), r.push(u)), n.size >= bus)) break;
          }
          const l = t.historyService?.getHistory() ?? [];
          for (const c of l) {
            const u = jY(c) ? c.resource : $m.getOriginalUri(c);
            if (!u || !GRn(u)) continue;
            const d = u.toString();
            if (!(e.has(d) || n.has(d) || i.has(d)) && (i.set(d, s.length), s.push(u), s.length >= bus)) break;
          }
          return {
            recencyRanks: {
              mentionRanks: e,
              trackerRanks: n,
              historyRanks: i
            },
            recentResources: r,
            historyResources: s
          };
        }
        rankMentionItems(t, e, n) {
          if (!t) {
            const r = new Map();
            for (const s of e) r.has(s.id) || r.set(s.id, s);
            return jIf([...r.values()], n);
          }
          return rfl(t, e, n).map(r => r.item);
        }
        async getMentionItems(t) {
          const {
            services: e,
            dispose: n,
            usedFallbackWorkspace: i
          } = await this.getWorkspaceServicesWithFallback();
          if (!e) return n?.(), [];
          const r = !i,
            s = new fxf(t.cancellationToken);
          try {
            if (t.cancellationToken.isCancellationRequested) return [];
            const o = HRn(t.query);
            if (t.scope !== void 0) switch (t.scope) {
              case "files_and_folders":
                {
                  const f = this.getMentionFileRecencyData(e),
                    g = t.strategy === "fast" ? [] : await s.settle(this.getSharedMentionFilePicks(o, e, s.token));
                  return t.cancellationToken.isCancellationRequested ? [] : this.rankMentionItems(o, [...this.buildFileMentionItems(o, e, g, f), ...this.buildFolderMentionItems(o, e, g)], f.recencyRanks);
                }
              case "terminals":
                return t.strategy === "fast" ? [] : await s.settle(this.getTerminalMentionItems(o, e));
              case "past_chats":
                {
                  const f = this.getPastChatMentionItems(o, e);
                  return this.rankMentionItems(o, f, dxf());
                }
              case "canvases":
                {
                  const f = await s.settle(this.getCanvasMentionItems(o, e, s.token, t.strategy ?? "full", r));
                  return t.cancellationToken.isCancellationRequested ? [] : this.rankMentionItems(o, f, dxf());
                }
              case "branch_diff_main":
                return t.strategy === "fast" ? OAi(o) : this.getBranchMentionItems(o, e);
              case "browser":
                return dfl(o);
              case "docs":
                return [];
              default:
                {
                  const f = t.scope;
                  return [];
                }
            }
            const a = this.getMentionFileRecencyData(e),
              l = dfl(o),
              c = this.getMcpMentionItems(o, e);
            if (t.strategy === "fast") {
              const f = OAi(o),
                g = await this.getUnscopedCanvasMentionItems(o, e, t.cancellationToken, "fast", r),
                _ = this.buildFileMentionItems(o, e, [], a),
                b = this.buildFolderMentionItems(o, e, []),
                y = o.length > 0 ? this.getPastChatMentionItems(o, e) : [];
              return this.rankMentionItems(o, [...f, ...l, ...c, ...y, ...g, ..._, ...b], a.recencyRanks);
            }
            const u = s.settle(this.getUnscopedCanvasMentionItems(o, e, s.token, t.strategy ?? "full", r)),
              d = s.settle(this.getTerminalMentionItems(o, e)),
              h = s.settle(this.getSharedMentionFilePicks(o, e, s.token)).then(f => [...this.buildFileMentionItems(o, e, f, a), ...this.buildFolderMentionItems(o, e, f)]),
              p = [{
                owns: ["branch", "browser", "mcp"],
                items: Promise.resolve([...this.getBranchMentionItems(o, e), ...l, ...c]),
                readFinal: () => [...this.readBranchMentionItems(o, e), ...l, ...c]
              }, {
                owns: ["terminal"],
                items: d
              }, {
                owns: ["chat"],
                items: Promise.resolve(this.getPastChatMentionItems(o, e))
              }, {
                owns: ["canvas"],
                items: u
              }, {
                owns: ["file", "folder"],
                items: h
              }];
            return await this.publishUnscopedFullMentionItems({
              query: o,
              sources: p,
              recencyRanks: a.recencyRanks,
              cancellationToken: t.cancellationToken,
              onAuthoritativePartial: t.onAuthoritativePartial
            });
          } finally {
            s.end(n);
          }
        }
        async publishUnscopedFullMentionItems(t) {
          const {
            onAuthoritativePartial: e
          } = t;
          if (e !== void 0) for (const r of t.sources) r.items.then(s => {
            t.cancellationToken.isCancellationRequested || e(this.rankMentionItems(t.query, s, t.recencyRanks), r.owns);
          }, () => {});
          const n = await Promise.all(t.sources.map(r => r.items));
          if (t.cancellationToken.isCancellationRequested) return [];
          const i = t.sources.flatMap((r, s) => r.readFinal?.() ?? n[s]);
          return this.rankMentionItems(t.query, i, t.recencyRanks);
        }
        getMentionKindLabel(t) {
          switch (t) {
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
                const e = t;
                return "Unknown";
              }
          }
        }
      };
    }
  }),
  PEt,
  Sus,
  xKt = L({
    "pushRequestContextService.js"() {
      "use strict";

      E(), Xi(), qt(), Ve(), Un(), kt(), bs(), Xn(), Gpe(), Ype(), PEt = Qn("pushRequestContextService"), Sus = class extends at {
        constructor(t, e, n, i) {
          super(), this.logService = i, this._sandboxNetworkFileEntries = [], this._onDidChangeSandboxNetworkFileEntries = this._register(new Ze()), this.onDidChangeSandboxNetworkFileEntries = this._onDidChangeSandboxNetworkFileEntries.event, this._envStaticDataBarrier = new b8();
          let r = !1;
          try {
            r = t.checkFeatureGate("disable_push_request_context", {
              disableExposureLog: !1
            });
          } catch (u) {
            i.error('[PushRequestContextService] Error checking feature gate "disable_push_request_context":', u);
          }
          let s = !1;
          try {
            s = t.checkFeatureGate("instant_grep_indexing", {
              disableExposureLog: !1
            });
          } catch (u) {
            i.error('[PushRequestContextService] Error checking feature gate "instant_grep_indexing":', u);
          }
          const o = e.indexingGrepEnabled;
          this._trackedStateExpected = s && o;
          const a = !r && this._trackedStateExpected,
            l = n.isCursorAgentHostEnabled(),
            c = l && !a;
          this._enabled = a || c, i.info(`[PushRequestContextService] push request context is ${this._enabled ? "enabled" : "disabled"} (killswitchActive=${r}, instantGrepEnabled=${s}, indexingGrepEnabled=${o}, agentHostEnabled=${l}, agentHostForcePush=${c})`);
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
        updateSandboxNetworkFileEntries(t) {
          this._sandboxNetworkFileEntries = Object.freeze([...t]), this.logService.info(`[PushRequestContextService] Updated sandbox network file entries (${t.length} entries)`), this._onDidChangeSandboxNetworkFileEntries.fire(this._sandboxNetworkFileEntries);
        }
        getEnvStaticData() {
          return this._envStaticData;
        }
        updateEnvStaticData(t) {
          this._envStaticData = Object.freeze({
            ...t
          }), this._envStaticDataBarrier.open();
        }
        async waitForEnvStaticData() {
          await this._envStaticDataBarrier.wait();
        }
        getGitWorkspaceCaches() {
          return this._gitWorkspaceCaches;
        }
        updateGitWorkspaceCaches(t) {
          const e = new Map();
          for (const n of t) e.set(n.workspacePath, Object.freeze({
            ...n
          }));
          this._gitWorkspaceCaches = e, this.logService.info(`[PushRequestContextService] Updated git workspace caches (${t.length} entries)`);
        }
      }, Sus = Ae([F(0, Pr), F(1, bie), F(2, Sie), F(3, Ni)], Sus), Cn(PEt, Sus, 0);
    }
  }),
  YPe,
  bxf,
  kus,
  Nze = L({
    "subagentsService.js"() {
      "use strict";

      E(), bi(), qt(), Ve(), VAe(), kCe(), Sn(), ds(), yR(), fs(), Un(), kt(), wu(), er(), jm(), zv(), wr(), xw(), bs(), sh(), A2(), xKt(), YPe = Qn("subagentsService"), bxf = "[push_req_context]", kus = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c) {
          super(), this.fileService = t, this.workspaceContextService = e, this.pathService = n, this.commandService = i, this.storageService = r, this.experimentService = s, this.pluginsProviderService = o, this.pushRequestContextService = a, this.structuredLogService = l, this.telemetryService = c, this._subagentsProvider = new lV(), this._rawSubagentsGeneration = 0, this._onDidSubagentsChange = this._register(new Ze()), this.onDidSubagentsChange = this._onDidSubagentsChange.event, this._userAgentsDirWatcher = this._register(new ei()), this.firstRawSubagentsWarmStartedAt = performance.now(), this.hasLoggedFirstRawSubagentsWarm = !1, this.thirdPartyExtensibilityObservable = this._register(tp(this.storageService, "thirdPartyExtensibilityEnabled")), this.pushRequestContextEnabled = this.pushRequestContextService.getPushRequestContextEnabled(), this._register(this.fileService.onDidFilesChange(d => this.onDidFilesChange(d))), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(() => {
            this.initializeWatchedPaths().then(() => this.reload()).then(() => {
              this._onDidSubagentsChange.fire();
            });
          }));
          const u = () => {
            this.reload().then(() => {
              this._onDidSubagentsChange.fire();
            });
          };
          this._register(this.pluginsProviderService.onDidPluginsChange(u)), this._register(this.pluginsProviderService.onDidPluginsChangeWithoutRefetch(u)), this._register(lF(this.thirdPartyExtensibilityObservable, () => {
            this.reload().then(() => {
              this._onDidSubagentsChange.fire();
            });
          })), this.initializeWatchedPaths();
        }
        invalidateRawSubagents() {
          this._rawSubagents = void 0, this._rawSubagentsFetch = void 0, this._rawSubagentsGeneration++;
        }
        logFirstRawSubagentsWarm(t) {
          !this.pushRequestContextEnabled || this.hasLoggedFirstRawSubagentsWarm || (this.hasLoggedFirstRawSubagentsWarm = !0, this.structuredLogService.info("agent_exec", `${bxf} First request-context cache warm completed`, {
            vscodeSessionId: this.telemetryService.sessionId,
            cacheName: "subagents",
            latencyMs: performance.now() - this.firstRawSubagentsWarmStartedAt,
            subagentCount: t.length
          }));
        }
        async initializeWatchedPaths() {
          const t = this.pathService.userHome({
            preferLocal: !0
          });
          this._userAgentsDir = st.joinPath(t, ".cursor", "agents");
          const e = this._userAgentsDir.toString();
          if (this._watchedUserAgentsDirKey !== e) {
            this._watchedUserAgentsDirKey = e;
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
          n.folders.length > 0 && (this._workspaceRulesDir = await UZk(n, this.pathService));
        }
        isSubagentRelatedPath(t) {
          const e = t.replace(/\\/g, "/");
          return !!(e.includes(".cursor/agents") || e.includes(".cursor/rules") || this._userAgentsDir && e.startsWith(this._userAgentsDir.path) || this._workspaceRulesDir && e.startsWith(this._workspaceRulesDir.path));
        }
        onDidFilesChange(t) {
          (t.rawAdded.some(n => this.isSubagentRelatedPath(n.path)) || t.rawUpdated.some(n => this.isSubagentRelatedPath(n.path)) || t.rawDeleted.some(n => this.isSubagentRelatedPath(n.path))) && this.reload().then(() => {
            this._onDidSubagentsChange.fire();
          });
        }
        async reload() {
          const t = await b_(this._subagentsProvider);
          if (this.invalidateRawSubagents(), this.pushRequestContextEnabled) {
            const e = this._rawSubagentsGeneration,
              n = await t.reloadAndGetAllSubagents();
            this._rawSubagentsGeneration === e && (this._rawSubagents = n, this.logFirstRawSubagentsWarm(n));
          } else await t.reload();
        }
        async refresh() {
          await this.reload(), this._onDidSubagentsChange.fire();
        }
        ensureInitialized(t) {
          if (this._rawSubagents !== void 0) return Promise.resolve(this._rawSubagents);
          if (this._rawSubagentsFetch === void 0) {
            const e = this._rawSubagentsGeneration;
            this._rawSubagentsFetch = (async () => {
              try {
                const i = await (await b_(this._subagentsProvider)).getAllSubagents();
                return this._rawSubagentsGeneration === e && (this._rawSubagents = i, this.logFirstRawSubagentsWarm(i)), i;
              } finally {
                this._rawSubagentsGeneration === e && (this._rawSubagentsFetch = void 0);
              }
            })();
          }
          return t ? n$e(this._rawSubagentsFetch, "Subagents lookup aborted", t) : this._rawSubagentsFetch;
        }
        async getRawSubagents() {
          return [...(await this.ensureInitialized())];
        }
        peekRawSubagents() {
          return this._rawSubagents ? [...this._rawSubagents] : void 0;
        }
        async getAllSubagents(t) {
          if (!t) return this._getAllSubagents();
          const e = new AbortController();
          t.isCancellationRequested && e.abort();
          const n = t.onCancellationRequested(() => e.abort());
          try {
            return await this._getAllSubagents(e.signal);
          } finally {
            n.dispose();
          }
        }
        async _getAllSubagents(t) {
          if (this.pushRequestContextEnabled) return this.filterSubagents(await this.ensureInitialized(t));
          const e = await b_(this._subagentsProvider, t);
          return this.filterSubagents(await e.getAllSubagents());
        }
        filterSubagents(t) {
          const e = this.thirdPartyExtensibilityObservable.get(),
            n = this.experimentService.checkFeatureGate("enable_cc_plugin_import", {
              disableExposureLog: !1
            }),
            i = r => r.replace(/\\/g, "/");
          return t.filter(r => {
            const s = i(r.fullPath),
              o = SEt(s);
            return !(!e && o || !n && o);
          });
        }
        registerSubagentsProvider(t) {
          return this._subagentsProvider.set(t), this.invalidateRawSubagents(), On(() => {
            this.invalidateRawSubagents(), this._subagentsProvider.clear();
          });
        }
        notifyProviderReady() {
          this.pushRequestContextEnabled ? this.ensureInitialized().then(() => {
            this._onDidSubagentsChange.fire();
          }) : this._onDidSubagentsChange.fire();
        }
      }, kus = Ae([F(0, Vr), F(1, kr), F(2, yd), F(3, sr), F(4, yi), F(5, Pr), F(6, Gx), F(7, PEt), F(8, qh), F(9, Ov)], kus), Cn(YPe, kus, 1);
    }
  });
function QZk(t, e) {
  return t.allServers().find(n => n.identifier === e || n.name === e);
}
function ZZk(t, e, n) {
  const i = QZk(t, e);
  if (!(!i || $pe(i) !== "plugin" || !i.pluginName)) return {
    pluginName: i.pluginName,
    location: n,
    marketplace: i.marketplace
  };
}