const G = (Fe, we, $e, Le, qe) => {
      const Ue = c() === "/",
        Pe = qe?.shiftKey && Fe.type !== ro.staticheading && Fe.type !== ro.heading;
      let Oe;
      const Je = we?.getTextContent();
      if (we && !Pe && (Fe.type === "heading" ? (we.select(), Fe.name === BY[ro.folder] ? we.setTextContent("@/") : we.setTextContent("@"), we.select()) : Fe.type === ro.toggle_commit_options || (Oe = we.getKey(), we.isUnmergeable() || we.toggleUnmergeable(), Ue && we.setTextContent(""))), Pe) {
        Q(Fe, void 0, void 0, !0, !0);
        return;
      }
      $e(), Q(Fe, void 0, void 0, !1, !1, Oe, Je);
    },
    Y = new Set(),
    Q = async (Fe, we, $e, Le = !1, qe = !1, Ue, Pe) => {
      let Oe = Fe;
      const Je = Oe.selectionPrecursor && Oe.selectionPrecursor.uri.path.toLowerCase().endsWith(".pdf");
      if (we && Y.has(we.__key)) return;
      if (we || Oe.type !== ro.heading && e.telemetryService.publicLogCapture(`mention_node.created.${Oe.type}`, {
        type: Oe.type
      }), Oe.type === ro.toggle_commit_options) {
        N(!M());
        return;
      }
      se(!1), qe || l(ro.none);
      const it = () => {
        !Pe || Pe.length === 0 || o.update(() => {
          const Ne = gt => {
            const pt = gt.getTextContent(),
              mt = pt.lastIndexOf(Pe);
            if (mt === -1) return !1;
            const bt = pt.slice(0, mt),
              It = pt.slice(mt + Pe.length);
            return gt.setTextContent(bt + It), gt.select(bt.length, bt.length), !0;
          };
          if (Ue) {
            const gt = wP(Ue);
            if (gt && Au(gt) && Ne(gt)) return;
          }
          const ot = fg().getAllTextNodes();
          for (let gt = ot.length - 1; gt >= 0 && !Ne(ot[gt]); gt--);
        });
      };
      if (typeof Oe.type == "object" && "case" in Oe.type && Oe.type.case === "menu_action") {
        if (Oe.type.action === "create_command") try {
          const Ne = X() || "";
          await new Promise(ot => setTimeout(ot, 0));
          const tt = await e.quickInputService.input({
            prompt: "Enter Command Name",
            placeHolder: "Command name",
            value: Ne,
            valueSelection: [Ne.length, Ne.length],
            ignoreFocusLost: !0
          });
          if (tt && tt.trim()) {
            const ot = tt.trim().toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
            if (ot) {
              const gt = e.workspaceContextService.getWorkspace();
              if (gt.folders.length > 0) {
                const pt = gt.folders[0].uri,
                  mt = st.joinPath(pt, ".cursor", "commands");
                try {
                  await e.fileService.createFolder(st.joinPath(pt, ".cursor"));
                } catch {}
                try {
                  await e.fileService.createFolder(mt);
                } catch {}
                const bt = `${ot}.md`,
                  It = st.joinPath(mt, bt);
                if (await e.fileService.exists(It)) await e.notificationService.prompt(Wa.Warning, `A command named "${bt}" already exists. Would you like to open it?`, [{
                  label: "Open Existing",
                  run: async () => {
                    const Tt = await e.editorService.openEditor({
                      resource: It
                    });
                    Tt && Tt.focus();
                  }
                }, {
                  label: "Cancel",
                  run: () => {}
                }]);else try {
                  await e.fileService.writeFile(It, Ar.fromString("")), await e.cursorCommandsService.refresh();
                  const Tt = await e.cursorCommandsService.getCommands();
                  e.analyticsService.trackEvent("cursor_command.created", {
                    commandName: bt,
                    totalCommandCount: Tt.length
                  });
                  const Gt = await e.editorService.openEditor({
                    resource: It
                  });
                  Gt && Gt.focus();
                  return;
                } catch (Tt) {
                  e.notificationService.error("Failed to create command."), console.error("Failed to create command file:", Tt), o.focus();
                }
              } else e.notificationService.error("No workspace folder found"), o.focus();
            } else o.focus();
          } else o.focus();
        } catch (Ne) {
          console.error("Error in create command action:", Ne), o.focus();
        }
        return;
      }
      let rt = Oe.name;
      if (Oe.type === ro.folder) {
        const Ne = typeof Oe.secondaryText == "string" ? Oe.secondaryText : rt;
        rt.length >= Ne.length && (rt = Ne);
        const tt = Pfh(e, rt);
        tt && (rt = tt);
      }
      Oe.type === ro.link && (rt = X() ?? ""), Je && Oe.selectionPrecursor && (rt = Oe.selectionPrecursor.uri.path.split("/").pop() || "document.pdf"), Oe.type === ro.git_diff && (Oe.diff === kpe.TO_MAIN_FROM_BRANCH ? rt = "Branch" : Oe.diff === kpe.TO_HEAD && (rt = "Commit"));
      let Ke;
      if ((Oe.type === ro.git_pr || Oe.type === ro.current_pr) && Oe.pr && (rt = `PR ${Oe.pr.number}: ${Oe.pr.title}`, Ke = `[Reference to PR#${Oe.pr.number}: ${Oe.pr.title}]`), Oe.name === "Add new terminal") {
        await e.commandService.executeCommand("workbench.action.terminal.new");
        const Ne = e.terminalService.activeInstance;
        if (Ne) {
          const tt = NI0(Array.from(e.terminalService.instances || []));
          Ne.rename(tt), Oe = new aT(tt, () => (() => {
            var ot = JAl();
            return Wn(() => Lr(ot, ni.asClassName(yt.terminal))), ot;
          })(), ro.terminal, 10, void 0, void 0, void 0, void 0, {
            terminalFile: {
              uri: Ne.resource,
              text: tt
            }
          }), rt = tt;
        } else return;
      } else if (Oe.name === "Add new rule") {
        await e.commandService.executeCommand("workbench.action.newCursorRule");
        return;
      }
      const nt = Jc(t.showErrorMessage),
        ct = (t.composerDataHandle ? e.composerDataService.getComposerData(t.composerDataHandle) : void 0)?.isNAL ?? !1,
        ht = await nsg(Oe, e, ct);
      let xe;
      if (typeof Oe.type == "object" && Oe.type.case === "cursor_command") {
        const tt = Oe.type.filename;
        if (tt.toLowerCase().endsWith(".mcp")) {
          if (we && t.cursorCommandIds?.includes(we.storedKey)) return;
          const ot = tt.split("/"),
            gt = ot[ot.length - 1].replace(/\.mcp$/i, "");
          try {
            const pt = e.mcpService?.promptsCache?.() ?? {},
              mt = ot[0],
              It = (pt[mt] ?? []).find(Et => Et.name === gt);
            if (It?.inputSchema?.properties && Object.keys(It.inputSchema.properties).length > 0) {
              const Et = await sw0(e.quickInputService, It);
              if (Et) xe = Et;else return;
            }
          } catch (pt) {
            console.error("[MentionsPlugin] Failed to collect MCP prompt parameters:", pt), e.notificationService.error(`Failed to collect parameters for MCP prompt: ${pt instanceof Error ? pt.message : String(pt)}`);
            return;
          }
        }
      }
      let lt;
      if (Oe.type === ro.code && Oe.selectionPrecursor && Oe.selectionPrecursor.initialRange) try {
        lt = await e.textModelService.createModelReference(Oe.selectionPrecursor.uri, !0);
      } catch {}
      let He;
      if (Oe.type === ro.terminal && Oe.terminalFile?.uri) {
        const Ne = st.revive(Oe.terminalFile.uri);
        He = await e.terminalService.getTerminalFilePathFromResource(Ne);
      } else if (Oe.type === ro.terminal_selection && Oe.terminalSelection) {
        const Ne = st.revive(Oe.terminalSelection.uri),
          tt = await e.terminalService.getTerminalFilePathFromResource(Ne);
        if (Oe.terminalSelection.range) {
          const ot = Oe.terminalSelection.range.selectionStartLineNumber + P9e,
            gt = Oe.terminalSelection.range.positionLineNumber + P9e;
          ot === gt ? He = `${tt}:${ot}` : He = `${tt}:${ot}-${gt}`;
        } else He = tt;
      }
      try {
        o.update(() => {
          if (Oe.type === "heading") {
            for (const bt of dfh) if (Oe.name === BY[bt]) {
              l(bt);
              break;
            }
            se(!0), le(Date.now());
            return;
          }
          let Ne;
          const tt = P();
          if (typeof Oe.type == "object" && "case" in Oe.type && Oe.type.case === "simple_mentions_handler" && (Ne = new vvn(Oe.type.contextIntent()), tt !== void 0 && e.aiContextSessionService.updateContextSession(tt.uuid, {
            removedIntentUuids: [],
            upsertedIntents: [Ne],
            rerankEndpoint: void 0
          })), Oe.type === "file" && tt !== void 0 && Oe.selectionPrecursor !== void 0) Ne = new vvn({
            type: rO.USER_ADDED,
            uuid: xi(),
            intent: {
              case: "file",
              value: {
                relativeWorkspacePath: e.workspaceContextService.asRelativePath(Oe.selectionPrecursor.uri),
                mode: bz.UNSPECIFIED
              }
            }
          }), e.aiContextSessionService.updateContextSession(tt.uuid, {
            removedIntentUuids: [],
            upsertedIntents: [Ne],
            rerankEndpoint: void 0
          });else if (Oe.type === ro.code && tt !== void 0 && lt !== void 0 && Oe.selectionPrecursor !== void 0 && Oe.selectionPrecursor.initialRange !== void 0) {
            if (!Oe.selectionPrecursor?.initialRange) throw new Error("No selection precursor initial range");
            const bt = lt.object.textEditorModel.getValueInRange(Oe.selectionPrecursor.initialRange),
              It = lt.object.getLanguageId();
            Ne = new vvn({
              type: rO.USER_ADDED,
              uuid: xi(),
              intent: {
                case: "codeSelection",
                value: {
                  relativeWorkspacePath: e.workspaceContextService.asRelativePath(Oe.selectionPrecursor.uri),
                  text: `\`\`\`${It}
${bt}\`\`\``,
                  potentiallyOutOfDateRange: Oe.selectionPrecursor.initialRange
                }
              }
            }), e.aiContextSessionService.updateContextSession(tt.uuid, {
              removedIntentUuids: [],
              upsertedIntents: [Ne],
              rerankEndpoint: void 0
            });
          }
          if (Oe.type === ro.reset) {
            t.onReset?.();
            return;
          } else if (Oe.type === ro.summarize) {
            if (!(((t.composerDataHandle ? e.composerDataService.getComposerData(t.composerDataHandle) : void 0)?.fullConversationHeadersOnly?.length ?? 0) > 0)) return;
            const Tt = fg().getTextContent();
            t.onManualSummarize?.(Tt.trim()), t.composerDataHandle && e.composerUtilsService.clearText(t.composerDataHandle);
            return;
          } else if (Oe.type === ro.bugbot) {
            t.onBugbot?.();
            return;
          } else if (Oe.type === ro.open_browser) {
            t.onOpenBrowser?.();
            return;
          }
          o.focus(), console.log("[MentionsPlugin] Checking if we should compute icon classes:", {
            selectedOptionType: Oe.type,
            isFileType: Oe.type === ro.file,
            hasSelectionPrecursor: !!Oe.selectionPrecursor,
            hasUri: !!Oe.selectionPrecursor?.uri,
            selectionPrecursor: Oe.selectionPrecursor
          });
          let ot, gt;
          Oe.type === ro.file && Oe.selectionPrecursor?.uri ? (console.log("[MentionsPlugin] \u2705 Computing icon classes for file:", {
            fileName: Oe.name,
            uri: Oe.selectionPrecursor.uri.toString()
          }), ot = gR(e.modelService, e.languageService, Oe.selectionPrecursor.uri), console.log("[MentionsPlugin] Computed icon classes:", ot), gt = e.workspaceContextService.asRelativePath(Oe.selectionPrecursor.uri)) : Oe.type === ro.folder || Oe.type === ro.agent_store ? gt = Oe.secondaryText : Ke ? gt = Ke : He ? gt = He : console.log("[MentionsPlugin] \u26A0\uFE0F Skipping icon class computation - condition not met");
          const pt = we ?? d9e(rt, Ne, void 0, Oe.type === ro.link || Oe.type === ro.file || Oe.type === ro.code || Oe.type === ro.folder || Oe.type === ro.browser || Oe.type === ro.terminal || Oe.type === ro.terminal_selection || Oe.type === ro.git_diff || Oe.type === ro.playwright_mcp || Oe.type === ro.git_pr || Oe.type === ro.current_pr || Oe.type === ro.agent_store || dMr(Oe.type) ? Oe.type : void 0, ht, void 0, Oe, t.source, gt);
          if (Oe.type === ro.git_diff && pt.metadata && (Oe.diff === kpe.TO_MAIN_FROM_BRANCH ? pt.metadata.hoverText = "Diff with Main" : Oe.diff === kpe.TO_HEAD && (pt.metadata.hoverText = "Diff of Working State")), ot && pt.metadata ? (console.log("[MentionsPlugin] Setting icon classes on mention node metadata:", {
            iconClasses: ot,
            mentionName: pt.__mention,
            nodeKey: pt.__key,
            beforeIconClasses: pt.metadata.iconClasses
          }), pt.metadata.iconClasses = ot, console.log("[MentionsPlugin] After setting icon classes:", {
            metadataIconClasses: pt.metadata.iconClasses,
            confirmed: pt.metadata.iconClasses === ot
          })) : console.log("[MentionsPlugin] \u26A0\uFE0F Not setting icon classes:", {
            hasIconClasses: !!ot,
            hasMetadata: !!pt.metadata,
            optionType: Oe.type
          }), Y.add(pt.__key), !we) {
            const bt = tS(" ");
            if (ht.type === Hx.Failure && Ne === void 0) {
              it(), nt(ht.message);
              return;
            }
            const It = typeof Oe.type == "string" ? Oe.type : typeof Oe.type == "object" && Oe.type !== null && "case" in Oe.type ? Oe.type.case : "unknown";
            if (e.analyticsService.trackEvent("context_session.mention_added", {
              source: t.source ?? "unknown",
              intentType: It
            }), Le) {
              const Et = ku();
              if (Pc(Et)) {
                const Tt = Et.anchor,
                  Gt = Tt.getNode();
                if (Au(Gt)) {
                  const jt = Gt.getTextContent(),
                    Ft = Tt.offset,
                    Wt = jt.lastIndexOf("@", Ft);
                  if (Wt !== -1) {
                    const nn = jt.slice(0, Wt),
                      tn = jt.slice(Wt);
                    Gt.setTextContent(nn);
                    const gn = tS(tn);
                    Gt.insertAfter(gn), Gt.insertAfter(pt), tn.startsWith(" ") || pt.insertAfter(tS(" ")), gn.select();
                  }
                }
              }
            } else if (Ue) {
              let Et = !1;
              const Tt = wP(Ue);
              if (Tt && Au(Tt)) {
                if (Pe && Pe.length > 0) {
                  const jt = Tt.getTextContent().lastIndexOf(Pe);
                  if (jt !== -1) {
                    const Ft = jt + Pe.length;
                    let Wt;
                    jt === 0 ? [Wt] = Tt.splitText(Ft) : [, Wt] = Tt.splitText(jt, Ft), Wt.replace(pt);
                    const nn = pt.getNextSibling();
                    nn && Au(nn) && /^\s/.test(nn.getTextContent()) && nn && Au(nn) ? nn.select(1, 1) : (pt.insertAfter(bt), bt.select()), Et = !0;
                  }
                }
                Et || (Tt.replace(pt), pt.insertAfter(bt), bt.select());
              } else {
                if (Pe) {
                  const jt = fg().getAllTextNodes();
                  for (let Ft = jt.length - 1; Ft >= 0; Ft--) {
                    const Wt = jt[Ft],
                      nn = Wt.getTextContent(),
                      tn = nn.lastIndexOf(Pe);
                    if (tn !== -1) {
                      const gn = nn.slice(0, tn),
                        Tn = nn.slice(tn + Pe.length);
                      Wt.setTextContent(gn + Tn), Wt.select(gn.length, gn.length);
                      break;
                    }
                  }
                }
                $En([pt, bt]);
              }
            } else $En([pt, bt]);
          }
          const mt = X();
          if (ht.type === Hx.File && !Ne) {
            const bt = {
              ...ht.selectionWithoutUuid,
              uuid: pt.storedKey,
              collapseByDefault: $e ?? !1
            };
            t.insertFileSelection(bt);
          } else if (ht.type === Hx.Image && !Ne) t.insertImage({
            uri: ht.imageUri,
            uuid: pt.storedKey
          });else if (ht.type === Hx.Code && !Ne) {
            const bt = {
              ...ht.selectionWithoutUuid,
              uuid: pt.storedKey
            };
            t.insertSelection(bt);
          } else if (ht.type === Hx.CursorRule) t.insertCursorRule({
            filename: ht.selectionWithoutUuid.filename,
            uuid: pt.storedKey
          });else if (Oe.type === ro.git_commit) t.insertCommit({
            sha: typeof Oe.secondaryText == "string" ? Oe.secondaryText : "",
            message: Oe.name,
            uuid: pt.storedKey
          });else if (Oe.type === ro.git_pr || Oe.type === ro.current_pr) (Array.isArray(t.pullRequests) ? t.pullRequests.some(It => It.uuid === pt.storedKey) : !1) || t.insertPullRequest({
            ...Oe.pr,
            uuid: pt.storedKey
          });else if (Oe.type === ro.git_diff) {
            const bt = Oe.diff;
            bt === kpe.TO_HEAD ? t.insertGitDiff(pt.storedKey) : bt === kpe.TO_MAIN_FROM_BRANCH && t.insertDiffToMain(pt.storedKey);
          } else if (Oe.type === ro.current_file) t.addCurrentFile(), $(bt => ({
            ...bt,
            [pt.storedKey]: !0
          }));else if (Oe.type === ro.playwright_mcp) {
            const bt = !!we;
            t.setBrowserConnection && !bt ? t.setBrowserConnection("editor", pt.storedKey) : bt || t.addPlaywrightMcp?.(pt.storedKey), W(It => ({
              ...It,
              [pt.storedKey]: !0
            }));
          } else if (Oe.type === ro.folder) t.insertFolderSelection({
            relativePath: typeof Oe.secondaryText == "string" ? Oe.secondaryText : "not_defined_should_not_happen",
            uuid: pt.storedKey
          });else if (Oe.type === ro.agent_store) {
            const bt = Oe.payload?.agentStore ?? Oe.agentStore;
            bt && (e.commandService.executeCommand(ibd, {
              ...(bt.shareId ? {
                shareId: bt.shareId
              } : {
                storeId: bt.storeId
              }),
              silent: !0
            }).catch(() => {}), t.insertFolderSelection({
              relativePath: bt.filesDir,
              uuid: pt.storedKey
            }));
          } else if (Oe.type === ro.browser && Oe.browserSelection) t.insertBrowserSelection?.({
            ...Oe.browserSelection,
            uuid: pt.storedKey
          });else if (Oe.type === ro.link && mt) t.insertLink({
            url: mt,
            uuid: pt.storedKey
          });else if (Oe.type === ro.composer) t.insertComposer({
            composerId: Oe.composerId,
            uuid: pt.storedKey
          });else if (typeof Oe.type == "object" && Oe.type.case === "cursor_skill") {
            const bt = Oe.cursorRuleFilename;
            e.cursorCommandsService.markAsRecentlyUsed("skill", bt), t.insertCursorRule({
              filename: bt,
              uuid: pt.storedKey,
              slashSubject: Oe.payload?.slashSubject
            });
            const It = t.composerDataHandle ? e.composerDataService.getComposerData(t.composerDataHandle)?.composerId : void 0,
              Et = FI0(e, bt);
            e.analyticsService.trackEvent("skill_used", {
              usageType: "manually_attached",
              ...Et
            }), e.analyticsService.trackEvent("ide.skill.applied", {
              platform: "ide",
              skillId: Jrg(bt),
              skillSource: xI0(bt),
              entrypoint: "slash_menu",
              composerId: It,
              conversationId: It,
              ...Et
            });
            return;
          } else if (typeof Oe.type == "object" && Oe.type.case === "cursor_command") {
            const bt = Oe.type;
            e.cursorCommandsService.markAsRecentlyUsed("command", bt.filename), xe && !we && (pt.__mcpParametersCollected = !0), xe ? t.insertCursorCommand({
              filename: bt.filename,
              uuid: pt.storedKey,
              content: bt.content,
              parameters: xe,
              slashSubject: Oe.payload?.slashSubject
            }) : t.insertCursorCommand({
              filename: bt.filename,
              uuid: pt.storedKey,
              content: bt.content,
              slashSubject: Oe.payload?.slashSubject
            });
          } else if (typeof Oe.type == "object" && Oe.type.case === "subagent") {
            const bt = Oe.type;
            e.cursorCommandsService.markAsRecentlyUsed("subagent", bt.name), t.insertSubagent?.({
              name: bt.name,
              description: bt.description,
              prompt: bt.prompt,
              uuid: pt.storedKey,
              slashSubject: Oe.payload?.slashSubject
            });
          }
        });
      } finally {
        lt?.dispose();
      }
    },
    [X, ee] = Yt(null);
  let te = null;
  const ie = () => {
      te = null;
    },
    [re, se] = Yt(!1),
    [oe, le] = Yt(0);
  jn(() => {
    const Fe = X();
    Date.now() - oe() > 100 && se(!1), (Fe === null || Fe === "") && Date.now() - oe() > 100 && l(ro.none);
  });
  const ce = vt(() => (c() ? X() : "") ?? "");
  jn(() => {
    const Fe = c(),
      we = ce(),
      $e = we?.includes(" ") === !0;
    Fe === "@" && (we?.length ?? 0) >= 25 && $e && (l(ro.none), ie(), ee(""), u(!1), t.onMentionsMenuClose?.());
  });
  const ae = {
      queryString: ce,
      justClickedIntoMenu: re,
      showCommitOptions: M,
      mode: a,
      props: t,
      vsContext: e,
      allowAddNewCursorRule: !0,
      showing: c
    },
    {
      fileOptions: de
    } = Rw0(ae),
    {
      commitOptions: ue
    } = Dw0(ae),
    {
      prOptions: pe
    } = Ow0(ae),
    {
      currentPrOption: me
    } = Fw0(ae),
    {
      diffOptions: fe
    } = Bw0(ae),
    {
      folderOptions: be
    } = Mw0(ae),
    {
      terminalOptions: ge
    } = Nw0(ae),
    {
      transcriptOptions: _e
    } = Gw0(ae),
    {
      projectOptions: Ee
    } = qw0(ae),
    ye = Fe => c() ? Fe : [],
    {
      options: Te,
      setOptions: Ce
    } = Lw0({
      mode: a,
      queryString: ce,
      fileOptions: de,
      folderOptions: () => ye(be()),
      commitOptions: () => ye(ue()),
      prOptions: () => ye(pe()),
      diffOptions: () => ye(fe()),
      terminalOptions: () => ye(ge()),
      transcriptOptions: () => ye(_e()),
      projectOptions: () => ye(Ee()),
      contextSession: P,
      showCommitOptions: () => c() ? M() : !1,
      props: t,
      currentPrOption: me
    }),
    De = Fe => {
      const we = YAl(Fe),
        $e = $rg(Fe, o);
      return !$e && we ? we : $e;
    },
    Re = Fe => {
      if (Fe === null) {
        te = null, ee(null);
        return;
      }
      const we = o.getEditorState().read(() => {
        const $e = ku();
        if (!Pc($e) || !$e.isCollapsed()) return null;
        const Le = fIl(o);
        if (Le === null) return null;
        const qe = De(Le);
        return qe ? `${$e.anchor.getNode().getKey()}:${qe.leadOffset}:${fg().getTextContent()}` : null;
      });
      we !== null && we === te || (te = we, ee(Fe));
    };
  return jn(() => {
    const Fe = o.registerUpdateListener(({
      editorState: we,
      dirtyElements: $e
    }) => {
      $e.size !== 0 && we.read(() => {
        const Le = ku();
        if (!Pc(Le) || !Le.isCollapsed()) return;
        const qe = Le.anchor.getNode();
        if (!Au(qe)) {
          c() && (u(!1), Ce([]), t.onMentionsMenuClose?.());
          return;
        }
        const Ue = qe.getTextContent(),
          Pe = Ue.slice(0, Le.anchor.offset),
          Oe = YAl(Pe),
          Je = Pe[Pe.length - 1],
          it = Pe.slice(-2);
        if (Je === "@" || Je === "/" && Oe && it !== " /") u("@"), se(!0), le(Date.now());else if (Je === "/" && it !== "@/") u("/"), se(!0), le(Date.now());else if (Je === void 0) u(!1);else if (c() === "/") {
          const rt = Ue.slice(0, Le.anchor.offset);
          $rg(rt, o) || (u(!1), t.onMentionsMenuClose?.());
        }
      });
    });
    Zn(() => {
      Fe();
    });
  }), jn(() => {
    const Fe = o.registerCommand(ACt, we => {
      const $e = new tv(we),
        Le = e.keybindingService.softDispatch($e, $e.target, !0, !0);
      if (Le.kind === 2 && Le.commandId === JXr.id && !c()) {
        const qe = fIl(o);
        if (qe !== null) {
          const Ue = YAl(qe);
          if (Ue) return u("@"), ie(), ee(Ue.matchingString), se(!0), le(Date.now()), o.update(() => {}), !0;
        }
      }
      return !1;
    }, vR);
    Zn(() => {
      Fe();
    });
  }), Ie(Y00, {
    onQueryChange: Re,
    onSelectOption: G,
    triggerFn: De,
    get options() {
      return Kr(() => c() === !1 || c() === "/")() ? [] : Te().filter(Fe => !Fe.isSlash);
    },
    anchorClassName: "lookahead-anchor-element",
    menuRenderFn: Fe => {
      const we = () => {
          l(ro.none), u(!1), t.onMentionsMenuClose?.();
        },
        $e = () => {
          requestAnimationFrame(() => {
            o.focus(), o.getRootElement()?.focus();
          });
        },
        Le = (Oe, Je) => {
          let it = null,
            rt = !0;
          switch (Oe.case) {
            case "cursor_skill":
              {
                const Ke = AI0(Oe);
                it = new aT(Ke.name, void 0, Ke.type, 10, void 0, void 0, void 0, void 0, {
                  ...Ke.metadata,
                  slashSubject: Je
                });
                break;
              }
            case "cursor_command":
              {
                it = new aT(Oe.filename.replace(/\.(md|mcp|txt)$/i, ""), void 0, {
                  case: "cursor_command",
                  filename: Oe.filename,
                  content: Oe.content
                }, 10, void 0, void 0, void 0, void 0, {
                  cursorCommand: {
                    filename: Oe.filename,
                    content: Oe.content
                  },
                  slashSubject: Je
                });
                break;
              }
            case "subagent":
              {
                it = new aT(Oe.name, void 0, {
                  case: "subagent",
                  name: Oe.name,
                  description: Oe.description,
                  prompt: Oe.prompt,
                  fullPath: Oe.fullPath
                }, 10, void 0, void 0, Oe.description, void 0, {
                  subagent: {
                    name: Oe.name,
                    description: Oe.description,
                    prompt: Oe.prompt,
                    fullPath: Oe.fullPath
                  },
                  slashSubject: Je
                });
                break;
              }
            case "menu_action":
              {
                rt = !1;
                const Ke = Oe.action === "create_command" ? "Create Command" : "Manage Commands";
                it = new aT(Ke, void 0, {
                  case: "menu_action",
                  action: Oe.action
                }, 10);
                break;
              }
            case "slash_action":
              {
                const Ke = Oe.action;
                if (Ke === "plugin_add" || Ke === "plugin_remove") {
                  const nt = Ke === "plugin_add" ? "/add-plugin " : "/remove-plugin ";
                  o.update(() => {
                    if (Fe.match) {
                      const ze = N_s(Fe.match);
                      if (ze) {
                        const ct = tS(nt);
                        ct.setStyle("color: var(--cursor-text-yellow-primary)"), ct.setMode("token"), ze.replace(ct), ct.select();
                      }
                    }
                  });
                } else o.update(() => {
                  if (Fe.match) {
                    const nt = N_s(Fe.match);
                    if (nt) {
                      const ze = tS("");
                      nt.replace(ze);
                    }
                  }
                });
                switch (we(), Ke) {
                  case "reset":
                    t.onReset?.();
                    break;
                  case "summarize":
                    t.onManualSummarize?.();
                    break;
                  case "bugbot":
                    t.onBugbot?.();
                    break;
                  case "open_browser":
                    t.onOpenBrowser?.();
                    break;
                  case "run_everything":
                    t.onRunEverything?.();
                    break;
                  case "plugin_add":
                    $e();
                    break;
                  case "plugin_remove":
                    $e();
                    break;
                  case "other":
                    break;
                  default:
                    return Ke;
                }
                return;
              }
            case "create_skill_from_query":
              {
                const Ke = ` called '/${Oe.skillName}' that does: `,
                  nt = Fe.match;
                we(), (async () => {
                  const ct = ((await e.cursorCommandsService.getCommands().catch(() => [])) ?? []).find(He => He.filename.replace(/\\/g, "/").replace(/\.(md|mcp|txt)$/i, "").split("/").pop() === "create-skill"),
                    ht = ct?.filename ?? "create-skill",
                    xe = ct?.content ?? "",
                    lt = new aT("create-skill", void 0, {
                      case: "cursor_command",
                      filename: ht,
                      content: xe
                    }, 10, void 0, void 0, void 0, void 0, {
                      cursorCommand: {
                        filename: ht,
                        content: xe
                      }
                    });
                  o.update(() => {
                    if (!nt) return;
                    const He = N_s(nt);
                    if (!He) return;
                    const Ne = d9e("create-skill", void 0, void 0, lt.type, void 0, void 0, lt, t.source),
                      tt = tS(Ke);
                    He.replace(Ne), Ne.insertAfter(tt), tt.select(Ke.length, Ke.length);
                  }), $e();
                })();
                return;
              }
            default:
              return Oe;
          }
          it && (Fe.selectOptionAndCleanUp(it), rt && $e());
        },
        qe = vt(() => ({
          reset: t.onReset ? {
            onSelect: () => {
              Le({
                case: "slash_action",
                action: "reset"
              });
            }
          } : void 0,
          summarize: t.onManualSummarize && !h() ? {
            onSelect: () => {
              Le({
                case: "slash_action",
                action: "summarize"
              });
            }
          } : void 0,
          bugbot: t.onBugbot && d() ? {
            onSelect: () => {
              Le({
                case: "slash_action",
                action: "bugbot"
              });
            }
          } : void 0,
          openBrowser: t.onOpenBrowser ? {
            onSelect: () => {
              Le({
                case: "slash_action",
                action: "open_browser"
              });
            }
          } : void 0,
          runEverything: t.onRunEverything && f() ? {
            onSelect: () => {
              Le({
                case: "slash_action",
                action: "run_everything"
              });
            }
          } : void 0,
          pluginAdd: t.onPluginAdd ? {
            onSelect: () => {
              Le({
                case: "slash_action",
                action: "plugin_add"
              });
            }
          } : void 0,
          pluginRemove: t.onPluginRemove ? {
            onSelect: () => {
              Le({
                case: "slash_action",
                action: "plugin_remove"
              });
            }
          } : void 0
        })),
        {
          sections: Ue,
          isLoading: Pe
        } = PI0({
          queryString: () => X() ?? "",
          vsContext: e,
          isActive: () => c() === "/",
          existingRuleIds: () => t.cursorRuleIds ?? [],
          existingSubagentNames: () => t.subagentSelections?.map(Oe => Oe.name) ?? [],
          supportsSkills: () => t.supportsSkills ?? !0,
          supportsSubagents: () => t.supportsSubagents ?? !0,
          actions: qe,
          onSelectOption: Le,
          includeCloudOnlyGlobalCommands: p,
          workspaceId: () => (n(), e.workspaceContextService.getWorkspace().id),
          workspaceFolders: () => {
            n();
            const Oe = e.workspaceContextService.getWorkspace(),
              Je = e.workspaceMetadataService.getMetadata(_w(Oe))?.trackedGitRepos ?? [],
              it = e.remoteAgentService.getConnection() !== null;
            return Oe.folders.map(rt => {
              const Ke = zpe(iR(rt.uri, !0, it)),
                nt = e.fileService.hasCapability(rt.uri, 1024);
              return {
                path: Ke,
                pathCaseSensitive: nt,
                repoScopeId: _cs({
                  folderPath: Ke,
                  pathCaseSensitive: nt,
                  trackedRepos: Je
                })
              };
            });
          }
        });
      return Ie(Bt, {
        get when() {
          return c() === "/";
        },
        get fallback() {
          return Ie(ssg, p1(Fe, {
            get composerDataHandle() {
              return t.composerDataHandle;
            },
            mode: a
          }));
        },
        get children() {
          return Ie(FV, {
            reactComponent: cC0,
            get reactProps() {
              return {
                portalElement: e.portalElement,
                anchorElement: Fe.anchorElementRef.current,
                placement: t.inputOnBottom === !1 ? "bottom-start" : "top-start",
                onClose: we,
                sections: Ue(),
                isLoading: Pe(),
                isSearching: !!(X() ?? "").length,
                onAddSkill: () => {
                  we(), e.instantiationService.invokeFunction(Oe => {
                    O4e(Oe, {
                      kind: "manage",
                      tab: "skills",
                      scope: "default"
                    });
                  });
                }
              };
            }
          });
        }
      });
    },
    get attachToElement() {
      return e.portalElement;
    },
    get onOpen() {
      return t.onMentionsMenuOpen;
    },
    get onClose() {
      return t.onMentionsMenuClose;
    }
  });