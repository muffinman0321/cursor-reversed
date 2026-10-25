const K = (lt, xe, rt, Ue, mt) => {
      const at = l() === "/",
        Je = mt?.shiftKey && lt.type !== Xr.staticheading && lt.type !== Xr.heading;
      let ht;
      const Ot = xe?.getTextContent();
      if (xe && !Je && (lt.type === "heading" ? (xe.select(), lt.name === x$[Xr.folder] ? xe.setTextContent("@/") : xe.setTextContent("@"), xe.select()) : lt.type === Xr.toggle_commit_options || (ht = xe.getKey(), xe.isUnmergeable() || xe.toggleUnmergeable(), at && xe.setTextContent(""))), Je) {
        te(lt, void 0, void 0, !0, !0);
        return;
      }
      rt(), te(lt, void 0, void 0, !1, !1, ht, Ot);
    },
    Q = new Set(),
    te = async (lt, xe, rt, Ue = !1, mt = !1, at, Je) => {
      let ht = lt;
      const Ot = ht.selectionPrecursor && ht.selectionPrecursor.uri.path.toLowerCase().endsWith(".pdf");
      if (xe && Q.has(xe.__key)) return;
      if (xe || ht.type !== Xr.heading && t.telemetryService.publicLogCapture(`mention_node.created.${ht.type}`, {
        type: ht.type
      }), ht.type === Xr.toggle_commit_options) {
        H(!F());
        return;
      }
      ue(!1), mt || c(Xr.none);
      const Tt = () => {
        !Je || Je.length === 0 || o.update(() => {
          const bt = tn => {
            const ln = tn.getTextContent(),
              an = ln.lastIndexOf(Je);
            if (an === -1) return !1;
            const pn = ln.slice(0, an),
              In = ln.slice(an + Je.length);
            return tn.setTextContent(pn + In), tn.select(pn.length, pn.length), !0;
          };
          if (at) {
            const tn = BI(at);
            if (tn && _l(tn) && bt(tn)) return;
          }
          const Xt = Qp().getAllTextNodes();
          for (let tn = Xt.length - 1; tn >= 0 && !bt(Xt[tn]); tn--);
        });
      };
      if (typeof ht.type == "object" && "case" in ht.type && ht.type.case === "menu_action") {
        if (ht.type.action === "create_command") try {
          const bt = ee() || "";
          await new Promise(Xt => setTimeout(Xt, 0));
          const Bt = await t.quickInputService.input({
            prompt: "Enter Command Name",
            placeHolder: "Command name",
            value: bt,
            valueSelection: [bt.length, bt.length],
            ignoreFocusLost: !0
          });
          if (Bt && Bt.trim()) {
            const Xt = Bt.trim().toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
            if (Xt) {
              const tn = t.workspaceContextService.getWorkspace();
              if (tn.folders.length > 0) {
                const ln = tn.folders[0].uri,
                  an = Ae.joinPath(ln, ".cursor", "commands");
                try {
                  await t.fileService.createFolder(Ae.joinPath(ln, ".cursor"));
                } catch {}
                try {
                  await t.fileService.createFolder(an);
                } catch {}
                const pn = `${Xt}.md`,
                  In = Ae.joinPath(an, pn);
                if (await t.fileService.exists(In)) await t.notificationService.prompt(Ws.Warning, `A command named "${pn}" already exists. Would you like to open it?`, [{
                  label: "Open Existing",
                  run: async () => {
                    const Ln = await t.editorService.openEditor({
                      resource: In
                    });
                    Ln && Ln.focus();
                  }
                }, {
                  label: "Cancel",
                  run: () => {}
                }]);else try {
                  await t.fileService.writeFile(In, Ai.fromString("")), await t.cursorCommandsService.refresh();
                  const Ln = await t.cursorCommandsService.getCommands();
                  t.analyticsService.trackEvent("cursor_command.created", {
                    commandName: pn,
                    totalCommandCount: Ln.length
                  });
                  const Ni = await t.editorService.openEditor({
                    resource: In
                  });
                  Ni && Ni.focus();
                  return;
                } catch (Ln) {
                  t.notificationService.error("Failed to create command."), console.error("Failed to create command file:", Ln), o.focus();
                }
              } else t.notificationService.error("No workspace folder found"), o.focus();
            } else o.focus();
          } else o.focus();
        } catch (bt) {
          console.error("Error in create command action:", bt), o.focus();
        }
        return;
      }
      let Wt = ht.name;
      if (ht.type === Xr.folder) {
        const bt = typeof ht.secondaryText == "string" ? ht.secondaryText : Wt;
        Wt.length >= bt.length && (Wt = bt);
        const Bt = udl(t, Wt);
        Bt && (Wt = Bt);
      }
      ht.type === Xr.link && (Wt = ee() ?? ""), Ot && ht.selectionPrecursor && (Wt = ht.selectionPrecursor.uri.path.split("/").pop() || "document.pdf"), ht.type === Xr.git_diff && (ht.diff === Ite.TO_MAIN_FROM_BRANCH ? Wt = "Branch" : ht.diff === Ite.TO_HEAD && (Wt = "Commit"));
      let Ht;
      if ((ht.type === Xr.git_pr || ht.type === Xr.current_pr) && ht.pr && (Wt = `PR ${ht.pr.number}: ${ht.pr.title}`, Ht = `[Reference to PR#${ht.pr.number}: ${ht.pr.title}]`), ht.name === "Add new terminal") {
        await t.commandService.executeCommand("workbench.action.terminal.new");
        const bt = t.terminalService.activeInstance;
        if (bt) {
          const Bt = sFb(Array.from(t.terminalService.instances || []));
          bt.rename(Bt), ht = new hw(Bt, () => (() => {
            var Xt = gOp();
            return Dn(() => Ki(Xt, Ft.asClassName(Oe.terminal))), Xt;
          })(), Xr.terminal, 10, void 0, void 0, void 0, void 0, {
            terminalFile: {
              uri: bt.resource,
              text: Bt
            }
          }), Wt = Bt;
        } else return;
      } else if (ht.name === "Add new rule") {
        await t.commandService.executeCommand("workbench.action.newCursorRule");
        return;
      }
      const Pt = xl(e.showErrorMessage),
        gt = (e.composerDataHandle ? t.composerDataService.getComposerData(e.composerDataHandle) : void 0)?.isNAL ?? !1,
        st = await fOp(ht, t, gt);
      let tt;
      if (typeof ht.type == "object" && ht.type.case === "cursor_command") {
        const Bt = ht.type.filename;
        if (Bt.toLowerCase().endsWith(".mcp")) {
          if (xe && e.cursorCommandIds?.includes(xe.storedKey)) return;
          const Xt = Bt.split("/"),
            tn = Xt[Xt.length - 1].replace(/\.mcp$/i, "");
          try {
            const ln = t.mcpService?.promptsCache?.() ?? {},
              an = Xt[0],
              In = (ln[an] ?? []).find(Nn => Nn.name === tn);
            if (In?.inputSchema?.properties && Object.keys(In.inputSchema.properties).length > 0) {
              const Nn = await GNb(t.quickInputService, In);
              if (Nn) tt = Nn;else return;
            }
          } catch (ln) {
            console.error("[MentionsPlugin] Failed to collect MCP prompt parameters:", ln), t.notificationService.error(`Failed to collect parameters for MCP prompt: ${ln instanceof Error ? ln.message : String(ln)}`);
            return;
          }
        }
      }
      let St;
      if (ht.type === Xr.code && ht.selectionPrecursor && ht.selectionPrecursor.initialRange) try {
        St = await t.textModelService.createModelReference(ht.selectionPrecursor.uri, !0);
      } catch {}
      let kt;
      if (ht.type === Xr.terminal && ht.terminalFile?.uri) {
        const bt = Ae.revive(ht.terminalFile.uri);
        kt = await t.terminalService.getTerminalFilePathFromResource(bt);
      } else if (ht.type === Xr.terminal_selection && ht.terminalSelection) {
        const bt = Ae.revive(ht.terminalSelection.uri),
          Bt = await t.terminalService.getTerminalFilePathFromResource(bt);
        if (ht.terminalSelection.range) {
          const Xt = ht.terminalSelection.range.selectionStartLineNumber + bHe,
            tn = ht.terminalSelection.range.positionLineNumber + bHe;
          Xt === tn ? kt = `${Bt}:${Xt}` : kt = `${Bt}:${Xt}-${tn}`;
        } else kt = Bt;
      }
      try {
        o.update(() => {
          if (ht.type === "heading") {
            for (const pn of Kul) if (ht.name === x$[pn]) {
              c(pn);
              break;
            }
            ue(!0), pe(Date.now());
            return;
          }
          let bt;
          const Bt = O();
          if (typeof ht.type == "object" && "case" in ht.type && ht.type.case === "simple_mentions_handler" && (bt = new njt(ht.type.contextIntent()), Bt !== void 0 && t.aiContextSessionService.updateContextSession(Bt.uuid, {
            removedIntentUuids: [],
            upsertedIntents: [bt],
            rerankEndpoint: void 0
          })), ht.type === "file" && Bt !== void 0 && ht.selectionPrecursor !== void 0) bt = new njt({
            type: LR.USER_ADDED,
            uuid: zn(),
            intent: {
              case: "file",
              value: {
                relativeWorkspacePath: t.workspaceContextService.asRelativePath(ht.selectionPrecursor.uri),
                mode: f8.UNSPECIFIED
              }
            }
          }), t.aiContextSessionService.updateContextSession(Bt.uuid, {
            removedIntentUuids: [],
            upsertedIntents: [bt],
            rerankEndpoint: void 0
          });else if (ht.type === Xr.code && Bt !== void 0 && St !== void 0 && ht.selectionPrecursor !== void 0 && ht.selectionPrecursor.initialRange !== void 0) {
            if (!ht.selectionPrecursor?.initialRange) throw new Error("No selection precursor initial range");
            const pn = St.object.textEditorModel.getValueInRange(ht.selectionPrecursor.initialRange),
              In = St.object.getLanguageId();
            bt = new njt({
              type: LR.USER_ADDED,
              uuid: zn(),
              intent: {
                case: "codeSelection",
                value: {
                  relativeWorkspacePath: t.workspaceContextService.asRelativePath(ht.selectionPrecursor.uri),
                  text: `\`\`\`${In}
${pn}\`\`\``,
                  potentiallyOutOfDateRange: ht.selectionPrecursor.initialRange
                }
              }
            }), t.aiContextSessionService.updateContextSession(Bt.uuid, {
              removedIntentUuids: [],
              upsertedIntents: [bt],
              rerankEndpoint: void 0
            });
          }
          if (ht.type === Xr.reset) {
            e.onReset?.();
            return;
          } else if (ht.type === Xr.summarize) {
            if (!(((e.composerDataHandle ? t.composerDataService.getComposerData(e.composerDataHandle) : void 0)?.fullConversationHeadersOnly?.length ?? 0) > 0)) return;
            const Ln = Qp().getTextContent();
            e.onManualSummarize?.(Ln.trim()), e.composerDataHandle && t.composerUtilsService.clearText(e.composerDataHandle);
            return;
          } else if (ht.type === Xr.bugbot) {
            e.onBugbot?.();
            return;
          } else if (ht.type === Xr.open_browser) {
            e.onOpenBrowser?.();
            return;
          }
          o.focus(), console.log("[MentionsPlugin] Checking if we should compute icon classes:", {
            selectedOptionType: ht.type,
            isFileType: ht.type === Xr.file,
            hasSelectionPrecursor: !!ht.selectionPrecursor,
            hasUri: !!ht.selectionPrecursor?.uri,
            selectionPrecursor: ht.selectionPrecursor
          });
          let Xt, tn;
          ht.type === Xr.file && ht.selectionPrecursor?.uri ? (console.log("[MentionsPlugin] \u2705 Computing icon classes for file:", {
            fileName: ht.name,
            uri: ht.selectionPrecursor.uri.toString()
          }), Xt = w1(t.modelService, t.languageService, ht.selectionPrecursor.uri), console.log("[MentionsPlugin] Computed icon classes:", Xt), tn = t.workspaceContextService.asRelativePath(ht.selectionPrecursor.uri)) : ht.type === Xr.folder || ht.type === Xr.agent_store ? tn = ht.secondaryText : Ht ? tn = Ht : kt ? tn = kt : console.log("[MentionsPlugin] \u26A0\uFE0F Skipping icon class computation - condition not met");
          const ln = xe ?? GEe(Wt, bt, void 0, ht.type === Xr.link || ht.type === Xr.file || ht.type === Xr.code || ht.type === Xr.folder || ht.type === Xr.browser || ht.type === Xr.terminal || ht.type === Xr.terminal_selection || ht.type === Xr.git_diff || ht.type === Xr.playwright_mcp || ht.type === Xr.git_pr || ht.type === Xr.current_pr || ht.type === Xr.agent_store || FEi(ht.type) ? ht.type : void 0, st, void 0, ht, e.source, tn);
          if (ht.type === Xr.git_diff && ln.metadata && (ht.diff === Ite.TO_MAIN_FROM_BRANCH ? ln.metadata.hoverText = "Diff with Main" : ht.diff === Ite.TO_HEAD && (ln.metadata.hoverText = "Diff of Working State")), Xt && ln.metadata ? (console.log("[MentionsPlugin] Setting icon classes on mention node metadata:", {
            iconClasses: Xt,
            mentionName: ln.__mention,
            nodeKey: ln.__key,
            beforeIconClasses: ln.metadata.iconClasses
          }), ln.metadata.iconClasses = Xt, console.log("[MentionsPlugin] After setting icon classes:", {
            metadataIconClasses: ln.metadata.iconClasses,
            confirmed: ln.metadata.iconClasses === Xt
          })) : console.log("[MentionsPlugin] \u26A0\uFE0F Not setting icon classes:", {
            hasIconClasses: !!Xt,
            hasMetadata: !!ln.metadata,
            optionType: ht.type
          }), Q.add(ln.__key), !xe) {
            const pn = q_(" ");
            if (st.type === C1.Failure && bt === void 0) {
              Tt(), Pt(st.message);
              return;
            }
            const In = typeof ht.type == "string" ? ht.type : typeof ht.type == "object" && ht.type !== null && "case" in ht.type ? ht.type.case : "unknown";
            if (t.analyticsService.trackEvent("context_session.mention_added", {
              source: e.source ?? "unknown",
              intentType: In
            }), Ue) {
              const Nn = dl();
              if (kc(Nn)) {
                const Ln = Nn.anchor,
                  Ni = Ln.getNode();
                if (_l(Ni)) {
                  const Hi = Ni.getTextContent(),
                    Qn = Ln.offset,
                    Bn = Hi.lastIndexOf("@", Qn);
                  if (Bn !== -1) {
                    const Ti = Hi.slice(0, Bn),
                      cr = Hi.slice(Bn);
                    Ni.setTextContent(Ti);
                    const _r = q_(cr);
                    Ni.insertAfter(_r), Ni.insertAfter(ln), cr.startsWith(" ") || ln.insertAfter(q_(" ")), _r.select();
                  }
                }
              }
            } else if (at) {
              let Nn = !1;
              const Ln = BI(at);
              if (Ln && _l(Ln)) {
                if (Je && Je.length > 0) {
                  const Hi = Ln.getTextContent().lastIndexOf(Je);
                  if (Hi !== -1) {
                    const Qn = Hi + Je.length;
                    let Bn;
                    Hi === 0 ? [Bn] = Ln.splitText(Qn) : [, Bn] = Ln.splitText(Hi, Qn), Bn.replace(ln);
                    const Ti = ln.getNextSibling();
                    Ti && _l(Ti) && /^\s/.test(Ti.getTextContent()) && Ti && _l(Ti) ? Ti.select(1, 1) : (ln.insertAfter(pn), pn.select()), Nn = !0;
                  }
                }
                Nn || (Ln.replace(ln), ln.insertAfter(pn), pn.select());
              } else {
                if (Je) {
                  const Hi = Qp().getAllTextNodes();
                  for (let Qn = Hi.length - 1; Qn >= 0; Qn--) {
                    const Bn = Hi[Qn],
                      Ti = Bn.getTextContent(),
                      cr = Ti.lastIndexOf(Je);
                    if (cr !== -1) {
                      const _r = Ti.slice(0, cr),
                        Qr = Ti.slice(cr + Je.length);
                      Bn.setTextContent(_r + Qr), Bn.select(_r.length, _r.length);
                      break;
                    }
                  }
                }
                ZWt([ln, pn]);
              }
            } else ZWt([ln, pn]);
          }
          const an = ee();
          if (st.type === C1.File && !bt) {
            const pn = {
              ...st.selectionWithoutUuid,
              uuid: ln.storedKey,
              collapseByDefault: rt ?? !1
            };
            e.insertFileSelection(pn);
          } else if (st.type === C1.Image && !bt) e.insertImage({
            uri: st.imageUri,
            uuid: ln.storedKey
          });else if (st.type === C1.Code && !bt) {
            const pn = {
              ...st.selectionWithoutUuid,
              uuid: ln.storedKey
            };
            e.insertSelection(pn);
          } else if (st.type === C1.CursorRule) e.insertCursorRule({
            filename: st.selectionWithoutUuid.filename,
            uuid: ln.storedKey
          });else if (ht.type === Xr.git_commit) e.insertCommit({
            sha: typeof ht.secondaryText == "string" ? ht.secondaryText : "",
            message: ht.name,
            uuid: ln.storedKey
          });else if (ht.type === Xr.git_pr || ht.type === Xr.current_pr) (Array.isArray(e.pullRequests) ? e.pullRequests.some(In => In.uuid === ln.storedKey) : !1) || e.insertPullRequest({
            ...ht.pr,
            uuid: ln.storedKey
          });else if (ht.type === Xr.git_diff) {
            const pn = ht.diff;
            pn === Ite.TO_HEAD ? e.insertGitDiff(ln.storedKey) : pn === Ite.TO_MAIN_FROM_BRANCH && e.insertDiffToMain(ln.storedKey);
          } else if (ht.type === Xr.current_file) e.addCurrentFile(), q(pn => ({
            ...pn,
            [ln.storedKey]: !0
          }));else if (ht.type === Xr.playwright_mcp) {
            const pn = !!xe;
            e.setBrowserConnection && !pn ? e.setBrowserConnection("editor", ln.storedKey) : pn || e.addPlaywrightMcp?.(ln.storedKey), Y(In => ({
              ...In,
              [ln.storedKey]: !0
            }));
          } else if (ht.type === Xr.folder) e.insertFolderSelection({
            relativePath: typeof ht.secondaryText == "string" ? ht.secondaryText : "not_defined_should_not_happen",
            uuid: ln.storedKey
          });else if (ht.type === Xr.agent_store) {
            const pn = ht.payload?.agentStore ?? ht.agentStore;
            pn && (t.commandService.executeCommand(ncl, {
              ...(pn.shareId ? {
                shareId: pn.shareId
              } : {
                storeId: pn.storeId
              }),
              silent: !0
            }).catch(() => {}), e.insertFolderSelection({
              relativePath: pn.filesDir,
              uuid: ln.storedKey
            }));
          } else if (ht.type === Xr.browser && ht.browserSelection) e.insertBrowserSelection?.({
            ...ht.browserSelection,
            uuid: ln.storedKey
          });else if (ht.type === Xr.link && an) e.insertLink({
            url: an,
            uuid: ln.storedKey
          });else if (ht.type === Xr.composer) e.insertComposer({
            composerId: ht.composerId,
            uuid: ln.storedKey
          });else if (typeof ht.type == "object" && ht.type.case === "cursor_skill") {
            const pn = ht.cursorRuleFilename;
            t.cursorCommandsService.markAsRecentlyUsed("skill", pn), e.insertCursorRule({
              filename: pn,
              uuid: ln.storedKey,
              slashSubject: ht.payload?.slashSubject
            });
            const In = e.composerDataHandle ? t.composerDataService.getComposerData(e.composerDataHandle)?.composerId : void 0,
              Nn = cFb(t, pn);
            t.analyticsService.trackEvent("skill_used", {
              usageType: "manually_attached",
              ...Nn
            }), t.analyticsService.trackEvent("ide.skill.applied", {
              platform: "ide",
              skillId: JOb(pn),
              skillSource: eFb(pn),
              entrypoint: "slash_menu",
              composerId: In,
              conversationId: In,
              ...Nn
            });
            return;
          } else if (typeof ht.type == "object" && ht.type.case === "cursor_command") {
            const pn = ht.type;
            t.cursorCommandsService.markAsRecentlyUsed("command", pn.filename), tt && !xe && (ln.__mcpParametersCollected = !0), tt ? e.insertCursorCommand({
              filename: pn.filename,
              uuid: ln.storedKey,
              content: pn.content,
              parameters: tt,
              slashSubject: ht.payload?.slashSubject
            }) : e.insertCursorCommand({
              filename: pn.filename,
              uuid: ln.storedKey,
              content: pn.content,
              slashSubject: ht.payload?.slashSubject
            });
          } else if (typeof ht.type == "object" && ht.type.case === "subagent") {
            const pn = ht.type;
            t.cursorCommandsService.markAsRecentlyUsed("subagent", pn.name), e.insertSubagent?.({
              name: pn.name,
              description: pn.description,
              prompt: pn.prompt,
              uuid: ln.storedKey,
              slashSubject: ht.payload?.slashSubject
            });
          }
        });
      } finally {
        St?.dispose();
      }
    },
    [ee, ne] = $t(null);
  let oe = null;
  const ce = () => {
      oe = null;
    },
    [le, ue] = $t(!1),
    [de, pe] = $t(0);
  sn(() => {
    const lt = ee();
    Date.now() - de() > 100 && ue(!1), (lt === null || lt === "") && Date.now() - de() > 100 && c(Xr.none);
  });
  const fe = He(() => (l() ? ee() : "") ?? "");
  sn(() => {
    const lt = l(),
      xe = fe(),
      rt = xe?.includes(" ") === !0;
    lt === "@" && (xe?.length ?? 0) >= 25 && rt && (c(Xr.none), ce(), ne(""), u(!1), e.onMentionsMenuClose?.());
  });
  const me = {
      queryString: fe,
      justClickedIntoMenu: le,
      showCommitOptions: F,
      mode: a,
      props: e,
      vsContext: t,
      allowAddNewCursorRule: !0,
      showing: l
    },
    {
      fileOptions: Ce
    } = H2b(me),
    {
      commitOptions: ye
    } = j2b(me),
    {
      prOptions: ke
    } = z2b(me),
    {
      currentPrOption: Re
    } = K2b(me),
    {
      diffOptions: Ne
    } = Y2b(me),
    {
      folderOptions: Ke
    } = G2b(me),
    {
      terminalOptions: qe
    } = V2b(me),
    {
      transcriptOptions: je
    } = tOb(me),
    {
      projectOptions: it
    } = nOb(me),
    Ge = lt => l() ? lt : [],
    {
      options: Xe,
      setOptions: Be
    } = q2b({
      mode: a,
      queryString: fe,
      fileOptions: Ce,
      folderOptions: () => Ge(Ke()),
      commitOptions: () => Ge(ye()),
      prOptions: () => Ge(ke()),
      diffOptions: () => Ge(Ne()),
      terminalOptions: () => Ge(qe()),
      transcriptOptions: () => Ge(je()),
      projectOptions: () => Ge(it()),
      contextSession: O,
      showCommitOptions: () => l() ? F() : !1,
      props: e,
      currentPrOption: Re
    }),
    dt = lt => {
      const xe = kYo(lt),
        rt = hOp(lt, o);
      return !rt && xe ? xe : rt;
    },
    et = lt => {
      if (lt === null) {
        oe = null, ne(null);
        return;
      }
      const xe = o.getEditorState().read(() => {
        const rt = dl();
        if (!kc(rt) || !rt.isCollapsed()) return null;
        const Ue = XKo(o);
        if (Ue === null) return null;
        const mt = dt(Ue);
        return mt ? `${rt.anchor.getNode().getKey()}:${mt.leadOffset}:${Qp().getTextContent()}` : null;
      });
      xe !== null && xe === oe || (oe = xe, ne(lt));
    };
  return sn(() => {
    const lt = o.registerUpdateListener(({
      editorState: xe,
      dirtyElements: rt
    }) => {
      rt.size !== 0 && xe.read(() => {
        const Ue = dl();
        if (!kc(Ue) || !Ue.isCollapsed()) return;
        const mt = Ue.anchor.getNode();
        if (!_l(mt)) {
          l() && (u(!1), Be([]), e.onMentionsMenuClose?.());
          return;
        }
        const at = mt.getTextContent(),
          Je = at.slice(0, Ue.anchor.offset),
          ht = kYo(Je),
          Ot = Je[Je.length - 1],
          Tt = Je.slice(-2);
        if (Ot === "@" || Ot === "/" && ht && Tt !== " /") u("@"), ue(!0), pe(Date.now());else if (Ot === "/" && Tt !== "@/") u("/"), ue(!0), pe(Date.now());else if (Ot === void 0) u(!1);else if (l() === "/") {
          const Wt = at.slice(0, Ue.anchor.offset);
          hOp(Wt, o) || (u(!1), e.onMentionsMenuClose?.());
        }
      });
    });
    Rn(() => {
      lt();
    });
  }), sn(() => {
    const lt = o.registerCommand(g8e, xe => {
      const rt = new Cu(xe),
        Ue = t.keybindingService.softDispatch(rt, rt.target, !0, !0);
      if (Ue.kind === 2 && Ue.commandId === izo.id && !l()) {
        const mt = XKo(o);
        if (mt !== null) {
          const at = kYo(mt);
          if (at) return u("@"), ce(), ne(at.matchingString), ue(!0), pe(Date.now()), o.update(() => {}), !0;
        }
      }
      return !1;
    }, nE);
    Rn(() => {
      lt();
    });
  }), _e(PNb, {
    onQueryChange: et,
    onSelectOption: K,
    triggerFn: dt,
    get options() {
      return Wr(() => l() === !1 || l() === "/")() ? [] : Xe().filter(lt => !lt.isSlash);
    },
    anchorClassName: "lookahead-anchor-element",
    menuRenderFn: lt => {
      const xe = () => {
          c(Xr.none), u(!1), e.onMentionsMenuClose?.();
        },
        rt = () => {
          requestAnimationFrame(() => {
            o.focus(), o.getRootElement()?.focus();
          });
        },
        Ue = (ht, Ot) => {
          let Tt = null,
            Wt = !0;
          switch (ht.case) {
            case "cursor_skill":
              {
                const Ht = tFb(ht);
                Tt = new hw(Ht.name, void 0, Ht.type, 10, void 0, void 0, void 0, void 0, {
                  ...Ht.metadata,
                  slashSubject: Ot
                });
                break;
              }
            case "cursor_command":
              {
                Tt = new hw(ht.filename.replace(/\.(md|mcp|txt)$/i, ""), void 0, {
                  case: "cursor_command",
                  filename: ht.filename,
                  content: ht.content
                }, 10, void 0, void 0, void 0, void 0, {
                  cursorCommand: {
                    filename: ht.filename,
                    content: ht.content
                  },
                  slashSubject: Ot
                });
                break;
              }
            case "subagent":
              {
                Tt = new hw(ht.name, void 0, {
                  case: "subagent",
                  name: ht.name,
                  description: ht.description,
                  prompt: ht.prompt,
                  fullPath: ht.fullPath
                }, 10, void 0, void 0, ht.description, void 0, {
                  subagent: {
                    name: ht.name,
                    description: ht.description,
                    prompt: ht.prompt,
                    fullPath: ht.fullPath
                  },
                  slashSubject: Ot
                });
                break;
              }
            case "menu_action":
              {
                Wt = !1;
                const Ht = ht.action === "create_command" ? "Create Command" : "Manage Commands";
                Tt = new hw(Ht, void 0, {
                  case: "menu_action",
                  action: ht.action
                }, 10);
                break;
              }
            case "slash_action":
              {
                const Ht = ht.action;
                if (Ht === "plugin_add" || Ht === "plugin_remove") {
                  const Pt = Ht === "plugin_add" ? "/add-plugin " : "/remove-plugin ";
                  o.update(() => {
                    if (lt.match) {
                      const Kt = Lfr(lt.match);
                      if (Kt) {
                        const gt = q_(Pt);
                        gt.setStyle("color: var(--cursor-text-yellow-primary)"), gt.setMode("token"), Kt.replace(gt), gt.select();
                      }
                    }
                  });
                } else o.update(() => {
                  if (lt.match) {
                    const Pt = Lfr(lt.match);
                    if (Pt) {
                      const Kt = q_("");
                      Pt.replace(Kt);
                    }
                  }
                });
                switch (xe(), Ht) {
                  case "reset":
                    e.onReset?.();
                    break;
                  case "summarize":
                    e.onManualSummarize?.();
                    break;
                  case "bugbot":
                    e.onBugbot?.();
                    break;
                  case "open_browser":
                    e.onOpenBrowser?.();
                    break;
                  case "run_everything":
                    e.onRunEverything?.();
                    break;
                  case "plugin_add":
                    rt();
                    break;
                  case "plugin_remove":
                    rt();
                    break;
                  case "other":
                    break;
                  default:
                    return Ht;
                }
                return;
              }
            case "create_skill_from_query":
              {
                const Ht = ` called '/${ht.skillName}' that does: `,
                  Pt = lt.match;
                xe(), (async () => {
                  const gt = ((await t.cursorCommandsService.getCommands().catch(() => [])) ?? []).find(kt => kt.filename.replace(/\\/g, "/").replace(/\.(md|mcp|txt)$/i, "").split("/").pop() === "create-skill"),
                    st = gt?.filename ?? "create-skill",
                    tt = gt?.content ?? "",
                    St = new hw("create-skill", void 0, {
                      case: "cursor_command",
                      filename: st,
                      content: tt
                    }, 10, void 0, void 0, void 0, void 0, {
                      cursorCommand: {
                        filename: st,
                        content: tt
                      }
                    });
                  o.update(() => {
                    if (!Pt) return;
                    const kt = Lfr(Pt);
                    if (!kt) return;
                    const bt = GEe("create-skill", void 0, void 0, St.type, void 0, void 0, St, e.source),
                      Bt = q_(Ht);
                    kt.replace(bt), bt.insertAfter(Bt), Bt.select(Ht.length, Ht.length);
                  }), rt();
                })();
                return;
              }
            default:
              return ht;
          }
          Tt && (lt.selectOptionAndCleanUp(Tt), Wt && rt());
        },
        mt = He(() => ({
          reset: e.onReset ? {
            onSelect: () => {
              Ue({
                case: "slash_action",
                action: "reset"
              });
            }
          } : void 0,
          summarize: e.onManualSummarize && !p() ? {
            onSelect: () => {
              Ue({
                case: "slash_action",
                action: "summarize"
              });
            }
          } : void 0,
          bugbot: e.onBugbot && h() ? {
            onSelect: () => {
              Ue({
                case: "slash_action",
                action: "bugbot"
              });
            }
          } : void 0,
          openBrowser: e.onOpenBrowser ? {
            onSelect: () => {
              Ue({
                case: "slash_action",
                action: "open_browser"
              });
            }
          } : void 0,
          runEverything: e.onRunEverything && f() ? {
            onSelect: () => {
              Ue({
                case: "slash_action",
                action: "run_everything"
              });
            }
          } : void 0,
          pluginAdd: e.onPluginAdd ? {
            onSelect: () => {
              Ue({
                case: "slash_action",
                action: "plugin_add"
              });
            }
          } : void 0,
          pluginRemove: e.onPluginRemove ? {
            onSelect: () => {
              Ue({
                case: "slash_action",
                action: "plugin_remove"
              });
            }
          } : void 0
        })),
        {
          sections: at,
          isLoading: Je
        } = iFb({
          queryString: () => ee() ?? "",
          vsContext: t,
          isActive: () => l() === "/",
          existingRuleIds: () => e.cursorRuleIds ?? [],
          existingSubagentNames: () => e.subagentSelections?.map(ht => ht.name) ?? [],
          supportsSkills: () => e.supportsSkills ?? !0,
          supportsSubagents: () => e.supportsSubagents ?? !0,
          actions: mt,
          onSelectOption: Ue,
          includeCloudOnlyGlobalCommands: g,
          workspaceId: () => (n(), t.workspaceContextService.getWorkspace().id),
          workspaceFolders: () => {
            n();
            const ht = t.workspaceContextService.getWorkspace(),
              Ot = t.workspaceMetadataService.getMetadata(fS(ht))?.trackedGitRepos ?? [],
              Tt = t.remoteAgentService.getConnection() !== null;
            return ht.folders.map(Wt => {
              const Ht = Qte(aR(Wt.uri, !0, Tt)),
                Pt = t.fileService.hasCapability(Wt.uri, 1024);
              return {
                path: Ht,
                pathCaseSensitive: Pt,
                repoScopeId: Ftr({
                  folderPath: Ht,
                  pathCaseSensitive: Pt,
                  trackedRepos: Ot
                })
              };
            });
          }
        });
      return _e(Dt, {
        get when() {
          return l() === "/";
        },
        get fallback() {
          return _e(gFb, Fk(lt, {
            get composerDataHandle() {
              return e.composerDataHandle;
            },
            mode: a
          }));
        },
        get children() {
          return _e(aj, {
            reactComponent: BOb,
            get reactProps() {
              return {
                portalElement: t.portalElement,
                anchorElement: lt.anchorElementRef.current,
                placement: e.inputOnBottom === !1 ? "bottom-start" : "top-start",
                onClose: xe,
                sections: at(),
                isLoading: Je(),
                isSearching: !!(ee() ?? "").length,
                onAddSkill: () => {
                  xe(), t.instantiationService.invokeFunction(ht => {
                    qNe(ht, {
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
      return t.portalElement;
    },
    get onOpen() {
      return e.onMentionsMenuOpen;
    },
    get onClose() {
      return e.onMentionsMenuClose;
    }
  });