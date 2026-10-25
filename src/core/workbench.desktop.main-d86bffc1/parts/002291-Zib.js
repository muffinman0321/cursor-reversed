function Zib(e) {
  const t = xr(),
    n = () => e.options.repoRoot,
    [i, r] = $t(!0),
    [s, o] = $t(void 0),
    [a, c] = $t([]),
    [l, u] = $t(void 0),
    [h, p] = $t(!1),
    [g, f] = $t(void 0),
    [v, b] = $t([]),
    [y, w] = $t(!0),
    [E, x] = $t(void 0),
    [A, M] = $t(void 0),
    [D, L] = $t(void 0),
    [O, F] = $t("files");
  let H, B;
  const G = tt => {
      H = tt;
    },
    j = tt => {
      B = tt;
    },
    q = t.instantiationService.createInstance(fb, {
      service: lUo
    }),
    z = t.instantiationService.invokeFunction(tt => tt.get(XNe)),
    Y = new Map(),
    Z = new Map(),
    X = He(() => {
      const tt = v(),
        St = g(),
        kt = a();
      return tt.length === 0 || kt.length === 0 ? [] : tt.filter(Kib).filter(tn => !Yib(tn)).map(tn => ({
        conversation: tn,
        contribution: Xib(St, tn.id)
      })).sort((tn, ln) => ln.contribution - tn.contribution).map(tn => tn.conversation).map(tn => {
        let ln = tn.tldr || "";
        if (tn.summaryBullets && tn.summaryBullets.length > 0) {
          const In = tn.summaryBullets.map(Nn => `\u2022 ${Nn}`).join(`
`);
          ln = ln ? `${ln}

${In}` : In;
        }
        const an = zib(St, tn.id, Y),
          pn = [];
        for (const In of an) {
          const Nn = In.filePath.replace(/^\//, "").replace(/\\/g, "/"),
            Ln = kt.find(Ni => {
              const Qn = (Ni.goToFileUri?.path || Ni.modifiedUri?.path || Ni.originalUri?.path || "").replace(/^\//, "").replace(/\\/g, "/");
              return Qn === Nn || Qn.endsWith(Nn) || Nn.endsWith(Qn);
            });
          if (Ln && !pn.some(Ni => Ni === Ln)) if (Ln.status === "added") {
            const Hi = Ln.modifiedContents ?? "",
              Qn = Hi.split(`
`),
              Bn = new Set();
            for (const wr of In.ranges) {
              const gs = wr.editorStart ?? wr.start,
                Er = wr.editorEnd ?? wr.end;
              for (let so = gs; so <= Er; so++) Bn.add(so);
            }
            const Ti = [];
            for (let wr = 0; wr < Qn.length; wr++) {
              const gs = wr + 1;
              Bn.has(gs) || Ti.push(Qn[wr]);
            }
            const cr = Ti.join(`
`),
              _r = dP.generateScheme(`${tn.id}-newfile-${Nn}`),
              Qr = Ae.from({
                scheme: _r,
                path: Ln.modifiedUri?.path ?? Nn
              }),
              Dr = dP.generateScheme(`${tn.id}-newfile-mod-${Nn}`),
              si = Ae.from({
                scheme: Dr,
                path: Ln.modifiedUri?.path ?? Nn
              }),
              Pr = new fne({
                originalUri: Qr,
                modifiedUri: si,
                goToFileUri: Ln.goToFileUri,
                status: "modified",
                originalContents: cr,
                modifiedContents: Hi,
                linesAdded: Bn.size,
                linesRemoved: 0,
                skipInlineDiffSync: !0,
                skipLineCounts: !0,
                instantiationService: t.instantiationService,
                composerTextModelService: t.composerTextModelService
              }),
              Tr = dP.hydrateSkeleton(Pr);
            pn.push(Tr);
          } else {
            const Hi = Z.get(Nn) || Array.from(Z.entries()).find(([Qn]) => Nn.endsWith(Qn) || Qn.endsWith(Nn))?.[1];
            if (Hi && In.ranges.length > 0) {
              const {
                  filteredOriginal: Qn,
                  filteredModified: Bn
                } = qib(Hi.chunks, In.ranges, Hi.isNew, Hi.isDeleted),
                Ti = Qn.length > 0 ? dP.generateScheme(`${tn.id}-orig-${Qn}`) : void 0,
                cr = Bn.length > 0 ? dP.generateScheme(`${tn.id}-mod-${Bn}`) : void 0,
                _r = Ti && Ln.originalUri ? Ae.from({
                  scheme: Ti,
                  path: Ln.originalUri.path
                }) : void 0,
                Qr = cr && Ln.modifiedUri ? Ae.from({
                  scheme: cr,
                  path: Ln.modifiedUri.path
                }) : void 0,
                Dr = new fne({
                  originalUri: _r,
                  modifiedUri: Qr,
                  goToFileUri: Ln.goToFileUri,
                  status: Ln.status,
                  originalContents: Qn || void 0,
                  modifiedContents: Bn || void 0,
                  skipInlineDiffSync: !0,
                  skipLineCounts: !1,
                  instantiationService: t.instantiationService,
                  composerTextModelService: t.composerTextModelService
                }),
                si = dP.hydrateSkeleton(Dr);
              pn.push(si);
            } else pn.push(Ln);
          }
        }
        return {
          title: tn.title || "Untitled conversation",
          description: ln || void 0,
          resources: pn
        };
      });
    }),
    K = He(() => {
      const tt = a(),
        St = X();
      if (tt.length === 0) return null;
      const kt = new Set();
      for (const Bt of St) for (const Xt of Bt.resources) {
        const tn = Xt.goToFileUri?.path || Xt.modifiedUri?.path || Xt.originalUri?.path || "";
        if (tn) {
          const ln = tn.replace(/^\//, "").replace(/\\/g, "/");
          kt.add(ln);
        }
      }
      const bt = [];
      for (const Bt of tt) {
        const Xt = Bt.goToFileUri?.path || Bt.modifiedUri?.path || Bt.originalUri?.path || "";
        if (Xt) {
          const tn = Xt.replace(/^\//, "").replace(/\\/g, "/");
          Array.from(kt).some(an => tn === an || tn.endsWith(an) || an.endsWith(tn)) || bt.push(Bt);
        }
      }
      return bt.length === 0 ? null : {
        title: "Files changed outside of conversations",
        description: void 0,
        resources: bt
      };
    }),
    Q = He(() => X()),
    te = He(() => {
      const tt = K();
      return tt ? [...tt.resources] : [];
    }),
    ee = He(() => a().reduce((tt, St) => tt + (St.linesAdded.get() ?? 0) + (St.linesRemoved.get() ?? 0), 0)),
    ne = He(() => ee() >= 1e3),
    oe = () => {};
  let ce,
    le = new K7n(t.instantiationService, t.composerTextModelService);
  const ue = () => {
      ce && ce.dispose(), le.dispose(), Y.clear(), Z.clear(), le = new K7n(t.instantiationService, t.composerTextModelService), ce = new We(), le.resourcesObservable.recomputeInitiallyAndOnChange(ce, tt => {
        c(tt || []);
      });
    },
    de = async (tt, St) => {
      try {
        const kt = e.options.authorEmail;
        if (!kt || kt === null || kt === void 0) {
          console.warn("[CursorBlamePane] No author email found for commit:", tt.sha);
          return;
        }
        const bt = await z.getGitUser(St).catch(() => {});
        if (!bt || kt.toLowerCase().trim() !== bt.toLowerCase().trim()) return;
        (await t.aiCodeTrackingService.checkAndScoreCommitIfNeeded(tt.sha, kt, St)).scored && ye();
      } catch (kt) {
        console.error("[CursorBlamePane] Error checking/scoring commit:", kt);
      }
    },
    pe = async () => {
      r(!0), o(void 0), p(!1), Wt.clear();
      try {
        if (XHo(e.options.commitId)) {
          o("Cannot show details for uncommitted changes. This line has not been committed yet."), r(!1);
          return;
        }
        await t.gitContextService.waitForGitContextProvider(), ye();
        let tt,
          St = !1;
        const kt = n();
        try {
          tt = await t.gitContextService.getFullCommit(e.options.commitId, kt);
        } catch (pn) {
          const In = pn instanceof Error ? pn.message : String(pn);
          if (In.includes("maxBuffer") || In.includes("stdout")) console.warn("[CursorBlamePane] Commit too large for full diff, falling back to metadata-only mode"), tt = await t.gitContextService.getCommitMetadataOnly(e.options.commitId, kt), St = !0;else throw pn;
        }
        if (!tt) {
          o(`Could not find commit ${e.options.commitId}`), r(!1);
          return;
        }
        tt.diffOmitted && (St = !0), console.log("[CursorBlamePane] Loaded commit:", tt.sha, "diff files:", tt.diff?.length ?? 0, "isLargeCommit:", St), u(tt), p(St);
        const bt = kt,
          Bt = t.workspaceContextService.getWorkspace().folders[0]?.uri,
          Xt = bt ? Ae.file(bt) : Bt;
        if (!Xt) {
          o("No workspace folder found"), r(!1);
          return;
        }
        ue();
        const tn = `${Xt.fsPath}:${tt.sha}`;
        if (!St) {
          const pn = LSp(tn);
          if (pn) {
            Y.clear();
            for (const [Nn, Ln] of pn.lineMappings) Y.set(Nn, Ln);
            Z.clear();
            for (const [Nn, Ln] of pn.fileChunks) Z.set(Nn, Ln);
            const In = pn.skeletonArgs.map(Nn => new fne({
              ...Nn,
              instantiationService: t.instantiationService,
              composerTextModelService: t.composerTextModelService
            }));
            le.updateResources(In), de(tt, Xt.fsPath), r(!1);
            return;
          }
        }
        const ln = [],
          an = [];
        for (const pn of tt.diff) {
          const In = pn.to || pn.from || "";
          if (!In) continue;
          const Nn = pn.deleted === !0,
            Ln = pn.new === !0;
          let Ni = "",
            Hi = "";
          if (!St) {
            const gs = [],
              Er = [];
            for (const ra of pn.chunks) for (const Vo of ra.changes) (Vo.type === "del" || Vo.type === "normal") && gs.push(Vo.content.substring(1)), (Vo.type === "add" || Vo.type === "normal") && Er.push(Vo.content.substring(1));
            Ni = gs.length > 0 ? gs.join(`
`) + `
` : "", Hi = Er.length > 0 ? Er.join(`
`) + `
` : "";
            const so = Gib(pn.chunks),
              ss = In.replace(/\\/g, "/").replace(/^\//, "");
            Y.set(ss, so), Z.set(ss, {
              chunks: pn.chunks,
              isNew: Ln,
              isDeleted: Nn
            });
          }
          const Qn = In.replace(/\\/g, "/"),
            Bn = Qn.replace(/^\.\/+/, "").replace(/^\/+/, ""),
            cr = `/${Bn.length > 0 ? Bn : Qn.replace(/^\/+/, "")}`,
            _r = Ln ? void 0 : dP.generateScheme(Ni),
            Qr = Nn ? void 0 : dP.generateScheme(Hi),
            Dr = _r !== void 0 ? Ae.from({
              scheme: _r,
              path: cr
            }) : void 0,
            si = Qr !== void 0 ? Ae.from({
              scheme: Qr,
              path: cr
            }) : void 0;
          if (Dr === void 0 && si === void 0) continue;
          const Pr = Ae.joinPath(Xt, In),
            Tr = {
              originalUri: Dr,
              modifiedUri: si,
              goToFileUri: Pr,
              status: Ln ? "added" : Nn ? "deleted" : "modified",
              originalContents: Ln ? void 0 : Ni,
              modifiedContents: Nn ? void 0 : Hi,
              skipInlineDiffSync: !0,
              linesAdded: pn.additions,
              linesRemoved: pn.deletions,
              skipLineCounts: !0
            },
            wr = new fne({
              ...Tr,
              instantiationService: t.instantiationService,
              composerTextModelService: t.composerTextModelService
            });
          ln.push(wr), an.push(Tr);
        }
        St || NSp(tn, {
          skeletonArgs: an,
          lineMappings: new Map(Y),
          fileChunks: new Map(Z)
        }), le.updateResources(ln), de(tt, Xt.fsPath), r(!1);
      } catch (tt) {
        console.error("[CursorBlamePane] Failed to load commit:", tt), o(`Failed to load commit: ${tt instanceof Error ? tt.message : String(tt)}`), r(!1);
      }
    },
    fe = async tt => {
      const St = Date.now();
      try {
        const kt = `cursorBlame:${tt}`,
          bt = await t.storageService.cursorDiskKVGet(kt);
        if (!bt) return;
        const Bt = JSON.parse(bt),
          Xt = Date.now();
        let tn, ln;
        if (Bt.metrics && (tn = qYi.fromJson(Bt.metrics)), Bt.conversations && Array.isArray(Bt.conversations) && (ln = Bt.conversations.map(an => zYi.fromJson(an))), tn || ln && ln.length > 0) return console.debug(`[CursorBlamePane] Loaded commit metrics and conversations from cursorKV for commit ${tt}`), {
          source: "cursorKV",
          metrics: tn,
          conversations: ln,
          timings: {
            cursorKV: Xt - St,
            total: Xt - St
          },
          errors: []
        };
      } catch (kt) {
        console.warn("[CursorBlamePane] Failed to load from cursorKV:", kt);
      }
    },
    me = async tt => {
      const St = Date.now(),
        kt = {
          source: "none",
          timings: {
            total: 0
          },
          errors: [],
          repoRoot: tt
        };
      try {
        const Bt = await (await q.get()).getCommitMetrics(new Lvo({
            commitHashes: [e.options.commitId]
          })),
          Xt = Date.now();
        if (kt.timings.backendApi = Xt - St, Bt.commits.length > 0 && (kt.metrics = Bt.commits[0], kt.source = "backend_api"), Bt.conversations.length > 0) {
          kt.conversations = Bt.conversations;
          try {
            const tn = Bt.conversations.map(ln => ({
              conversationId: ln.id,
              title: ln.title ?? null,
              tldr: ln.tldr ?? null,
              overview: ln.overview ?? null,
              summaryBullets: ln.summaryBullets ?? [],
              model: null,
              mode: null,
              updatedAt: Date.now()
            }));
            await z.storeConversationSummaries(tn), console.debug(`[CursorBlamePane] Stored ${tn.length} conversation references in SQLite`);
          } catch (tn) {
            console.warn("[CursorBlamePane] Failed to store conversation references:", tn);
          }
        }
      } catch (bt) {
        kt.errors.push(`Backend API error: ${bt instanceof Error ? bt.message : String(bt)}`), console.warn("[CursorBlamePane] Failed to fetch commit metrics from backend:", bt);
      }
      return kt;
    },
    Ce = async () => {
      const tt = Date.now(),
        St = {
          source: "none",
          timings: {
            total: 0
          },
          errors: []
        },
        kt = await fe(e.options.commitId);
      if (kt) return St.source = kt.source, St.metrics = kt.metrics, St.conversations = kt.conversations, St.timings = {
        ...St.timings,
        ...kt.timings
      }, St.timings.total = Date.now() - tt, St;
      let bt;
      try {
        if (bt = n(), !bt) {
          const Xt = t.workspaceContextService.getWorkspace().folders;
          Xt.length > 0 && (bt = await t.gitContextService.getGitRoot(Xt[0].uri.fsPath));
        }
        St.repoRoot = bt;
      } catch (Xt) {
        St.errors.push(`Failed to get repo root: ${Xt instanceof Error ? Xt.message : String(Xt)}`);
      }
      const Bt = await me(bt);
      return St.source = Bt.source, St.metrics = Bt.metrics, St.conversations = Bt.conversations, St.timings = {
        ...St.timings,
        ...Bt.timings
      }, St.errors.push(...Bt.errors), St.timings.total = Date.now() - tt, St;
    },
    ye = async () => {
      w(!0), x(void 0);
      try {
        const tt = await Ce();
        if (tt.metrics && f(tt.metrics), tt.conversations && b(tt.conversations), tt.errors.length > 0 && x(tt.errors.join("; ")), tt.metrics || tt.conversations) try {
          const St = `cursorBlame:${e.options.commitId}`,
            kt = JSON.stringify({
              metrics: tt.metrics ? tt.metrics.toJson() : void 0,
              conversations: tt.conversations ? tt.conversations.map(bt => bt.toJson()) : void 0,
              fetchedAt: Date.now()
            });
          await t.storageService.cursorDiskKVSet(St, kt), console.debug(`[CursorBlamePane] Stored commit metrics and conversations in cursorKV for commit ${e.options.commitId}`);
        } catch (St) {
          console.warn("[CursorBlamePane] Failed to store results in cursorKV:", St);
        }
      } catch (tt) {
        console.warn("[CursorBlamePane] Failed to fetch commit metrics:", tt), x(tt instanceof Error ? tt.message : "Failed to load AI metrics");
      } finally {
        w(!1);
      }
    },
    ke = tt => {
      const St = tt.match(/\(?#(\d+)\)?/);
      if (St) {
        const kt = parseInt(St[1], 10);
        if (!isNaN(kt)) return kt;
      }
    },
    Re = async tt => {
      if (!A()) try {
        const St = ke(tt);
        if (!St) return;
        const kt = t.instantiationService.invokeFunction(pn => pn.get(NYt));
        if (!(await kt.hasGitHubConnection())) return;
        const Bt = await t.gitContextService.getGitUpstreamURL(n()).catch(() => {});
        if (!Bt || !Bt.includes("github")) return;
        const Xt = kSp(Bt);
        if (!Xt) return;
        const tn = fcr(Bt);
        if (!tn) return;
        const ln = `https://${Xt}/${tn}/pull/${St}`,
          an = await kt.getOrFetchPRDetails(ln);
        if (an?.pullRequest) {
          const pn = an.pullRequest.state?.toLowerCase();
          pn === "merged" ? M("merged") : pn === "open" ? M("open") : pn === "closed" && M("closed");
        }
      } catch {}
    },
    Ne = async tt => {
      if (!D()) try {
        const St = t.instantiationService.invokeFunction(Bt => Bt.get(NYt));
        if (!(await St.hasGitHubConnection())) return;
        const bt = await St.getCommitAuthorAvatar(tt);
        bt && L(bt);
      } catch {}
    };
  il(() => {
    pe();
  }), sn(() => {
    const tt = l();
    tt && Re(tt.message || tt.description || "");
  }), sn(() => {
    const tt = l();
    tt?.sha && Ne(tt.sha);
  }), Rn(() => {
    ce?.dispose(), le.dispose(), q.dispose();
  });
  const Ke = He(() => {
      const tt = l();
      let St;
      return tt ? St = tt.description || e.options.message || "" : St = e.options.message || "", Pib(St.trim());
    }),
    qe = He(() => {
      const tt = l();
      return tt?.date ? new Date(tt.date).getTime() : e.options.timestamp;
    }),
    je = new Map(),
    it = new Map();
  Rn(() => {
    for (const [, tt] of je) tt.hoverCleanup?.();
    je.clear(), it.clear();
  });
  const Ge = tF(),
    Xe = (tt, St) => {
      const kt = !!tt.conversationId,
        bt = new Lc("", {
          isTrusted: !1,
          supportThemeIcons: !0
        });
      if (kt && tt.conversationId) {
        const Bt = St.find(Xt => Xt.id === tt.conversationId);
        if (Bt) {
          if (Bt.title && bt.appendMarkdown(`### ${Be(Bt.title)}

`), Bt.tldr && bt.appendMarkdown(`${Be(Bt.tldr)}

`), Bt.summaryBullets.length > 0) {
            for (const Xt of Bt.summaryBullets) bt.appendMarkdown(`- ${Be(Xt)}
`);
            bt.appendMarkdown(`
`);
          }
        } else bt.appendMarkdown(`### Agent Conversation

`);
      } else bt.appendMarkdown(`### Tab Completion

`);
      return bt;
    },
    Be = tt => tt.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\\/g, "\\\\").replace(/\*/g, "\\*").replace(/_/g, "\\_").replace(/\[/g, "\\[").replace(/\]/g, "\\]").replace(/\(/g, "\\(").replace(/\)/g, "\\)").replace(/#/g, "\\#").replace(/`/g, "\\`"),
    dt = 6,
    et = tt => {
      let St = 0;
      for (let kt = 0; kt < tt.length; kt++) {
        const bt = tt.charCodeAt(kt);
        St = (St << 5) - St + bt, St = St & St;
      }
      return Math.abs(St) % dt;
    },
    Qe = (tt, St) => {
      if (!tt) return St ? "cursor-blame-glyph-agent-deleted" : "cursor-blame-glyph-agent";
      const kt = et(tt);
      return St ? `cursor-blame-glyph-agent-deleted-conv-${kt}` : `cursor-blame-glyph-agent-conv-${kt}`;
    },
    lt = (tt, St, kt, bt, Bt, Xt) => {
      if (Xt === "conversation") {
        const Bn = tt.goToFileUri?.path || tt.modifiedUri?.path || tt.originalUri?.path || "",
          Ti = tt.modifiedUri?.toString() || tt.originalUri?.toString() || Bn,
          cr = it.get(Ti);
        if (cr && cr.length > 0) {
          const Qr = (kt ? kt.getModifiedEditor() : St).getModel();
          Qr && Qr.deltaDecorations(cr, []), it.delete(Ti);
        }
        if (kt) {
          const _r = `${Ti}-original`,
            Qr = it.get(_r);
          if (Qr && Qr.length > 0) {
            const Dr = kt.getOriginalEditor().getModel();
            Dr && Dr.deltaDecorations(Qr, []), it.delete(_r);
          }
        }
        return;
      }
      if (!bt || !bt.rangeAnnotations) return;
      const tn = tt.goToFileUri?.path || tt.modifiedUri?.path || tt.originalUri?.path || "",
        ln = tn.replace(/^\//, ""),
        an = bt.rangeAnnotations.find(Bn => {
          const Ti = Bn.filePath.replace(/^\//, "");
          return Ti === ln || ln.endsWith(Ti);
        });
      if (!an) return;
      const In = (kt ? kt.getModifiedEditor() : St).getModel();
      if (!In) return;
      const Nn = Y.get(ln) || Array.from(Y.entries()).find(([Bn]) => ln.endsWith(Bn) || Bn.endsWith(ln))?.[1],
        Ln = [],
        Ni = [];
      for (const Bn of an.groups) {
        const Ti = !!Bn.conversationId;
        if (Bn.operationType === "addition") {
          const cr = Xe(Bn, Bt || []);
          for (const _r of Bn.ranges) {
            let Qr;
            if (Nn && (Qr = ISp({
              start: _r.start,
              end: _r.end
            }, Nn)), !Qr) continue;
            const Dr = Ti ? Qe(Bn.conversationId, !1) : "cursor-blame-glyph-tab";
            Ln.push({
              range: new _t(Qr.start, 1, Qr.end, 1),
              options: {
                description: Ti ? "cursor-blame-agent-line" : "cursor-blame-tab-line",
                isWholeLine: !0,
                className: Ti ? "cursor-blame-line-agent" : "cursor-blame-line-tab",
                glyphMarginClassName: Dr,
                glyphMargin: {
                  position: MU.Center
                },
                glyphMarginHoverMessage: cr
              }
            });
          }
        } else if (Bn.operationType === "deletion") {
          const cr = Xe(Bn, Bt || []),
            _r = tt.status === "deleted";
          for (const Qr of Bn.ranges) {
            let Dr;
            if (_r ? Dr = {
              start: Qr.start,
              end: Qr.end
            } : Nn && (Dr = ISp({
              start: Qr.start,
              end: Qr.end
            }, {
              absoluteToEditor: Nn.absoluteToOriginalEditor
            })), !Dr) continue;
            const si = Ti ? Qe(Bn.conversationId, !0) : "cursor-blame-glyph-tab-deleted",
              Pr = {
                range: new _t(Dr.start, 1, Dr.end, 1),
                options: {
                  description: Ti ? "cursor-blame-agent-line-deleted" : "cursor-blame-tab-line-deleted",
                  isWholeLine: !0,
                  className: Ti ? "cursor-blame-line-agent-deleted" : "cursor-blame-line-tab-deleted",
                  glyphMarginClassName: si,
                  glyphMargin: {
                    position: MU.Center
                  },
                  glyphMarginHoverMessage: cr
                }
              };
            _r ? Ln.push(Pr) : kt && Ni.push(Pr);
          }
        }
      }
      const Hi = tt.modifiedUri?.toString() || tt.originalUri?.toString() || tn,
        Qn = it.get(Hi);
      if (Qn && In.deltaDecorations(Qn, []), Ln.length > 0) {
        const Bn = In.deltaDecorations([], Ln);
        it.set(Hi, Bn);
      } else Qn && it.delete(Hi);
      if (kt && Ni.length > 0) {
        const Ti = kt.getOriginalEditor().getModel();
        if (Ti) {
          const cr = `${Hi}-original`,
            _r = it.get(cr);
          if (_r) {
            const Qr = Ti.deltaDecorations(_r, Ni);
            it.set(cr, Qr);
          } else {
            const Qr = Ti.deltaDecorations([], Ni);
            it.set(cr, Qr);
          }
        }
      }
    };
  sn(() => {
    const tt = g(),
      St = v(),
      kt = O();
    if (tt) for (const [, bt] of je) lt(bt.resource, bt.editor, bt.widget, tt, St, kt);
  }), sn(() => {
    if (!B) return;
    const tt = St => {
      const kt = (St.metaKey || St.ctrlKey) && St.key.toLowerCase() === "f",
        bt = (St.metaKey || St.ctrlKey) && St.key.toLowerCase() === "g" && !St.shiftKey,
        Bt = (St.metaKey || St.ctrlKey) && St.key.toLowerCase() === "g" && St.shiftKey;
      if (kt && H) {
        St.preventDefault(), St.stopPropagation();
        let Xt;
        for (const [, {
          editor: tn
        }] of je) if (tn.hasTextFocus()) {
          const ln = tn.getSelection();
          if (ln && !ln.isEmpty()) {
            const an = tn.getModel();
            an && ln.startLineNumber === ln.endLineNumber && (Xt = an.getValueInRange(ln)?.trim());
          }
          break;
        }
        H.isVisible() ? Xt ? (H.updateSearchString(Xt), setTimeout(() => H?.selectAllText(), 0)) : setTimeout(() => {
          H?.focusInput(), H?.selectAllText();
        }, 0) : (H.show(Xt), setTimeout(() => {
          H?.focusInput(), Xt && H?.selectAllText();
        }, 0));
      } else bt && H ? (St.preventDefault(), St.stopPropagation(), H.isVisible() || (H.show(), setTimeout(() => H?.focusInput(), 0)), H.find(!1)) : Bt && H && (St.preventDefault(), St.stopPropagation(), H.isVisible() || (H.show(), setTimeout(() => H?.focusInput(), 0)), H.find(!0));
    };
    B.addEventListener("keydown", tt, !0), Rn(() => {
      B?.removeEventListener("keydown", tt, !0);
    });
  });
  const xe = He(() => {
      const tt = g();
      if (!tt) return;
      const St = tt.tabLinesAdded ?? 0,
        kt = tt.tabLinesDeleted ?? 0,
        bt = tt.agentLinesAdded ?? 0,
        Bt = tt.agentLinesDeleted ?? 0,
        Xt = tt.nonAiLinesAdded ?? 0,
        tn = tt.nonAiLinesDeleted ?? 0,
        ln = St + bt + Xt,
        an = kt + Bt + tn;
      if (ln + an === 0) return;
      const In = new Set(),
        Nn = new Map(),
        Ln = new Map();
      let Ni = 0,
        Hi = 0;
      for (const Vo of tt.rangeAnnotations) for (const li of Vo.groups) {
        let gr = 0;
        for (const es of li.ranges) gr += es.end - es.start + 1;
        if (li.conversationId || (li.operationType === "addition" ? Ni += gr : li.operationType === "deletion" && (Hi += gr)), li.model && li.conversationId) {
          if (In.add(li.model), li.operationType === "addition") {
            const es = Nn.get(li.model) || 0;
            Nn.set(li.model, es + gr);
          } else if (li.operationType === "deletion") {
            const es = Ln.get(li.model) || 0;
            Ln.set(li.model, es + gr);
          }
        } else li.conversationId;
      }
      const Qn = [];
      let Bn = 0,
        Ti = 0;
      for (const Vo of In) {
        const li = Nn.get(Vo) || 0,
          gr = Ln.get(Vo) || 0,
          es = li + gr;
        Bn += li, Ti += gr, Qn.push({
          model: Vo,
          linesAdded: li,
          linesDeleted: gr,
          linesTotal: es
        });
      }
      Qn.sort((Vo, li) => li.linesTotal - Vo.linesTotal);
      const cr = bt + Bt,
        _r = Bn + Ti,
        Qr = cr - _r;
      Qr > 0 && Qn.push({
        model: "unknown",
        linesAdded: bt - Bn,
        linesDeleted: Bt - Ti,
        linesTotal: Qr
      });
      const Dr = tt.rangeAnnotations && tt.rangeAnnotations.length > 0,
        si = bt === 0 && Bt === 0 && St >= Ni && kt >= Hi,
        Pr = !Dr || si && (St > Ni || kt > Hi),
        Tr = Pr ? St : Ni,
        wr = Pr ? kt : Hi,
        gs = Tr + wr,
        Er = Tr + bt + Xt,
        so = wr + Bt + tn,
        ss = Er + so;
      if (ss === 0) return;
      const ra = Qn.map(Vo => ({
        ...Vo,
        percent: Vo.linesTotal / ss * 100
      }));
      return {
        tabLinesAdded: Tr,
        tabLinesDeleted: wr,
        agentLinesAdded: bt,
        agentLinesDeleted: Bt,
        humanLinesAdded: Xt,
        humanLinesDeleted: tn,
        totalAdded: Er,
        totalDeleted: so,
        total: ss,
        tabPercent: gs / ss * 100,
        agentPercent: cr / ss * 100,
        humanPercent: (Xt + tn) / ss * 100,
        models: Array.from(In),
        agentByModel: ra
      };
    }),
    [rt, Ue] = $t(!1),
    mt = () => {
      t.clipboardService.writeText(e.options.commitId), Ue(!0), setTimeout(() => Ue(!1), 2e3);
    },
    at = () => e.options.displayId || e.options.commitId.substring(0, 6),
    [Je, ht] = $t(void 0);
  sn(() => {
    const tt = l();
    if (ht(void 0), tt?.sha) {
      const St = tt.sha;
      let kt = !1;
      (async () => {
        try {
          const bt = await t.gitContextService.getGitUpstreamURL(n()).catch(() => {});
          if (kt || l()?.sha !== St) return;
          if (bt) {
            const Bt = Lib(bt, St);
            !kt && l()?.sha === St && ht(Bt);
          }
        } catch (bt) {
          console.warn("[CursorBlamePane] Failed to build GitHub commit URL:", bt);
        }
      })(), Rn(() => {
        kt = !0;
      });
    }
  });
  const Ot = (tt, St) => {
      const kt = St.getLineDecorations(tt);
      return !kt || kt.length === 0 ? !1 : kt.some(bt => bt.options.glyphMarginHoverMessage && (bt.options.glyphMargin?.position === MU.Center || !bt.options.glyphMargin?.position));
    },
    Tt = (tt, St) => {
      let kt, bt, Bt, Xt, tn;
      const ln = () => {
          kt && (kt.dispose(), kt = void 0), Ge.hideHover(), bt?.parentNode && bt.parentNode.removeChild(bt), bt = void 0, Xt = void 0, tn = void 0;
        },
        an = (Qn, Bn) => {
          if (kt && !kt.isDisposed && Xt === Qn && tn === Bn) return;
          const Ti = Bn.getLineDecorations(Qn);
          if (!Ti || Ti.length === 0) return;
          const cr = Ti.find(gr => gr.options.glyphMarginHoverMessage && (gr.options.glyphMargin?.position === MU.Center || !gr.options.glyphMargin?.position));
          if (!cr?.options.glyphMarginHoverMessage) return;
          const _r = cr.options.glyphMarginHoverMessage,
            Dr = (Array.isArray(_r) ? _r : [_r])[0];
          if (!Dr || !Dr.value) return;
          ln();
          const si = Bn.getDomNode();
          if (!si) return;
          const Pr = document.createElement("div");
          Pr.style.position = "absolute", Pr.style.opacity = "0", Pr.style.zIndex = "-1";
          const Tr = si.getBoundingClientRect(),
            wr = Bn.getLayoutInfo(),
            gs = Bn.getTopForLineNumber(Qn),
            Er = Bn.getScrollTop(),
            so = Bn.getOption(68),
            ss = Tr.top + gs - Er,
            ra = Tr.left + wr.glyphMarginLeft,
            Vo = wr.glyphMarginWidth,
            li = so;
          Pr.style.top = `${ss}px`, Pr.style.left = `${ra}px`, Pr.style.width = `${Vo}px`, Pr.style.height = `${li}px`, document.body.appendChild(Pr), kt = Ge.showInstantHover({
            content: Dr,
            target: Pr,
            appearance: {
              showPointer: !1
            },
            position: {
              hoverPosition: Al.RIGHT
            },
            persistence: {
              hideOnHover: !1,
              sticky: !1
            },
            additionalClasses: ["cursor-blame-gutter-hover"]
          }), bt = Pr, Xt = Qn, tn = Bn;
        },
        pn = Qn => {
          Qn.key === "Escape" && kt && !kt.isDisposed && ln();
        };
      document.addEventListener("keydown", pn, !0);
      const In = Qn => {
          Bt !== void 0 && (clearTimeout(Bt), Bt = void 0), !Qn.relatedTarget?.closest(".monaco-hover.cursor-blame-gutter-hover") && ln();
        },
        Nn = tt.getDomNode();
      Nn?.addEventListener("mouseleave", In);
      const Ln = tt.onMouseMove(Qn => {
        if (O() === "files") if (Qn.target.type === 2) {
          const Bn = Qn.target.position?.lineNumber,
            Ti = tt.getDomNode();
          if (Ti && Bn) if (Ot(Bn, tt)) {
            if (Ti.style.cursor = "pointer", Xt !== Bn || tn !== tt || kt?.isDisposed) {
              Bt !== void 0 && clearTimeout(Bt);
              const cr = SSp(t.configurationService);
              Bt = setTimeout(() => {
                an(Bn, tt), Bt = void 0;
              }, cr);
            }
          } else Ti.style.cursor = "", Bt !== void 0 && (clearTimeout(Bt), Bt = void 0);
        } else {
          const Bn = tt.getDomNode();
          Bn && (Bn.style.cursor = ""), Bt !== void 0 && (clearTimeout(Bt), Bt = void 0);
        }
      });
      let Ni,
        Hi = null;
      if (St) {
        const Qn = St.getOriginalEditor();
        Hi = Qn.getDomNode(), Hi?.addEventListener("mouseleave", In), Ni = Qn.onMouseMove(Bn => {
          if (O() === "files") if (Bn.target.type === 2) {
            const Ti = Bn.target.position?.lineNumber,
              cr = Qn.getDomNode();
            if (cr && Ti) if (Ot(Ti, Qn)) {
              if (cr.style.cursor = "pointer", Xt !== Ti || tn !== Qn || kt?.isDisposed) {
                Bt !== void 0 && clearTimeout(Bt);
                const _r = SSp(t.configurationService);
                Bt = setTimeout(() => {
                  an(Ti, Qn), Bt = void 0;
                }, _r);
              }
            } else cr.style.cursor = "", Bt !== void 0 && (clearTimeout(Bt), Bt = void 0);
          } else {
            const Ti = Qn.getDomNode();
            Ti && (Ti.style.cursor = ""), Bt !== void 0 && (clearTimeout(Bt), Bt = void 0);
          }
        });
      }
      return () => {
        ln(), Bt !== void 0 && clearTimeout(Bt), document.removeEventListener("keydown", pn, !0), Nn?.removeEventListener("mouseleave", In), Hi?.removeEventListener("mouseleave", In), Ln.dispose(), Ni?.dispose();
      };
    },
    Wt = new Set(),
    Ht = async (tt, St) => {
      const kt = tt.goToFileUri;
      if (!kt) return;
      const bt = t.workspaceContextService.asRelativePath(kt, !1),
        Bt = wSp({
          repoRoot: n(),
          fileUri: kt,
          workspaceRelativePath: bt
        });
      if (!Bt) return;
      const Xt = Bt.path;
      if (!Wt.has(Xt)) {
        Wt.add(Xt);
        try {
          console.log("[CursorBlamePane] Lazy loading diff for:", Xt);
          const tn = await t.gitContextService.getSingleFileDiff(e.options.commitId, Xt, Bt.cwd);
          if (!tn || tn.length === 0) {
            console.warn("[CursorBlamePane] No diff returned for:", Xt), Wt.delete(Xt);
            return;
          }
          const ln = tn[0];
          if (!ln) {
            console.warn("[CursorBlamePane] Empty diff for:", Xt), Wt.delete(Xt);
            return;
          }
          const an = [],
            pn = [];
          for (const Hi of ln.chunks || []) for (const Qn of Hi.changes) (Qn.type === "del" || Qn.type === "normal") && an.push(Qn.content.substring(1)), (Qn.type === "add" || Qn.type === "normal") && pn.push(Qn.content.substring(1));
          const In = an.length > 0 ? an.join(`
`) + `
` : "",
            Nn = pn.length > 0 ? pn.join(`
`) + `
` : "";
          let Ln, Ni;
          if (tt.originalModel) {
            const Hi = await tt.originalModel;
            Hi?.object?.textEditorModel && (Ln = Hi.object.textEditorModel, Ln.setValue(In));
          }
          if (tt.modifiedModel) {
            const Hi = await tt.modifiedModel;
            Hi?.object?.textEditorModel && (Ni = Hi.object.textEditorModel, Ni.setValue(Nn));
          }
          St && Ln && Ni && St.setModel({
            original: Ln,
            modified: Ni
          }), console.log("[CursorBlamePane] Successfully loaded diff for:", Xt);
        } catch (tn) {
          console.error("[CursorBlamePane] Failed to lazy load diff for:", Xt, tn), Wt.delete(Xt);
        }
      }
    },
    Pt = (tt, St, kt) => {
      const bt = tt.modifiedUri?.toString() || tt.originalUri?.toString() || tt.goToFileUri?.toString() || "";
      if (!bt) return;
      const Bt = Tt(St, kt);
      je.set(bt, {
        resource: tt,
        editor: St,
        widget: kt,
        hoverCleanup: Bt
      }), h() && Ht(tt, kt);
      const Xt = g(),
        tn = v();
      Xt && lt(tt, St, kt, Xt, tn, O());
    },
    Kt = tt => {
      const St = tt.modifiedUri?.toString() || tt.originalUri?.toString() || tt.goToFileUri?.toString() || "";
      if (!St) return;
      const kt = je.get(St);
      kt?.hoverCleanup && kt.hoverCleanup(), je.delete(St), it.delete(St), it.delete(`${St}-original`);
    },
    gt = He(() => {
      const tt = l()?.author || e.options.author;
      if (!tt) return;
      const St = xe(),
        kt = St !== void 0 && (St.tabPercent > 0 || St.agentPercent > 0);
      return {
        username: tt,
        avatarUrl: D(),
        createdAt: qe() ? new Date(qe()).toISOString() : void 0,
        hasAgentContribution: kt
      };
    });
  return _e(Mib, {
    get resources() {
      return a();
    },
    get isLoading() {
      return i();
    },
    get error() {
      return s();
    },
    get title() {
      return l()?.message || e.options.subject;
    },
    get summary() {
      return Ke();
    },
    summaryMaxHeight: 300,
    summaryIsTrusted: !1,
    get status() {
      return A() ?? e.options.status;
    },
    get authorInfo() {
      return gt();
    },
    get additionalMetaSections() {
      return _e(Vib, {
        get stats() {
          return xe();
        },
        get isLoading() {
          return y();
        },
        get author() {
          return l()?.author || e.options.author;
        },
        get availableModels() {
          return t.aiSettingsService.getAvailableModelsWithStatus();
        }
      });
    },
    beforeFilesContent: () => {
      if (!h()) return null;
      const tt = l()?.diff?.length ?? 0;
      return (() => {
        var St = RSp(),
          kt = St.firstChild,
          bt = kt.nextSibling,
          Bt = bt.firstChild,
          Xt = Bt.nextSibling,
          tn = Xt.nextSibling;
        return Fe(bt, tt, Xt), Dn(() => Ki(kt, Ft.asClassName(Oe.info))), St;
      })();
    },
    actionBarLeft: () => (() => {
      var tt = MSp(),
        St = tt.firstChild,
        kt = St.firstChild,
        bt = kt.nextSibling;
      return St.addEventListener("click", mt), Fe(bt, at), Fe(tt, _e(bv, {
        get class() {
          return `review-pr-copy-branch-button ${rt() ? "review-pr-copy-success" : ""}`;
        },
        get codicon() {
          return rt() ? Oe.check : Oe.copyTwo;
        },
        iconClass: "!text-[12px]",
        get hintText() {
          return rt() ? "Copied" : "Copy commit SHA";
        },
        size: 12,
        onClick: mt
      }), null), Dn(Bt => {
        var Xt = `Click to copy: ${e.options.commitId}`,
          tn = Ft.asClassName(Oe.gitCommit);
        return Xt !== Bt.e && Bs(St, "title", Bt.e = Xt), tn !== Bt.t && Ki(kt, Bt.t = tn), Bt;
      }, {
        e: void 0,
        t: void 0
      }), tt;
    })(),
    actionBarRight: () => (() => {
      var tt = DSp(),
        St = tt.firstChild,
        kt = St.nextSibling;
      return tt.addEventListener("click", () => {
        const bt = Je();
        bt && (t.analyticsService.trackEvent("cursor_blame.open_commit_in_github_clicked"), t.openerService.open(Ae.parse(bt), {
          openExternal: !0
        }));
      }), Dn(bt => {
        var Bt = !Je(),
          Xt = Ft.asClassName(Oe.linkExternal);
        return Bt !== bt.e && (tt.disabled = bt.e = Bt), Xt !== bt.t && Ki(kt, bt.t = Xt), bt;
      }, {
        e: void 0,
        t: void 0
      }), tt;
    })(),
    get showGroupBySelector() {
      return Q().length > 0;
    },
    get conversationCount() {
      return Q().length;
    },
    defaultGroupingMode: "files",
    onGroupingModeChange: F,
    get resourceGroups() {
      return Q();
    },
    get groupedSectionTitle() {
      return Q().length > 0 ? "Agent conversations" : void 0;
    },
    get secondarySectionTitle() {
      return te().length > 0 ? "Non-agent files" : void 0;
    },
    get secondarySectionResources() {
      return te();
    },
    get defaultCollapsed() {
      return ne();
    },
    onScroll: oe,
    onDiffEditorMount: Pt,
    onDiffEditorUnmount: Kt,
    mountedEditors: je,
    onFindWidgetCreated: G,
    containerRef: j,
    skipComposerContext: !0
  });
}