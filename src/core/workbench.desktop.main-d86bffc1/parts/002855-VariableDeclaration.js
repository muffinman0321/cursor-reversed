var w_a = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M) {
    super(), this.workspaceContextService = e, this.telemetryService = t, this.cppEventLogger = n, this.codeEditorService = i, this.inlineDiffService = r, this.diffChangeSourceRegistry = s, this.cmdKService = o, this.reactiveStorageService = a, this.aiContextSessionService = c, this.textModelService = l, this.aiErrorService = u, this.cursorRulesService = h, this._instantiationService = p, this.selectedContextService = g, this.composerUtilsService = f, this.knowledgeBaseService = v, this.aiService = b, this.cmdKStateService = y, this.cursorHooksService = w, this.adminSettingsService = E, this.analyticsService = x, this.cursorAuthenticationService = A, this.privateInferenceEnablementService = M, this._onDidTriggerModelToggle = this._register(new be()), this.onDidTriggerModelToggle = this._onDidTriggerModelToggle.event, this._chatClient = this._instantiationService.createInstance(fb, {
      service: h6p
    });
  }
  assertCmdKAvailable() {
    if (!XD(this.privateInferenceEnablementService, "cmdk")) throw new $he("cmdk");
  }
  rangeIsEqual(e, t) {
    return e.positionColumn === t.positionColumn && e.positionLineNumber === t.positionLineNumber && e.selectionStartColumn === t.selectionStartColumn && e.selectionStartLineNumber === t.selectionStartLineNumber;
  }
  selectionsAreEqual(e, t) {
    return e.text === t.text && this.rangeIsEqual(e.range, t.range);
  }
  async executeAfterFileEditHook(e, t, n, i, r) {
    if (this.cursorHooksService.hasHookForStep(Au.afterFileEdit)) try {
      const s = n.uri.fsPath,
        o = r.join(n.getEOL()),
        a = n.getValueInRange({
          startLineNumber: i.startLineNumber,
          startColumn: 1,
          endLineNumber: i.endLineNumberExclusive - 1,
          endColumn: n.getLineMaxColumn(i.endLineNumberExclusive - 1)
        }),
        c = vXt();
      await this.cursorHooksService.executeHookForStep(Au.afterFileEdit, {
        conversation_id: e,
        generation_id: t,
        model: c.modelName ?? "",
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
  async executeBeforeSubmitPromptHook(e, t, n, i, r, s, o) {
    if (this.adminSettingsService.getCached().enforceHooksReadiness ? await this.cursorHooksService.whenHooksReady() : await op(this.cursorHooksService.whenHooksReady(), this.cursorHooksService.getReadyTimeoutMs()), !this.cursorHooksService.hasHookForStep(Au.beforeSubmitPrompt)) return !0;
    try {
      const a = [],
        c = new Set();
      for (const g of i) {
        const v = Ae.revive(g.uri).fsPath;
        v && !c.has(v) && (c.add(v), a.push({
          type: "file",
          file_path: v
        }));
      }
      const l = r.fsPath;
      l && !c.has(l) && (c.add(l), a.push({
        type: "file",
        file_path: l
      }));
      const u = Array.from(c),
        h = await _Po(u, s.rules, this.cursorRulesService);
      a.push(...h);
      const p = await this.cursorHooksService.executeHookForStep(Au.beforeSubmitPrompt, {
        conversation_id: e,
        generation_id: t,
        model: o.modelName ?? "",
        prompt: n,
        attachments: a
      });
      if (p && p.continue === !1) {
        const g = p.user_message ?? "A beforeSubmitPrompt hook blocked this submission.";
        return this.cmdKStateService.updatePromptBar(e, "errorDetails", {
          generationUUID: t,
          error: new Mb({
            error: uo.HOOKS_BLOCKED,
            details: {
              title: "Submission blocked by hook",
              detail: g
            }
          }),
          message: g
        }), this.cmdKStateService.updatePromptBar(e, "generating", !1), this.aiService.removeInprogressAIGeneration(t), !1;
      }
      return !0;
    } catch (a) {
      return console.error("[cmd-k] error executing beforeSubmitPrompt hook", a), !0;
    }
  }
  async applyUserRulesMigrationToExplicitContext(e) {
    e || (e = new sF());
    try {
      const t = this.knowledgeBaseService.items;
      if (t.length > 0) {
        const n = t.map(r => r.knowledge).join(`

`),
          i = e.clone();
        return i.context = n, i;
      }
    } catch (t) {
      console.error("[CmdKService2] Error fetching user rules for migration:", t);
    }
    return e;
  }
  removeTerminalFollowup({
    data: e,
    setData: t
  }) {
    t("chatResponse", void 0);
    const n = e.queryHistory;
    if (n === void 0) return;
    const i = {
        case: "terminalCmdKQueryHistory",
        queryHistory: n.current
      },
      s = [...e.previousStructuredTextsNewestFirst],
      o = O9o({
        req: i,
        previousStructuredTextsNewestFirst: s,
        options: {
          structured: !0
        }
      });
    t("plainText", o), t("richText", o), t("delegate", new W9e()), t("inputBoxDelegate", new hbe()), t("queryHistory", void 0), t("previousStructuredTextsNewestFirst", []), t("forceRerenderInputBox", a => a + 1), setTimeout(() => {
      e.inputBoxDelegate.focus();
    }, 10);
  }
  addTerminalFollowup({
    req: e,
    structuredQuery: t,
    data: n,
    setData: i
  }) {
    if (this.cmdKStateService.getPromptBar(n.uuid)?.preventFollowupFromBeingAdded === !0) return;
    e.case === "chatHistory" ? i("chatHistory", new UVt(e.chatHistory)) : i("queryHistory", new UVt(e.queryHistory)), e.case !== "chatHistory" && i("previousStructuredTextsNewestFirst", s => typeof t == "string" ? [t, ...s] : [...t, ...s]);
    const r = n.inputBoxDelegate.isFocused();
    i("plainText", ""), i("richText", ""), i("delegate", new W9e()), i("inputBoxDelegate", new hbe()), i("forceRerenderInputBox", s => s + 1), setTimeout(() => {
      r && n.inputBoxDelegate.focus();
    }, 10);
  }
  addFollowup({
    promptBarId: e,
    req: t,
    options: n,
    structuredQuery: i
  }) {
    const r = this.cmdKStateService.getPromptBar(e);
    if (r?.preventFollowupFromBeingAdded === !0) return;
    const s = r?.originalRequest,
      o = r?.queryHistory;
    t.case === "originalRequest" ? this.cmdKStateService.updatePromptBar(e, "originalRequest", new UVt(t.req)) : t.case === "chatHistory" ? this.cmdKStateService.updatePromptBar(e, "inlineChatHistory", new UVt(t.chatHistory)) : this.cmdKStateService.updatePromptBar(e, "queryHistory", new UVt(t.queryHistory)), t.case !== "chatHistory" && this.cmdKStateService.prependPreviousStructuredTextsNewestFirst(e, typeof i == "string" ? [i] : i);
    const a = r?.data.inputBoxDelegate.isFocused(),
      c = r?.data.delegate.getRichText() ?? "";
    if (this.cmdKStateService.updatePromptBarData(e, {
      initText: "",
      delegate: new W9e(),
      inputBoxDelegate: new hbe()
    }), setTimeout(() => {
      if (a) {
        const u = this.cmdKStateService.getPromptBar(e);
        if (!u) return;
        u.data.inputBoxDelegate.focus();
      }
    }, 10), t.case === "chatHistory") return;
    const l = r?.uri;
    l && n?.pushUndoRedo !== !1 && this.inlineDiffService.pushUndoElement(new bZ("Undo Add Followup", "undo-add-followup", r.diffId, l, () => {
      this.cmdKStateService.updatePromptBar(e, "originalRequest", s), this.cmdKStateService.updatePromptBar(e, "queryHistory", o), this.cmdKStateService.updatePromptBarData(e, {
        initText: c,
        delegate: new W9e(),
        inputBoxDelegate: new hbe()
      }), setTimeout(() => {
        const u = this.cmdKStateService.getPromptBar(e);
        u && u.data.inputBoxDelegate.focus();
      }, 10);
    }, () => {
      this.addFollowup({
        promptBarId: e,
        req: t,
        structuredQuery: i,
        options: {
          pushUndoRedo: !1
        }
      });
    }), {
      breakConsolidation: !1
    });
  }
  removeFollowup(e, t) {
    this.cmdKStateService.updatePromptBar(e, "chatResponse", void 0), this.cmdKStateService.updatePromptBar(e, "errorDetails", void 0);
    const n = this.cmdKStateService.getPromptBar(e),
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
      c = O9o({
        req: s,
        previousStructuredTextsNewestFirst: a,
        options: {
          structured: !0
        }
      });
    this.cmdKStateService.updatePromptBar(e, "originalRequest", void 0), this.cmdKStateService.updatePromptBar(e, "queryHistory", void 0), this.cmdKStateService.updatePromptBar(e, "previousStructuredTextsNewestFirst", []), this.cmdKStateService.updatePromptBarData(e, {
      initText: c,
      delegate: new W9e(),
      inputBoxDelegate: new hbe()
    }), setTimeout(() => {
      const u = this.cmdKStateService.getPromptBar(e);
      u && u.data.inputBoxDelegate.focus();
    }, 10);
    const l = n?.uri;
    l && t?.pushUndoRedo !== !1 && this.inlineDiffService.pushUndoElement(new bZ("Undo Remove Followup", "undo-remove-followup", n?.diffId, l, () => {
      this.addFollowup({
        promptBarId: e,
        req: s,
        structuredQuery: a,
        options: {
          pushUndoRedo: !1
        }
      });
    }, () => {
      this.removeFollowup(e, {
        pushUndoRedo: !1
      });
    }), {
      breakConsolidation: !1
    });
  }
  async getPromptBarCurrentRange(e) {
    let t;
    try {
      t = await this.textModelService.createModelReference(e.uri);
      const n = t.object.textEditorModel;
      return n === void 0 ? void 0 : this.inlineDiffService.getPromptBarCurrentRange(e, n);
    } finally {
      t?.dispose();
    }
  }
  submitContextSessionEdit(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E) {
    const x = e.contextSessionUuid,
      A = zn();
    let M = new AbortController(),
      D = !1;
    return M.signal.addEventListener("abort", () => {
      D || this.triggerStopHook(t, "aborted", A);
    }, {
      once: !0
    }), {
      abortController: M,
      generationUUID: A,
      promise: (async () => {
        this.telemetryService.publicLogCapture("Submitted cmd-k"), this.telemetryService.publicLogCapture("Submitted Prompt"), this.cmdKStateService.updatePromptBar(t, "chatResponse", void 0), this.cmdKStateService.updatePromptBar(t, "errorDetails", void 0);
        const O = this.codeEditorService.getActiveCodeEditor();
        if (!O) return;
        if (!O.hasModel()) {
          console.error("No model found, cannot edit.");
          return;
        }
        const F = O.getModel(),
          H = new Zl(r.startLineNumber, r.endLineNumberExclusive).toExclusiveRange();
        this.cppEventLogger.recordCmdKEvent(F, {
          requestId: A,
          promptBarId: t,
          eventType: {
            case: "submitPrompt",
            value: {
              prompt: n,
              originalRange: H,
              originalText: F.getValueInRange(H)
            }
          }
        }), O.setPosition({
          lineNumber: r.startLineNumber,
          column: 1
        });
        const B = vXt();
        this.telemetryService.publicLogCapture("submitted.cmd-k", {
          model: B.modelName
        });
        const [G, j] = this.aiService.registerNewGeneration({
          metadata: {
            type: "cmdk"
          },
          generationUUID: A
        });
        M.signal.addEventListener("abort", () => {
          j.abort();
        }, {
          once: !0
        }), this.aiService.addToPromptHistory({
          prompt: n,
          commandType: Ijn.EDIT
        }), e.isAutoFollowupFromStopHook || this.cmdKStateService.updatePromptBar(t, "stopHookLoopCount", 0);
        let q;
        try {
          q = await this.textModelService.createModelReference(e.fileUri);
          const z = q.object.textEditorModel,
            Y = await this.aiService.cmdKClient(),
            Z = this.workspaceContextService.asRelativePath(e.fileUri, !1),
            X = (await this.cursorRulesService.getRulesForFiles([Z])).map(Tt => ({
              name: Tt.filename,
              body: Tt.body,
              description: Tt.description,
              globs: Tt.globs,
              environments: Tt.environments ?? [],
              disabledEnvironments: Tt.disabledEnvironments ?? [],
              plugin: Tt.plugin,
              marketplace: Tt.marketplace
            }));
          let K;
          try {
            K = await this.cmdKService.getPreparedEditRequest({
              query: n,
              fastMode: !1,
              lineRange: r,
              codeBlocks: s,
              docs: o,
              spoofedSelection: f,
              spoofedDiagnostics: v,
              spoofedCellId: b,
              images: a,
              links: c,
              originalRequest: e.originalRequest,
              modelUriForEdit: e.fileUri,
              rules: X,
              promptBarId: t,
              generationUUID: A,
              modelName: B.modelName ?? void 0
            });
          } catch (Tt) {
            if (Tt instanceof uTt) {
              D = !0, this.cmdKStateService.updatePromptBar(t, "errorDetails", {
                generationUUID: A,
                error: new Mb({
                  error: uo.HOOKS_BLOCKED,
                  details: {
                    title: "File reading blocked by hook",
                    detail: `A beforeReadFile hook blocked reading this file: ${Tt.filePath}`
                  }
                }),
                message: "File reading blocked by hook"
              }), this.cmdKStateService.updatePromptBar(t, "generating", !1);
              return;
            }
            throw Tt;
          }
          if (!(await this.executeBeforeSubmitPromptHook(t, A, n, s, e.fileUri, K, B))) {
            D = !0;
            return;
          }
          const te = await this.aiService.getExplicitContext(),
            ee = await this.applyUserRulesMigrationToExplicitContext(te),
            ne = await (async () => new ILe({
              explicitContext: ee,
              promptCodeBlocks: K.promptCodeBlocks,
              documentationIdentifiers: K.documentationIdentifiers
            }))();
          let oe = this.cmdKStateService.getPromptBar(t);
          if (oe === void 0) return;
          let ce = [],
            le = [],
            ue = [];
          const pe = await this.aiContextSessionService.streamRequestWithContextWrapped(x, {
            request: {
              cmdKOptions: {
                modelDetails: B,
                chatMode: e.chatMode,
                adaCmdKContext: !1,
                useReranker: e.useReranker
              },
              legacyContext: ne,
              sessionId: t,
              previousEdits: le ?? [],
              upcomingEdits: ce ?? [],
              images: K.images,
              links: K.links,
              rules: K.rules,
              diffHistory: ue,
              diffToBaseBranch: void 0,
              timingInfo: E === void 0 ? void 0 : {
                userInputTime: E,
                streamCmdkTime: Date.now()
              }
            },
            finalInput: {
              case: "cmd-k",
              fileUri: e.fileUri,
              query: n,
              replaceRange: e.diffRange ?? r,
              queryHistory: e.queryHistory,
              chatHistory: oe?.inlineChatHistory?.current
            },
            endpoint: async (Tt, Wt) => Y.streamCmdK(new zio(Tt), Wt),
            generationUUID: A,
            abortSignal: j.signal,
            frozenDesire: "unfreezeOnStreamCompletion"
          });
          if (!pe.ok()) return;
          const fe = CJt.typeName + "/" + CJt.methods.streamCmdK.name,
            me = this.aiService.streamResponse({
              modelDetails: B,
              streamer: pe.v,
              generationUUID: A,
              streamerURL: fe,
              rethrowCancellation: !0,
              rerun: y,
              source: "cmd-k"
            }),
            Ce = this.aiErrorService,
            ye = this.cmdKStateService,
            ke = (async function* () {
              try {
                let Tt = 0;
                for await (const Wt of me) yield Wt, Tt++;
              } catch (Tt) {
                if (Ce.shouldShowImmediateErrorMessage(Tt)) {
                  const Wt = sP(Tt);
                  ye.updatePromptBar(t, "errorDetails", {
                    generationUUID: A,
                    error: Wt,
                    message: Tt?.rawMessage,
                    rerun: void 0
                  });
                }
                throw Tt;
              }
            })(),
            Re = this.aiContextSessionService.getReactiveReadonlyContextSession(x);
          if (!Re) throw new Error("BIG ARVID BUG: context session is undefined");
          const Ne = Re.intents.find(Tt => Tt.intent.intent.case === "cmdKCurrentFile")?.items.find(Tt => Tt.item.item.case === "cmdKSelection")?.item.item.value;
          if (!Ne) throw new Error("BIG ARVID BUG: cmdKSelectionItem is undefined");
          let Ke = Ne.lines;
          const qe = Re.intents.find(Tt => Tt.intent.intent.case === "cmdKQueryEtc")?.items.find(Tt => Tt.item.item.case === "cmdKQuery")?.item.item.value;
          if (!qe) throw new Error("BIG ARVID BUG: cmdKQuery is undefined");
          const je = Re.intents.find(Tt => Tt.intent.intent.case === "cmdKCurrentFile")?.items.find(Tt => Tt.item.item.case === "cmdKImmediateContext")?.item.item.value;
          if (!je) throw new Error("BIG ARVID BUG: cmdKImmediateContext is undefined");
          const it = Re.intents.find(Tt => Tt.intent.intent.case === "cmdKQueryEtc")?.items.find(Tt => Tt.item.item.case === "chatHistory")?.item.item.value,
            Ge = Re.intents.find(Tt => Tt.intent.intent.case === "cmdKQueryEtc")?.items.find(Tt => Tt.item.item.case === "cmdKQueryHistory")?.item.item.value;
          let Xe = Ge;
          for (; Xe !== void 0;) Ke = Xe.selection?.lines ?? [], Xe = Xe.queryHistory;
          const Be = {
              query: qe,
              immediateContext: je,
              selection: Ne,
              queryHistory: Ge,
              contextItemHashes: Re.intents.flatMap(Tt => Tt.items.map(Wt => Wt.itemHash))
            },
            dt = () => {
              D = !0, M.abort();
              const Tt = e.chatMode === !0 ? (() => {
                const Ht = this.cmdKStateService.getPromptBar(t)?.chatResponse;
                return {
                  case: "chatHistory",
                  chatHistory: {
                    userMessage: n,
                    assistantResponse: Ht ?? "",
                    chatHistory: it,
                    activeForCmdK: !1
                  }
                };
              })() : {
                case: "cmdKQueryHistory",
                queryHistory: Be
              };
              this.addFollowup({
                promptBarId: t,
                req: Tt,
                structuredQuery: i
              }), this.triggerStopHook(t, "completed", A), h?.();
            };
          if (e.chatMode === !0) {
            await this.handleChatResponse({
              promptBarId: t,
              stream: ke,
              generationUUID: A,
              doneCallback: () => {
                dt();
              }
            });
            return;
          }
          e.rejectCurrentDiff();
          const et = z.getEOL(),
            Qe = Tt => {
              this.cmdKStateService.updatePromptBar(t, "statusUpdate", Tt);
            },
            lt = this.aiService.streamLines((async function* () {
              for await (const Tt of ke) Tt.response.case === "editStream" ? yield Tt.response.value.text.replace(`
`, et) : Tt.response.case === "statusUpdate" && Qe(Tt.response.value.messages);
            })());
          let xe = lt;
          if (w) {
            const Tt = TGS(lt);
            xe = Tt(), w(Tt());
          }
          if (M.signal.aborted) return;
          const rt = Ke.every(Tt => Tt.trim() === "");
          oe = this.cmdKStateService.getPromptBar(t);
          const Ue = this.inlineDiffService.getPromptBarCurrentRange(oe, z) ?? r,
            mt = z.getValueInRange(_t.getRangeAbove(new _t(Ue), 5)),
            at = z.getValueInRange(_t.getRangeOnBelow(new _t(Ue), 5, z.getLineCount())),
            Je = mt.split(z.getEOL()),
            ht = at.split(z.getEOL()),
            Ot = [];
          for (let Tt = Ue.startLineNumber; Tt < Ue.endLineNumberExclusive; Tt++) z.tokenization.forceTokenization(Tt), Ot.push(z.tokenization.getLineTokens(Tt).extractObject());
          if (e.isHeadless_onlyAvailableWithUseContextSession === !0) {
            let Tt = [];
            for await (const Wt of xe) Tt.push(Wt);
            return Tt.join(et);
          }
          return await this.inlineDiffService.streamDiff({
            uri: e.fileUri,
            originalLineRange: new Zl(Ue.startLineNumber, Ue.endLineNumberExclusive),
            generationUUID: A,
            streamingLines: xe,
            prompt: n,
            originalTextLines: z.getValueInRange({
              startLineNumber: Ue.startLineNumber,
              startColumn: 1,
              endLineNumber: Ue.endLineNumberExclusive - 1,
              endColumn: z.getLineMaxColumn(Ue.endLineNumberExclusive - 1)
            }).split(et),
            originalLineTokens: Ot,
            extraContextLinesAbove: Je,
            extraContextLinesBelow: ht,
            hideDeletionViewZones: rt,
            undoRedo: {
              undo: () => {
                l();
              },
              redo: () => {}
            },
            diffIdCallback: Tt => {
              if (M.signal.aborted) {
                this.inlineDiffService.cancelDiff(Tt);
                return;
              } else M.signal.addEventListener("abort", () => {
                this.inlineDiffService.cancelDiff(Tt);
              }, {
                once: !0
              });
              this.cmdKStateService.updatePromptBar(t, "diffId", Tt);
            },
            doneCallback: async Tt => {
              Tt && this.executeAfterFileEditHook(t, A, Tt.model, Tt.diffRange, Ke), dt();
            },
            cancelGenerationWithNoChangesCallback: p,
            rejectCallback: g,
            promptBarId: t
          });
        } catch (z) {
          console.error(z), D = !0, this.triggerStopHook(t, "error", A);
        } finally {
          this.aiService.removeInprogressAIGeneration(A), q?.dispose();
        }
      })()
    };
  }
  async submitTerminalCmdK(e, t, n, i) {
    this.assertCmdKAvailable(), this.telemetryService.publicLogCapture("Submitted cmd-k in terminal"), this.telemetryService.publicLogCapture("Submitted Prompt"), t("chatResponse", void 0);
    const r = vXt();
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
      prompt: e.plainText,
      commandType: Ijn.EDIT
    });
    try {
      t("abortController", o);
      const a = await this.aiService.cmdKClient(),
        c = e.richText,
        l = e.plainText,
        u = await this.aiService.getExplicitContext(),
        h = await this.applyUserRulesMigrationToExplicitContext(u),
        p = new ILe({
          explicitContext: h
        }),
        g = await this.aiContextSessionService.streamRequestWithContextWrapped(e.contextSessionUuid, {
          request: {
            cmdKOptions: {
              modelDetails: r,
              chatMode: i.chatMode,
              adaCmdKContext: !1
            },
            legacyContext: p,
            sessionId: e.uuid
          },
          finalInput: {
            case: "terminal-cmd-k",
            query: l,
            instanceId: e.instanceId,
            queryHistory: e.queryHistory?.current,
            chatHistory: e.chatHistory?.current
          },
          endpoint: async (A, M) => a.streamTerminalCmdK(new Yio(A), M),
          generationUUID: n,
          abortSignal: o.signal,
          frozenDesire: "unfreezeOnStreamCompletion"
        });
      if (!g.ok()) return n;
      const f = CJt.typeName + "/" + CJt.methods.streamTerminalCmdK.name,
        v = this.aiService.streamResponse({
          modelDetails: r,
          streamer: g.v,
          generationUUID: n,
          rethrowCancellation: !0,
          streamerURL: f,
          rerun: () => {},
          source: "other"
        }),
        b = this.aiContextSessionService.getReactiveReadonlyContextSession(e.contextSessionUuid);
      if (!b) throw new Error("BIG ARVID BUG: context session is undefined");
      const y = b.intents.find(A => A.intent.intent.case === "terminalCmdKDefaults")?.items.find(A => A.item.item.case === "terminalCmdKQuery")?.item.item.value;
      if (!y) throw new Error("BIG ARVID BUG: cmdKQuery is undefined");
      const w = b.intents.find(A => A.intent.intent.case === "terminalCmdKDefaults")?.items.find(A => A.item.item.case === "chatHistory")?.item.item.value,
        E = b.intents.find(A => A.intent.intent.case === "terminalCmdKDefaults")?.items.find(A => A.item.item.case === "terminalCmdKQueryHistory")?.item.item.value,
        x = () => {
          o.abort();
          const A = i.chatMode === !0 ? (() => {
            const M = e.chatResponse;
            return {
              case: "chatHistory",
              chatHistory: {
                userMessage: l,
                assistantResponse: M ?? "",
                chatHistory: w,
                activeForCmdK: !1
              }
            };
          })() : (() => {
            const M = e.suggestedCommand;
            return {
              case: "terminalCmdKQueryHistory",
              queryHistory: {
                query: y,
                queryHistory: E,
                contextItemHashes: b.intents.flatMap(L => L.items.map(O => O.itemHash)),
                suggestedCommand: M
              }
            };
          })();
          this.addTerminalFollowup({
            req: A,
            structuredQuery: c,
            setData: t,
            data: e
          });
        };
      if (i.chatMode !== !0 && t("suggestedCommand", ""), o.signal.aborted) return n;
      try {
        for await (const A of v) if (A.response.case === "chat") {
          const M = A.response.value.text;
          t("chatResponse", D => D === void 0 ? M : D + M);
        } else if (A.response.case === "terminalCommand") {
          const M = A.response.value.partialCommand;
          t("suggestedCommand", D => D + M);
        } else if (A.response.case === "statusUpdate") {
          const M = A.response.value.messages.length > 0 ? A.response.value.messages[0] : void 0;
          t("statusUpdate", M);
        }
      } finally {
        x(), t("abortController", void 0);
      }
    } catch (a) {
      t("abortController", void 0), console.error(a);
    } finally {
      this.aiService.removeInprogressAIGeneration(n);
    }
    return n;
  }
  submitEditWithSelection(e) {
    try {
      if (this.assertCmdKAvailable(), e.options.useContextSession === !0) return this.submitContextSessionEdit(e.options, e.promptBarId, e.query, e.structuredQuery, e.lineRange, e.codeBlocks, e.docs, e.images ?? [], e.selectedLinks ?? [], e.focusEditor, e.diffIdCallback, e.doneCallback, e.cancelGenerationWithNoChangesCallback, e.rejectCallback, e.spoofedSelection, e.spoofedDiagnostics, e.spoofedCellId, e.rerun, e.inspectLineStream, e.startTime);
      throw new Error("Legacy CmdK streaming path removed \u2014 useContextSession must be true");
    } catch (t) {
      throw console.error("[Submitting]", "[Error]", t), t;
    }
  }
  async submitFollowupEditFromStopHook(e, t) {
    const n = this.cmdKStateService.getPromptBar(e);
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
      c = () => {
        a && a.focus();
      },
      l = n.data.selectedDocs ?? [],
      u = n.data.images ?? [],
      h = n.data.selectedLinks ?? [];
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
      promptBarId: e,
      query: t,
      structuredQuery: t,
      lineRange: i,
      codeBlocks: o,
      docs: l,
      images: u,
      selectedLinks: h,
      focusEditor: c
    }).promise;
  }
  async triggerStopHook(e, t, n) {
    try {
      if (!this.cursorHooksService.hasHookForStep(Au.stop)) return;
      const i = this.cmdKStateService.getPromptBar(e);
      if (!i) return;
      const r = i.stopHookLoopCount ?? 0,
        s = vXt(),
        o = await this.cursorHooksService.executeHookForStep(Au.stop, {
          conversation_id: e,
          generation_id: n,
          model: s.modelName ?? "",
          status: t,
          loop_count: r
        });
      if (o && typeof o.followup_message == "string" && o.followup_message.trim().length > 0) {
        if (r >= 5) {
          console.warn("[cmd-k] Stop hook loop count reached maximum (5), not submitting follow-up:", o.followup_message);
          return;
        }
        const a = o.followup_message;
        this.cmdKStateService.updatePromptBar(e, "stopHookLoopCount", r + 1), this.submitFollowupEditFromStopHook(e, a).catch(c => {
          console.error("[cmd-k] Error submitting follow-up from stop hook:", c);
        });
      }
    } catch (i) {
      console.error("[cmd-k] Error executing stop hook:", i);
    }
  }
  async handleChatResponse({
    promptBarId: e,
    stream: t,
    doneCallback: n,
    generationUUID: i
  }) {
    try {
      for await (const r of t) if (r.response.case === "chat") {
        const s = r.response.value.text;
        this.cmdKStateService.appendChatResponse(e, s);
      } else r.response.case === "statusUpdate" ? this.cmdKStateService.updatePromptBar(e, "statusUpdate", r.response.value.messages) : console.warn("Not supported yet; mixing modes in stream; got in chat response: ", r.response.case);
      try {
        if (this.cursorHooksService.hasHookForStep(Au.afterAgentResponse)) {
          const s = this.cmdKStateService.getPromptBar(e)?.chatResponse ?? "",
            o = vXt();
          await this.cursorHooksService.executeHookForStep(Au.afterAgentResponse, {
            conversation_id: e,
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
  getFileAndCodeSelectionsFromContextSession(e) {
    const t = this.aiContextSessionService.getReactiveReadonlyContextSession(e),
      n = [],
      i = [],
      r = t?.intents.filter(o => o.intent.type === LR.USER_ADDED && o.intent.intent.case === "codeSelection").map(o => o.intent.intent.value) ?? [];
    for (const o of r) try {
      const a = o;
      if (a.potentiallyOutOfDateRange === void 0) continue;
      const c = this.workspaceContextService.resolveRelativePath(a.relativeWorkspacePath),
        l = {
          selectionStartLineNumber: a.potentiallyOutOfDateRange.startLineNumber,
          selectionStartColumn: a.potentiallyOutOfDateRange.startColumn,
          positionLineNumber: a.potentiallyOutOfDateRange.endLineNumberInclusive,
          positionColumn: a.potentiallyOutOfDateRange.endColumn
        },
        u = a.text ?? "",
        h = {
          uri: c,
          range: l,
          rawText: u,
          text: u
        };
      n.push(h);
    } catch (a) {
      console.error("[prepareFullFileEditRequest] error processing selection", a);
    }
    const s = t?.intents.filter(o => o.intent.type === LR.USER_ADDED && o.intent.intent.case === "file").map(o => o.intent.intent.value) ?? [];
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
  abortGenerationUUID(e) {
    const t = this.aiService.streamingAbortControllers.get(e);
    t && (t.abort(), this.aiService.streamingAbortControllers.delete(e));
  }
  async getDiffSinceLastApply(e) {}
  async warmFastApply(e) {}
  async getPromptBarSelectionAsCodeSelection(e) {
    let t;
    const n = this.cmdKStateService.getPromptBar(e);
    if (n === void 0) return;
    const i = await this.textModelService.createModelReference(n.uri);
    try {
      const r = i.object.textEditorModel,
        s = this.inlineDiffService.getPromptBarCurrentRange(n, r);
      if (s) {
        const c = r.getLinesContent().slice(s.startLineNumber - 1, s.endLineNumberExclusive - 1).join(r.getEOL());
        t = {
          uri: n.uri,
          range: {
            selectionStartLineNumber: s.startLineNumber,
            selectionStartColumn: 1,
            positionLineNumber: s.endLineNumberExclusive - 1,
            positionColumn: r.getLineMaxColumn(s.endLineNumberExclusive - 1)
          },
          rawText: c,
          text: c
        };
      }
    } finally {
      i.dispose();
    }
    return t;
  }
  triggerModelToggle() {
    this._onDidTriggerModelToggle.fire();
  }
};
w_a = re([C(0, ei), C(1, jh), C(2, Uoe), C(3, ic), C(4, QD), C(5, sH), C(6, ocr), C(7, Co), C(8, XTt), C(9, wc), C(10, oTt), C(11, BR), C(12, wt), C(13, OZ), C(14, HR), C(15, S$e), C(16, ju), C(17, hB), C(18, U8), C(19, kw), C(20, Yo), C(21, Xs), C(22, A1)], w_a), un(frt, w_a, 1), BTe(), I(), ti(), Hr(), ni(), dn(), sf(), hm(), Qt(), xo(), eo(), kd(), aBn(), MN(), Mbe(), vf(), Hki(), wd(), wi(), $Vt(), Na(), zP(), BTe(), iT(), Kg(), Gc(), $i(), rr(), acr(), OYt(), jl(), Ui(), I(), GS(), ii(), Ky(), r$(), we(), lc(), I();
function EGS(e) {
  const t = new Map();
  for (const n of e) t.set(n, (t.get(n) ?? 0) + 1);
  return t;
}