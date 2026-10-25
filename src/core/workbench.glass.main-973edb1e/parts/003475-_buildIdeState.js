async _buildIdeState(t, e) {
      var n = [];
      try {
        const s = CK(n, Oy(t.withName("buildIdeState"))),
          o = this._environmentService.isGlass ? await this._aiFileInfoService.getLastIdeEditorsStateGlass() : this._aiFileInfoService.getLastIdeEditorsState();
        if (!o) return;
        const a = await this._selectedContextService.getCurrentFileLocationData(),
          l = BFe(s.ctx),
          c = async (y, S) => {
            const k = this._ideStateFileCache.get(y.relativePath),
              w = k ?? this._processFileForCache(y.relativePath, l);
            return k || this._ideStateFileCache.set(y.relativePath, w), Xd(w, kRb, () => {
              this._ideStateFileCache.get(y.relativePath) === w && this._ideStateFileCache.delete(y.relativePath), this._structuredLogService.warn("composer", VsI, {
                timeout_ms: String(kRb),
                file_kind: S,
                walk_was_cached: String(k !== void 0),
                ...(l ? {
                  trace_id: l.traceId,
                  span_id: l.spanId
                } : {})
              });
            });
          },
          [u, d] = await Promise.all([Promise.allSettled(o.visibleFiles.map(y => c(y, "visible"))), Promise.allSettled(o.recentlyViewedFiles.map(y => c(y, "recent")))]),
          h = u.filter(y => y.status === "fulfilled").map(y => y.value).filter(y => y !== void 0),
          p = d.filter(y => y.status === "fulfilled").map(y => y.value).filter(y => y !== void 0);
        if (a?.relativeWorkspacePath) {
          const y = a.relativeWorkspacePath,
            S = h.findIndex(k => k.relativePath === y);
          if (S !== -1) {
            const k = h[S];
            h[S] = new Qgn({
              ...k,
              cursorPosition: new E$o({
                line: a.lineNumber,
                text: a.text
              })
            });
          }
        }
        const f = this._composerDataService.getHandleIfLoaded(e),
          g = f ? this._composerDataService.getComposerData(f) : void 0;
        if (g?.gitWorktree?.worktreePath) {
          const y = this._workspaceContextService.getWorkspace(),
            S = y.folders.length > 0 && y.folders[0].uri.scheme !== "file",
            k = w => {
              if (!w.relativePath) return w;
              try {
                const T = this._workspaceContextService.resolveRelativePath(w.relativePath);
                if (!T) return w;
                const I = this._workspaceContextService.asRelativePath(T);
                if (I === T.fsPath || I === T.path) return w;
                const A = r2n(w.relativePath, this._workspaceContextService, g);
                if (!A) return w;
                const P = iR(A, !0, S);
                return new Qgn({
                  ...w,
                  path: P ?? w.path
                });
              } catch {
                return w;
              }
            };
          h.splice(0, h.length, ...h.map(k)), p.splice(0, p.length, ...p.map(k));
        }
        const _ = [],
          b = this._reviewChangesService.getSelectedPr();
        if (b && b.number !== void 0 && b.url) {
          const y = this._workspaceContextService.getWorkspace(),
            S = await LIf(y, this._pathService),
            k = st.joinPath(S, `pr-${b.number}`),
            w = k.fsPath;
          let T;
          try {
            const I = st.joinPath(k, "summary.json"),
              A = await this._composerFileService.readFile({
                uri: I,
                composerData: void 0
              });
            A && (T = A.value.toString());
          } catch {}
          _.push(new I$o({
            number: b.number,
            url: b.url,
            title: b.title,
            description: b.descriptionRaw || b.description,
            folderPath: w,
            summaryJson: T
          }));
        }
        return new T$o({
          visibleFiles: h,
          recentlyViewedFiles: p,
          currentlyViewedPrs: _
        });
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        Wee(n, i, r);
      }
    }
    async _gatherTerminalSelections(t, e) {
      var n = [];
      try {
        const s = CK(n, Oy(t.withName("gatherTerminalSelections"))),
          o = e.terminalSelections ?? [],
          a = await Promise.all(o.map(async c => ({
            chunk: await this._selectedContextService.getCodeChunksFromCodeSelection(c),
            selection: c
          })));
        return await Promise.all(a.filter(c => c.chunk !== void 0).filter(c => c.chunk.intent === vz.TERMINAL_SELECTION).map(async c => {
          const u = st.revive(c.selection.uri);
          let d;
          u.scheme === Mt.vscodeTerminal && (d = await this._terminalService.getTerminalFilePathFromResource(u));
          let h = Math.min(c.selection.range.selectionStartLineNumber, c.selection.range.positionLineNumber),
            p = Math.max(c.selection.range.selectionStartLineNumber, c.selection.range.positionLineNumber);
          const f = c.selection.range.selectionStartColumn ?? 1,
            g = c.selection.range.positionColumn ?? 1;
          return d && (h = h + P9e, p = p + P9e), new h$o({
            content: c.chunk.lines.join(`
`),
            title: "Terminal",
            path: d,
            range: new i6e({
              start: new kY({
                line: h,
                column: f
              }),
              end: new kY({
                line: p,
                column: g
              })
            })
          });
        }));
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        Wee(n, i, r);
      }
    }
    async _getFileLineCount(t) {
      const e = this._modelService.getModel(t);
      if (e) return e.getLineCount();
      try {
        if ((await this._composerFileService.stat({
          uri: t,
          composerData: void 0
        })).size > NsI) return -1;
      } catch {
        return -1;
      }
      const i = (await this._composerFileService.readFile({
        uri: t,
        composerData: void 0
      })).value.toString();
      return i ? i.split(`
`).length : 0;
    }
    async _gatherImageSelections(t, e, n) {
      var i = [];
      try {
        const a = CK(i, Oy(t.withName("gatherImageSelections"))).ctx,
          l = e.selectedImages ?? [],
          c = new UD(this._storageService, n);
        return (await Promise.all(l.map(async d => {
          try {
            const h = await FRi(d, () => {}, g => this._composerFileService.readFile({
                uri: g,
                composerData: void 0
              })),
              p = new Uint8Array(h.data),
              f = await Spe(p);
            return await c.setBlob(a, f, p), new jBt({
              dataOrBlobId: {
                case: "blobIdWithData",
                value: new c$o({
                  blobId: f,
                  data: p
                })
              },
              uuid: d.uuid,
              path: d.path,
              dimension: h.dimension,
              mimeType: bSf(h.data)
            });
          } catch (h) {
            this._composerLogService.error("[composer] Failed to process selected image for agent:", d.path, h), this._notificationService.error(`Couldn't process image: ${d.path}. Continuing without it.`);
            return;
          }
        }))).filter(d => d !== void 0);
      } catch (o) {
        var r = o,
          s = !0;
      } finally {
        Wee(i, r, s);
      }
    }
    _gatherDocumentSelections(t) {
      return (t.selectedDocuments ?? []).map(n => new Xgn({
        uuid: n.uuid,
        filename: n.filename,
        mimeType: n.mimeType,
        path: n.path
      }));
    }
    _gatherVideoSelections(t) {
      return (t.selectedVideos ?? []).map(n => new Ksi({
        uuid: n.uuid,
        path: n.path,
        mimeType: n.mimeType,
        filename: n.filename
      }));
    }
    _gatherExternalLinks(t) {
      return (t.externalLinks ?? []).map(n => new CTr({
        url: n.url,
        uuid: n.uuid,
        pdfContent: n.pdfContent,
        isPdf: n.isPdf,
        filename: n.filename
      }));
    }
    _gatherBrowserSelections(t) {
      return (t.browserSelections ?? []).map(n => new y$o({
        browserId: n.browserId,
        url: n.url,
        pageTitle: n.pageTitle
      }));
    }
    _isEligibleForRecentAgentsContext(t, e) {
      return t.composerId === e || t.subagentInfo !== void 0 || t.isEphemeral === !0 || t.isDraft === !0 ? !1 : t.lastUpdatedAt !== void 0 && t.lastUpdatedAt > t.createdAt;
    }
    _extractRecentAgentOverviewFromTranscriptContent(t) {
      const e = t.split(/\r?\n/u, 1)[0]?.trim();
      if (e) try {
        const n = FsI.safeParse(JSON.parse(e));
        return n.success && n.data.metadata.overview.trim() || void 0;
      } catch {
        return;
      }
    }
    async _resolveTranscriptInfoForRecentAgent(t, e) {
      const n = olt({
          transcriptsDir: t,
          conversationId: e,
          preferJsonl: !0
        }),
        i = await TZk(this._fileService, n, DsI);
      if (!i) return;
      const r = this._remoteAgentService.getConnection() !== null;
      return {
        transcriptPath: iR(i.uri, !0, r),
        overview: this._extractRecentAgentOverviewFromTranscriptContent(i.content)
      };
    }
    async _gatherRecentAgentsContext(t, e) {
      var n = [];
      try {
        const s = CK(n, Oy(t.withName("gatherRecentAgentsContext"))),
          o = this._workspaceContextService.getWorkspace(),
          a = await Dze(o, this._pathService),
          l = this._composerDataService.allComposersData.allComposers.filter(d => this._isEligibleForRecentAgentsContext(d, e)).sort((d, h) => (h.lastUpdatedAt ?? h.createdAt) - (d.lastUpdatedAt ?? d.createdAt));
        if (l.length === 0) return;
        const c = l.slice(0, MsI),
          u = (await Promise.all(c.map(async d => {
            const h = await this._resolveTranscriptInfoForRecentAgent(a, d.composerId);
            if (h) return new v$o({
              name: this._composerDataService.getComposerTitle(d.composerId),
              path: h.transcriptPath,
              overview: h.overview
            });
          }))).filter(d => d !== void 0);
        return u.length === 0 ? void 0 : new _$o({
          recentAgents: u
        });
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        Wee(n, i, r);
      }
    }
    _includeCloudOnlyGlobalCommandsForComposer(t) {
      const e = this._composerDataService.getHandleIfLoaded(t)?.data;
      return AsI(e);
    }
    _getSlashSubjectWorkspaceFolders(t) {
      const e = this._workspaceContextService.getWorkspace(),
        n = t ?? _w(e),
        i = this._workspaceMetadataService.getMetadata(n),
        r = this._remoteAgentService.getConnection() !== null,
        s = i?.paths.map(d => d.uri) ?? [],
        o = e.folders.map(d => d.uri),
        a = t === void 0 || t.id === e.id;
      let l;
      a ? o.length > 0 ? l = o : s.length > 0 ? l = s : Kl(n) ? l = [n.uri] : l = [] : Kl(t) ? l = [t.uri] : l = s;
      const c = i?.trackedGitRepos ?? [],
        u = this._analyticsService.gitTelemetryAllowedInAnalytics();
      return l.map(d => {
        const h = zpe(iR(d, !0, r)),
          p = this._fileService.hasCapability(d, 1024);
        return {
          path: h,
          pathCaseSensitive: p,
          repoScopeId: u ? _cs({
            folderPath: h,
            pathCaseSensitive: p,
            trackedRepos: c
          }) : void 0
        };
      });
    }
    async _gatherCursorCommands(t, e, n, i) {
      var r = [];
      try {
        const a = CK(r, Oy(t.withName("gatherCursorCommands"))),
          l = e.cursorCommands ?? [],
          c = await Promise.all(l.map(async b => {
            try {
              let y;
              n && b.uuid && !b.parameters && (y = tsI(n, b.uuid, b.filename, l));
              const S = b.parameters?.pluginCapability;
              if (S !== void 0) {
                const w = b.filename.replace(/\.(mcp|cursor-command|md|txt)$/i, "");
                return new V$e({
                  name: w,
                  content: b.content ?? "",
                  fullPath: this._cursorCommandsService.getCommandSourceUri(b.filename)?.fsPath,
                  pluginCapability: S
                });
              }
              const k = await this._cursorCommandsService.getCommand(b.filename);
              if (k) {
                const w = b.filename.replace(/\.(mcp|cursor-command|md)$/i, ""),
                  T = this._cursorCommandsService.getCommandSourceUri(b.filename)?.fsPath;
                if (y) {
                  const {
                    result: I,
                    hadPlaceholders: A
                  } = UGc(k.content, y);
                  A ? k.content = I : y.raw && (k.content = `${k.content}

${y.raw}`);
                }
                return new V$e({
                  name: w,
                  content: k.content,
                  fullPath: T
                });
              }
              if (b.content) {
                const w = b.filename.replace(/\.(mcp|cursor-command|md|txt)$/i, "");
                return new V$e({
                  name: w,
                  content: b.content,
                  fullPath: this._cursorCommandsService.getCommandSourceUri(b.filename)?.fsPath
                });
              }
              if (b.filename.toLowerCase().endsWith(".mcp")) try {
                const w = b.filename.split("/"),
                  T = w[w.length - 1].replace(/\.mcp$/i, ""),
                  I = await this._mcpService.getPrompt(T, b.parameters);
                let A;
                Array.isArray(I.messages) ? (A = I.messages.map(N => N && typeof N == "object" && N !== null && "content" in N && N.content && typeof N.content == "object" && "text" in N.content ? N.content.text : "").filter(N => N.length > 0).join(`
`), A.trim().length === 0 && (A = JSON.stringify(I, null, 2))) : A = JSON.stringify(I, null, 2);
                const P = b.filename.replace(/\.(mcp|cursor-command|md)$/i, "");
                return new V$e({
                  name: P,
                  content: A
                });
              } catch (w) {
                this._composerLogService.warn(`[composer] Failed to load MCP prompt ${b.filename}:`, w);
                return;
              }
              this._composerLogService.warn(`[composer] Command file not found: ${b.filename}`);
              return;
            } catch (y) {
              this._composerLogService.warn(`[composer] Failed to resolve cursor command ${b.filename}:`, y);
              return;
            }
          })),
          u = [];
        for (let b = 0; b < c.length; b++) {
          const y = c[b];
          y && u.push({
            filename: l[b].filename,
            command: y,
            submissionMethod: "attachment",
            slashSubject: l[b].slashSubject
          });
        }
        if (n) {
          const b = new Set(u.map(P => KAb(P.filename).toLowerCase())),
            y = this._includeCloudOnlyGlobalCommandsForComposer(i),
            S = this._composerDataService.getHandleIfLoaded(i)?.data,
            k = RsI(S);
          let w;
          const T = async () => {
              if (w !== void 0) return w;
              const P = new Map();
              w = P;
              let M;
              try {
                M = await this._cursorRulesService.getAllRules(void 0, {
                  awaitTeamRules: !1
                });
              } catch (O) {
                return this._composerLogService.warn("[composerAgentService] Failed to load rules for managed skill lookup:", O), P;
              }
              const N = this._getSlashSubjectWorkspaceFolders(S?.workspaceIdentifier);
              for (const O of M) {
                const U = zpe(O.fullPath);
                if (!U.endsWith("/SKILL.md") || !$be(U) || O.plugin !== void 0 || O.pluginId !== void 0 || yRn(U, N) !== void 0 || !bcs(O, k)) continue;
                const j = U.split("/"),
                  $ = j[j.length - 2];
                if (!$) continue;
                const H = $.toLowerCase();
                P.has(H) || P.set(H, {
                  rule: O,
                  skillId: $
                });
              }
              return P;
            },
            I = /(^|[\s])\/([A-Za-z0-9_-]+)(?=$|[\s])/g;
          let A;
          for (; (A = I.exec(n)) !== null;) {
            const P = A[2];
            if (!P || b.has(P.toLowerCase())) continue;
            b.add(P.toLowerCase());
            let M = !1,
              N = !1;
            const O = [`${P}.md`, `${P}.mcp`, `${P}.cursor-command`, `${P}.txt`, P];
            for (const U of O) {
              let j;
              try {
                j = await this._cursorCommandsService.getCommand(U);
              } catch ($) {
                this._composerLogService.warn(`[composerAgentService] Failed to load cursor command candidate ${U}:`, $);
                continue;
              }
              if (j) try {
                const $ = j.filename,
                  H = this._cursorCommandsService.getCommandMetadata($);
                if (!PsI(H, y)) {
                  N = !0;
                  continue;
                }
                const z = $.replace(/\.(mcp|cursor-command|md|txt)$/i, ""),
                  K = A.index + A[0].indexOf("/"),
                  G = XAb(n, K, P);
                let Y = j.content;
                if (G) {
                  const {
                    result: Q,
                    hadPlaceholders: X
                  } = UGc(Y, G);
                  X ? Y = Q : G.raw && (Y = `${Y}

${G.raw}`);
                }
                u.push({
                  filename: $,
                  command: new V$e({
                    name: z,
                    content: Y,
                    fullPath: this._cursorCommandsService.getCommandSourceUri($)?.fsPath
                  }),
                  submissionMethod: "raw_text"
                }), M = !0;
                break;
              } catch ($) {
                N = !0, this._composerLogService.warn(`[composerAgentService] Failed to resolve raw slash command /${P} (file: ${U}):`, $);
                break;
              }
            }
            if (!(M || N)) try {
              const U = (await T()).get(P.toLowerCase());
              if (!U) continue;
              const {
                rule: j,
                skillId: $
              } = U;
              if ((e.cursorRules ?? []).some(K => K.filename === j.filename)) continue;
              const H = A.index + A[0].indexOf("/"),
                W = XAb(n, H, P);
              let z = GGc(j.body);
              if (z.trim() === "") {
                let K;
                try {
                  K = (await this._composerFileService.readFile({
                    uri: st.file(j.fullPath),
                    composerData: void 0
                  })).value.toString();
                } catch {
                  K = void 0;
                }
                if (z = K === void 0 ? "" : GGc(K), z.trim() === "") {
                  this._composerLogService.warn(`[composerAgentService] Managed skill /${P} resolved with an empty body and no readable file at ${j.fullPath}; skipping the skill attach.`);
                  continue;
                }
              }
              if (W) {
                const {
                  result: K,
                  hadPlaceholders: G
                } = UGc(z, W);
                G ? z = K : W.raw && (z = `${z}

${W.raw}`);
              }
              u.push({
                filename: j.filename,
                command: new V$e({
                  name: $,
                  content: z,
                  fullPath: j.fullPath
                }),
                submissionMethod: "raw_text",
                slashSubject: iTt(dts({
                  skillId: j.filename,
                  skillSource: "builtin"
                }))
              });
            } catch (U) {
              this._composerLogService.warn(`[composerAgentService] Failed to resolve raw slash managed skill /${P}:`, U);
            }
          }
        }
        u.length > 0 && this._trackCursorCommandsSubmitted(u, i, n);
        const d = this._composerDataService.getHandleIfLoaded(i),
          h = d ? this._composerDataService.getComposerData(d) : void 0,
          p = this._workspaceContextService.getWorkspace(),
          f = this._remoteAgentService.getConnection() !== null,
          g = this._analyticsService.gitTelemetryAllowedInAnalytics() ? sYk({
            folders: p.folders.map(b => ({
              path: zpe(iR(b.uri, !0, f)),
              pathCaseSensitive: this._fileService.hasCapability(b.uri, 1024)
            })),
            trackedRepos: this._workspaceMetadataService.getMetadata(h?.workspaceIdentifier ?? _w(p))?.trackedGitRepos ?? []
          }) : void 0,
          _ = u.flatMap(({
            filename: b,
            command: y,
            slashSubject: S,
            submissionMethod: k
          }) => {
            const w = S ?? iTt(xsI({
              metadata: this._cursorCommandsService.getCommandMetadata(b),
              commandName: y.name,
              repoScopeId: g
            }));
            return w === void 0 ? [] : [{
              subject: w,
              submissionMethod: k
            }];
          });
        return {
          selected: u.map(b => b.command),
          submittedSlashSubjects: _
        };
      } catch (a) {
        var s = a,
          o = !0;
      } finally {
        Wee(r, s, o);
      }
    }
    async _trackCursorCommandsSubmitted(t, e, n) {
      try {
        const i = await this._cursorCommandsService.getCommands(),
          r = this._composerDataService.getHandleIfLoaded(e),
          s = r ? this._composerDataService.getComposerData(r) : void 0;
        if (!s) {
          for (const {
            filename: h,
            command: p
          } of t) {
            const f = this._cursorCommandsService.getCommandMetadata(h),
              g = qGc(f);
            this._analyticsService.trackEvent("cursor_command.submitted", {
              commandName: p.name,
              totalCommandCount: i.length,
              composerId: "unknown",
              modelName: "unknown",
              isFirstMessage: !0,
              mode: "unknown",
              promptLength: n.length,
              commandsInSubmission: t.length,
              origin: g,
              plugin: f?.pluginName,
              marketplace: f?.marketplace,
              pluginId: f?.pluginId,
              marketplaceId: f?.marketplaceId
            });
          }
          return;
        }
        const o = this._composerModesService.getComposerUnifiedMode(e),
          l = this._composerModesService.getMode(o)?.name ?? o,
          c = (s.fullConversationHeadersOnly?.length ?? 0) < 2,
          u = s.modelConfig?.modelName,
          d = u && u !== "" ? u : this._modelConfigService.getModelConfig("composer").modelName ?? "unknown";
        for (const {
          filename: h,
          command: p
        } of t) {
          const f = n.length - p.content.length,
            g = this._cursorCommandsService.getCommandMetadata(h),
            _ = qGc(g);
          this._analyticsService.trackEvent("cursor_command.submitted", {
            commandName: p.name,
            totalCommandCount: i.length,
            composerId: e,
            modelName: d,
            isFirstMessage: c,
            mode: l,
            promptLength: f,
            commandsInSubmission: t.length,
            invocationID: s?.latestChatGenerationUUID,
            origin: _,
            plugin: g?.pluginName,
            marketplace: g?.marketplace,
            pluginId: g?.pluginId,
            marketplaceId: g?.marketplaceId
          });
        }
        if (o === "chat") {
          const p = s?.context?.cursorCommands?.map(f => f.filename) ?? [];
          this._analyticsService.trackEvent("ask_mode.submit", {
            composerId: e,
            invocationID: s?.latestChatGenerationUUID,
            context: "cursor_command",
            commandNames: p.length > 0 ? p : void 0,
            promptLength: s?.text?.length ?? 0,
            model: d
          });
        }
      } catch (i) {
        this._composerLogService.warn("[composer] Failed to track cursor command submission:", i);
      }
    }
    async gatherCursorRuleSelections(t, e) {
      return (await this._gatherCursorRules(t, {
        ...Ly(),
        cursorRules: e.map(i => ({
          filename: i
        }))
      })).selected;
    }
    async _gatherCursorRules(t, e, n) {
      var i = [];
      try {
        const o = CK(i, Oy(t.withName("gatherCursorRules"))),
          a = e.cursorRules ?? [],
          l = this._getSlashSubjectWorkspaceFolders(n),
          c = this._remoteAgentService.getConnection() !== null,
          d = (await Promise.all(a.map(async h => {
            const p = this._cursorRulesService.getRuleUriByFilename(h.filename);
            if (!p) {
              this._composerLogService.warn(`[composer] Cursor rule URI not found: ${h.filename}`);
              return;
            }
            try {
              const g = (await this._composerFileService.readFile({
                  uri: p,
                  composerData: void 0
                })).value.toString(),
                _ = GGc(g),
                b = this._cursorRulesService.getRule(h.filename) ?? this._cursorRulesService.getAllRulesCached().find(O => O.filename === h.filename),
                y = new p$o({
                  rule: new Kde({
                    fullPath: p.fsPath,
                    content: _,
                    type: new tyt({
                      type: {
                        case: "manuallyAttached",
                        value: new qUo()
                      }
                    }),
                    plugin: b?.plugin,
                    marketplace: b?.marketplace,
                    pluginId: b?.pluginId,
                    marketplaceId: b?.marketplaceId,
                    environments: [],
                    disabledEnvironments: []
                  })
                }),
                S = zpe(iR(p, !0, c));
              if (!(S.endsWith("/SKILL.md") && (Qat(S) || $be(S) || b?.plugin !== void 0))) return {
                selected: y
              };
              if (h.slashSubject !== void 0) return {
                selected: y,
                submittedSlashSubject: {
                  subject: h.slashSubject,
                  submissionMethod: "attachment"
                }
              };
              const w = yRn(S, l),
                T = b?.plugin !== void 0 || b?.pluginId !== void 0,
                I = w !== void 0,
                P = $be(S) && !T && !I ? "builtin" : T ? "plugin" : I ? "workspace" : "user",
                M = yRb(P === "workspace" ? w : void 0),
                N = iTt(dts({
                  skillId: h.filename,
                  skillSource: P,
                  pluginId: b?.pluginId,
                  plugin: b?.plugin,
                  marketplaceId: b?.marketplaceId,
                  marketplace: b?.marketplace,
                  ...M
                }));
              return {
                selected: y,
                submittedSlashSubject: N === void 0 ? void 0 : {
                  subject: N,
                  submissionMethod: "attachment"
                }
              };
            } catch (f) {
              this._composerLogService.warn(`[composer] Failed to read cursor rule/skill file, skipping: ${h.filename}`, f);
              return;
            }
          }))).filter(h => h !== void 0);
        return {
          selected: d.map(h => h.selected),
          submittedSlashSubjects: d.flatMap(h => h.submittedSlashSubject === void 0 ? [] : [h.submittedSlashSubject])
        };
      } catch (o) {
        var r = o,
          s = !0;
      } finally {
        Wee(i, r, s);
      }
    }
    _gatherGitPRDiffSelections(t) {
      return (t.gitPRDiffSelections ?? []).map(n => new g$o({
        prUrl: n.prUrl,
        filePath: n.filePath,
        startLine: n.startLine,
        endLine: n.endLine,
        diffContent: n.diffContent
      }));
    }
    async _gatherSubagentSelections(t, e) {
      const n = t.subagentSelections ?? [],
        i = n.some(a => a.slashSubject === void 0),
        r = i ? await this._subagentsService.getAllSubagents().catch(a => (this._structuredLogService.warn("composer", "Failed to resolve subagent slash subjects", {
          error: a instanceof Error ? a.name : "unknown"
        }), [])) : [],
        s = new Map();
      for (const a of r) s.has(a.name) || s.set(a.name, a);
      const o = i ? this._getSlashSubjectWorkspaceFolders(e) : [];
      return {
        selected: n.map(a => new b$o({
          name: a.name
        })),
        submittedSlashSubjects: n.flatMap(a => {
          if (a.slashSubject !== void 0) return [{
            subject: a.slashSubject,
            submissionMethod: "attachment"
          }];
          const l = s.get(a.name);
          if (l === void 0) return [];
          const c = zpe(l.fullPath),
            u = yRn(c, o),
            h = l.source === "plugin" || l.plugin !== void 0 || l.pluginId !== void 0 ? "plugin" : u !== void 0 ? "workspace" : l.source === "builtin" ? "builtin" : l.source,
            p = yRb(h === "workspace" ? u : void 0),
            f = iTt(qqm({
              subagentName: l.name,
              subagentSource: h,
              pluginId: l.pluginId,
              plugin: l.plugin,
              marketplaceId: l.marketplaceId,
              marketplace: l.marketplace,
              ...p
            }));
          return f === void 0 ? [] : [{
            subject: f,
            submissionMethod: "attachment"
          }];
        })
      };
    }
    _trackSubmittedSlashSubjects(t, e) {
      const n = new Map();
      for (const o of e) {
        const a = o.subject.slashSubjectKey;
        !o.subject.syncEligible || a === void 0 || n.has(a) || n.set(a, o);
      }
      const i = this._analyticsService.gitTelemetryAllowedInAnalytics(),
        r = [...n.values()].filter(o => o.subject.repoScopeId === void 0 || i),
        s = this._composerDataService.getHandleIfLoaded(t)?.data;
      for (const [o, a] of r.entries()) this._analyticsService.trackEvent("slash_subject.submitted", {
        surface: this._environmentService.isGlass ? "glass" : "ide",
        composerId: t,
        conversationId: t,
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
    async _gatherGitDiff(t, e, n) {
      var i = [];
      try {
        if (!e.gitDiff) return;
        const o = CK(i, Oy(t.withName("gatherGitDiff"))),
          l = this._workspaceContextService.getWorkspace().folders.map(c => c.uri.fsPath)[0];
        try {
          const c = await this._agentExecProviderService.spawn("git -c diff.autoRefreshIndex=false diff --no-color HEAD", {
            cwd: l
          });
          if (c.code !== 0) {
            this._composerLogService.warn("[composer] Failed to get git diff:", c.stderr);
            return;
          }
          const u = c.stdout;
          return u.trim() ? new m$o({
            content: u.slice(0, z1r),
            fullContentLengthCharCount: u.length
          }) : void 0;
        } catch (c) {
          this._composerLogService.error("[composer] Error gathering git diff:", c);
          return;
        }
      } catch (o) {
        var r = o,
          s = !0;
      } finally {
        Wee(i, r, s);
      }
    }
    async _gatherGitDiffFromBranchToMain(t, e, n) {
      var i = [];
      try {
        if (!e.gitDiffFromBranchToMain) return;
        const o = CK(i, Oy(t.withName("gatherGitDiffFromBranchToMain"))),
          l = this._workspaceContextService.getWorkspace().folders.map(c => c.uri.fsPath)[0];
        try {
          const c = await this._agentExecProviderService.spawn("git symbolic-ref --short refs/remotes/origin/HEAD", {
              cwd: l
            }),
            u = c.code === 0 ? c.stdout.trim() : "",
            d = WrI(u || void 0);
          d.refusedSymbolicRef && this._composerLogService.warn("[composer] The default branch cannot be passed to git safely, so the diff compares against origin/main");
          const h = await this._agentExecProviderService.spawn(d.mergeBase, {
            cwd: l
          });
          if (h.code !== 0) {
            this._composerLogService.warn("[composer] Failed to get merge-base:", h.stderr);
            const _ = await this._agentExecProviderService.spawn(d.diff, {
              cwd: l
            });
            if (_.code !== 0) {
              this._composerLogService.warn("[composer] Failed to get git diff:", _.stderr);
              return;
            }
            return new TTr({
              content: _.stdout.slice(0, z1r),
              fullContentLengthCharCount: _.stdout.length
            });
          }
          const p = h.stdout.trim(),
            f = GrI(p);
          if (f === void 0) {
            this._composerLogService.warn("[composer] git merge-base printed an invalid object name:", p);
            return;
          }
          const g = await this._agentExecProviderService.spawn(f, {
            cwd: l
          });
          if (g.code !== 0) {
            this._composerLogService.warn("[composer] Failed to get git diff:", g.stderr);
            return;
          }
          return new TTr({
            content: g.stdout.slice(0, z1r),
            fullContentLengthCharCount: g.stdout.length
          });
        } catch (c) {
          this._composerLogService.error("[composer] Error gathering git diff from branch to main:", c);
          return;
        }
      } catch (o) {
        var r = o,
          s = !0;
      } finally {
        Wee(i, r, s);
      }
    }
    async _gatherGitCommits(t, e, n) {
      var i = [];
      try {
        this._composerLogService.debug("[gatherCommit] contextObject", e);
        const o = e.selectedCommits;
        if (!o || o.length === 0) return this._composerLogService.debug("[gatherCommit] No commits to gather"), [];
        const a = CK(i, Oy(t.withName("gatherGitCommits")));
        this._composerLogService.debug("[gatherCommit] Commits to gather", o);
        const c = this._workspaceContextService.getWorkspace().folders.map(d => d.uri.fsPath)[0];
        return (await Promise.all(o.map(async d => {
          try {
            this._composerLogService.debug("[gatherCommit] Gathering commit", d.sha);
            const h = qrI(d.sha);
            if (h === void 0) {
              this._composerLogService.warn("[composer] Skipping commit with an invalid sha:", d.sha);
              return;
            }
            const p = await this._agentExecProviderService.spawn(h.message, {
              cwd: c
            });
            if (p.code !== 0) {
              this._composerLogService.warn(`[composer] Failed to get commit message for ${d.sha}:`, p.stderr);
              return;
            }
            const g = p.stdout.trim().split(`
`),
              _ = g[0],
              b = g.slice(1).join(`
`).trim() || void 0,
              y = await this._agentExecProviderService.spawn(h.show, {
                cwd: c
              });
            if (y.code !== 0) {
              this._composerLogService.warn(`[composer] Failed to get commit diff for ${d.sha}:`, y.stderr);
              return;
            }
            return this._composerLogService.debug("[gatherCommit] Commit diff found"), new f$o({
              sha: d.sha,
              message: _,
              description: b,
              diff: y.stdout
            });
          } catch (h) {
            this._composerLogService.error(`[composer] Error gathering commit ${d.sha}:`, h);
            return;
          }
        }))).filter(d => d !== void 0);
      } catch (o) {
        var r = o,
          s = !0;
      } finally {
        Wee(i, r, s);
      }
    }