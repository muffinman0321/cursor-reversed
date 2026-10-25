async _buildIdeState(e, t) {
      var n = [];
      try {
        const s = g7(n, qv(e.withName("buildIdeState"))),
          o = this._environmentService.isGlass ? await this._aiFileInfoService.getLastIdeEditorsStateGlass() : this._aiFileInfoService.getLastIdeEditorsState();
        if (!o) return;
        const a = await this._selectedContextService.getCurrentFileLocationData(),
          c = bTe(s.ctx),
          l = async (w, E) => {
            const x = this._ideStateFileCache.get(w.relativePath),
              A = x ?? this._processFileForCache(w.relativePath, c);
            return x || this._ideStateFileCache.set(w.relativePath, A), op(A, GSm, () => {
              this._ideStateFileCache.get(w.relativePath) === A && this._ideStateFileCache.delete(w.relativePath), this._structuredLogService.warn("composer", v$S, {
                timeout_ms: String(GSm),
                file_kind: E,
                walk_was_cached: String(x !== void 0),
                ...(c ? {
                  trace_id: c.traceId,
                  span_id: c.spanId
                } : {})
              });
            });
          },
          [u, h] = await Promise.all([Promise.allSettled(o.visibleFiles.map(w => l(w, "visible"))), Promise.allSettled(o.recentlyViewedFiles.map(w => l(w, "recent")))]),
          p = u.filter(w => w.status === "fulfilled").map(w => w.value).filter(w => w !== void 0),
          g = h.filter(w => w.status === "fulfilled").map(w => w.value).filter(w => w !== void 0);
        if (a?.relativeWorkspacePath) {
          const w = a.relativeWorkspacePath,
            E = p.findIndex(x => x.relativePath === w);
          if (E !== -1) {
            const x = p[E];
            p[E] = new RGt({
              ...x,
              cursorPosition: new neo({
                line: a.lineNumber,
                text: a.text
              })
            });
          }
        }
        const f = this._composerDataService.getHandleIfLoaded(t),
          v = f ? this._composerDataService.getComposerData(f) : void 0;
        if (v?.gitWorktree?.worktreePath) {
          const w = this._workspaceContextService.getWorkspace(),
            E = w.folders.length > 0 && w.folders[0].uri.scheme !== "file",
            x = A => {
              if (!A.relativePath) return A;
              try {
                const M = this._workspaceContextService.resolveRelativePath(A.relativePath);
                if (!M) return A;
                const D = this._workspaceContextService.asRelativePath(M);
                if (D === M.fsPath || D === M.path) return A;
                const L = eTt(A.relativePath, this._workspaceContextService, v);
                if (!L) return A;
                const O = aR(L, !0, E);
                return new RGt({
                  ...A,
                  path: O ?? A.path
                });
              } catch {
                return A;
              }
            };
          p.splice(0, p.length, ...p.map(x)), g.splice(0, g.length, ...g.map(x));
        }
        const b = [],
          y = this._reviewChangesService.getSelectedPr();
        if (y && y.number !== void 0 && y.url) {
          const w = this._workspaceContextService.getWorkspace(),
            E = await UPh(w, this._pathService),
            x = Ae.joinPath(E, `pr-${y.number}`),
            A = x.fsPath;
          let M;
          try {
            const D = Ae.joinPath(x, "summary.json"),
              L = await this._composerFileService.readFile({
                uri: D,
                composerData: void 0
              });
            L && (M = L.value.toString());
          } catch {}
          b.push(new ieo({
            number: y.number,
            url: y.url,
            title: y.title,
            description: y.descriptionRaw || y.description,
            folderPath: A,
            summaryJson: M
          }));
        }
        return new teo({
          visibleFiles: p,
          recentlyViewedFiles: g,
          currentlyViewedPrs: b
        });
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        Cj(n, i, r);
      }
    }
    async _gatherTerminalSelections(e, t) {
      var n = [];
      try {
        const s = g7(n, qv(e.withName("gatherTerminalSelections"))),
          o = t.terminalSelections ?? [],
          a = await Promise.all(o.map(async l => ({
            chunk: await this._selectedContextService.getCodeChunksFromCodeSelection(l),
            selection: l
          })));
        return await Promise.all(a.filter(l => l.chunk !== void 0).filter(l => l.chunk.intent === g8.TERMINAL_SELECTION).map(async l => {
          const u = Ae.revive(l.selection.uri);
          let h;
          u.scheme === ft.vscodeTerminal && (h = await this._terminalService.getTerminalFilePathFromResource(u));
          let p = Math.min(l.selection.range.selectionStartLineNumber, l.selection.range.positionLineNumber),
            g = Math.max(l.selection.range.selectionStartLineNumber, l.selection.range.positionLineNumber);
          const f = l.selection.range.selectionStartColumn ?? 1,
            v = l.selection.range.positionColumn ?? 1;
          return h && (p = p + bHe, g = g + bHe), new GJs({
            content: l.chunk.lines.join(`
`),
            title: "Terminal",
            path: h,
            range: new G1e({
              start: new q$({
                line: p,
                column: f
              }),
              end: new q$({
                line: g,
                column: v
              })
            })
          });
        }));
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        Cj(n, i, r);
      }
    }
    async _getFileLineCount(e) {
      const t = this._modelService.getModel(e);
      if (t) return t.getLineCount();
      try {
        if ((await this._composerFileService.stat({
          uri: e,
          composerData: void 0
        })).size > r$S) return -1;
      } catch {
        return -1;
      }
      const i = (await this._composerFileService.readFile({
        uri: e,
        composerData: void 0
      })).value.toString();
      return i ? i.split(`
`).length : 0;
    }
    async _gatherImageSelections(e, t, n) {
      var i = [];
      try {
        const a = g7(i, qv(e.withName("gatherImageSelections"))).ctx,
          c = t.selectedImages ?? [],
          l = new AN(this._storageService, n);
        return (await Promise.all(c.map(async h => {
          try {
            const p = await z6n(h, () => {}, v => this._composerFileService.readFile({
                uri: v,
                composerData: void 0
              })),
              g = new Uint8Array(p.data),
              f = await Poe(g);
            return await l.setBlob(a, f, g), new Pwt({
              dataOrBlobId: {
                case: "blobIdWithData",
                value: new $Js({
                  blobId: f,
                  data: g
                })
              },
              uuid: h.uuid,
              path: h.path,
              dimension: p.dimension,
              mimeType: REh(p.data)
            });
          } catch (p) {
            this._composerLogService.error("[composer] Failed to process selected image for agent:", h.path, p), this._notificationService.error(`Couldn't process image: ${h.path}. Continuing without it.`);
            return;
          }
        }))).filter(h => h !== void 0);
      } catch (o) {
        var r = o,
          s = !0;
      } finally {
        Cj(i, r, s);
      }
    }
    _gatherDocumentSelections(e) {
      return (e.selectedDocuments ?? []).map(n => new xGt({
        uuid: n.uuid,
        filename: n.filename,
        mimeType: n.mimeType,
        path: n.path
      }));
    }
    _gatherVideoSelections(e) {
      return (e.selectedVideos ?? []).map(n => new JNn({
        uuid: n.uuid,
        path: n.path,
        mimeType: n.mimeType,
        filename: n.filename
      }));
    }
    _gatherExternalLinks(e) {
      return (e.externalLinks ?? []).map(n => new CGi({
        url: n.url,
        uuid: n.uuid,
        pdfContent: n.pdfContent,
        isPdf: n.isPdf,
        filename: n.filename
      }));
    }
    _gatherBrowserSelections(e) {
      return (e.browserSelections ?? []).map(n => new ZJs({
        browserId: n.browserId,
        url: n.url,
        pageTitle: n.pageTitle
      }));
    }
    _isEligibleForRecentAgentsContext(e, t) {
      return e.composerId === t || e.subagentInfo !== void 0 || e.isEphemeral === !0 || e.isDraft === !0 ? !1 : e.lastUpdatedAt !== void 0 && e.lastUpdatedAt > e.createdAt;
    }
    _extractRecentAgentOverviewFromTranscriptContent(e) {
      const t = e.split(/\r?\n/u, 1)[0]?.trim();
      if (t) try {
        const n = a$S.safeParse(JSON.parse(t));
        return n.success && n.data.metadata.overview.trim() || void 0;
      } catch {
        return;
      }
    }
    async _resolveTranscriptInfoForRecentAgent(e, t) {
      const n = r$e({
          transcriptsDir: e,
          conversationId: t,
          preferJsonl: !0
        }),
        i = await XE_(this._fileService, n, i$S);
      if (!i) return;
      const r = this._remoteAgentService.getConnection() !== null;
      return {
        transcriptPath: aR(i.uri, !0, r),
        overview: this._extractRecentAgentOverviewFromTranscriptContent(i.content)
      };
    }
    async _gatherRecentAgentsContext(e, t) {
      var n = [];
      try {
        const s = g7(n, qv(e.withName("gatherRecentAgentsContext"))),
          o = this._workspaceContextService.getWorkspace(),
          a = await o$e(o, this._pathService),
          c = this._composerDataService.allComposersData.allComposers.filter(h => this._isEligibleForRecentAgentsContext(h, t)).sort((h, p) => (p.lastUpdatedAt ?? p.createdAt) - (h.lastUpdatedAt ?? h.createdAt));
        if (c.length === 0) return;
        const l = c.slice(0, n$S),
          u = (await Promise.all(l.map(async h => {
            const p = await this._resolveTranscriptInfoForRecentAgent(a, h.composerId);
            if (p) return new KJs({
              name: this._composerDataService.getComposerTitle(h.composerId),
              path: p.transcriptPath,
              overview: p.overview
            });
          }))).filter(h => h !== void 0);
        return u.length === 0 ? void 0 : new YJs({
          recentAgents: u
        });
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        Cj(n, i, r);
      }
    }
    _includeCloudOnlyGlobalCommandsForComposer(e) {
      const t = this._composerDataService.getHandleIfLoaded(e)?.data;
      return J7S(t);
    }
    _getSlashSubjectWorkspaceFolders(e) {
      const t = this._workspaceContextService.getWorkspace(),
        n = e ?? fS(t),
        i = this._workspaceMetadataService.getMetadata(n),
        r = this._remoteAgentService.getConnection() !== null,
        s = i?.paths.map(h => h.uri) ?? [],
        o = t.folders.map(h => h.uri),
        a = e === void 0 || e.id === t.id;
      let c;
      a ? o.length > 0 ? c = o : s.length > 0 ? c = s : hp(n) ? c = [n.uri] : c = [] : hp(e) ? c = [e.uri] : c = s;
      const l = i?.trackedGitRepos ?? [],
        u = this._analyticsService.gitTelemetryAllowedInAnalytics();
      return c.map(h => {
        const p = Qte(aR(h, !0, r)),
          g = this._fileService.hasCapability(h, 1024);
        return {
          path: p,
          pathCaseSensitive: g,
          repoScopeId: u ? Ftr({
            folderPath: p,
            pathCaseSensitive: g,
            trackedRepos: l
          }) : void 0
        };
      });
    }
    async _gatherCursorCommands(e, t, n, i) {
      var r = [];
      try {
        const a = g7(r, qv(e.withName("gatherCursorCommands"))),
          c = t.cursorCommands ?? [],
          l = await Promise.all(c.map(async y => {
            try {
              let w;
              n && y.uuid && !y.parameters && (w = C7S(n, y.uuid, y.filename, c));
              const E = y.parameters?.pluginCapability;
              if (E !== void 0) {
                const A = y.filename.replace(/\.(mcp|cursor-command|md|txt)$/i, "");
                return new wLe({
                  name: A,
                  content: y.content ?? "",
                  fullPath: this._cursorCommandsService.getCommandSourceUri(y.filename)?.fsPath,
                  pluginCapability: E
                });
              }
              const x = await this._cursorCommandsService.getCommand(y.filename);
              if (x) {
                const A = y.filename.replace(/\.(mcp|cursor-command|md)$/i, ""),
                  M = this._cursorCommandsService.getCommandSourceUri(y.filename)?.fsPath;
                if (w) {
                  const {
                    result: D,
                    hadPlaceholders: L
                  } = yva(x.content, w);
                  L ? x.content = D : w.raw && (x.content = `${x.content}

${w.raw}`);
                }
                return new wLe({
                  name: A,
                  content: x.content,
                  fullPath: M
                });
              }
              if (y.content) {
                const A = y.filename.replace(/\.(mcp|cursor-command|md|txt)$/i, "");
                return new wLe({
                  name: A,
                  content: y.content,
                  fullPath: this._cursorCommandsService.getCommandSourceUri(y.filename)?.fsPath
                });
              }
              if (y.filename.toLowerCase().endsWith(".mcp")) try {
                const A = y.filename.split("/"),
                  M = A[A.length - 1].replace(/\.mcp$/i, ""),
                  D = await this._mcpService.getPrompt(M, y.parameters);
                let L;
                Array.isArray(D.messages) ? (L = D.messages.map(H => H && typeof H == "object" && H !== null && "content" in H && H.content && typeof H.content == "object" && "text" in H.content ? H.content.text : "").filter(H => H.length > 0).join(`
`), L.trim().length === 0 && (L = JSON.stringify(D, null, 2))) : L = JSON.stringify(D, null, 2);
                const O = y.filename.replace(/\.(mcp|cursor-command|md)$/i, "");
                return new wLe({
                  name: O,
                  content: L
                });
              } catch (A) {
                this._composerLogService.warn(`[composer] Failed to load MCP prompt ${y.filename}:`, A);
                return;
              }
              this._composerLogService.warn(`[composer] Command file not found: ${y.filename}`);
              return;
            } catch (w) {
              this._composerLogService.warn(`[composer] Failed to resolve cursor command ${y.filename}:`, w);
              return;
            }
          })),
          u = [];
        for (let y = 0; y < l.length; y++) {
          const w = l[y];
          w && u.push({
            filename: c[y].filename,
            command: w,
            submissionMethod: "attachment",
            slashSubject: c[y].slashSubject
          });
        }
        if (n) {
          const y = new Set(u.map(O => fSm(O.filename).toLowerCase())),
            w = this._includeCloudOnlyGlobalCommandsForComposer(i),
            E = this._composerDataService.getHandleIfLoaded(i)?.data,
            x = e$S(E);
          let A;
          const M = async () => {
              if (A !== void 0) return A;
              const O = new Map();
              A = O;
              let F;
              try {
                F = await this._cursorRulesService.getAllRules(void 0, {
                  awaitTeamRules: !1
                });
              } catch (B) {
                return this._composerLogService.warn("[composerAgentService] Failed to load rules for managed skill lookup:", B), O;
              }
              const H = this._getSlashSubjectWorkspaceFolders(E?.workspaceIdentifier);
              for (const B of F) {
                const G = Qte(B.fullPath);
                if (!G.endsWith("/SKILL.md") || !epe(G) || B.plugin !== void 0 || B.pluginId !== void 0 || bzt(G, H) !== void 0 || !Btr(B, x)) continue;
                const j = G.split("/"),
                  q = j[j.length - 2];
                if (!q) continue;
                const z = q.toLowerCase();
                O.has(z) || O.set(z, {
                  rule: B,
                  skillId: q
                });
              }
              return O;
            },
            D = /(^|[\s])\/([A-Za-z0-9_-]+)(?=$|[\s])/g;
          let L;
          for (; (L = D.exec(n)) !== null;) {
            const O = L[2];
            if (!O || y.has(O.toLowerCase())) continue;
            y.add(O.toLowerCase());
            let F = !1,
              H = !1;
            const B = [`${O}.md`, `${O}.mcp`, `${O}.cursor-command`, `${O}.txt`, O];
            for (const G of B) {
              let j;
              try {
                j = await this._cursorCommandsService.getCommand(G);
              } catch (q) {
                this._composerLogService.warn(`[composerAgentService] Failed to load cursor command candidate ${G}:`, q);
                continue;
              }
              if (j) try {
                const q = j.filename,
                  z = this._cursorCommandsService.getCommandMetadata(q);
                if (!t$S(z, w)) {
                  H = !0;
                  continue;
                }
                const Z = q.replace(/\.(mcp|cursor-command|md|txt)$/i, ""),
                  X = L.index + L[0].indexOf("/"),
                  K = _Sm(n, X, O);
                let Q = j.content;
                if (K) {
                  const {
                    result: te,
                    hadPlaceholders: ee
                  } = yva(Q, K);
                  ee ? Q = te : K.raw && (Q = `${Q}

${K.raw}`);
                }
                u.push({
                  filename: q,
                  command: new wLe({
                    name: Z,
                    content: Q,
                    fullPath: this._cursorCommandsService.getCommandSourceUri(q)?.fsPath
                  }),
                  submissionMethod: "raw_text"
                }), F = !0;
                break;
              } catch (q) {
                H = !0, this._composerLogService.warn(`[composerAgentService] Failed to resolve raw slash command /${O} (file: ${G}):`, q);
                break;
              }
            }
            if (!(F || H)) try {
              const G = (await M()).get(O.toLowerCase());
              if (!G) continue;
              const {
                rule: j,
                skillId: q
              } = G;
              if ((t.cursorRules ?? []).some(X => X.filename === j.filename)) continue;
              const z = L.index + L[0].indexOf("/"),
                Y = _Sm(n, z, O);
              let Z = Tva(j.body);
              if (Z.trim() === "") {
                let X;
                try {
                  X = (await this._composerFileService.readFile({
                    uri: Ae.file(j.fullPath),
                    composerData: void 0
                  })).value.toString();
                } catch {
                  X = void 0;
                }
                if (Z = X === void 0 ? "" : Tva(X), Z.trim() === "") {
                  this._composerLogService.warn(`[composerAgentService] Managed skill /${O} resolved with an empty body and no readable file at ${j.fullPath}; skipping the skill attach.`);
                  continue;
                }
              }
              if (Y) {
                const {
                  result: X,
                  hadPlaceholders: K
                } = yva(Z, Y);
                K ? Z = X : Y.raw && (Z = `${Z}

${Y.raw}`);
              }
              u.push({
                filename: j.filename,
                command: new wLe({
                  name: q,
                  content: Z,
                  fullPath: j.fullPath
                }),
                submissionMethod: "raw_text",
                slashSubject: Vtt(Jpo({
                  skillId: j.filename,
                  skillSource: "builtin"
                }))
              });
            } catch (G) {
              this._composerLogService.warn(`[composerAgentService] Failed to resolve raw slash managed skill /${O}:`, G);
            }
          }
        }
        u.length > 0 && this._trackCursorCommandsSubmitted(u, i, n);
        const h = this._composerDataService.getHandleIfLoaded(i),
          p = h ? this._composerDataService.getComposerData(h) : void 0,
          g = this._workspaceContextService.getWorkspace(),
          f = this._remoteAgentService.getConnection() !== null,
          v = this._analyticsService.gitTelemetryAllowedInAnalytics() ? R0_({
            folders: g.folders.map(y => ({
              path: Qte(aR(y.uri, !0, f)),
              pathCaseSensitive: this._fileService.hasCapability(y.uri, 1024)
            })),
            trackedRepos: this._workspaceMetadataService.getMetadata(p?.workspaceIdentifier ?? fS(g))?.trackedGitRepos ?? []
          }) : void 0,
          b = u.flatMap(({
            filename: y,
            command: w,
            slashSubject: E,
            submissionMethod: x
          }) => {
            const A = E ?? Vtt(Q7S({
              metadata: this._cursorCommandsService.getCommandMetadata(y),
              commandName: w.name,
              repoScopeId: v
            }));
            return A === void 0 ? [] : [{
              subject: A,
              submissionMethod: x
            }];
          });
        return {
          selected: u.map(y => y.command),
          submittedSlashSubjects: b
        };
      } catch (a) {
        var s = a,
          o = !0;
      } finally {
        Cj(r, s, o);
      }
    }
    async _trackCursorCommandsSubmitted(e, t, n) {
      try {
        const i = await this._cursorCommandsService.getCommands(),
          r = this._composerDataService.getHandleIfLoaded(t),
          s = r ? this._composerDataService.getComposerData(r) : void 0;
        if (!s) {
          for (const {
            filename: p,
            command: g
          } of e) {
            const f = this._cursorCommandsService.getCommandMetadata(p),
              v = Eva(f);
            this._analyticsService.trackEvent("cursor_command.submitted", {
              commandName: g.name,
              totalCommandCount: i.length,
              composerId: "unknown",
              modelName: "unknown",
              isFirstMessage: !0,
              mode: "unknown",
              promptLength: n.length,
              commandsInSubmission: e.length,
              origin: v,
              plugin: f?.pluginName,
              marketplace: f?.marketplace,
              pluginId: f?.pluginId,
              marketplaceId: f?.marketplaceId
            });
          }
          return;
        }
        const o = this._composerModesService.getComposerUnifiedMode(t),
          c = this._composerModesService.getMode(o)?.name ?? o,
          l = (s.fullConversationHeadersOnly?.length ?? 0) < 2,
          u = s.modelConfig?.modelName,
          h = u && u !== "" ? u : this._modelConfigService.getModelConfig("composer").modelName ?? "unknown";
        for (const {
          filename: p,
          command: g
        } of e) {
          const f = n.length - g.content.length,
            v = this._cursorCommandsService.getCommandMetadata(p),
            b = Eva(v);
          this._analyticsService.trackEvent("cursor_command.submitted", {
            commandName: g.name,
            totalCommandCount: i.length,
            composerId: t,
            modelName: h,
            isFirstMessage: l,
            mode: c,
            promptLength: f,
            commandsInSubmission: e.length,
            invocationID: s?.latestChatGenerationUUID,
            origin: b,
            plugin: v?.pluginName,
            marketplace: v?.marketplace,
            pluginId: v?.pluginId,
            marketplaceId: v?.marketplaceId
          });
        }
        if (o === "chat") {
          const g = s?.context?.cursorCommands?.map(f => f.filename) ?? [];
          this._analyticsService.trackEvent("ask_mode.submit", {
            composerId: t,
            invocationID: s?.latestChatGenerationUUID,
            context: "cursor_command",
            commandNames: g.length > 0 ? g : void 0,
            promptLength: s?.text?.length ?? 0,
            model: h
          });
        }
      } catch (i) {
        this._composerLogService.warn("[composer] Failed to track cursor command submission:", i);
      }
    }
    async gatherCursorRuleSelections(e, t) {
      return (await this._gatherCursorRules(e, {
        ...zS(),
        cursorRules: t.map(i => ({
          filename: i
        }))
      })).selected;
    }
    async _gatherCursorRules(e, t, n) {
      var i = [];
      try {
        const o = g7(i, qv(e.withName("gatherCursorRules"))),
          a = t.cursorRules ?? [],
          c = this._getSlashSubjectWorkspaceFolders(n),
          l = this._remoteAgentService.getConnection() !== null,
          h = (await Promise.all(a.map(async p => {
            const g = this._cursorRulesService.getRuleUriByFilename(p.filename);
            if (!g) {
              this._composerLogService.warn(`[composer] Cursor rule URI not found: ${p.filename}`);
              return;
            }
            try {
              const v = (await this._composerFileService.readFile({
                  uri: g,
                  composerData: void 0
                })).value.toString(),
                b = Tva(v),
                y = this._cursorRulesService.getRule(p.filename) ?? this._cursorRulesService.getAllRulesCached().find(B => B.filename === p.filename),
                w = new jJs({
                  rule: new yte({
                    fullPath: g.fsPath,
                    content: b,
                    type: new rtt({
                      type: {
                        case: "manuallyAttached",
                        value: new _Qs()
                      }
                    }),
                    plugin: y?.plugin,
                    marketplace: y?.marketplace,
                    pluginId: y?.pluginId,
                    marketplaceId: y?.marketplaceId,
                    environments: [],
                    disabledEnvironments: []
                  })
                }),
                E = Qte(aR(g, !0, l));
              if (!(E.endsWith("/SKILL.md") && (bit(E) || epe(E) || y?.plugin !== void 0))) return {
                selected: w
              };
              if (p.slashSubject !== void 0) return {
                selected: w,
                submittedSlashSubject: {
                  subject: p.slashSubject,
                  submissionMethod: "attachment"
                }
              };
              const A = bzt(E, c),
                M = y?.plugin !== void 0 || y?.pluginId !== void 0,
                D = A !== void 0,
                O = epe(E) && !M && !D ? "builtin" : M ? "plugin" : D ? "workspace" : "user",
                F = HSm(O === "workspace" ? A : void 0),
                H = Vtt(Jpo({
                  skillId: p.filename,
                  skillSource: O,
                  pluginId: y?.pluginId,
                  plugin: y?.plugin,
                  marketplaceId: y?.marketplaceId,
                  marketplace: y?.marketplace,
                  ...F
                }));
              return {
                selected: w,
                submittedSlashSubject: H === void 0 ? void 0 : {
                  subject: H,
                  submissionMethod: "attachment"
                }
              };
            } catch (f) {
              this._composerLogService.warn(`[composer] Failed to read cursor rule/skill file, skipping: ${p.filename}`, f);
              return;
            }
          }))).filter(p => p !== void 0);
        return {
          selected: h.map(p => p.selected),
          submittedSlashSubjects: h.flatMap(p => p.submittedSlashSubject === void 0 ? [] : [p.submittedSlashSubject])
        };
      } catch (o) {
        var r = o,
          s = !0;
      } finally {
        Cj(i, r, s);
      }
    }
    _gatherGitPRDiffSelections(e) {
      return (e.gitPRDiffSelections ?? []).map(n => new zJs({
        prUrl: n.prUrl,
        filePath: n.filePath,
        startLine: n.startLine,
        endLine: n.endLine,
        diffContent: n.diffContent
      }));
    }
    async _gatherSubagentSelections(e, t) {
      const n = e.subagentSelections ?? [],
        i = n.some(a => a.slashSubject === void 0),
        r = i ? await this._subagentsService.getAllSubagents().catch(a => (this._structuredLogService.warn("composer", "Failed to resolve subagent slash subjects", {
          error: a instanceof Error ? a.name : "unknown"
        }), [])) : [],
        s = new Map();
      for (const a of r) s.has(a.name) || s.set(a.name, a);
      const o = i ? this._getSlashSubjectWorkspaceFolders(t) : [];
      return {
        selected: n.map(a => new XJs({
          name: a.name
        })),
        submittedSlashSubjects: n.flatMap(a => {
          if (a.slashSubject !== void 0) return [{
            subject: a.slashSubject,
            submissionMethod: "attachment"
          }];
          const c = s.get(a.name);
          if (c === void 0) return [];
          const l = Qte(c.fullPath),
            u = bzt(l, o),
            p = c.source === "plugin" || c.plugin !== void 0 || c.pluginId !== void 0 ? "plugin" : u !== void 0 ? "workspace" : c.source === "builtin" ? "builtin" : c.source,
            g = HSm(p === "workspace" ? u : void 0),
            f = Vtt(hYd({
              subagentName: c.name,
              subagentSource: p,
              pluginId: c.pluginId,
              plugin: c.plugin,
              marketplaceId: c.marketplaceId,
              marketplace: c.marketplace,
              ...g
            }));
          return f === void 0 ? [] : [{
            subject: f,
            submissionMethod: "attachment"
          }];
        })
      };
    }
    _trackSubmittedSlashSubjects(e, t) {
      const n = new Map();
      for (const o of t) {
        const a = o.subject.slashSubjectKey;
        !o.subject.syncEligible || a === void 0 || n.has(a) || n.set(a, o);
      }
      const i = this._analyticsService.gitTelemetryAllowedInAnalytics(),
        r = [...n.values()].filter(o => o.subject.repoScopeId === void 0 || i),
        s = this._composerDataService.getHandleIfLoaded(e)?.data;
      for (const [o, a] of r.entries()) this._analyticsService.trackEvent("slash_subject.submitted", {
        surface: this._environmentService.isGlass ? "glass" : "ide",
        composerId: e,
        conversationId: e,
        invocationID: s?.latestChatGenerationUUID,
        itemType: a.subject.kind,
        submissionMethod: a.submissionMethod,
        itemIndex: o,
        itemCount: r.length,
        slashSubjectKey: a.subject.slashSubjectKey,
        syncEligible: !0,
        ...(a.subject.repoScopeId !== void 0 ? {
          repoScopeId: a.subject.repoScopeId
        } : {})
      });
    }
    async _gatherGitDiff(e, t, n) {
      var i = [];
      try {
        if (!t.gitDiff) return;
        const o = g7(i, qv(e.withName("gatherGitDiff"))),
          c = this._workspaceContextService.getWorkspace().folders.map(l => l.uri.fsPath)[0];
        try {
          const l = await this._agentExecProviderService.spawn("git -c diff.autoRefreshIndex=false diff --no-color HEAD", {
            cwd: c
          });
          if (l.code !== 0) {
            this._composerLogService.warn("[composer] Failed to get git diff:", l.stderr);
            return;
          }
          const u = l.stdout;
          return u.trim() ? new VJs({
            content: u.slice(0, kEi),
            fullContentLengthCharCount: u.length
          }) : void 0;
        } catch (l) {
          this._composerLogService.error("[composer] Error gathering git diff:", l);
          return;
        }
      } catch (o) {
        var r = o,
          s = !0;
      } finally {
        Cj(i, r, s);
      }
    }
    async _gatherGitDiffFromBranchToMain(e, t, n) {
      var i = [];
      try {
        if (!t.gitDiffFromBranchToMain) return;
        const o = g7(i, qv(e.withName("gatherGitDiffFromBranchToMain"))),
          c = this._workspaceContextService.getWorkspace().folders.map(l => l.uri.fsPath)[0];
        try {
          const l = await this._agentExecProviderService.spawn("git symbolic-ref --short refs/remotes/origin/HEAD", {
              cwd: c
            }),
            u = l.code === 0 ? l.stdout.trim() : "",
            h = p7S(u || void 0);
          h.refusedSymbolicRef && this._composerLogService.warn("[composer] The default branch cannot be passed to git safely, so the diff compares against origin/main");
          const p = await this._agentExecProviderService.spawn(h.mergeBase, {
            cwd: c
          });
          if (p.code !== 0) {
            this._composerLogService.warn("[composer] Failed to get merge-base:", p.stderr);
            const b = await this._agentExecProviderService.spawn(h.diff, {
              cwd: c
            });
            if (b.code !== 0) {
              this._composerLogService.warn("[composer] Failed to get git diff:", b.stderr);
              return;
            }
            return new TGi({
              content: b.stdout.slice(0, kEi),
              fullContentLengthCharCount: b.stdout.length
            });
          }
          const g = p.stdout.trim(),
            f = m7S(g);
          if (f === void 0) {
            this._composerLogService.warn("[composer] git merge-base printed an invalid object name:", g);
            return;
          }
          const v = await this._agentExecProviderService.spawn(f, {
            cwd: c
          });
          if (v.code !== 0) {
            this._composerLogService.warn("[composer] Failed to get git diff:", v.stderr);
            return;
          }
          return new TGi({
            content: v.stdout.slice(0, kEi),
            fullContentLengthCharCount: v.stdout.length
          });
        } catch (l) {
          this._composerLogService.error("[composer] Error gathering git diff from branch to main:", l);
          return;
        }
      } catch (o) {
        var r = o,
          s = !0;
      } finally {
        Cj(i, r, s);
      }
    }
    async _gatherGitCommits(e, t, n) {
      var i = [];
      try {
        this._composerLogService.debug("[gatherCommit] contextObject", t);
        const o = t.selectedCommits;
        if (!o || o.length === 0) return this._composerLogService.debug("[gatherCommit] No commits to gather"), [];
        const a = g7(i, qv(e.withName("gatherGitCommits")));
        this._composerLogService.debug("[gatherCommit] Commits to gather", o);
        const l = this._workspaceContextService.getWorkspace().folders.map(h => h.uri.fsPath)[0];
        return (await Promise.all(o.map(async h => {
          try {
            this._composerLogService.debug("[gatherCommit] Gathering commit", h.sha);
            const p = g7S(h.sha);
            if (p === void 0) {
              this._composerLogService.warn("[composer] Skipping commit with an invalid sha:", h.sha);
              return;
            }
            const g = await this._agentExecProviderService.spawn(p.message, {
              cwd: l
            });
            if (g.code !== 0) {
              this._composerLogService.warn(`[composer] Failed to get commit message for ${h.sha}:`, g.stderr);
              return;
            }
            const v = g.stdout.trim().split(`
`),
              b = v[0],
              y = v.slice(1).join(`
`).trim() || void 0,
              w = await this._agentExecProviderService.spawn(p.show, {
                cwd: l
              });
            if (w.code !== 0) {
              this._composerLogService.warn(`[composer] Failed to get commit diff for ${h.sha}:`, w.stderr);
              return;
            }
            return this._composerLogService.debug("[gatherCommit] Commit diff found"), new qJs({
              sha: h.sha,
              message: b,
              description: y,
              diff: w.stdout
            });
          } catch (p) {
            this._composerLogService.error(`[composer] Error gathering commit ${h.sha}:`, p);
            return;
          }
        }))).filter(h => h !== void 0);
      } catch (o) {
        var r = o,
          s = !0;
      } finally {
        Cj(i, r, s);
      }
    }