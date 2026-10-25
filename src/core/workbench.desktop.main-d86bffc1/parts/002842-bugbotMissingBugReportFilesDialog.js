bugbotMissingBugReportFilesDialog(e, t) {
      const n = e;
      return {
        title: n ? "Missing bug report files" : "Incorrect Workspace",
        message: n ? t !== void 0 && t.length > 0 ? `This repository is correct, but the bug report paths are not on disk in your current checkout \u2014 they may only exist after you check out branch "${t}".

You can try the branch checkout flow again from the Bugbot link, or continue to create the agent without opening those files.` : `This repository is correct, but the bug report paths are not on disk in your current checkout (check out the expected branch or sync your tree).

You can continue to create the agent without opening those files.` : `The files referenced by the bug report are not present in your current workspace.

Please open the correct workspace and try again.`
      };
    }
    appendUnresolvedFilesToMessagePlain(e, t) {
      return oHS(e, t);
    }
    bugbotMessageToLexicalRichText(e) {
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
              text: e
            }]
          }],
          format: "",
          indent: 0,
          direction: "ltr"
        }
      });
    }
    appendUnresolvedFilesToMessage(e, t, n) {
      const i = this.appendUnresolvedFilesToMessagePlain(t, n),
        r = this.composerDataService.getHandleIfLoaded(e);
      return r && this.composerDataService.getComposerData(r) && this.composerDataService.updateComposerData(r, {
        text: i,
        richText: this.bugbotMessageToLexicalRichText(i)
      }), i;
    }
    async handleBugBotDeeplinkGlassEmptyDraftHandoff(e, t, n, i) {
      const r = t.glassEmptyDraftHandoff.onHandoff;
      let s = Ova(`Verify this issue exists and fix it:

${e.description}`, e.locations);
      const o = [],
        a = n ? this.getComposer(n) : void 0,
        c = t?.fromEditor === !0 ? void 0 : i;
      for (const u of e.locations) {
        const h = await this.resolveBugUriAcrossWorkspaces(u.file, a, !!t?.fromEditor, c);
        if (!h) {
          o.push({
            file: u.file,
            startLine: u.startLine,
            endLine: u.endLine
          });
          continue;
        }
        let p, g;
        try {
          let b = this.modelService.getModel(h);
          if (!b) {
            const y = await this.composerTextModelService.createModelReference(h, void 0, !0);
            b = y.object.textEditorModel, g = y;
          }
          if (b && u.startLine && u.endLine && u.startLine > 0 && u.endLine >= u.startLine) {
            const y = [],
              w = Math.min(u.endLine, b.getLineCount());
            for (let E = u.startLine; E <= w; E++) y.push(b.getLineContent(E));
            y.length > 0 && (p = y);
          }
        } catch (b) {
          this._composerLogService.warn(`[composer] Error reading lines ${u.startLine}-${u.endLine} from ${h.toString()}:`, b);
        } finally {
          g?.dispose();
        }
        if (!p) {
          this._composerLogService.warn("[composer] no file contents for", u.file), o.push({
            file: u.file,
            startLine: u.startLine,
            endLine: u.endLine
          });
          continue;
        }
        const f = zn(),
          v = this.getCodeSelectionFromBugBotLocation(u, p, this.workspaceContextService, this.languageService, {
            uuid: f
          });
        if (!v) {
          this._composerLogService.warn("[composer] no selection for", u), o.push({
            file: u.file,
            startLine: u.startLine,
            endLine: u.endLine
          });
          continue;
        }
        s += `

${v.text}`;
      }
      s = this.appendUnresolvedFilesToMessagePlain(s, o);
      const l = this.bugbotMessageToLexicalRichText(s);
      await r({
        text: s,
        richText: l
      }), t?.fromEditor || (await this.logBugbotDeeplink(hTe.HANDLED_CHAT_CREATED, e.id ?? "unknown"));
    }
    async getCurrentBranchForBugbotDeeplink(e, t) {
      const n = async () => {
          if (t?.waitForGitProvider === !0) try {
            await Promise.race([this.gitContextService?.waitForGitContextProvider() ?? Promise.resolve(), new Promise(a => {
              setTimeout(a, t?.waitTimeoutMs ?? 1e4);
            })]);
          } catch (a) {
            this._composerLogService.error("[composer] Failed while waiting for Git context provider", a);
          }
          let s, o;
          try {
            s = await this.gitContextService?.getCurrentBranch(e !== void 0 ? {
              cwd: e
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
        } = t?.waitForGitProvider === !0 ? await this.progressService.withProgress({
          location: 15,
          title: `Opening link: resolving branch ${t?.targetBranchName ?? "..."}`,
          cancellable: !1,
          type: "loading",
          delay: 150
        }, async () => n()) : await n();
      if (r !== void 0) throw this._composerLogService.error("[composer] Failed to determine current Git branch", r), r;
      return i;
    }
    async withBugbotBackgroundProgress(e, t) {
      return await this.progressService.withProgress({
        location: 15,
        title: e,
        cancellable: !1,
        type: "loading",
        delay: 150
      }, async () => t());
    }
    getCodeSelectionFromBugBotLocation(e, t, n, i, r) {
      const s = e.startLine > 0 && e.endLine >= e.startLine;
      let o;
      if (s && t.length >= e.endLine ? o = t.slice(e.startLine - 1, e.endLine) : s && e.startLine <= t.length ? o = t.slice(e.startLine - 1) : o = t, o.length === 0) return;
      const a = n.resolveRelativePath(e.file);
      if (!a) return;
      const c = o.join(`
`),
        l = t6t(c),
        u = t[0] || "",
        p = `\`\`\`${i.guessLanguageIdByFilepathOrFirstLine(a, u) || "plaintext"}
${l ?? ""}
\`\`\``;
      return {
        uri: a,
        uuid: r?.uuid,
        summarizationStrategy: r?.summarizationStrategy,
        text: p,
        rawText: c,
        addedWithoutMention: r?.addedWithoutMention,
        range: {
          selectionStartLineNumber: e.startLine,
          selectionStartColumn: 1,
          positionLineNumber: e.endLine,
          positionColumn: o[o.length - 1]?.length ?? 1
        }
      };
    }
    async handleBugBotDeeplink(e, t, n) {
      const i = this.workspaceContextService.getWorkspace().folders,
        r = await this._maybeRerouteBugbotDeeplinkFromRootWorkspace(n?.repoOwner, n?.repoName, A => A.handleBugBotDeeplink(e, t, n));
      if (r.rerouted) return r.composerId;
      let s,
        o = !1,
        a = !1;
      if (n?.glassValidatedRepoWorkspace === !0 && i.length > 0) s = i[0], o = !0;else if (n?.repoOwner !== void 0 && n?.repoName !== void 0 && (s = await this.withBugbotBackgroundProgress(`Opening link: resolving workspace ${n.repoOwner}/${n.repoName}`, async () => await this._findWorkspaceFolderForRepo(n.repoOwner, n.repoName)), o = s !== void 0, s === void 0)) {
        await this.logBugbotDeeplink(hTe.HANDLED_DIALOG_SHOWN, e.id ?? "unknown");
        const A = n?.glassPickWorkspaceAndRetryBugbotDeeplink,
          M = A !== void 0,
          D = await this.prettyDialogService.openDialog({
            title: "Workspace Not Found",
            message: M ? `This link is for ${n.repoOwner}/${n.repoName}, but Cursor doesn't have a local workspace open for that repository yet.

Open the folder where you cloned this repository to continue.` : `This link is for ${n.repoOwner}/${n.repoName}, but Cursor doesn't have a local workspace open for that repository yet.

Add this repository from the sidebar, then try the link again.`,
            primaryButton: M ? {
              id: "openWorkspace",
              label: "Open Workspace"
            } : {
              id: "ok",
              label: "OK"
            },
            extraButtons: M ? [{
              id: "cancel",
              label: "Cancel",
              type: "secondary"
            }] : []
          });
        M && D === "openWorkspace" && A({
          kind: "single",
          repoOwner: n.repoOwner,
          repoName: n.repoName,
          branchName: t,
          bugReport: e
        });
        return;
      }
      s === void 0 && i.length > 0 && (s = i[0], a = !0);
      const c = s !== void 0 ? s.uri.scheme === "file" ? s.uri.fsPath : s.uri.path : void 0,
        l = s !== void 0 ? s.uri : void 0;
      if (t) try {
        const A = await this.getCurrentBranchForBugbotDeeplink(c, {
          waitForGitProvider: n?.glassValidatedRepoWorkspace === !0,
          targetBranchName: t
        });
        if (A !== t) {
          await this.logBugbotDeeplink(hTe.HANDLED_DIALOG_SHOWN, e.id ?? "unknown");
          const M = await this.prettyDialogService.openDialog({
            title: "Incorrect Branch",
            message: `This link refers to branch "${t}", but your current workspace is on ${A ?? "an unknown branch"}.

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
          if (M === "checkout") try {
            const D = c !== void 0 ? {
              cwd: c
            } : void 0;
            return await this.withBugbotBackgroundProgress(`Checking out branch ${t}...`, async () => await this.gitContextService.checkoutAndPull(t, D)), await this.handleBugBotDeeplink(e, t, n);
          } catch (D) {
            this._composerLogService.error("[composer] Failed to checkout branch", D), D instanceof Error && D.message !== "Aborting checkout and pull" && this._notificationService.error("Failed to checkout branch");
          } else if (M !== "continue") return;
        }
      } catch (A) {
        this._composerLogService.error("[composer] Failed to determine current Git branch", A);
      }
      const u = this.composerDataService.selectedComposerId,
        h = this.instantiationService.invokeFunction(A => A.get(ESe)).getSnapshot()?.composerId,
        p = u ? this.composerDataService.getHandleIfLoaded(u) : void 0,
        g = n?.fromEditor ? h ?? u : u;
      if (!n?.fromEditor) {
        const A = e.locations.map(L => L.file),
          M = p ? this.getComposer(p) : void 0,
          D = [];
        for (const L of A) (await this.resolveBugUriAcrossWorkspaces(L, M, !1, l)) || D.push(L);
        if (D.length > 0) {
          const {
            title: L,
            message: O
          } = this.bugbotMissingBugReportFilesDialog(o, t);
          if (await this.logBugbotDeeplink(hTe.HANDLED_DIALOG_SHOWN, e.id ?? "unknown"), (await this.prettyDialogService.openDialog({
            title: L,
            message: O,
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
      if (!n?.fromEditor && e.locations.length > 0) {
        const A = e.locations[0],
          M = await this.resolveBugUriAcrossWorkspaces(A.file, p ? this.getComposer(p) : void 0, !1, l);
        if (M) try {
          await this.editorService.openEditor({
            resource: M,
            options: {
              selection: {
                startLineNumber: A.startLine,
                startColumn: 1,
                endLineNumber: A.endLine,
                endColumn: 1
              },
              pinned: !0,
              preserveFocus: !1
            }
          });
        } catch (D) {
          this._composerLogService.error("[composer] Failed to open file from bug report", D);
        }
      }
      const f = n?.glassEmptyDraftHandoff;
      if (f) return await this.handleBugBotDeeplinkGlassEmptyDraftHandoff(e, {
        ...n,
        glassEmptyDraftHandoff: f
      }, p, l);
      let v = g,
        b = !1;
      if (!n?.fromEditor || !v) {
        const A = await this.createComposer({
          partialState: {
            unifiedMode: "agent"
          },
          openInNewTab: !0
        });
        b = A?.composerId !== void 0, v = A?.composerId ?? v;
      } else if (v) {
        const A = v;
        this.handleOpenComposer(A), v = this.composerDataService.resolveComposerIdToSelected(A);
      }
      const y = this.composerDataService.getHandleIfLoaded(v);
      if (!y) {
        this._composerLogService.error("[composer] fixBug: composer not loaded");
        return;
      }
      this.composerContextService.removeAllListContext({
        composerHandle: y,
        contextType: "fileSelections"
      }), this.composerContextService.addContext({
        composerHandle: y,
        contextType: "gitDiffFromBranchToMain",
        value: !0,
        shouldShowPreview: !1
      });
      let w = Ova(`Verify this issue exists and fix it:

${e.description}`, e.locations);
      this.composerDataService.updateComposerData(y, {
        text: w,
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
                text: w
              }]
            }],
            format: "",
            indent: 0,
            direction: "ltr"
          }
        })
      });
      const E = [],
        x = n?.fromEditor === !0 ? void 0 : l;
      for (const A of e.locations) {
        const M = await this.resolveBugUriAcrossWorkspaces(A.file, this.getComposer(y), !!n?.fromEditor, x);
        if (!M) {
          this._composerLogService.error("[composer] no uri for", A.file), E.push({
            file: A.file,
            startLine: A.startLine,
            endLine: A.endLine
          });
          continue;
        }
        let D;
        if (A.startLine && A.endLine && A.startLine > 0 && A.endLine >= A.startLine) {
          let F;
          try {
            let H = this.modelService.getModel(M);
            if (!H) {
              const B = this.composerDataService.getHandleIfLoaded(v),
                G = B ? this.composerDataService.getComposerData(B) : void 0,
                j = await this.composerTextModelService.createModelReference(M, G, !0);
              H = j.object.textEditorModel, F = j;
            }
            if (H) {
              const B = [],
                G = Math.min(A.endLine, H.getLineCount());
              for (let j = A.startLine; j <= G; j++) B.push(H.getLineContent(j));
              B.length > 0 && (D = B);
            }
          } catch (H) {
            this._composerLogService.warn(`[composer] Error reading lines ${A.startLine}-${A.endLine} from ${M.toString()}:`, H);
          } finally {
            F?.dispose();
          }
        }
        if (!D) {
          this._composerLogService.warn("[composer] no file contents for", A.file), E.push({
            file: A.file,
            startLine: A.startLine,
            endLine: A.endLine
          });
          continue;
        }
        const L = zn(),
          O = this.getCodeSelectionFromBugBotLocation(A, D, this.workspaceContextService, this.languageService, {
            uuid: L
          });
        if (!O) {
          this._composerLogService.warn("[composer] no selection for", A), E.push({
            file: A.file,
            startLine: A.startLine,
            endLine: A.endLine
          });
          continue;
        }
        this.addCodeSelectionWithInlineMention(v, O, "editor"), this._composerLogService.info("[bugReport] Added selection with inline pill for", M.toString());
      }
      if (w = this.appendUnresolvedFilesToMessage(v, w, E), this.composerEventService.fireShouldForceText({
        composerId: v
      }), this.composerViewsService.focus(v, !0), e.id) {
        const A = this.composerDataService.getComposerData(y);
        if (A) {
          const M = A.bugIds ?? [];
          M.includes(e.id) || this.composerDataService.updateComposerData(y, {
            bugIds: [...M, e.id]
          });
        }
      }
      return n?.fromEditor || (await this.logBugbotDeeplink(hTe.HANDLED_CHAT_CREATED, e.id ?? "unknown")), await this.composerDataService.saveComposers(), v;
    }
    async logBugbotDeeplink(e, t) {
      try {
        await (await this.cursorAuthenticationService.dashboardClient()).recordBugbotDeeplinkEvent(new YVi({
          bugId: t,
          event: e
        }));
      } catch (n) {
        this._composerLogService.error("[composer] Failed to log deeplink event", n);
      }
    }
    async handleBugBotFixAll(e) {
      return this.handleBugBotFixAllInternal(e, {
        resolveFromEditor: !0
      });
    }
    async handleBugBotMultipleDeeplink(e, t, n) {
      if (e.length === 0) return;
      const i = this.workspaceContextService.getWorkspace().folders,
        r = await this._maybeRerouteBugbotDeeplinkFromRootWorkspace(n?.repoOwner, n?.repoName, v => v.handleBugBotMultipleDeeplink(e, t, n));
      if (r.rerouted) return r.composerId;
      let s,
        o = !1;
      if (n?.glassValidatedRepoWorkspace === !0 && i.length > 0) s = i[0], o = !0;else if (n?.repoOwner !== void 0 && n?.repoName !== void 0 && (s = await this.withBugbotBackgroundProgress(`Opening link: resolving workspace ${n.repoOwner}/${n.repoName}`, async () => await this._findWorkspaceFolderForRepo(n.repoOwner, n.repoName)), o = s !== void 0, s === void 0)) {
        await this.logBugbotDeeplink(hTe.HANDLED_DIALOG_SHOWN, e[0]?.id ?? "multiple");
        const v = n?.glassPickWorkspaceAndRetryBugbotDeeplink,
          b = v !== void 0,
          y = await this.prettyDialogService.openDialog({
            title: "Workspace Not Found",
            message: b ? `This link is for ${n.repoOwner}/${n.repoName}, but Cursor doesn't have a local workspace open for that repository yet.

Open the folder where you cloned this repository to continue.` : `This link is for ${n.repoOwner}/${n.repoName}, but Cursor doesn't have a local workspace open for that repository yet.

Add this repository from the sidebar, then try the link again.`,
            primaryButton: b ? {
              id: "openWorkspace",
              label: "Open Workspace"
            } : {
              id: "ok",
              label: "OK"
            },
            extraButtons: b ? [{
              id: "cancel",
              label: "Cancel",
              type: "secondary"
            }] : []
          });
        b && y === "openWorkspace" && v({
          kind: "multiple",
          repoOwner: n.repoOwner,
          repoName: n.repoName,
          branchName: t,
          bugReports: e
        });
        return;
      }
      s === void 0 && i.length > 0 && (s = i[0]);
      const a = s !== void 0 ? s.uri.scheme === "file" ? s.uri.fsPath : s.uri.path : void 0,
        c = s !== void 0 ? s.uri : void 0;
      if (t !== void 0) try {
        const v = await this.getCurrentBranchForBugbotDeeplink(a, {
          waitForGitProvider: n?.glassValidatedRepoWorkspace === !0,
          targetBranchName: t
        });
        if (v !== t) {
          await this.logBugbotDeeplink(hTe.HANDLED_DIALOG_SHOWN, "multiple");
          const b = await this.prettyDialogService.openDialog({
            title: "Incorrect Branch",
            message: `This link refers to branch "${t}", but your current workspace is on ${v ?? "an unknown branch"}.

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
          if (b === "checkout") try {
            const y = a !== void 0 ? {
              cwd: a
            } : void 0;
            return await this.withBugbotBackgroundProgress(`Checking out branch ${t}...`, async () => await this.gitContextService.checkoutAndPull(t, y)), await this.handleBugBotMultipleDeeplink(e, t, n);
          } catch (y) {
            this._composerLogService.error("[composer] Failed to checkout branch", y), y instanceof Error && y.message !== "Aborting checkout and pull" && this._notificationService.error("Failed to checkout branch");
          } else if (b !== "continue") return;
        }
      } catch (v) {
        this._composerLogService.error("[composer] Failed to determine current Git branch", v);
      }
      const l = this.composerDataService.selectedComposerId,
        u = l ? this.composerDataService.getHandleIfLoaded(l) : void 0,
        h = u ? this.getComposer(u) : void 0,
        p = e.flatMap(v => v.locations.map(b => b.file)),
        g = [];
      for (const v of p) (await this.resolveBugUriAcrossWorkspaces(v, h, !1, c)) || g.push(v);
      if (g.length > 0) {
        const {
          title: v,
          message: b
        } = this.bugbotMissingBugReportFilesDialog(o, t);
        if (await this.logBugbotDeeplink(hTe.HANDLED_DIALOG_SHOWN, "multiple"), (await this.prettyDialogService.openDialog({
          title: v,
          message: b,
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
      const f = await this.handleBugBotFixAllInternal(e, {
        resolveFromEditor: !1,
        preferredWorkspaceRoot: c,
        focusComposer: !0
      });
      return f !== void 0 && (await this.logBugbotDeeplink(hTe.HANDLED_CHAT_CREATED, "multiple")), f;
    }
    async handleBugBotFixAllInternal(e, t) {
      if (e.length === 0) return;
      const n = this.composerDataService.selectedComposerId;
      let r = this.instantiationService.invokeFunction(g => g.get(ESe)).getSnapshot()?.composerId ?? n,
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
      let c = `Verify these issues exist and fix them:

`;
      for (let g = 0; g < e.length; g++) {
        const f = e[g];
        c += `Bug ${g + 1}:
${f.description}

`;
      }
      const l = e.flatMap(g => g.locations);
      l.length > 0 && (c = Ova(c.trimEnd(), l)), this.composerDataService.updateComposerData(a, {
        text: c,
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
                text: c
              }]
            }],
            format: "",
            indent: 0,
            direction: "ltr"
          }
        })
      });
      const u = [],
        h = t.resolveFromEditor === !0 ? void 0 : t.preferredWorkspaceRoot;
      for (const g of e) for (const f of g.locations) {
        const v = await this.resolveBugUriAcrossWorkspaces(f.file, a ? this.getComposer(a) : void 0, t.resolveFromEditor, h);
        if (!v) {
          this._composerLogService.error("[composer] no uri for", f.file), u.push({
            file: f.file,
            startLine: f.startLine,
            endLine: f.endLine
          });
          continue;
        }
        let b;
        if (f.startLine && f.endLine && f.startLine > 0 && f.endLine >= f.startLine) {
          let E;
          try {
            let x = this.modelService.getModel(v);
            if (!x) {
              const A = this.composerDataService.getHandleIfLoaded(o),
                M = A ? this.composerDataService.getComposerData(A) : void 0,
                D = await this.composerTextModelService.createModelReference(v, M, !0);
              x = D.object.textEditorModel, E = D;
            }
            if (x) {
              const A = [],
                M = Math.min(f.endLine, x.getLineCount());
              for (let D = f.startLine; D <= M; D++) A.push(x.getLineContent(D));
              A.length > 0 && (b = A);
            }
          } catch (x) {
            this._composerLogService.warn(`[composer] Error reading lines ${f.startLine}-${f.endLine} from ${v.toString()}:`, x);
          } finally {
            E?.dispose();
          }
        }
        if (!b) {
          this._composerLogService.warn("[composer] no file contents for", f.file), u.push({
            file: f.file,
            startLine: f.startLine,
            endLine: f.endLine
          });
          continue;
        }
        const y = zn(),
          w = this.getCodeSelectionFromBugBotLocation(f, b, this.workspaceContextService, this.languageService, {
            uuid: y
          });
        if (!w) {
          this._composerLogService.warn("[composer] no selection for", f), u.push({
            file: f.file,
            startLine: f.startLine,
            endLine: f.endLine
          });
          continue;
        }
        this.addCodeSelectionWithInlineMention(o, w, "editor"), this._composerLogService.info("[bugReport] Added selection with inline pill for", v.toString());
      }
      c = this.appendUnresolvedFilesToMessage(o, c, u), this.composerEventService.fireShouldForceText({
        composerId: o
      }), t.focusComposer === !0 && this.composerViewsService.focus(o, !0);
      const p = e.map(g => g.id).filter(g => !!g);
      if (p.length > 0) {
        const g = this.composerDataService.getHandleIfLoaded(o),
          f = g ? this.composerDataService.getComposerData(g) : void 0;
        if (g && f) {
          const v = f.bugIds ?? [],
            b = p.filter(y => !v.includes(y));
          b.length > 0 && this.composerDataService.updateComposerData(g, {
            bugIds: [...v, ...b]
          });
        }
      }
      return await this.composerDataService.saveComposers(), o;
    }
    getModelConfigForNewComposer(e, t) {
      return e || nHS(this.modelConfigService.getModelConfig("composer"), {
        lastSingleModelPreference: this.aiSettingsService.getLastSingleModelPreference("composer"),
        availableModels: this.aiSettingsService.getAvailableModelsReactive()
      });
    }
    async waitForComposerData(e, t = 5e3, n = 100) {
      const i = Date.now();
      for (; Date.now() - i < t;) {
        const r = this.composerDataService.selectedComposerHandle;
        if (r && r.data.composerId === e) return r;
        try {
          const s = await this.composerDataService.getComposerHandleById(e);
          if (s && s.data) return s;
        } catch (s) {
          this._composerLogService.debug(`[ComposerService.waitForComposerData] Failed to get handle for ${e}:`, s);
        }
        await new Promise(s => setTimeout(s, n));
      }
      this._composerLogService.warn(`[ComposerService.waitForComposerData] Timeout waiting for composer ${e} after ${t}ms`);
    }
    async _prepareCommitMessage(e, t) {
      try {
        const n = await this.gitContextService.executeGitCommand(e, ["-c", "diff.autoRefreshIndex=false", "diff", "HEAD", "--patch"]);
        if (!n.trim()) return this.logService.info("[composer.pr] No uncommitted changes found"), this._notificationService?.notify?.({
          severity: _i.Info,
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
          message: r && r.trim().length > 0 ? r.trim() : t && t.trim() || "Apply changes",
          hasDiff: !0
        };
      } catch (n) {
        return this.logService.error("[composer.pr] Failed to prepare commit message:", n), this._notificationService?.notify?.({
          severity: _i.Error,
          message: "Failed to check for changes"
        }), null;
      }
    }
    async _stageAndCommit(e, t, n) {
      try {
        await this.gitContextService.executeGitCommand(e, ["add", "-A"]);
      } catch (r) {
        return this.logService.error("[composer.pr] Failed to stage files:", r), this._notificationService?.notify?.({
          severity: _i.Error,
          message: "Failed to stage changes. Please check file permissions and try again."
        }), !1;
      }
      const i = this.sanitizeCommitMessage(t, n && n.trim() || "Apply changes");
      try {
        return this.logService.info(`[composer.pr] Committing changes: ${i.substring(0, 50)}...`), await this.gitContextService.executeGitCommand(e, ["commit", "-m", i, "--no-verify"]), !0;
      } catch (r) {
        const s = this.formatGitErrorMessage(r, "Failed to commit changes");
        return this.logService.error("[composer.pr] Failed to commit changes:", r), this._notificationService?.notify?.({
          severity: _i.Error,
          message: s
        }), !1;
      }
    }
    async _pushBranch(e, t, n = !0) {
      try {
        if (n) this.logService.info(`[composer.pr] Pushing branch to origin: ${t}`), await this.gitContextService.executeGitCommand(e, ["push", "--set-upstream", "origin", t]);else try {
          await this.gitContextService.executeGitCommand(e, ["push", "--set-upstream", "origin", t]);
        } catch {
          await this.gitContextService.executeGitCommand(e, ["push"]);
        }
        return !0;
      } catch (i) {
        return this.logService.error(`[composer.pr] Failed to push branch ${t}:`, i), this._notificationService?.notify?.({
          severity: _i.Error,
          message: `Failed to push branch ${t}. Configure GitHub auth and try again.`
        }), !1;
      }
    }
    async _openGitHubCompareView(e, t, n) {
      const i = r => {
        let s = r.trim();
        return s.startsWith("https://") && (s = s.substring(8)), s.startsWith("http://") && (s = s.substring(7)), s.startsWith("ssh://") && (s = s.substring(6).replace(/:(?!\/)/u, "/")), s.includes("@") && (s = s.split("@")[1].replace(/:(?!\/)/u, "/")), s.endsWith(".git") && (s = s.substring(0, s.length - 4)), s;
      };
      try {
        const r = await this.gitContextService.getGitUpstreamURL(e);
        if (!r) return this.logService.warn("[composer.pr] No upstream remote found for repository"), this._notificationService?.notify?.({
          severity: _i.Warning,
          message: "No upstream remote found to open PR"
        }), !1;
        const s = i(r),
          o = n || (await this.gitContextService.getDefaultBranch({
            withoutOrigin: !0
          })) || "main",
          a = `https://github.com/${s.replace(/^github.com\//, "")}/compare/${encodeURIComponent(o)}...${encodeURIComponent(t)}?expand=1`;
        return this.logService.info(`[composer.pr] Opening GitHub compare view for ${t}`), await this.openerService.open(Ae.parse(a), {
          githubLinkTelemetrySource: "composer_compare"
        }), this._notificationService?.notify?.({
          severity: _i.Info,
          message: "Opened GitHub compare view"
        }), !0;
      } catch (r) {
        return this.logService.error("[composer.pr] Failed to open GitHub compare view:", r), this._notificationService?.notify?.({
          severity: _i.Error,
          message: "Failed to open PR page"
        }), !1;
      }
    }
    async _ensureBranch(e, t, n = !0) {
      try {
        if (((await this.gitContextService.getCurrentBranch({
          cwd: e
        })) ?? "HEAD") === t) return !0;
        try {
          return await this.gitContextService.executeGitCommand(e, ["checkout", t]), this.logService.info(`[composer.pr] Checked out existing branch: ${t}`), !0;
        } catch {
          if (n) return await this.gitContextService.executeGitCommand(e, ["checkout", "-b", t]), this.logService.info(`[composer.pr] Created and checked out new branch: ${t}`), !0;
          throw new Error(`Branch ${t} does not exist`);
        }
      } catch (i) {
        return this.logService.error(`[composer.pr] Failed to ensure branch ${t}:`, i), this._notificationService?.notify?.({
          severity: _i.Error,
          message: `Failed to checkout ${t}`
        }), !1;
      }
    }
    async generateBranchNameForWorktree(e) {
      const t = this.composerDataService.getHandleIfLoaded(e),
        n = t ? this.composerDataService.getComposerData(t) : void 0;
      if (!n) {
        this.logService.warn("[composer] Cannot generate branch name: composer not found", e);
        return;
      }
      if (!n.gitWorktree) {
        this.logService.warn("[composer] Cannot generate branch name: no worktree attached", e);
        return;
      }
      return this._generateBranchName(n);
    }