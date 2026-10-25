function QtI(t) {
  const e = as(),
    n = () => t.options.repoRoot,
    [i, r] = Yt(!0),
    [s, o] = Yt(void 0),
    [a, l] = Yt([]),
    [c, u] = Yt(void 0),
    [d, h] = Yt(!1),
    [p, f] = Yt(void 0),
    [g, _] = Yt([]),
    [b, y] = Yt(!0),
    [S, k] = Yt(void 0),
    [w, T] = Yt(void 0),
    [I, A] = Yt(void 0),
    [P, M] = Yt("files");
  let N, O;
  const U = xe => {
      N = xe;
    },
    j = xe => {
      O = xe;
    },
    $ = e.instantiationService.createInstance(gb, {
      service: ybb
    }),
    H = e.instantiationService.invokeFunction(xe => xe.get(Jze)),
    W = new Map(),
    z = new Map(),
    K = vt(() => {
      const xe = g(),
        lt = p(),
        He = a();
      return xe.length === 0 || He.length === 0 ? [] : xe.filter(KtI).filter(gt => !YtI(gt)).map(gt => ({
        conversation: gt,
        contribution: XtI(lt, gt.id)
      })).sort((gt, pt) => pt.contribution - gt.contribution).map(gt => gt.conversation).map(gt => {
        let pt = gt.tldr || "";
        if (gt.summaryBullets && gt.summaryBullets.length > 0) {
          const It = gt.summaryBullets.map(Et => `\u2022 ${Et}`).join(`
`);
          pt = pt ? `${pt}

${It}` : It;
        }
        const mt = GtI(lt, gt.id, W),
          bt = [];
        for (const It of mt) {
          const Et = It.filePath.replace(/^\//, "").replace(/\\/g, "/"),
            Tt = He.find(Gt => {
              const Ft = (Gt.goToFileUri?.path || Gt.modifiedUri?.path || Gt.originalUri?.path || "").replace(/^\//, "").replace(/\\/g, "/");
              return Ft === Et || Ft.endsWith(Et) || Et.endsWith(Ft);
            });
          if (Tt && !bt.some(Gt => Gt === Tt)) if (Tt.status === "added") {
            const jt = Tt.modifiedContents ?? "",
              Ft = jt.split(`
`),
              Wt = new Set();
            for (const xn of It.ranges) {
              const di = xn.editorStart ?? xn.start,
                Vn = xn.editorEnd ?? xn.end;
              for (let Ti = di; Ti <= Vn; Ti++) Wt.add(Ti);
            }
            const nn = [];
            for (let xn = 0; xn < Ft.length; xn++) {
              const di = xn + 1;
              Wt.has(di) || nn.push(Ft[xn]);
            }
            const tn = nn.join(`
`),
              gn = XO.generateScheme(`${gt.id}-newfile-${Et}`),
              Tn = st.from({
                scheme: gn,
                path: Tt.modifiedUri?.path ?? Et
              }),
              In = XO.generateScheme(`${gt.id}-newfile-mod-${Et}`),
              en = st.from({
                scheme: In,
                path: Tt.modifiedUri?.path ?? Et
              }),
              wn = new Mme({
                originalUri: Tn,
                modifiedUri: en,
                goToFileUri: Tt.goToFileUri,
                status: "modified",
                originalContents: tn,
                modifiedContents: jt,
                linesAdded: Wt.size,
                linesRemoved: 0,
                skipInlineDiffSync: !0,
                skipLineCounts: !0,
                instantiationService: e.instantiationService,
                composerTextModelService: e.composerTextModelService
              }),
              fn = XO.hydrateSkeleton(wn);
            bt.push(fn);
          } else {
            const jt = z.get(Et) || Array.from(z.entries()).find(([Ft]) => Et.endsWith(Ft) || Ft.endsWith(Et))?.[1];
            if (jt && It.ranges.length > 0) {
              const {
                  filteredOriginal: Ft,
                  filteredModified: Wt
                } = WtI(jt.chunks, It.ranges, jt.isNew, jt.isDeleted),
                nn = Ft.length > 0 ? XO.generateScheme(`${gt.id}-orig-${Ft}`) : void 0,
                tn = Wt.length > 0 ? XO.generateScheme(`${gt.id}-mod-${Wt}`) : void 0,
                gn = nn && Tt.originalUri ? st.from({
                  scheme: nn,
                  path: Tt.originalUri.path
                }) : void 0,
                Tn = tn && Tt.modifiedUri ? st.from({
                  scheme: tn,
                  path: Tt.modifiedUri.path
                }) : void 0,
                In = new Mme({
                  originalUri: gn,
                  modifiedUri: Tn,
                  goToFileUri: Tt.goToFileUri,
                  status: Tt.status,
                  originalContents: Ft || void 0,
                  modifiedContents: Wt || void 0,
                  skipInlineDiffSync: !0,
                  skipLineCounts: !1,
                  instantiationService: e.instantiationService,
                  composerTextModelService: e.composerTextModelService
                }),
                en = XO.hydrateSkeleton(In);
              bt.push(en);
            } else bt.push(Tt);
          }
        }
        return {
          title: gt.title || "Untitled conversation",
          description: pt || void 0,
          resources: bt
        };
      });
    }),
    G = vt(() => {
      const xe = a(),
        lt = K();
      if (xe.length === 0) return null;
      const He = new Set();
      for (const tt of lt) for (const ot of tt.resources) {
        const gt = ot.goToFileUri?.path || ot.modifiedUri?.path || ot.originalUri?.path || "";
        if (gt) {
          const pt = gt.replace(/^\//, "").replace(/\\/g, "/");
          He.add(pt);
        }
      }
      const Ne = [];
      for (const tt of xe) {
        const ot = tt.goToFileUri?.path || tt.modifiedUri?.path || tt.originalUri?.path || "";
        if (ot) {
          const gt = ot.replace(/^\//, "").replace(/\\/g, "/");
          Array.from(He).some(mt => gt === mt || gt.endsWith(mt) || mt.endsWith(gt)) || Ne.push(tt);
        }
      }
      return Ne.length === 0 ? null : {
        title: "Files changed outside of conversations",
        description: void 0,
        resources: Ne
      };
    }),
    Y = vt(() => K()),
    Q = vt(() => {
      const xe = G();
      return xe ? [...xe.resources] : [];
    }),
    X = vt(() => a().reduce((xe, lt) => xe + (lt.linesAdded.get() ?? 0) + (lt.linesRemoved.get() ?? 0), 0)),
    ee = vt(() => X() >= 1e3),
    te = () => {};
  let ie,
    re = new dFi(e.instantiationService, e.composerTextModelService);
  const se = () => {
      ie && ie.dispose(), re.dispose(), W.clear(), z.clear(), re = new dFi(e.instantiationService, e.composerTextModelService), ie = new Pt(), re.resourcesObservable.recomputeInitiallyAndOnChange(ie, xe => {
        l(xe || []);
      });
    },
    oe = async (xe, lt) => {
      try {
        const He = t.options.authorEmail;
        if (!He || He === null || He === void 0) {
          console.warn("[CursorBlamePane] No author email found for commit:", xe.sha);
          return;
        }
        const Ne = await H.getGitUser(lt).catch(() => {});
        if (!Ne || He.toLowerCase().trim() !== Ne.toLowerCase().trim()) return;
        (await e.aiCodeTrackingService.checkAndScoreCommitIfNeeded(xe.sha, He, lt)).scored && ue();
      } catch (He) {
        console.error("[CursorBlamePane] Error checking/scoring commit:", He);
      }
    },
    le = async () => {
      r(!0), o(void 0), h(!1), rt.clear();
      try {
        if (nGc(t.options.commitId)) {
          o("Cannot show details for uncommitted changes. This line has not been committed yet."), r(!1);
          return;
        }
        await e.gitContextService.waitForGitContextProvider(), ue();
        let xe,
          lt = !1;
        const He = n();
        try {
          xe = await e.gitContextService.getFullCommit(t.options.commitId, He);
        } catch (bt) {
          const It = bt instanceof Error ? bt.message : String(bt);
          if (It.includes("maxBuffer") || It.includes("stdout")) console.warn("[CursorBlamePane] Commit too large for full diff, falling back to metadata-only mode"), xe = await e.gitContextService.getCommitMetadataOnly(t.options.commitId, He), lt = !0;else throw bt;
        }
        if (!xe) {
          o(`Could not find commit ${t.options.commitId}`), r(!1);
          return;
        }
        xe.diffOmitted && (lt = !0), console.log("[CursorBlamePane] Loaded commit:", xe.sha, "diff files:", xe.diff?.length ?? 0, "isLargeCommit:", lt), u(xe), h(lt);
        const Ne = He,
          tt = e.workspaceContextService.getWorkspace().folders[0]?.uri,
          ot = Ne ? st.file(Ne) : tt;
        if (!ot) {
          o("No workspace folder found"), r(!1);
          return;
        }
        se();
        const gt = `${ot.fsPath}:${xe.sha}`;
        if (!lt) {
          const bt = ztI(gt);
          if (bt) {
            W.clear();
            for (const [Et, Tt] of bt.lineMappings) W.set(Et, Tt);
            z.clear();
            for (const [Et, Tt] of bt.fileChunks) z.set(Et, Tt);
            const It = bt.skeletonArgs.map(Et => new Mme({
              ...Et,
              instantiationService: e.instantiationService,
              composerTextModelService: e.composerTextModelService
            }));
            re.updateResources(It), oe(xe, ot.fsPath), r(!1);
            return;
          }
        }
        const pt = [],
          mt = [];
        for (const bt of xe.diff) {
          const It = bt.to || bt.from || "";
          if (!It) continue;
          const Et = bt.deleted === !0,
            Tt = bt.new === !0;
          let Gt = "",
            jt = "";
          if (!lt) {
            const di = [],
              Vn = [];
            for (const Ai of bt.chunks) for (const Ci of Ai.changes) (Ci.type === "del" || Ci.type === "normal") && di.push(Ci.content.substring(1)), (Ci.type === "add" || Ci.type === "normal") && Vn.push(Ci.content.substring(1));
            Gt = di.length > 0 ? di.join(`
`) + `
` : "", jt = Vn.length > 0 ? Vn.join(`
`) + `
` : "";
            const Ti = jtI(bt.chunks),
              hi = It.replace(/\\/g, "/").replace(/^\//, "");
            W.set(hi, Ti), z.set(hi, {
              chunks: bt.chunks,
              isNew: Tt,
              isDeleted: Et
            });
          }
          const Ft = It.replace(/\\/g, "/"),
            Wt = Ft.replace(/^\.\/+/, "").replace(/^\/+/, ""),
            tn = `/${Wt.length > 0 ? Wt : Ft.replace(/^\/+/, "")}`,
            gn = Tt ? void 0 : XO.generateScheme(Gt),
            Tn = Et ? void 0 : XO.generateScheme(jt),
            In = gn !== void 0 ? st.from({
              scheme: gn,
              path: tn
            }) : void 0,
            en = Tn !== void 0 ? st.from({
              scheme: Tn,
              path: tn
            }) : void 0;
          if (In === void 0 && en === void 0) continue;
          const wn = st.joinPath(ot, It),
            fn = {
              originalUri: In,
              modifiedUri: en,
              goToFileUri: wn,
              status: Tt ? "added" : Et ? "deleted" : "modified",
              originalContents: Tt ? void 0 : Gt,
              modifiedContents: Et ? void 0 : jt,
              skipInlineDiffSync: !0,
              linesAdded: bt.additions,
              linesRemoved: bt.deletions,
              skipLineCounts: !0
            },
            xn = new Mme({
              ...fn,
              instantiationService: e.instantiationService,
              composerTextModelService: e.composerTextModelService
            });
          pt.push(xn), mt.push(fn);
        }
        lt || VtI(gt, {
          skeletonArgs: mt,
          lineMappings: new Map(W),
          fileChunks: new Map(z)
        }), re.updateResources(pt), oe(xe, ot.fsPath), r(!1);
      } catch (xe) {
        console.error("[CursorBlamePane] Failed to load commit:", xe), o(`Failed to load commit: ${xe instanceof Error ? xe.message : String(xe)}`), r(!1);
      }
    },
    ce = async xe => {
      const lt = Date.now();
      try {
        const He = `cursorBlame:${xe}`,
          Ne = await e.storageService.cursorDiskKVGet(He);
        if (!Ne) return;
        const tt = JSON.parse(Ne),
          ot = Date.now();
        let gt, pt;
        if (tt.metrics && (gt = tIr.fromJson(tt.metrics)), tt.conversations && Array.isArray(tt.conversations) && (pt = tt.conversations.map(mt => nIr.fromJson(mt))), gt || pt && pt.length > 0) return console.debug(`[CursorBlamePane] Loaded commit metrics and conversations from cursorKV for commit ${xe}`), {
          source: "cursorKV",
          metrics: gt,
          conversations: pt,
          timings: {
            cursorKV: ot - lt,
            total: ot - lt
          },
          errors: []
        };
      } catch (He) {
        console.warn("[CursorBlamePane] Failed to load from cursorKV:", He);
      }
    },
    ae = async xe => {
      const lt = Date.now(),
        He = {
          source: "none",
          timings: {
            total: 0
          },
          errors: [],
          repoRoot: xe
        };
      try {
        const tt = await (await $.get()).getCommitMetrics(new Dzo({
            commitHashes: [t.options.commitId]
          })),
          ot = Date.now();
        if (He.timings.backendApi = ot - lt, tt.commits.length > 0 && (He.metrics = tt.commits[0], He.source = "backend_api"), tt.conversations.length > 0) {
          He.conversations = tt.conversations;
          try {
            const gt = tt.conversations.map(pt => ({
              conversationId: pt.id,
              title: pt.title ?? null,
              tldr: pt.tldr ?? null,
              overview: pt.overview ?? null,
              summaryBullets: pt.summaryBullets ?? [],
              model: null,
              mode: null,
              updatedAt: Date.now()
            }));
            await H.storeConversationSummaries(gt), console.debug(`[CursorBlamePane] Stored ${gt.length} conversation references in SQLite`);
          } catch (gt) {
            console.warn("[CursorBlamePane] Failed to store conversation references:", gt);
          }
        }
      } catch (Ne) {
        He.errors.push(`Backend API error: ${Ne instanceof Error ? Ne.message : String(Ne)}`), console.warn("[CursorBlamePane] Failed to fetch commit metrics from backend:", Ne);
      }
      return He;
    },
    de = async () => {
      const xe = Date.now(),
        lt = {
          source: "none",
          timings: {
            total: 0
          },
          errors: []
        },
        He = await ce(t.options.commitId);
      if (He) return lt.source = He.source, lt.metrics = He.metrics, lt.conversations = He.conversations, lt.timings = {
        ...lt.timings,
        ...He.timings
      }, lt.timings.total = Date.now() - xe, lt;
      let Ne;
      try {
        if (Ne = n(), !Ne) {
          const ot = e.workspaceContextService.getWorkspace().folders;
          ot.length > 0 && (Ne = await e.gitContextService.getGitRoot(ot[0].uri.fsPath));
        }
        lt.repoRoot = Ne;
      } catch (ot) {
        lt.errors.push(`Failed to get repo root: ${ot instanceof Error ? ot.message : String(ot)}`);
      }
      const tt = await ae(Ne);
      return lt.source = tt.source, lt.metrics = tt.metrics, lt.conversations = tt.conversations, lt.timings = {
        ...lt.timings,
        ...tt.timings
      }, lt.errors.push(...tt.errors), lt.timings.total = Date.now() - xe, lt;
    },
    ue = async () => {
      y(!0), k(void 0);
      try {
        const xe = await de();
        if (xe.metrics && f(xe.metrics), xe.conversations && _(xe.conversations), xe.errors.length > 0 && k(xe.errors.join("; ")), xe.metrics || xe.conversations) try {
          const lt = `cursorBlame:${t.options.commitId}`,
            He = JSON.stringify({
              metrics: xe.metrics ? xe.metrics.toJson() : void 0,
              conversations: xe.conversations ? xe.conversations.map(Ne => Ne.toJson()) : void 0,
              fetchedAt: Date.now()
            });
          await e.storageService.cursorDiskKVSet(lt, He), console.debug(`[CursorBlamePane] Stored commit metrics and conversations in cursorKV for commit ${t.options.commitId}`);
        } catch (lt) {
          console.warn("[CursorBlamePane] Failed to store results in cursorKV:", lt);
        }
      } catch (xe) {
        console.warn("[CursorBlamePane] Failed to fetch commit metrics:", xe), k(xe instanceof Error ? xe.message : "Failed to load AI metrics");
      } finally {
        y(!1);
      }
    },
    pe = xe => {
      const lt = xe.match(/\(?#(\d+)\)?/);
      if (lt) {
        const He = parseInt(lt[1], 10);
        if (!isNaN(He)) return He;
      }
    },
    me = async xe => {
      if (!w()) try {
        const lt = pe(xe);
        if (!lt) return;
        const He = e.instantiationService.invokeFunction(bt => bt.get(BPn));
        if (!(await He.hasGitHubConnection())) return;
        const tt = await e.gitContextService.getGitUpstreamURL(n()).catch(() => {});
        if (!tt || !tt.includes("github")) return;
        const ot = NIb(tt);
        if (!ot) return;
        const gt = HPi(tt);
        if (!gt) return;
        const pt = `https://${ot}/${gt}/pull/${lt}`,
          mt = await He.getOrFetchPRDetails(pt);
        if (mt?.pullRequest) {
          const bt = mt.pullRequest.state?.toLowerCase();
          bt === "merged" ? T("merged") : bt === "open" ? T("open") : bt === "closed" && T("closed");
        }
      } catch {}
    },
    fe = async xe => {
      if (!I()) try {
        const lt = e.instantiationService.invokeFunction(tt => tt.get(BPn));
        if (!(await lt.hasGitHubConnection())) return;
        const Ne = await lt.getCommitAuthorAvatar(xe);
        Ne && A(Ne);
      } catch {}
    };
  tu(() => {
    le();
  }), jn(() => {
    const xe = c();
    xe && me(xe.message || xe.description || "");
  }), jn(() => {
    const xe = c();
    xe?.sha && fe(xe.sha);
  }), Zn(() => {
    ie?.dispose(), re.dispose(), $.dispose();
  });
  const be = vt(() => {
      const xe = c();
      let lt;
      return xe ? lt = xe.description || t.options.message || "" : lt = t.options.message || "", AtI(lt.trim());
    }),
    ge = vt(() => {
      const xe = c();
      return xe?.date ? new Date(xe.date).getTime() : t.options.timestamp;
    }),
    _e = new Map(),
    Ee = new Map();
  Zn(() => {
    for (const [, xe] of _e) xe.hoverCleanup?.();
    _e.clear(), Ee.clear();
  });
  const ye = lB(),
    Te = (xe, lt) => {
      const He = !!xe.conversationId,
        Ne = new zg("", {
          isTrusted: !1,
          supportThemeIcons: !0
        });
      if (He && xe.conversationId) {
        const tt = lt.find(ot => ot.id === xe.conversationId);
        if (tt) {
          if (tt.title && Ne.appendMarkdown(`### ${Ce(tt.title)}

`), tt.tldr && Ne.appendMarkdown(`${Ce(tt.tldr)}

`), tt.summaryBullets.length > 0) {
            for (const ot of tt.summaryBullets) Ne.appendMarkdown(`- ${Ce(ot)}
`);
            Ne.appendMarkdown(`
`);
          }
        } else Ne.appendMarkdown(`### Agent Conversation

`);
      } else Ne.appendMarkdown(`### Tab Completion

`);
      return Ne;
    },
    Ce = xe => xe.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\\/g, "\\\\").replace(/\*/g, "\\*").replace(/_/g, "\\_").replace(/\[/g, "\\[").replace(/\]/g, "\\]").replace(/\(/g, "\\(").replace(/\)/g, "\\)").replace(/#/g, "\\#").replace(/`/g, "\\`"),
    De = 6,
    Re = xe => {
      let lt = 0;
      for (let He = 0; He < xe.length; He++) {
        const Ne = xe.charCodeAt(He);
        lt = (lt << 5) - lt + Ne, lt = lt & lt;
      }
      return Math.abs(lt) % De;
    },
    Me = (xe, lt) => {
      if (!xe) return lt ? "cursor-blame-glyph-agent-deleted" : "cursor-blame-glyph-agent";
      const He = Re(xe);
      return lt ? `cursor-blame-glyph-agent-deleted-conv-${He}` : `cursor-blame-glyph-agent-conv-${He}`;
    },
    Fe = (xe, lt, He, Ne, tt, ot) => {
      if (ot === "conversation") {
        const Wt = xe.goToFileUri?.path || xe.modifiedUri?.path || xe.originalUri?.path || "",
          nn = xe.modifiedUri?.toString() || xe.originalUri?.toString() || Wt,
          tn = Ee.get(nn);
        if (tn && tn.length > 0) {
          const Tn = (He ? He.getModifiedEditor() : lt).getModel();
          Tn && Tn.deltaDecorations(tn, []), Ee.delete(nn);
        }
        if (He) {
          const gn = `${nn}-original`,
            Tn = Ee.get(gn);
          if (Tn && Tn.length > 0) {
            const In = He.getOriginalEditor().getModel();
            In && In.deltaDecorations(Tn, []), Ee.delete(gn);
          }
        }
        return;
      }
      if (!Ne || !Ne.rangeAnnotations) return;
      const gt = xe.goToFileUri?.path || xe.modifiedUri?.path || xe.originalUri?.path || "",
        pt = gt.replace(/^\//, ""),
        mt = Ne.rangeAnnotations.find(Wt => {
          const nn = Wt.filePath.replace(/^\//, "");
          return nn === pt || pt.endsWith(nn);
        });
      if (!mt) return;
      const It = (He ? He.getModifiedEditor() : lt).getModel();
      if (!It) return;
      const Et = W.get(pt) || Array.from(W.entries()).find(([Wt]) => pt.endsWith(Wt) || Wt.endsWith(pt))?.[1],
        Tt = [],
        Gt = [];
      for (const Wt of mt.groups) {
        const nn = !!Wt.conversationId;
        if (Wt.operationType === "addition") {
          const tn = Te(Wt, tt || []);
          for (const gn of Wt.ranges) {
            let Tn;
            if (Et && (Tn = FIb({
              start: gn.start,
              end: gn.end
            }, Et)), !Tn) continue;
            const In = nn ? Me(Wt.conversationId, !1) : "cursor-blame-glyph-tab";
            Tt.push({
              range: new zt(Tn.start, 1, Tn.end, 1),
              options: {
                description: nn ? "cursor-blame-agent-line" : "cursor-blame-tab-line",
                isWholeLine: !0,
                className: nn ? "cursor-blame-line-agent" : "cursor-blame-line-tab",
                glyphMarginClassName: In,
                glyphMargin: {
                  position: che.Center
                },
                glyphMarginHoverMessage: tn
              }
            });
          }
        } else if (Wt.operationType === "deletion") {
          const tn = Te(Wt, tt || []),
            gn = xe.status === "deleted";
          for (const Tn of Wt.ranges) {
            let In;
            if (gn ? In = {
              start: Tn.start,
              end: Tn.end
            } : Et && (In = FIb({
              start: Tn.start,
              end: Tn.end
            }, {
              absoluteToEditor: Et.absoluteToOriginalEditor
            })), !In) continue;
            const en = nn ? Me(Wt.conversationId, !0) : "cursor-blame-glyph-tab-deleted",
              wn = {
                range: new zt(In.start, 1, In.end, 1),
                options: {
                  description: nn ? "cursor-blame-agent-line-deleted" : "cursor-blame-tab-line-deleted",
                  isWholeLine: !0,
                  className: nn ? "cursor-blame-line-agent-deleted" : "cursor-blame-line-tab-deleted",
                  glyphMarginClassName: en,
                  glyphMargin: {
                    position: che.Center
                  },
                  glyphMarginHoverMessage: tn
                }
              };
            gn ? Tt.push(wn) : He && Gt.push(wn);
          }
        }
      }
      const jt = xe.modifiedUri?.toString() || xe.originalUri?.toString() || gt,
        Ft = Ee.get(jt);
      if (Ft && It.deltaDecorations(Ft, []), Tt.length > 0) {
        const Wt = It.deltaDecorations([], Tt);
        Ee.set(jt, Wt);
      } else Ft && Ee.delete(jt);
      if (He && Gt.length > 0) {
        const nn = He.getOriginalEditor().getModel();
        if (nn) {
          const tn = `${jt}-original`,
            gn = Ee.get(tn);
          if (gn) {
            const Tn = nn.deltaDecorations(gn, Gt);
            Ee.set(tn, Tn);
          } else {
            const Tn = nn.deltaDecorations([], Gt);
            Ee.set(tn, Tn);
          }
        }
      }
    };
  jn(() => {
    const xe = p(),
      lt = g(),
      He = P();
    if (xe) for (const [, Ne] of _e) Fe(Ne.resource, Ne.editor, Ne.widget, xe, lt, He);
  }), jn(() => {
    if (!O) return;
    const xe = lt => {
      const He = (lt.metaKey || lt.ctrlKey) && lt.key.toLowerCase() === "f",
        Ne = (lt.metaKey || lt.ctrlKey) && lt.key.toLowerCase() === "g" && !lt.shiftKey,
        tt = (lt.metaKey || lt.ctrlKey) && lt.key.toLowerCase() === "g" && lt.shiftKey;
      if (He && N) {
        lt.preventDefault(), lt.stopPropagation();
        let ot;
        for (const [, {
          editor: gt
        }] of _e) if (gt.hasTextFocus()) {
          const pt = gt.getSelection();
          if (pt && !pt.isEmpty()) {
            const mt = gt.getModel();
            mt && pt.startLineNumber === pt.endLineNumber && (ot = mt.getValueInRange(pt)?.trim());
          }
          break;
        }
        N.isVisible() ? ot ? (N.updateSearchString(ot), setTimeout(() => N?.selectAllText(), 0)) : setTimeout(() => {
          N?.focusInput(), N?.selectAllText();
        }, 0) : (N.show(ot), setTimeout(() => {
          N?.focusInput(), ot && N?.selectAllText();
        }, 0));
      } else Ne && N ? (lt.preventDefault(), lt.stopPropagation(), N.isVisible() || (N.show(), setTimeout(() => N?.focusInput(), 0)), N.find(!1)) : tt && N && (lt.preventDefault(), lt.stopPropagation(), N.isVisible() || (N.show(), setTimeout(() => N?.focusInput(), 0)), N.find(!0));
    };
    O.addEventListener("keydown", xe, !0), Zn(() => {
      O?.removeEventListener("keydown", xe, !0);
    });
  });
  const we = vt(() => {
      const xe = p();
      if (!xe) return;
      const lt = xe.tabLinesAdded ?? 0,
        He = xe.tabLinesDeleted ?? 0,
        Ne = xe.agentLinesAdded ?? 0,
        tt = xe.agentLinesDeleted ?? 0,
        ot = xe.nonAiLinesAdded ?? 0,
        gt = xe.nonAiLinesDeleted ?? 0,
        pt = lt + Ne + ot,
        mt = He + tt + gt;
      if (pt + mt === 0) return;
      const It = new Set(),
        Et = new Map(),
        Tt = new Map();
      let Gt = 0,
        jt = 0;
      for (const Ci of xe.rangeAnnotations) for (const un of Ci.groups) {
        let Ln = 0;
        for (const Jn of un.ranges) Ln += Jn.end - Jn.start + 1;
        if (un.conversationId || (un.operationType === "addition" ? Gt += Ln : un.operationType === "deletion" && (jt += Ln)), un.model && un.conversationId) {
          if (It.add(un.model), un.operationType === "addition") {
            const Jn = Et.get(un.model) || 0;
            Et.set(un.model, Jn + Ln);
          } else if (un.operationType === "deletion") {
            const Jn = Tt.get(un.model) || 0;
            Tt.set(un.model, Jn + Ln);
          }
        } else un.conversationId;
      }
      const Ft = [];
      let Wt = 0,
        nn = 0;
      for (const Ci of It) {
        const un = Et.get(Ci) || 0,
          Ln = Tt.get(Ci) || 0,
          Jn = un + Ln;
        Wt += un, nn += Ln, Ft.push({
          model: Ci,
          linesAdded: un,
          linesDeleted: Ln,
          linesTotal: Jn
        });
      }
      Ft.sort((Ci, un) => un.linesTotal - Ci.linesTotal);
      const tn = Ne + tt,
        gn = Wt + nn,
        Tn = tn - gn;
      Tn > 0 && Ft.push({
        model: "unknown",
        linesAdded: Ne - Wt,
        linesDeleted: tt - nn,
        linesTotal: Tn
      });
      const In = xe.rangeAnnotations && xe.rangeAnnotations.length > 0,
        en = Ne === 0 && tt === 0 && lt >= Gt && He >= jt,
        wn = !In || en && (lt > Gt || He > jt),
        fn = wn ? lt : Gt,
        xn = wn ? He : jt,
        di = fn + xn,
        Vn = fn + Ne + ot,
        Ti = xn + tt + gt,
        hi = Vn + Ti;
      if (hi === 0) return;
      const Ai = Ft.map(Ci => ({
        ...Ci,
        percent: Ci.linesTotal / hi * 100
      }));
      return {
        tabLinesAdded: fn,
        tabLinesDeleted: xn,
        agentLinesAdded: Ne,
        agentLinesDeleted: tt,
        humanLinesAdded: ot,
        humanLinesDeleted: gt,
        totalAdded: Vn,
        totalDeleted: Ti,
        total: hi,
        tabPercent: di / hi * 100,
        agentPercent: tn / hi * 100,
        humanPercent: (ot + gt) / hi * 100,
        models: Array.from(It),
        agentByModel: Ai
      };
    }),
    [$e, Le] = Yt(!1),
    qe = () => {
      e.clipboardService.writeText(t.options.commitId), Le(!0), setTimeout(() => Le(!1), 2e3);
    },
    Ue = () => t.options.displayId || t.options.commitId.substring(0, 6),
    [Pe, Oe] = Yt(void 0);
  jn(() => {
    const xe = c();
    if (Oe(void 0), xe?.sha) {
      const lt = xe.sha;
      let He = !1;
      (async () => {
        try {
          const Ne = await e.gitContextService.getGitUpstreamURL(n()).catch(() => {});
          if (He || c()?.sha !== lt) return;
          if (Ne) {
            const tt = RtI(Ne, lt);
            !He && c()?.sha === lt && Oe(tt);
          }
        } catch (Ne) {
          console.warn("[CursorBlamePane] Failed to build GitHub commit URL:", Ne);
        }
      })(), Zn(() => {
        He = !0;
      });
    }
  });
  const Je = (xe, lt) => {
      const He = lt.getLineDecorations(xe);
      return !He || He.length === 0 ? !1 : He.some(Ne => Ne.options.glyphMarginHoverMessage && (Ne.options.glyphMargin?.position === che.Center || !Ne.options.glyphMargin?.position));
    },
    it = (xe, lt) => {
      let He, Ne, tt, ot, gt;
      const pt = () => {
          He && (He.dispose(), He = void 0), ye.hideHover(), Ne?.parentNode && Ne.parentNode.removeChild(Ne), Ne = void 0, ot = void 0, gt = void 0;
        },
        mt = (Ft, Wt) => {
          if (He && !He.isDisposed && ot === Ft && gt === Wt) return;
          const nn = Wt.getLineDecorations(Ft);
          if (!nn || nn.length === 0) return;
          const tn = nn.find(Ln => Ln.options.glyphMarginHoverMessage && (Ln.options.glyphMargin?.position === che.Center || !Ln.options.glyphMargin?.position));
          if (!tn?.options.glyphMarginHoverMessage) return;
          const gn = tn.options.glyphMarginHoverMessage,
            In = (Array.isArray(gn) ? gn : [gn])[0];
          if (!In || !In.value) return;
          pt();
          const en = Wt.getDomNode();
          if (!en) return;
          const wn = document.createElement("div");
          wn.style.position = "absolute", wn.style.opacity = "0", wn.style.zIndex = "-1";
          const fn = en.getBoundingClientRect(),
            xn = Wt.getLayoutInfo(),
            di = Wt.getTopForLineNumber(Ft),
            Vn = Wt.getScrollTop(),
            Ti = Wt.getOption(68),
            hi = fn.top + di - Vn,
            Ai = fn.left + xn.glyphMarginLeft,
            Ci = xn.glyphMarginWidth,
            un = Ti;
          wn.style.top = `${hi}px`, wn.style.left = `${Ai}px`, wn.style.width = `${Ci}px`, wn.style.height = `${un}px`, document.body.appendChild(wn), He = ye.showInstantHover({
            content: In,
            target: wn,
            appearance: {
              showPointer: !1
            },
            position: {
              hoverPosition: $u.RIGHT
            },
            persistence: {
              hideOnHover: !1,
              sticky: !1
            },
            additionalClasses: ["cursor-blame-gutter-hover"]
          }), Ne = wn, ot = Ft, gt = Wt;
        },
        bt = Ft => {
          Ft.key === "Escape" && He && !He.isDisposed && pt();
        };
      document.addEventListener("keydown", bt, !0);
      const It = Ft => {
          tt !== void 0 && (clearTimeout(tt), tt = void 0), !Ft.relatedTarget?.closest(".monaco-hover.cursor-blame-gutter-hover") && pt();
        },
        Et = xe.getDomNode();
      Et?.addEventListener("mouseleave", It);
      const Tt = xe.onMouseMove(Ft => {
        if (P() === "files") if (Ft.target.type === 2) {
          const Wt = Ft.target.position?.lineNumber,
            nn = xe.getDomNode();
          if (nn && Wt) if (Je(Wt, xe)) {
            if (nn.style.cursor = "pointer", ot !== Wt || gt !== xe || He?.isDisposed) {
              tt !== void 0 && clearTimeout(tt);
              const tn = DIb(e.configurationService);
              tt = setTimeout(() => {
                mt(Wt, xe), tt = void 0;
              }, tn);
            }
          } else nn.style.cursor = "", tt !== void 0 && (clearTimeout(tt), tt = void 0);
        } else {
          const Wt = xe.getDomNode();
          Wt && (Wt.style.cursor = ""), tt !== void 0 && (clearTimeout(tt), tt = void 0);
        }
      });
      let Gt,
        jt = null;
      if (lt) {
        const Ft = lt.getOriginalEditor();
        jt = Ft.getDomNode(), jt?.addEventListener("mouseleave", It), Gt = Ft.onMouseMove(Wt => {
          if (P() === "files") if (Wt.target.type === 2) {
            const nn = Wt.target.position?.lineNumber,
              tn = Ft.getDomNode();
            if (tn && nn) if (Je(nn, Ft)) {
              if (tn.style.cursor = "pointer", ot !== nn || gt !== Ft || He?.isDisposed) {
                tt !== void 0 && clearTimeout(tt);
                const gn = DIb(e.configurationService);
                tt = setTimeout(() => {
                  mt(nn, Ft), tt = void 0;
                }, gn);
              }
            } else tn.style.cursor = "", tt !== void 0 && (clearTimeout(tt), tt = void 0);
          } else {
            const nn = Ft.getDomNode();
            nn && (nn.style.cursor = ""), tt !== void 0 && (clearTimeout(tt), tt = void 0);
          }
        });
      }
      return () => {
        pt(), tt !== void 0 && clearTimeout(tt), document.removeEventListener("keydown", bt, !0), Et?.removeEventListener("mouseleave", It), jt?.removeEventListener("mouseleave", It), Tt.dispose(), Gt?.dispose();
      };
    },
    rt = new Set(),
    Ke = async (xe, lt) => {
      const He = xe.goToFileUri;
      if (!He) return;
      const Ne = e.workspaceContextService.asRelativePath(He, !1),
        tt = OIb({
          repoRoot: n(),
          fileUri: He,
          workspaceRelativePath: Ne
        });
      if (!tt) return;
      const ot = tt.path;
      if (!rt.has(ot)) {
        rt.add(ot);
        try {
          console.log("[CursorBlamePane] Lazy loading diff for:", ot);
          const gt = await e.gitContextService.getSingleFileDiff(t.options.commitId, ot, tt.cwd);
          if (!gt || gt.length === 0) {
            console.warn("[CursorBlamePane] No diff returned for:", ot), rt.delete(ot);
            return;
          }
          const pt = gt[0];
          if (!pt) {
            console.warn("[CursorBlamePane] Empty diff for:", ot), rt.delete(ot);
            return;
          }
          const mt = [],
            bt = [];
          for (const jt of pt.chunks || []) for (const Ft of jt.changes) (Ft.type === "del" || Ft.type === "normal") && mt.push(Ft.content.substring(1)), (Ft.type === "add" || Ft.type === "normal") && bt.push(Ft.content.substring(1));
          const It = mt.length > 0 ? mt.join(`
`) + `
` : "",
            Et = bt.length > 0 ? bt.join(`
`) + `
` : "";
          let Tt, Gt;
          if (xe.originalModel) {
            const jt = await xe.originalModel;
            jt?.object?.textEditorModel && (Tt = jt.object.textEditorModel, Tt.setValue(It));
          }
          if (xe.modifiedModel) {
            const jt = await xe.modifiedModel;
            jt?.object?.textEditorModel && (Gt = jt.object.textEditorModel, Gt.setValue(Et));
          }
          lt && Tt && Gt && lt.setModel({
            original: Tt,
            modified: Gt
          }), console.log("[CursorBlamePane] Successfully loaded diff for:", ot);
        } catch (gt) {
          console.error("[CursorBlamePane] Failed to lazy load diff for:", ot, gt), rt.delete(ot);
        }
      }
    },
    nt = (xe, lt, He) => {
      const Ne = xe.modifiedUri?.toString() || xe.originalUri?.toString() || xe.goToFileUri?.toString() || "";
      if (!Ne) return;
      const tt = it(lt, He);
      _e.set(Ne, {
        resource: xe,
        editor: lt,
        widget: He,
        hoverCleanup: tt
      }), d() && Ke(xe, He);
      const ot = p(),
        gt = g();
      ot && Fe(xe, lt, He, ot, gt, P());
    },
    ze = xe => {
      const lt = xe.modifiedUri?.toString() || xe.originalUri?.toString() || xe.goToFileUri?.toString() || "";
      if (!lt) return;
      const He = _e.get(lt);
      He?.hoverCleanup && He.hoverCleanup(), _e.delete(lt), Ee.delete(lt), Ee.delete(`${lt}-original`);
    },
    ct = vt(() => {
      const xe = c()?.author || t.options.author;
      if (!xe) return;
      const lt = we(),
        He = lt !== void 0 && (lt.tabPercent > 0 || lt.agentPercent > 0);
      return {
        username: xe,
        avatarUrl: I(),
        createdAt: ge() ? new Date(ge()).toISOString() : void 0,
        hasAgentContribution: He
      };
    });
  return Ie(TtI, {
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
      return c()?.message || t.options.subject;
    },
    get summary() {
      return be();
    },
    summaryMaxHeight: 300,
    summaryIsTrusted: !1,
    get status() {
      return w() ?? t.options.status;
    },
    get authorInfo() {
      return ct();
    },
    get additionalMetaSections() {
      return Ie(HtI, {
        get stats() {
          return we();
        },
        get isLoading() {
          return b();
        },
        get author() {
          return c()?.author || t.options.author;
        },
        get availableModels() {
          return e.aiSettingsService.getAvailableModelsWithStatus();
        }
      });
    },
    beforeFilesContent: () => {
      if (!d()) return null;
      const xe = c()?.diff?.length ?? 0;
      return (() => {
        var lt = FtI(),
          He = lt.firstChild,
          Ne = He.nextSibling,
          tt = Ne.firstChild,
          ot = tt.nextSibling,
          gt = ot.nextSibling;
        return je(Ne, xe, ot), Wn(() => Lr(He, ni.asClassName(yt.info))), lt;
      })();
    },
    actionBarLeft: () => (() => {
      var xe = BtI(),
        lt = xe.firstChild,
        He = lt.firstChild,
        Ne = He.nextSibling;
      return lt.addEventListener("click", qe), je(Ne, Ue), je(xe, Ie(Z_, {
        get class() {
          return `review-pr-copy-branch-button ${$e() ? "review-pr-copy-success" : ""}`;
        },
        get codicon() {
          return $e() ? yt.check : yt.copyTwo;
        },
        iconClass: "!text-[12px]",
        get hintText() {
          return $e() ? "Copied" : "Copy commit SHA";
        },
        size: 12,
        onClick: qe
      }), null), Wn(tt => {
        var ot = `Click to copy: ${t.options.commitId}`,
          gt = ni.asClassName(yt.gitCommit);
        return ot !== tt.e && So(lt, "title", tt.e = ot), gt !== tt.t && Lr(He, tt.t = gt), tt;
      }, {
        e: void 0,
        t: void 0
      }), xe;
    })(),
    actionBarRight: () => (() => {
      var xe = UtI(),
        lt = xe.firstChild,
        He = lt.nextSibling;
      return xe.addEventListener("click", () => {
        const Ne = Pe();
        Ne && (e.analyticsService.trackEvent("cursor_blame.open_commit_in_github_clicked"), e.openerService.open(st.parse(Ne), {
          openExternal: !0
        }));
      }), Wn(Ne => {
        var tt = !Pe(),
          ot = ni.asClassName(yt.linkExternal);
        return tt !== Ne.e && (xe.disabled = Ne.e = tt), ot !== Ne.t && Lr(He, Ne.t = ot), Ne;
      }, {
        e: void 0,
        t: void 0
      }), xe;
    })(),
    get showGroupBySelector() {
      return Y().length > 0;
    },
    get conversationCount() {
      return Y().length;
    },
    defaultGroupingMode: "files",
    onGroupingModeChange: M,
    get resourceGroups() {
      return Y();
    },
    get groupedSectionTitle() {
      return Y().length > 0 ? "Agent conversations" : void 0;
    },
    get secondarySectionTitle() {
      return Q().length > 0 ? "Non-agent files" : void 0;
    },
    get secondarySectionResources() {
      return Q();
    },
    get defaultCollapsed() {
      return ee();
    },
    onScroll: te,
    onDiffEditorMount: nt,
    onDiffEditorUnmount: ze,
    mountedEditors: _e,
    onFindWidgetCreated: U,
    containerRef: j,
    skipComposerContext: !0
  });
}