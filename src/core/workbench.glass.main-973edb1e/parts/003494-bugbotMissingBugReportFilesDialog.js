bugbotMissingBugReportFilesDialog(t, e) {
      const n = t;
      return {
        title: n ? "Missing bug report files" : "Incorrect Workspace",
        message: n ? e !== void 0 && e.length > 0 ? `This repository is correct, but the bug report paths are not on disk in your current checkout \u2014 they may only exist after you check out branch "${e}".

You can try the branch checkout flow again from the Bugbot link, or continue to create the agent without opening those files.` : `This repository is correct, but the bug report paths are not on disk in your current checkout (check out the expected branch or sync your tree).

You can continue to create the agent without opening those files.` : `The files referenced by the bug report are not present in your current workspace.

Please open the correct workspace and try again.`
      };
    }
    appendUnresolvedFilesToMessagePlain(t, e) {
      return MoI(t, e);
    }
    bugbotMessageToLexicalRichText(t) {
      return JSON.stringify({
        root: {
          type: "root",
          version: 1,
          children: [{
            type: "paragraph",
            version: 1,
            format: "",
            indent: 0,
            direction: "ltr",
            children: [{
              type: "text",
              version: 1,
              detail: 0,
              format: 0,
              mode: "normal",
              style: "",
              text: t
            }]
          }],
          format: "",
          indent: 0,
          direction: "ltr"
        }
      });
    }
    appendUnresolvedFilesToMessage(t, e, n) {
      const i = this.appendUnresolvedFilesToMessagePlain(e, n),
        r = this.composerDataService.getHandleIfLoaded(t);
      return r && this.composerDataService.getComposerData(r) && this.composerDataService.updateComposerData(r, {
        text: i,
        richText: this.bugbotMessageToLexicalRichText(i)
      }), i;
    }
    async handleBugBotDeeplinkGlassEmptyDraftHandoff(t, e, n, i) {
      const r = e.glassEmptyDraftHandoff.onHandoff;
      let s = eqc(`Verify this issue exists and fix it:

${t.description}`, t.locations);
      const o = [],
        a = n ? this.getComposer(n) : void 0,
        l = e?.fromEditor === !0 ? void 0 : i;
      for (const u of t.locations) {
        const d = await this.resolveBugUriAcrossWorkspaces(u.file, a, !!e?.fromEditor, l);
        if (!d) {
          o.push({
            file: u.file,
            startLine: u.startLine,
            endLine: u.endLine
          });
          continue;
        }
        let h, p;
        try {
          let _ = this.modelService.getModel(d);
          if (!_) {
            const b = await this.composerTextModelService.createModelReference(d, void 0, !0);
            _ = b.object.textEditorModel, p = b;
          }
          if (_ && u.startLine && u.endLine && u.startLine > 0 && u.endLine >= u.startLine) {
            const b = [],
              y = Math.min(u.endLine, _.getLineCount());
            for (let S = u.startLine; S <= y; S++) b.push(_.getLineContent(S));
            b.length > 0 && (h = b);
          }
        } catch (_) {
          this._composerLogService.warn(`[composer] Error reading lines ${u.startLine}-${u.endLine} from ${d.toString()}:`, _);
        } finally {
          p?.dispose();
        }
        if (!h) {
          this._composerLogService.warn("[composer] no file contents for", u.file), o.push({
            file: u.file,
            startLine: u.startLine,
            endLine: u.endLine
          });
          continue;
        }
        const f = xi(),
          g = this.getCodeSelectionFromBugBotLocation(u, h, this.workspaceContextService, this.languageService, {
            uuid: f
          });
        if (!g) {
          this._composerLogService.warn("[composer] no selection for", u), o.push({
            file: u.file,
            startLine: u.startLine,
            endLine: u.endLine
          });
          continue;
        }
        s += `

${g.text}`;
      }
      s = this.appendUnresolvedFilesToMessagePlain(s, o);
      const c = this.bugbotMessageToLexicalRichText(s);
      await r({
        text: s,
        richText: c
      }), e?.fromEditor || (await this.logBugbotDeeplink(NFe.HANDLED_CHAT_CREATED, t.id ?? "unknown"));
    }
    async getCurrentBranchForBugbotDeeplink(t, e) {
      const n = async () => {
          if (e?.waitForGitProvider === !0) try {
            await Promise.race([this.gitContextService?.waitForGitContextProvider() ?? Promise.resolve(), new Promise(a => {
              setTimeout(a, e?.waitTimeoutMs ?? 1e4);
            })]);
          } catch (a) {
            this._composerLogService.error("[composer] Failed while waiting for Git context provider", a);
          }
          let s, o;
          try {
            s = await this.gitContextService?.getCurrentBranch(t !== void 0 ? {
              cwd: t
            } : void 0);
          } catch (a) {
            o = a;
          }
          return {
            resolvedBranchName: s,
            branchResolutionError: o
          };
        },
        {
          resolvedBranchName: i,
          branchResolutionError: r
        } = e?.waitForGitProvider === !0 ? await this.progressService.withProgress({
          location: 15,
          title: `Opening link: resolving branch ${e?.targetBranchName ?? "..."}`,
          cancellable: !1,
          type: "loading",
          delay: 150
        }, async () => n()) : await n();
      if (r !== void 0) throw this._composerLogService.error("[composer] Failed to determine current Git branch", r), r;
      return i;
    }
    async withBugbotBackgroundProgress(t, e) {
      return await this.progressService.withProgress({
        location: 15,
        title: t,
        cancellable: !1,
        type: "loading",
        delay: 150
      }, async () => e());
    }
    getCodeSelectionFromBugBotLocation(t, e, n, i, r) {
      const s = t.startLine > 0 && t.endLine >= t.startLine;
      let o;
      if (s && e.length >= t.endLine ? o = e.slice(t.startLine - 1, t.endLine) : s && t.startLine <= e.length ? o = e.slice(t.startLine - 1) : o = e, o.length === 0) return;
      const a = n.resolveRelativePath(t.file);
      if (!a) return;
      const l = o.join(`
`),
        c = dyn(l),
        u = e[0] || "",
        h = `\`\`\`${i.guessLanguageIdByFilepathOrFirstLine(a, u) || "plaintext"}
${c ?? ""}
\`\`\``;
      return {
        uri: a,
        uuid: r?.uuid,
        summarizationStrategy: r?.summarizationStrategy,
        text: h,
        rawText: l,
        addedWithoutMention: r?.addedWithoutMention,
        range: {
          selectionStartLineNumber: t.startLine,
          selectionStartColumn: 1,
          positionLineNumber: t.endLine,
          positionColumn: o[o.length - 1]?.length ?? 1
        }
      };
    }
    async handleBugBotDeeplink(t, e, n) {
      const i = this.workspaceContextService.getWorkspace().folders,
        r = await this._maybeRerouteBugbotDeeplinkFromRootWorkspace(n?.repoOwner, n?.repoName, w => w.handleBugBotDeeplink(t, e, n));
      if (r.rerouted) return r.composerId;
      let s,
        o = !1,
        a = !1;
      if (n?.glassValidatedRepoWorkspace === !0 && i.length > 0) s = i[0], o = !0;else if (n?.repoOwner !== void 0 && n?.repoName !== void 0 && (s = await this.withBugbotBackgroundProgress(`Opening link: resolving workspace ${n.repoOwner}/${n.repoName}`, async () => await this._findWorkspaceFolderForRepo(n.repoOwner, n.repoName)), o = s !== void 0, s === void 0)) {
        await this.logBugbotDeeplink(NFe.HANDLED_DIALOG_SHOWN, t.id ?? "unknown");
        const w = n?.glassPickWorkspaceAndRetryBugbotDeeplink,
          T = w !== void 0,
          I = await this.prettyDialogService.openDialog({
            title: "Workspace Not Found",
            message: T ? `This link is for ${n.repoOwner}/${n.repoName}, but Cursor doesn't have a local workspace open for that repository yet.

Open the folder where you cloned this repository to continue.` : `This link is for ${n.repoOwner}/${n.repoName}, but Cursor doesn't have a local workspace open for that repository yet.

Add this repository from the sidebar, then try the link again.`,
            primaryButton: T ? {
              id: "openWorkspace",
              label: "Open Workspace"
            } : {
              id: "ok",
              label: "OK"
            },
            extraButtons: T ? [{
              id: "cancel",
              label: "Cancel",
              type: "secondary"
            }] : []
          });
        T && I === "openWorkspace" && w({
          kind: "single",
          repoOwner: n.repoOwner,
          repoName: n.repoName,
          branchName: e,
          bugReport: t
        });
        return;
      }
      s === void 0 && i.length > 0 && (s = i[0], a = !0);
      const l = s !== void 0 ? s.uri.scheme === "file" ? s.uri.fsPath : s.uri.path : void 0,
        c = s !== void 0 ? s.uri : void 0;
      if (e) try {
        const w = await this.getCurrentBranchForBugbotDeeplink(l, {
          waitForGitProvider: n?.glassValidatedRepoWorkspace === !0,
          targetBranchName: e
        });
        if (w !== e) {
          await this.logBugbotDeeplink(NFe.HANDLED_DIALOG_SHOWN, t.id ?? "unknown");
          const T = await this.prettyDialogService.openDialog({
            title: "Incorrect Branch",
            message: `This link refers to branch "${e}", but your current workspace is on ${w ?? "an unknown branch"}.

Please checkout the correct branch and try again.`,
            primaryButton: {
              id: "checkout",
              label: "Checkout Branch"
            },
            extraButtons: [{
              id: "continue",
              label: "Continue Anyway",
              type: "secondary"
            }]
          });
          if (T === "checkout") try {
            const I = l !== void 0 ? {
              cwd: l
            } : void 0;
            return await this.withBugbotBackgroundProgress(`Checking out branch ${e}...`, async () => await this.gitContextService.checkoutAndPull(e, I)), await this.handleBugBotDeeplink(t, e, n);
          } catch (I) {
            this._composerLogService.error("[composer] Failed to checkout branch", I), I instanceof Error && I.message !== "Aborting checkout and pull" && this._notificationService.error("Failed to checkout branch");
          } else if (T !== "continue") return;
        }
      } catch (w) {
        this._composerLogService.error("[composer] Failed to determine current Git branch", w);
      }
      const u = this.composerDataService.selectedComposerId,
        d = this.instantiationService.invokeFunction(w => w.get(iKe)).getSnapshot()?.composerId,
        h = u ? this.composerDataService.getHandleIfLoaded(u) : void 0,
        p = n?.fromEditor ? d ?? u : u;
      if (!n?.fromEditor) {
        const w = t.locations.map(A => A.file),
          T = h ? this.getComposer(h) : void 0,
          I = [];
        for (const A of w) (await this.resolveBugUriAcrossWorkspaces(A, T, !1, c)) || I.push(A);
        if (I.length > 0) {
          const {
            title: A,
            message: P
          } = this.bugbotMissingBugReportFilesDialog(o, e);
          if (await this.logBugbotDeeplink(NFe.HANDLED_DIALOG_SHOWN, t.id ?? "unknown"), (await this.prettyDialogService.openDialog({
            title: A,
            message: P,
            primaryButton: {
              id: "cancel",
              label: "Cancel"
            },
            extraButtons: [{
              id: "continue",
              label: "Continue Anyway"
            }]
          })) !== "continue") return;
        }
      }
      if (!n?.fromEditor && t.locations.length > 0) {
        const w = t.locations[0],
          T = await this.resolveBugUriAcrossWorkspaces(w.file, h ? this.getComposer(h) : void 0, !1, c);
        if (T) try {
          await this.editorService.openEditor({
            resource: T,
            options: {
              selection: {
                startLineNumber: w.startLine,
                startColumn: 1,
                endLineNumber: w.endLine,
                endColumn: 1
              },
              pinned: !0,
              preserveFocus: !1
            }
          });
        } catch (I) {
          this._composerLogService.error("[composer] Failed to open file from bug report", I);
        }
      }
      const f = n?.glassEmptyDraftHandoff;
      if (f) return await this.handleBugBotDeeplinkGlassEmptyDraftHandoff(t, {
        ...n,
        glassEmptyDraftHandoff: f
      }, h, c);
      let g = p,
        _ = !1;
      if (!n?.fromEditor || !g) {
        const w = await this.createComposer({
          partialState: {
            unifiedMode: "agent"
          },
          openInNewTab: !0
        });
        _ = w?.composerId !== void 0, g = w?.composerId ?? g;
      } else if (g) {
        const w = g;
        this.handleOpenComposer(w), g = this.composerDataService.resolveComposerIdToSelected(w);
      }
      const b = this.composerDataService.getHandleIfLoaded(g);
      if (!b) {
        this._composerLogService.error("[composer] fixBug: composer not loaded");
        return;
      }
      this.composerContextService.removeAllListContext({
        composerHandle: b,
        contextType: "fileSelections"
      }), this.composerContextService.addContext({
        composerHandle: b,
        contextType: "gitDiffFromBranchToMain",
        value: !0,
        shouldShowPreview: !1
      });
      let y = eqc(`Verify this issue exists and fix it:

${t.description}`, t.locations);
      this.composerDataService.updateComposerData(b, {
        text: y,
        richText: JSON.stringify({
          root: {
            type: "root",
            version: 1,
            children: [{
              type: "paragraph",
              version: 1,
              format: "",
              indent: 0,
              direction: "ltr",
              children: [{
                type: "text",
                version: 1,
                detail: 0,
                format: 0,
                mode: "normal",
                style: "",
                text: y
              }]
            }],
            format: "",
            indent: 0,
            direction: "ltr"
          }
        })
      });
      const S = [],
        k = n?.fromEditor === !0 ? void 0 : c;
      for (const w of t.locations) {
        const T = await this.resolveBugUriAcrossWorkspaces(w.file, this.getComposer(b), !!n?.fromEditor, k);
        if (!T) {
          this._composerLogService.error("[composer] no uri for", w.file), S.push({
            file: w.file,
            startLine: w.startLine,
            endLine: w.endLine
          });
          continue;
        }
        let I;
        if (w.startLine && w.endLine && w.startLine > 0 && w.endLine >= w.startLine) {
          let M;
          try {
            let N = this.modelService.getModel(T);
            if (!N) {
              const O = this.composerDataService.getHandleIfLoaded(g),
                U = O ? this.composerDataService.getComposerData(O) : void 0,
                j = await this.composerTextModelService.createModelReference(T, U, !0);
              N = j.object.textEditorModel, M = j;
            }
            if (N) {
              const O = [],
                U = Math.min(w.endLine, N.getLineCount());
              for (let j = w.startLine; j <= U; j++) O.push(N.getLineContent(j));
              O.length > 0 && (I = O);
            }
          } catch (N) {
            this._composerLogService.warn(`[composer] Error reading lines ${w.startLine}-${w.endLine} from ${T.toString()}:`, N);
          } finally {
            M?.dispose();
          }
        }
        if (!I) {
          this._composerLogService.warn("[composer] no file contents for", w.file), S.push({
            file: w.file,
            startLine: w.startLine,
            endLine: w.endLine
          });
          continue;
        }
        const A = xi(),
          P = this.getCodeSelectionFromBugBotLocation(w, I, this.workspaceContextService, this.languageService, {
            uuid: A
          });
        if (!P) {
          this._composerLogService.warn("[composer] no selection for", w), S.push({
            file: w.file,
            startLine: w.startLine,
            endLine: w.endLine
          });
          continue;
        }
        this.addCodeSelectionWithInlineMention(g, P, "editor"), this._composerLogService.info("[bugReport] Added selection with inline pill for", T.toString());
      }
      if (y = this.appendUnresolvedFilesToMessage(g, y, S), this.composerEventService.fireShouldForceText({
        composerId: g
      }), this.composerViewsService.focus(g, !0), t.id) {
        const w = this.composerDataService.getComposerData(b);
        if (w) {
          const T = w.bugIds ?? [];
          T.includes(t.id) || this.composerDataService.updateComposerData(b, {
            bugIds: [...T, t.id]
          });
        }
      }
      return n?.fromEditor || (await this.logBugbotDeeplink(NFe.HANDLED_CHAT_CREATED, t.id ?? "unknown")), await this.composerDataService.saveComposers(), g;
    }
    async logBugbotDeeplink(t, e) {
      try {
        await (await this.cursorAuthenticationService.dashboardClient()).recordBugbotDeeplinkEvent(new XZr({
          bugId: e,
          event: t
        }));
      } catch (n) {
        this._composerLogService.error("[composer] Failed to log deeplink event", n);
      }
    }
    async handleBugBotFixAll(t) {
      return this.handleBugBotFixAllInternal(t, {
        resolveFromEditor: !0
      });
    }
    async handleBugBotMultipleDeeplink(t, e, n) {
      if (t.length === 0) return;
      const i = this.workspaceContextService.getWorkspace().folders,
        r = await this._maybeRerouteBugbotDeeplinkFromRootWorkspace(n?.repoOwner, n?.repoName, g => g.handleBugBotMultipleDeeplink(t, e, n));
      if (r.rerouted) return r.composerId;
      let s,
        o = !1;
      if (n?.glassValidatedRepoWorkspace === !0 && i.length > 0) s = i[0], o = !0;else if (n?.repoOwner !== void 0 && n?.repoName !== void 0 && (s = await this.withBugbotBackgroundProgress(`Opening link: resolving workspace ${n.repoOwner}/${n.repoName}`, async () => await this._findWorkspaceFolderForRepo(n.repoOwner, n.repoName)), o = s !== void 0, s === void 0)) {
        await this.logBugbotDeeplink(NFe.HANDLED_DIALOG_SHOWN, t[0]?.id ?? "multiple");
        const g = n?.glassPickWorkspaceAndRetryBugbotDeeplink,
          _ = g !== void 0,
          b = await this.prettyDialogService.openDialog({
            title: "Workspace Not Found",
            message: _ ? `This link is for ${n.repoOwner}/${n.repoName}, but Cursor doesn't have a local workspace open for that repository yet.

Open the folder where you cloned this repository to continue.` : `This link is for ${n.repoOwner}/${n.repoName}, but Cursor doesn't have a local workspace open for that repository yet.

Add this repository from the sidebar, then try the link again.`,
            primaryButton: _ ? {
              id: "openWorkspace",
              label: "Open Workspace"
            } : {
              id: "ok",
              label: "OK"
            },
            extraButtons: _ ? [{
              id: "cancel",
              label: "Cancel",
              type: "secondary"
            }] : []
          });
        _ && b === "openWorkspace" && g({
          kind: "multiple",
          repoOwner: n.repoOwner,
          repoName: n.repoName,
          branchName: e,
          bugReports: t
        });
        return;
      }
      s === void 0 && i.length > 0 && (s = i[0]);
      const a = s !== void 0 ? s.uri.scheme === "file" ? s.uri.fsPath : s.uri.path : void 0,
        l = s !== void 0 ? s.uri : void 0;
      if (e !== void 0) try {
        const g = await this.getCurrentBranchForBugbotDeeplink(a, {
          waitForGitProvider: n?.glassValidatedRepoWorkspace === !0,
          targetBranchName: e
        });
        if (g !== e) {
          await this.logBugbotDeeplink(NFe.HANDLED_DIALOG_SHOWN, "multiple");
          const _ = await this.prettyDialogService.openDialog({
            title: "Incorrect Branch",
            message: `This link refers to branch "${e}", but your current workspace is on ${g ?? "an unknown branch"}.

Please checkout the correct branch and try again.`,
            primaryButton: {
              id: "checkout",
              label: "Checkout Branch"
            },
            extraButtons: [{
              id: "continue",
              label: "Continue Anyway",
              type: "secondary"
            }]
          });
          if (_ === "checkout") try {
            const b = a !== void 0 ? {
              cwd: a
            } : void 0;
            return await this.withBugbotBackgroundProgress(`Checking out branch ${e}...`, async () => await this.gitContextService.checkoutAndPull(e, b)), await this.handleBugBotMultipleDeeplink(t, e, n);
          } catch (b) {
            this._composerLogService.error("[composer] Failed to checkout branch", b), b instanceof Error && b.message !== "Aborting checkout and pull" && this._notificationService.error("Failed to checkout branch");
          } else if (_ !== "continue") return;
        }
      } catch (g) {
        this._composerLogService.error("[composer] Failed to determine current Git branch", g);
      }
      const c = this.composerDataService.selectedComposerId,
        u = c ? this.composerDataService.getHandleIfLoaded(c) : void 0,
        d = u ? this.getComposer(u) : void 0,
        h = t.flatMap(g => g.locations.map(_ => _.file)),
        p = [];
      for (const g of h) (await this.resolveBugUriAcrossWorkspaces(g, d, !1, l)) || p.push(g);
      if (p.length > 0) {
        const {
          title: g,
          message: _
        } = this.bugbotMissingBugReportFilesDialog(o, e);
        if (await this.logBugbotDeeplink(NFe.HANDLED_DIALOG_SHOWN, "multiple"), (await this.prettyDialogService.openDialog({
          title: g,
          message: _,
          primaryButton: {
            id: "cancel",
            label: "Cancel"
          },
          extraButtons: [{
            id: "continue",
            label: "Continue Anyway"
          }]
        })) !== "continue") return;
      }
      const f = await this.handleBugBotFixAllInternal(t, {
        resolveFromEditor: !1,
        preferredWorkspaceRoot: l,
        focusComposer: !0
      });
      return f !== void 0 && (await this.logBugbotDeeplink(NFe.HANDLED_CHAT_CREATED, "multiple")), f;
    }
    async handleBugBotFixAllInternal(t, e) {
      if (t.length === 0) return;
      const n = this.composerDataService.selectedComposerId;
      let r = this.instantiationService.invokeFunction(p => p.get(iKe)).getSnapshot()?.composerId ?? n,
        s = r;
      r ? (this.handleOpenComposer(r), s = this.composerDataService.resolveComposerIdToSelected(r)) : (r = (await this.createComposer({
        partialState: {
          unifiedMode: "agent"
        },
        openInNewTab: !0
      }))?.composerId ?? r, s = r);
      const o = s,
        a = this.composerDataService.getHandleIfLoaded(o);
      if (!a) {
        this._composerLogService.error("[composer] handleBugBotFixAll: composer not loaded");
        return;
      }
      this.composerContextService.removeAllListContext({
        composerHandle: a,
        contextType: "fileSelections"
      }), this.composerContextService.addContext({
        composerHandle: a,
        contextType: "gitDiffFromBranchToMain",
        value: !0,
        shouldShowPreview: !1
      });
      let l = `Verify these issues exist and fix them:

`;
      for (let p = 0; p < t.length; p++) {
        const f = t[p];
        l += `Bug ${p + 1}:
${f.description}

`;
      }
      const c = t.flatMap(p => p.locations);
      c.length > 0 && (l = eqc(l.trimEnd(), c)), this.composerDataService.updateComposerData(a, {
        text: l,
        richText: JSON.stringify({
          root: {
            type: "root",
            version: 1,
            children: [{
              type: "paragraph",
              version: 1,
              format: "",
              indent: 0,
              direction: "ltr",
              children: [{
                type: "text",
                version: 1,
                detail: 0,
                format: 0,
                mode: "normal",
                style: "",
                text: l
              }]
            }],
            format: "",
            indent: 0,
            direction: "ltr"
          }
        })
      });
      const u = [],
        d = e.resolveFromEditor === !0 ? void 0 : e.preferredWorkspaceRoot;
      for (const p of t) for (const f of p.locations) {
        const g = await this.resolveBugUriAcrossWorkspaces(f.file, a ? this.getComposer(a) : void 0, e.resolveFromEditor, d);
        if (!g) {
          this._composerLogService.error("[composer] no uri for", f.file), u.push({
            file: f.file,
            startLine: f.startLine,
            endLine: f.endLine
          });
          continue;
        }
        let _;
        if (f.startLine && f.endLine && f.startLine > 0 && f.endLine >= f.startLine) {
          let S;
          try {
            let k = this.modelService.getModel(g);
            if (!k) {
              const w = this.composerDataService.getHandleIfLoaded(o),
                T = w ? this.composerDataService.getComposerData(w) : void 0,
                I = await this.composerTextModelService.createModelReference(g, T, !0);
              k = I.object.textEditorModel, S = I;
            }
            if (k) {
              const w = [],
                T = Math.min(f.endLine, k.getLineCount());
              for (let I = f.startLine; I <= T; I++) w.push(k.getLineContent(I));
              w.length > 0 && (_ = w);
            }
          } catch (k) {
            this._composerLogService.warn(`[composer] Error reading lines ${f.startLine}-${f.endLine} from ${g.toString()}:`, k);
          } finally {
            S?.dispose();
          }
        }
        if (!_) {
          this._composerLogService.warn("[composer] no file contents for", f.file), u.push({
            file: f.file,
            startLine: f.startLine,
            endLine: f.endLine
          });
          continue;
        }
        const b = xi(),
          y = this.getCodeSelectionFromBugBotLocation(f, _, this.workspaceContextService, this.languageService, {
            uuid: b
          });
        if (!y) {
          this._composerLogService.warn("[composer] no selection for", f), u.push({
            file: f.file,
            startLine: f.startLine,
            endLine: f.endLine
          });
          continue;
        }
        this.addCodeSelectionWithInlineMention(o, y, "editor"), this._composerLogService.info("[bugReport] Added selection with inline pill for", g.toString());
      }
      l = this.appendUnresolvedFilesToMessage(o, l, u), this.composerEventService.fireShouldForceText({
        composerId: o
      }), e.focusComposer === !0 && this.composerViewsService.focus(o, !0);
      const h = t.map(p => p.id).filter(p => !!p);
      if (h.length > 0) {
        const p = this.composerDataService.getHandleIfLoaded(o),
          f = p ? this.composerDataService.getComposerData(p) : void 0;
        if (p && f) {
          const g = f.bugIds ?? [],
            _ = h.filter(b => !g.includes(b));
          _.length > 0 && this.composerDataService.updateComposerData(p, {
            bugIds: [...g, ..._]
          });
        }
      }
      return await this.composerDataService.saveComposers(), o;
    }
    getModelConfigForNewComposer(t, e) {
      return t || f0v(this.modelConfigService.getModelConfig("composer"), {
        lastSingleModelPreference: this.aiSettingsService.getLastSingleModelPreference("composer"),
        availableModels: this.aiSettingsService.getAvailableModelsReactive()
      });
    }
    async waitForComposerData(t, e = 5e3, n = 100) {
      const i = Date.now();
      for (; Date.now() - i < e;) {
        const r = this.composerDataService.selectedComposerHandle;
        if (r && r.data.composerId === t) return r;
        try {
          const s = await this.composerDataService.getComposerHandleById(t);
          if (s && s.data) return s;
        } catch (s) {
          this._composerLogService.debug(`[ComposerService.waitForComposerData] Failed to get handle for ${t}:`, s);
        }
        await new Promise(s => setTimeout(s, n));
      }
      this._composerLogService.warn(`[ComposerService.waitForComposerData] Timeout waiting for composer ${t} after ${e}ms`);
    }
    async _prepareCommitMessage(t, e) {
      try {
        const n = await this.gitContextService.executeGitCommand(t, ["-c", "diff.autoRefreshIndex=false", "diff", "HEAD", "--patch"]);
        if (!n.trim()) return this.logService.info("[composer.pr] No uncommitted changes found"), this._notificationService?.notify?.({
          severity: ii.Info,
          message: "No changes to commit"
        }), {
          message: "",
          hasDiff: !1
        };
        const i = await this.aiService.getExplicitContext(),
          r = await this.aiService.generateCommitMessage({
            diffs: [n],
            previousCommitMessages: [],
            explicitContext: i
          });
        return {
          message: r && r.trim().length > 0 ? r.trim() : e && e.trim() || "Apply changes",
          hasDiff: !0
        };
      } catch (n) {
        return this.logService.error("[composer.pr] Failed to prepare commit message:", n), this._notificationService?.notify?.({
          severity: ii.Error,
          message: "Failed to check for changes"
        }), null;
      }
    }
    async _stageAndCommit(t, e, n) {
      try {
        await this.gitContextService.executeGitCommand(t, ["add", "-A"]);
      } catch (r) {
        return this.logService.error("[composer.pr] Failed to stage files:", r), this._notificationService?.notify?.({
          severity: ii.Error,
          message: "Failed to stage changes. Please check file permissions and try again."
        }), !1;
      }
      const i = this.sanitizeCommitMessage(e, n && n.trim() || "Apply changes");
      try {
        return this.logService.info(`[composer.pr] Committing changes: ${i.substring(0, 50)}...`), await this.gitContextService.executeGitCommand(t, ["commit", "-m", i, "--no-verify"]), !0;
      } catch (r) {
        const s = this.formatGitErrorMessage(r, "Failed to commit changes");
        return this.logService.error("[composer.pr] Failed to commit changes:", r), this._notificationService?.notify?.({
          severity: ii.Error,
          message: s
        }), !1;
      }
    }
    async _pushBranch(t, e, n = !0) {
      try {
        if (n) this.logService.info(`[composer.pr] Pushing branch to origin: ${e}`), await this.gitContextService.executeGitCommand(t, ["push", "--set-upstream", "origin", e]);else try {
          await this.gitContextService.executeGitCommand(t, ["push", "--set-upstream", "origin", e]);
        } catch {
          await this.gitContextService.executeGitCommand(t, ["push"]);
        }
        return !0;
      } catch (i) {
        return this.logService.error(`[composer.pr] Failed to push branch ${e}:`, i), this._notificationService?.notify?.({
          severity: ii.Error,
          message: `Failed to push branch ${e}. Configure GitHub auth and try again.`
        }), !1;
      }
    }
    async _openGitHubCompareView(t, e, n) {
      const i = r => {
        let s = r.trim();
        return s.startsWith("https://") && (s = s.substring(8)), s.startsWith("http://") && (s = s.substring(7)), s.startsWith("ssh://") && (s = s.substring(6).replace(/:(?!\/)/u, "/")), s.includes("@") && (s = s.split("@")[1].replace(/:(?!\/)/u, "/")), s.endsWith(".git") && (s = s.substring(0, s.length - 4)), s;
      };
      try {
        const r = await this.gitContextService.getGitUpstreamURL(t);
        if (!r) return this.logService.warn("[composer.pr] No upstream remote found for repository"), this._notificationService?.notify?.({
          severity: ii.Warning,
          message: "No upstream remote found to open PR"
        }), !1;
        const s = i(r),
          o = n || (await this.gitContextService.getDefaultBranch({
            withoutOrigin: !0
          })) || "main",
          a = `https://github.com/${s.replace(/^github.com\//, "")}/compare/${encodeURIComponent(o)}...${encodeURIComponent(e)}?expand=1`;
        return this.logService.info(`[composer.pr] Opening GitHub compare view for ${e}`), await this.openerService.open(st.parse(a), {
          githubLinkTelemetrySource: "composer_compare"
        }), this._notificationService?.notify?.({
          severity: ii.Info,
          message: "Opened GitHub compare view"
        }), !0;
      } catch (r) {
        return this.logService.error("[composer.pr] Failed to open GitHub compare view:", r), this._notificationService?.notify?.({
          severity: ii.Error,
          message: "Failed to open PR page"
        }), !1;
      }
    }
    async _ensureBranch(t, e, n = !0) {
      try {
        if (((await this.gitContextService.getCurrentBranch({
          cwd: t
        })) ?? "HEAD") === e) return !0;
        try {
          return await this.gitContextService.executeGitCommand(t, ["checkout", e]), this.logService.info(`[composer.pr] Checked out existing branch: ${e}`), !0;
        } catch {
          if (n) return await this.gitContextService.executeGitCommand(t, ["checkout", "-b", e]), this.logService.info(`[composer.pr] Created and checked out new branch: ${e}`), !0;
          throw new Error(`Branch ${e} does not exist`);
        }
      } catch (i) {
        return this.logService.error(`[composer.pr] Failed to ensure branch ${e}:`, i), this._notificationService?.notify?.({
          severity: ii.Error,
          message: `Failed to checkout ${e}`
        }), !1;
      }
    }
    async generateBranchNameForWorktree(t) {
      const e = this.composerDataService.getHandleIfLoaded(t),
        n = e ? this.composerDataService.getComposerData(e) : void 0;
      if (!n) {
        this.logService.warn("[composer] Cannot generate branch name: composer not found", t);
        return;
      }
      if (!n.gitWorktree) {
        this.logService.warn("[composer] Cannot generate branch name: no worktree attached", t);
        return;
      }
      return this._generateBranchName(n);
    }