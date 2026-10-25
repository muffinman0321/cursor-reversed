var Uqc = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T) {
    super(), this.workspaceContextService = t, this.telemetryService = e, this.cppEventLogger = n, this.codeEditorService = i, this.inlineDiffService = r, this.diffChangeSourceRegistry = s, this.cmdKService = o, this.reactiveStorageService = a, this.aiContextSessionService = l, this.textModelService = c, this.aiErrorService = u, this.cursorRulesService = d, this._instantiationService = h, this.selectedContextService = p, this.composerUtilsService = f, this.knowledgeBaseService = g, this.aiService = _, this.cmdKStateService = b, this.cursorHooksService = y, this.adminSettingsService = S, this.analyticsService = k, this.cursorAuthenticationService = w, this.privateInferenceEnablementService = T, this._onDidTriggerModelToggle = this._register(new Ze()), this.onDidTriggerModelToggle = this._onDidTriggerModelToggle.event, this._chatClient = this._instantiationService.createInstance(gb, {
      service: tbb
    });
  }
  assertCmdKAvailable() {
    if (!dL(this.privateInferenceEnablementService, "cmdk")) throw new ECe("cmdk");
  }
  rangeIsEqual(t, e) {
    return t.positionColumn === e.positionColumn && t.positionLineNumber === e.positionLineNumber && t.selectionStartColumn === e.selectionStartColumn && t.selectionStartLineNumber === e.selectionStartLineNumber;
  }
  selectionsAreEqual(t, e) {
    return t.text === e.text && this.rangeIsEqual(t.range, e.range);
  }
  async executeAfterFileEditHook(t, e, n, i, r) {
    if (this.cursorHooksService.hasHookForStep(qd.afterFileEdit)) try {
      const s = n.uri.fsPath,
        o = r.join(n.getEOL()),
        a = n.getValueInRange({
          startLineNumber: i.startLineNumber,
          startColumn: 1,
          endLineNumber: i.endLineNumberExclusive - 1,
          endColumn: n.getLineMaxColumn(i.endLineNumberExclusive - 1)
        }),
        l = wMn();
      await this.cursorHooksService.executeHookForStep(qd.afterFileEdit, {
        conversation_id: t,
        generation_id: e,
        model: l.modelName ?? "",
        file_path: s,
        edits: [{
          old_string: o,
          new_string: a
        }]
      });
    } catch (s) {
      console.error("[cmd-k] Error executing afterFileEdit hook:", s);
    }
  }
  async executeBeforeSubmitPromptHook(t, e, n, i, r, s, o) {
    if (this.adminSettingsService.getCached().enforceHooksReadiness ? await this.cursorHooksService.whenHooksReady() : await Xd(this.cursorHooksService.whenHooksReady(), this.cursorHooksService.getReadyTimeoutMs()), !this.cursorHooksService.hasHookForStep(qd.beforeSubmitPrompt)) return !0;
    try {
      const a = [],
        l = new Set();
      for (const p of i) {
        const g = st.revive(p.uri).fsPath;
        g && !l.has(g) && (l.add(g), a.push({
          type: "file",
          file_path: g
        }));
      }
      const c = r.fsPath;
      c && !l.has(c) && (l.add(c), a.push({
        type: "file",
        file_path: c
      }));
      const u = Array.from(l),
        d = await A_l(u, s.rules, this.cursorRulesService);
      a.push(...d);
      const h = await this.cursorHooksService.executeHookForStep(qd.beforeSubmitPrompt, {
        conversation_id: t,
        generation_id: e,
        model: o.modelName ?? "",
        prompt: n,
        attachments: a
      });
      if (h && h.continue === !1) {
        const p = h.user_message ?? "A beforeSubmitPrompt hook blocked this submission.";
        return this.cmdKStateService.updatePromptBar(t, "errorDetails", {
          generationUUID: e,
          error: new Mb({
            error: ko.HOOKS_BLOCKED,
            details: {
              title: "Submission blocked by hook",
              detail: p
            }
          }),
          message: p
        }), this.cmdKStateService.updatePromptBar(t, "generating", !1), this.aiService.removeInprogressAIGeneration(e), !1;
      }
      return !0;
    } catch (a) {
      return console.error("[cmd-k] error executing beforeSubmitPrompt hook", a), !0;
    }
  }
  async applyUserRulesMigrationToExplicitContext(t) {
    t || (t = new Q9());
    try {
      const e = this.knowledgeBaseService.items;
      if (e.length > 0) {
        const n = e.map(r => r.knowledge).join(`

`),
          i = t.clone();
        return i.context = n, i;
      }
    } catch (e) {
      console.error("[CmdKService2] Error fetching user rules for migration:", e);
    }
    return t;
  }
  removeTerminalFollowup({
    data: t,
    setData: e
  }) {
    e("chatResponse", void 0);
    const n = t.queryHistory;
    if (n === void 0) return;
    const i = {
        case: "terminalCmdKQueryHistory",
        queryHistory: n.current
      },
      s = [...t.previousStructuredTextsNewestFirst],
      o = mEl({
        req: i,
        previousStructuredTextsNewestFirst: s,
        options: {
          structured: !0
        }
      });
    e("plainText", o), e("richText", o), e("delegate", new i1t()), e("inputBoxDelegate", new sCe()), e("queryHistory", void 0), e("previousStructuredTextsNewestFirst", []), e("forceRerenderInputBox", a => a + 1), setTimeout(() => {
      t.inputBoxDelegate.focus();
    }, 10);
  }
  addTerminalFollowup({
    req: t,
    structuredQuery: e,
    data: n,
    setData: i
  }) {
    if (this.cmdKStateService.getPromptBar(n.uuid)?.preventFollowupFromBeingAdded === !0) return;
    t.case === "chatHistory" ? i("chatHistory", new Mxn(t.chatHistory)) : i("queryHistory", new Mxn(t.queryHistory)), t.case !== "chatHistory" && i("previousStructuredTextsNewestFirst", s => typeof e == "string" ? [e, ...s] : [...e, ...s]);
    const r = n.inputBoxDelegate.isFocused();
    i("plainText", ""), i("richText", ""), i("delegate", new i1t()), i("inputBoxDelegate", new sCe()), i("forceRerenderInputBox", s => s + 1), setTimeout(() => {
      r && n.inputBoxDelegate.focus();
    }, 10);
  }
  addFollowup({
    promptBarId: t,
    req: e,
    options: n,
    structuredQuery: i
  }) {
    const r = this.cmdKStateService.getPromptBar(t);
    if (r?.preventFollowupFromBeingAdded === !0) return;
    const s = r?.originalRequest,
      o = r?.queryHistory;
    e.case === "originalRequest" ? this.cmdKStateService.updatePromptBar(t, "originalRequest", new Mxn(e.req)) : e.case === "chatHistory" ? this.cmdKStateService.updatePromptBar(t, "inlineChatHistory", new Mxn(e.chatHistory)) : this.cmdKStateService.updatePromptBar(t, "queryHistory", new Mxn(e.queryHistory)), e.case !== "chatHistory" && this.cmdKStateService.prependPreviousStructuredTextsNewestFirst(t, typeof i == "string" ? [i] : i);
    const a = r?.data.inputBoxDelegate.isFocused(),
      l = r?.data.delegate.getRichText() ?? "";
    if (this.cmdKStateService.updatePromptBarData(t, {
      initText: "",
      delegate: new i1t(),
      inputBoxDelegate: new sCe()
    }), setTimeout(() => {
      if (a) {
        const u = this.cmdKStateService.getPromptBar(t);
        if (!u) return;
        u.data.inputBoxDelegate.focus();
      }
    }, 10), e.case === "chatHistory") return;
    const c = r?.uri;
    c && n?.pushUndoRedo !== !1 && this.inlineDiffService.pushUndoElement(new Vae("Undo Add Followup", "undo-add-followup", r.diffId, c, () => {
      this.cmdKStateService.updatePromptBar(t, "originalRequest", s), this.cmdKStateService.updatePromptBar(t, "queryHistory", o), this.cmdKStateService.updatePromptBarData(t, {
        initText: l,
        delegate: new i1t(),
        inputBoxDelegate: new sCe()
      }), setTimeout(() => {
        const u = this.cmdKStateService.getPromptBar(t);
        u && u.data.inputBoxDelegate.focus();
      }, 10);
    }, () => {
      this.addFollowup({
        promptBarId: t,
        req: e,
        structuredQuery: i,
        options: {
          pushUndoRedo: !1
        }
      });
    }), {
      breakConsolidation: !1
    });
  }
  removeFollowup(t, e) {
    this.cmdKStateService.updatePromptBar(t, "chatResponse", void 0), this.cmdKStateService.updatePromptBar(t, "errorDetails", void 0);
    const n = this.cmdKStateService.getPromptBar(t),
      i = n?.originalRequest,
      r = n?.queryHistory;
    if (i === void 0 && r === void 0) return;
    const s = i ? {
        case: "originalRequest",
        req: i.current
      } : {
        case: "cmdKQueryHistory",
        queryHistory: r.current
      },
      o = n?.previousStructuredTextsNewestFirst;
    if (o === void 0) return;
    const a = [...o],
      l = mEl({
        req: s,
        previousStructuredTextsNewestFirst: a,
        options: {
          structured: !0
        }
      });
    this.cmdKStateService.updatePromptBar(t, "originalRequest", void 0), this.cmdKStateService.updatePromptBar(t, "queryHistory", void 0), this.cmdKStateService.updatePromptBar(t, "previousStructuredTextsNewestFirst", []), this.cmdKStateService.updatePromptBarData(t, {
      initText: l,
      delegate: new i1t(),
      inputBoxDelegate: new sCe()
    }), setTimeout(() => {
      const u = this.cmdKStateService.getPromptBar(t);
      u && u.data.inputBoxDelegate.focus();
    }, 10);
    const c = n?.uri;
    c && e?.pushUndoRedo !== !1 && this.inlineDiffService.pushUndoElement(new Vae("Undo Remove Followup", "undo-remove-followup", n?.diffId, c, () => {
      this.addFollowup({
        promptBarId: t,
        req: s,
        structuredQuery: a,
        options: {
          pushUndoRedo: !1
        }
      });
    }, () => {
      this.removeFollowup(t, {
        pushUndoRedo: !1
      });
    }), {
      breakConsolidation: !1
    });
  }
  async getPromptBarCurrentRange(t) {
    let e;
    try {
      e = await this.textModelService.createModelReference(t.uri);
      const n = e.object.textEditorModel;
      return n === void 0 ? void 0 : this.inlineDiffService.getPromptBarCurrentRange(t, n);
    } finally {
      e?.dispose();
    }
  }
  submitContextSessionEdit(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S) {
    const k = t.contextSessionUuid,
      w = xi();
    let T = new AbortController(),
      I = !1;
    return T.signal.addEventListener("abort", () => {
      I || this.triggerStopHook(e, "aborted", w);
    }, {
      once: !0
    }), {
      abortController: T,
      generationUUID: w,
      promise: (async () => {
        this.telemetryService.publicLogCapture("Submitted cmd-k"), this.telemetryService.publicLogCapture("Submitted Prompt"), this.cmdKStateService.updatePromptBar(e, "chatResponse", void 0), this.cmdKStateService.updatePromptBar(e, "errorDetails", void 0);
        const P = this.codeEditorService.getActiveCodeEditor();
        if (!P) return;
        if (!P.hasModel()) {
          console.error("No model found, cannot edit.");
          return;
        }
        const M = P.getModel(),
          N = new md(r.startLineNumber, r.endLineNumberExclusive).toExclusiveRange();
        this.cppEventLogger.recordCmdKEvent(M, {
          requestId: w,
          promptBarId: e,
          eventType: {
            case: "submitPrompt",
            value: {
              prompt: n,
              originalRange: N,
              originalText: M.getValueInRange(N)
            }
          }
        }), P.setPosition({
          lineNumber: r.startLineNumber,
          column: 1
        });
        const O = wMn();
        this.telemetryService.publicLogCapture("submitted.cmd-k", {
          model: O.modelName
        });
        const [U, j] = this.aiService.registerNewGeneration({
          metadata: {
            type: "cmdk"
          },
          generationUUID: w
        });
        T.signal.addEventListener("abort", () => {
          j.abort();
        }, {
          once: !0
        }), this.aiService.addToPromptHistory({
          prompt: n,
          commandType: cAt.EDIT
        }), t.isAutoFollowupFromStopHook || this.cmdKStateService.updatePromptBar(e, "stopHookLoopCount", 0);
        let $;
        try {
          $ = await this.textModelService.createModelReference(t.fileUri);
          const H = $.object.textEditorModel,
            W = await this.aiService.cmdKClient(),
            z = this.workspaceContextService.asRelativePath(t.fileUri, !1),
            K = (await this.cursorRulesService.getRulesForFiles([z])).map(it => ({
              name: it.filename,
              body: it.body,
              description: it.description,
              globs: it.globs,
              environments: it.environments ?? [],
              disabledEnvironments: it.disabledEnvironments ?? [],
              plugin: it.plugin,
              marketplace: it.marketplace
            }));
          let G;
          try {
            G = await this.cmdKService.getPreparedEditRequest({
              query: n,
              fastMode: !1,
              lineRange: r,
              codeBlocks: s,
              docs: o,
              spoofedSelection: f,
              spoofedDiagnostics: g,
              spoofedCellId: _,
              images: a,
              links: l,
              originalRequest: t.originalRequest,
              modelUriForEdit: t.fileUri,
              rules: K,
              promptBarId: e,
              generationUUID: w,
              modelName: O.modelName ?? void 0
            });
          } catch (it) {
            if (it instanceof sYt) {
              I = !0, this.cmdKStateService.updatePromptBar(e, "errorDetails", {
                generationUUID: w,
                error: new Mb({
                  error: ko.HOOKS_BLOCKED,
                  details: {
                    title: "File reading blocked by hook",
                    detail: `A beforeReadFile hook blocked reading this file: ${it.filePath}`
                  }
                }),
                message: "File reading blocked by hook"
              }), this.cmdKStateService.updatePromptBar(e, "generating", !1);
              return;
            }
            throw it;
          }
          if (!(await this.executeBeforeSubmitPromptHook(e, w, n, s, t.fileUri, G, O))) {
            I = !0;
            return;
          }
          const Q = await this.aiService.getExplicitContext(),
            X = await this.applyUserRulesMigrationToExplicitContext(Q),
            ee = await (async () => new X$e({
              explicitContext: X,
              promptCodeBlocks: G.promptCodeBlocks,
              documentationIdentifiers: G.documentationIdentifiers
            }))();
          let te = this.cmdKStateService.getPromptBar(e);
          if (te === void 0) return;
          let ie = [],
            re = [],
            se = [];
          const le = await this.aiContextSessionService.streamRequestWithContextWrapped(k, {
            request: {
              cmdKOptions: {
                modelDetails: O,
                chatMode: t.chatMode,
                adaCmdKContext: !1,
                useReranker: t.useReranker
              },
              legacyContext: ee,
              sessionId: e,
              previousEdits: re ?? [],
              upcomingEdits: ie ?? [],
              images: G.images,
              links: G.links,
              rules: G.rules,
              diffHistory: se,
              diffToBaseBranch: void 0,
              timingInfo: S === void 0 ? void 0 : {
                userInputTime: S,
                streamCmdkTime: Date.now()
              }
            },
            finalInput: {
              case: "cmd-k",
              fileUri: t.fileUri,
              query: n,
              replaceRange: t.diffRange ?? r,
              queryHistory: t.queryHistory,
              chatHistory: te?.inlineChatHistory?.current
            },
            endpoint: async (it, rt) => W.streamCmdK(new sqo(it), rt),
            generationUUID: w,
            abortSignal: j.signal,
            frozenDesire: "unfreezeOnStreamCompletion"
          });
          if (!le.ok()) return;
          const ce = SUn.typeName + "/" + SUn.methods.streamCmdK.name,
            ae = this.aiService.streamResponse({
              modelDetails: O,
              streamer: le.v,
              generationUUID: w,
              streamerURL: ce,
              rethrowCancellation: !0,
              rerun: b,
              source: "cmd-k"
            }),
            de = this.aiErrorService,
            ue = this.cmdKStateService,
            pe = (async function* () {
              try {
                let it = 0;
                for await (const rt of ae) yield rt, it++;
              } catch (it) {
                if (de.shouldShowImmediateErrorMessage(it)) {
                  const rt = vL(it);
                  ue.updatePromptBar(e, "errorDetails", {
                    generationUUID: w,
                    error: rt,
                    message: it?.rawMessage,
                    rerun: void 0
                  });
                }
                throw it;
              }
            })(),
            me = this.aiContextSessionService.getReactiveReadonlyContextSession(k);
          if (!me) throw new Error("BIG ARVID BUG: context session is undefined");
          const fe = me.intents.find(it => it.intent.intent.case === "cmdKCurrentFile")?.items.find(it => it.item.item.case === "cmdKSelection")?.item.item.value;
          if (!fe) throw new Error("BIG ARVID BUG: cmdKSelectionItem is undefined");
          let be = fe.lines;
          const ge = me.intents.find(it => it.intent.intent.case === "cmdKQueryEtc")?.items.find(it => it.item.item.case === "cmdKQuery")?.item.item.value;
          if (!ge) throw new Error("BIG ARVID BUG: cmdKQuery is undefined");
          const _e = me.intents.find(it => it.intent.intent.case === "cmdKCurrentFile")?.items.find(it => it.item.item.case === "cmdKImmediateContext")?.item.item.value;
          if (!_e) throw new Error("BIG ARVID BUG: cmdKImmediateContext is undefined");
          const Ee = me.intents.find(it => it.intent.intent.case === "cmdKQueryEtc")?.items.find(it => it.item.item.case === "chatHistory")?.item.item.value,
            ye = me.intents.find(it => it.intent.intent.case === "cmdKQueryEtc")?.items.find(it => it.item.item.case === "cmdKQueryHistory")?.item.item.value;
          let Te = ye;
          for (; Te !== void 0;) be = Te.selection?.lines ?? [], Te = Te.queryHistory;
          const Ce = {
              query: ge,
              immediateContext: _e,
              selection: fe,
              queryHistory: ye,
              contextItemHashes: me.intents.flatMap(it => it.items.map(rt => rt.itemHash))
            },
            De = () => {
              I = !0, T.abort();
              const it = t.chatMode === !0 ? (() => {
                const Ke = this.cmdKStateService.getPromptBar(e)?.chatResponse;
                return {
                  case: "chatHistory",
                  chatHistory: {
                    userMessage: n,
                    assistantResponse: Ke ?? "",
                    chatHistory: Ee,
                    activeForCmdK: !1
                  }
                };
              })() : {
                case: "cmdKQueryHistory",
                queryHistory: Ce
              };
              this.addFollowup({
                promptBarId: e,
                req: it,
                structuredQuery: i
              }), this.triggerStopHook(e, "completed", w), d?.();
            };
          if (t.chatMode === !0) {
            await this.handleChatResponse({
              promptBarId: e,
              stream: pe,
              generationUUID: w,
              doneCallback: () => {
                De();
              }
            });
            return;
          }
          t.rejectCurrentDiff();
          const Re = H.getEOL(),
            Me = it => {
              this.cmdKStateService.updatePromptBar(e, "statusUpdate", it);
            },
            Fe = this.aiService.streamLines((async function* () {
              for await (const it of pe) it.response.case === "editStream" ? yield it.response.value.text.replace(`
`, Re) : it.response.case === "statusUpdate" && Me(it.response.value.messages);
            })());
          let we = Fe;
          if (y) {
            const it = KlI(Fe);
            we = it(), y(it());
          }
          if (T.signal.aborted) return;
          const $e = be.every(it => it.trim() === "");
          te = this.cmdKStateService.getPromptBar(e);
          const Le = this.inlineDiffService.getPromptBarCurrentRange(te, H) ?? r,
            qe = H.getValueInRange(zt.getRangeAbove(new zt(Le), 5)),
            Ue = H.getValueInRange(zt.getRangeOnBelow(new zt(Le), 5, H.getLineCount())),
            Pe = qe.split(H.getEOL()),
            Oe = Ue.split(H.getEOL()),
            Je = [];
          for (let it = Le.startLineNumber; it < Le.endLineNumberExclusive; it++) H.tokenization.forceTokenization(it), Je.push(H.tokenization.getLineTokens(it).extractObject());
          if (t.isHeadless_onlyAvailableWithUseContextSession === !0) {
            let it = [];
            for await (const rt of we) it.push(rt);
            return it.join(Re);
          }
          return await this.inlineDiffService.streamDiff({
            uri: t.fileUri,
            originalLineRange: new md(Le.startLineNumber, Le.endLineNumberExclusive),
            generationUUID: w,
            streamingLines: we,
            prompt: n,
            originalTextLines: H.getValueInRange({
              startLineNumber: Le.startLineNumber,
              startColumn: 1,
              endLineNumber: Le.endLineNumberExclusive - 1,
              endColumn: H.getLineMaxColumn(Le.endLineNumberExclusive - 1)
            }).split(Re),
            originalLineTokens: Je,
            extraContextLinesAbove: Pe,
            extraContextLinesBelow: Oe,
            hideDeletionViewZones: $e,
            undoRedo: {
              undo: () => {
                c();
              },
              redo: () => {}
            },
            diffIdCallback: it => {
              if (T.signal.aborted) {
                this.inlineDiffService.cancelDiff(it);
                return;
              } else T.signal.addEventListener("abort", () => {
                this.inlineDiffService.cancelDiff(it);
              }, {
                once: !0
              });
              this.cmdKStateService.updatePromptBar(e, "diffId", it);
            },
            doneCallback: async it => {
              it && this.executeAfterFileEditHook(e, w, it.model, it.diffRange, be), De();
            },
            cancelGenerationWithNoChangesCallback: h,
            rejectCallback: p,
            promptBarId: e
          });
        } catch (H) {
          console.error(H), I = !0, this.triggerStopHook(e, "error", w);
        } finally {
          this.aiService.removeInprogressAIGeneration(w), $?.dispose();
        }
      })()
    };
  }
  async submitTerminalCmdK(t, e, n, i) {
    this.assertCmdKAvailable(), this.telemetryService.publicLogCapture("Submitted cmd-k in terminal"), this.telemetryService.publicLogCapture("Submitted Prompt"), e("chatResponse", void 0);
    const r = wMn();
    this.telemetryService.publicLogCapture("submitted.cmd-k-terminal", {
      model: r.modelName
    });
    const [s, o] = this.aiService.registerNewGeneration({
      metadata: {
        type: "cmdk"
      },
      generationUUID: n
    });
    this.aiService.addToPromptHistory({
      prompt: t.plainText,
      commandType: cAt.EDIT
    });
    try {
      e("abortController", o);
      const a = await this.aiService.cmdKClient(),
        l = t.richText,
        c = t.plainText,
        u = await this.aiService.getExplicitContext(),
        d = await this.applyUserRulesMigrationToExplicitContext(u),
        h = new X$e({
          explicitContext: d
        }),
        p = await this.aiContextSessionService.streamRequestWithContextWrapped(t.contextSessionUuid, {
          request: {
            cmdKOptions: {
              modelDetails: r,
              chatMode: i.chatMode,
              adaCmdKContext: !1
            },
            legacyContext: h,
            sessionId: t.uuid
          },
          finalInput: {
            case: "terminal-cmd-k",
            query: c,
            instanceId: t.instanceId,
            queryHistory: t.queryHistory?.current,
            chatHistory: t.chatHistory?.current
          },
          endpoint: async (w, T) => a.streamTerminalCmdK(new aqo(w), T),
          generationUUID: n,
          abortSignal: o.signal,
          frozenDesire: "unfreezeOnStreamCompletion"
        });
      if (!p.ok()) return n;
      const f = SUn.typeName + "/" + SUn.methods.streamTerminalCmdK.name,
        g = this.aiService.streamResponse({
          modelDetails: r,
          streamer: p.v,
          generationUUID: n,
          rethrowCancellation: !0,
          streamerURL: f,
          rerun: () => {},
          source: "other"
        }),
        _ = this.aiContextSessionService.getReactiveReadonlyContextSession(t.contextSessionUuid);
      if (!_) throw new Error("BIG ARVID BUG: context session is undefined");
      const b = _.intents.find(w => w.intent.intent.case === "terminalCmdKDefaults")?.items.find(w => w.item.item.case === "terminalCmdKQuery")?.item.item.value;
      if (!b) throw new Error("BIG ARVID BUG: cmdKQuery is undefined");
      const y = _.intents.find(w => w.intent.intent.case === "terminalCmdKDefaults")?.items.find(w => w.item.item.case === "chatHistory")?.item.item.value,
        S = _.intents.find(w => w.intent.intent.case === "terminalCmdKDefaults")?.items.find(w => w.item.item.case === "terminalCmdKQueryHistory")?.item.item.value,
        k = () => {
          o.abort();
          const w = i.chatMode === !0 ? (() => {
            const T = t.chatResponse;
            return {
              case: "chatHistory",
              chatHistory: {
                userMessage: c,
                assistantResponse: T ?? "",
                chatHistory: y,
                activeForCmdK: !1
              }
            };
          })() : (() => {
            const T = t.suggestedCommand;
            return {
              case: "terminalCmdKQueryHistory",
              queryHistory: {
                query: b,
                queryHistory: S,
                contextItemHashes: _.intents.flatMap(A => A.items.map(P => P.itemHash)),
                suggestedCommand: T
              }
            };
          })();
          this.addTerminalFollowup({
            req: w,
            structuredQuery: l,
            setData: e,
            data: t
          });
        };
      if (i.chatMode !== !0 && e("suggestedCommand", ""), o.signal.aborted) return n;
      try {
        for await (const w of g) if (w.response.case === "chat") {
          const T = w.response.value.text;
          e("chatResponse", I => I === void 0 ? T : I + T);
        } else if (w.response.case === "terminalCommand") {
          const T = w.response.value.partialCommand;
          e("suggestedCommand", I => I + T);
        } else if (w.response.case === "statusUpdate") {
          const T = w.response.value.messages.length > 0 ? w.response.value.messages[0] : void 0;
          e("statusUpdate", T);
        }
      } finally {
        k(), e("abortController", void 0);
      }
    } catch (a) {
      e("abortController", void 0), console.error(a);
    } finally {
      this.aiService.removeInprogressAIGeneration(n);
    }
    return n;
  }
  submitEditWithSelection(t) {
    try {
      if (this.assertCmdKAvailable(), t.options.useContextSession === !0) return this.submitContextSessionEdit(t.options, t.promptBarId, t.query, t.structuredQuery, t.lineRange, t.codeBlocks, t.docs, t.images ?? [], t.selectedLinks ?? [], t.focusEditor, t.diffIdCallback, t.doneCallback, t.cancelGenerationWithNoChangesCallback, t.rejectCallback, t.spoofedSelection, t.spoofedDiagnostics, t.spoofedCellId, t.rerun, t.inspectLineStream, t.startTime);
      throw new Error("Legacy CmdK streaming path removed \u2014 useContextSession must be true");
    } catch (e) {
      throw console.error("[Submitting]", "[Error]", e), e;
    }
  }
  async submitFollowupEditFromStopHook(t, e) {
    const n = this.cmdKStateService.getPromptBar(t);
    if (!n) {
      console.error("[cmd-k] Cannot submit follow-up: prompt bar not found");
      return;
    }
    const i = await this.getPromptBarCurrentRange(n);
    if (!i) {
      console.error("[cmd-k] Cannot submit follow-up: no current line range");
      return;
    }
    const {
        codeSelections: r
      } = this.getFileAndCodeSelectionsFromContextSession(n.contextSessionUuid),
      s = n.data.selections ?? [],
      o = [...r, ...s],
      a = this.codeEditorService.getActiveCodeEditor(),
      l = () => {
        a && a.focus();
      },
      c = n.data.selectedDocs ?? [],
      u = n.data.images ?? [],
      d = n.data.selectedLinks ?? [];
    await this.submitEditWithSelection({
      options: {
        chatMode: !1,
        useContextSession: !0,
        queryHistory: n.queryHistory?.current,
        contextSessionUuid: n.contextSessionUuid,
        fileUri: n.uri,
        diffRange: i,
        rejectCurrentDiff: () => {},
        isAutoFollowupFromStopHook: !0
      },
      promptBarId: t,
      query: e,
      structuredQuery: e,
      lineRange: i,
      codeBlocks: o,
      docs: c,
      images: u,
      selectedLinks: d,
      focusEditor: l
    }).promise;
  }
  async triggerStopHook(t, e, n) {
    try {
      if (!this.cursorHooksService.hasHookForStep(qd.stop)) return;
      const i = this.cmdKStateService.getPromptBar(t);
      if (!i) return;
      const r = i.stopHookLoopCount ?? 0,
        s = wMn(),
        o = await this.cursorHooksService.executeHookForStep(qd.stop, {
          conversation_id: t,
          generation_id: n,
          model: s.modelName ?? "",
          status: e,
          loop_count: r
        });
      if (o && typeof o.followup_message == "string" && o.followup_message.trim().length > 0) {
        if (r >= 5) {
          console.warn("[cmd-k] Stop hook loop count reached maximum (5), not submitting follow-up:", o.followup_message);
          return;
        }
        const a = o.followup_message;
        this.cmdKStateService.updatePromptBar(t, "stopHookLoopCount", r + 1), this.submitFollowupEditFromStopHook(t, a).catch(l => {
          console.error("[cmd-k] Error submitting follow-up from stop hook:", l);
        });
      }
    } catch (i) {
      console.error("[cmd-k] Error executing stop hook:", i);
    }
  }
  async handleChatResponse({
    promptBarId: t,
    stream: e,
    doneCallback: n,
    generationUUID: i
  }) {
    try {
      for await (const r of e) if (r.response.case === "chat") {
        const s = r.response.value.text;
        this.cmdKStateService.appendChatResponse(t, s);
      } else r.response.case === "statusUpdate" ? this.cmdKStateService.updatePromptBar(t, "statusUpdate", r.response.value.messages) : console.warn("Not supported yet; mixing modes in stream; got in chat response: ", r.response.case);
      try {
        if (this.cursorHooksService.hasHookForStep(qd.afterAgentResponse)) {
          const s = this.cmdKStateService.getPromptBar(t)?.chatResponse ?? "",
            o = wMn();
          await this.cursorHooksService.executeHookForStep(qd.afterAgentResponse, {
            conversation_id: t,
            generation_id: i,
            model: o.modelName ?? "",
            text: s
          });
        }
      } catch (r) {
        console.error("[cmd-k] error executing afterAgentResponse hook", r);
      }
    } finally {
      n?.(), this.aiService.removeInprogressAIGeneration(i);
    }
  }
  getFileAndCodeSelectionsFromContextSession(t) {
    const e = this.aiContextSessionService.getReactiveReadonlyContextSession(t),
      n = [],
      i = [],
      r = e?.intents.filter(o => o.intent.type === rO.USER_ADDED && o.intent.intent.case === "codeSelection").map(o => o.intent.intent.value) ?? [];
    for (const o of r) try {
      const a = o;
      if (a.potentiallyOutOfDateRange === void 0) continue;
      const l = this.workspaceContextService.resolveRelativePath(a.relativeWorkspacePath),
        c = {
          selectionStartLineNumber: a.potentiallyOutOfDateRange.startLineNumber,
          selectionStartColumn: a.potentiallyOutOfDateRange.startColumn,
          positionLineNumber: a.potentiallyOutOfDateRange.endLineNumberInclusive,
          positionColumn: a.potentiallyOutOfDateRange.endColumn
        },
        u = a.text ?? "",
        d = {
          uri: l,
          range: c,
          rawText: u,
          text: u
        };
      n.push(d);
    } catch (a) {
      console.error("[prepareFullFileEditRequest] error processing selection", a);
    }
    const s = e?.intents.filter(o => o.intent.type === rO.USER_ADDED && o.intent.intent.case === "file").map(o => o.intent.intent.value) ?? [];
    if (s.length > 0) try {
      const o = s.map(a => ({
        uri: this.workspaceContextService.resolveRelativePath(a.relativeWorkspacePath)
      }));
      i.push(...o);
    } catch (o) {
      console.error("[prepareFullFileEditRequest] error processing file selection", o);
    }
    return {
      fileSelections: i,
      codeSelections: n
    };
  }
  abortGenerationUUID(t) {
    const e = this.aiService.streamingAbortControllers.get(t);
    e && (e.abort(), this.aiService.streamingAbortControllers.delete(t));
  }
  async getDiffSinceLastApply(t) {}
  async warmFastApply(t) {}
  async getPromptBarSelectionAsCodeSelection(t) {
    let e;
    const n = this.cmdKStateService.getPromptBar(t);
    if (n === void 0) return;
    const i = await this.textModelService.createModelReference(n.uri);
    try {
      const r = i.object.textEditorModel,
        s = this.inlineDiffService.getPromptBarCurrentRange(n, r);
      if (s) {
        const l = r.getLinesContent().slice(s.startLineNumber - 1, s.endLineNumberExclusive - 1).join(r.getEOL());
        e = {
          uri: n.uri,
          range: {
            selectionStartLineNumber: s.startLineNumber,
            selectionStartColumn: 1,
            positionLineNumber: s.endLineNumberExclusive - 1,
            positionColumn: r.getLineMaxColumn(s.endLineNumberExclusive - 1)
          },
          rawText: l,
          text: l
        };
      }
    } finally {
      i.dispose();
    }
    return e;
  }
  triggerModelToggle() {
    this._onDidTriggerModelToggle.fire();
  }
};
Uqc = Ae([F(0, kr), F(1, Ov), F(2, kbe), F(3, Xu), F(4, RO), F(5, gX), F(6, fgs), F(7, ia), F(8, UPn), F(9, zh), F(10, ZKt), F(11, SR), F(12, _n), F(13, TG), F(14, FM), F(15, nVe), F(16, Ql), F(17, aU), F(18, PV), F(19, fb), F(20, Zr), F(21, ts), F(22, zT)], Uqc), Cn(zYt, Uqc, 1), n4e(), E(), _i(), Oa(), ss(), Vi(), A_(), ym(), Sn(), ba(), ta(), lf(), EEi(), U4(), yPe(), wy(), yxr(), hf(), ds(), Dxn(), Ja(), rB(), n4e(), BT(), Llt(), Nd(), $o(), Js(), Xwl(), FPi(), Pm(), Rr(), E(), nT(), bi(), hF(), Nse(), Ve(), hu(), E();
function YlI(t) {
  const e = new Map();
  for (const n of t) e.set(n, (e.get(n) ?? 0) + 1);
  return e;
}