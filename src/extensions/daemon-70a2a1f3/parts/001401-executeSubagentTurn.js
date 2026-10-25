async executeSubagentTurn(ctx, agentId, args, session) {
        const finalMessage = new SubagentFinalMessageAccumulator();
        let toolCallCount3 = 0;
        let checkpointedFinalMessage = EMPTY_SUBAGENT_FINAL_MESSAGE_SNAPSHOT;
        let checkpointedToolCallCount = 0;
        const hosted = session.hosted;
        const interactionListener = {
          sendUpdate: async (updateCtx, update) => {
            finalMessage.onUpdate(update);
            if (update.message.case === "toolCallStarted") {
              toolCallCount3 += 1;
            }
            if (hosted !== void 0) {
              await hosted.interactionListener.sendUpdate(updateCtx, update);
            }
            if (this.options.onInteractionUpdate !== void 0) {
              await this.options.onInteractionUpdate(agentId, update, args.toolCallId || void 0);
            }
          },
          query: async (queryCtx, query) => {
            if (hosted === void 0) {
              return buildHeadlessSubagentInteractionResponse(query);
            }
            return enforceSubagentInteractionPolicy(queryCtx, {
              policy: hosted.interactionPolicy,
              query,
              correlation: {
                childSessionId: agentId,
                parentToolCallId: args.toolCallId.trim()
              },
              bubbleToParent: (bubbleCtx, bubbleQuery, correlation) => {
                const bubble = this.options.bubbleInteractionToParent;
                if (bubble === void 0) {
                  throw new Error("BUBBLE_TO_PARENT requires bubbleInteractionToParent to be configured");
                }
                return bubble(bubbleCtx, bubbleQuery, correlation);
              },
              ...(this.options.getParentActiveTurnId === void 0 ? {} : {
                parentHasActiveTurn: () => (this.options.getParentActiveTurnId?.()?.trim() ?? "") !== ""
              }),
              ...(hosted.surfaceInteraction === void 0 ? {} : {
                surfaceToUser: hosted.surfaceInteraction
              })
            });
          }
        };
        const askHostQuestion = (askCtx, question) => {
          if (hosted === void 0) {
            return Promise.resolve(rejectHostQuestion(question, SUBAGENT_INTERACTION_NOT_AVAILABLE_REASON));
          }
          return routeSubagentHostQuestion(askCtx, {
            question,
            correlation: {
              childSessionId: agentId,
              parentToolCallId: args.toolCallId.trim()
            },
            bubbleToParent: (bubbleCtx, bubbleQuestion, correlation) => {
              const bubble = this.options.bubbleHostQuestionToParent;
              if (bubble === void 0) {
                throw new Error("Bubbling a Host question requires bubbleHostQuestionToParent");
              }
              return bubble(bubbleCtx, bubbleQuestion, correlation);
            },
            ...(this.options.getParentActiveTurnId === void 0 ? {} : {
              parentHasActiveTurn: () => (this.options.getParentActiveTurnId?.()?.trim() ?? "") !== ""
            }),
            ...(hosted.surfaceHostQuestion === void 0 ? {} : {
              surfaceToUser: hosted.surfaceHostQuestion
            })
          });
        };
        const baseResources = this.options.getResources({
          agentId,
          parentAgentId: args.parentConversationId,
          askHostQuestion,
          ...(hosted?.subagentExecutor === void 0 ? {} : {
            childSubagentExecutor: hosted.subagentExecutor
          }),
          ...(hosted?.subagentAwaitExecutor === void 0 ? {} : {
            childSubagentAwaitExecutor: hosted.subagentAwaitExecutor
          }),
          ...(hosted?.forceBackgroundSubagentExecutor === void 0 ? {} : {
            childForceBackgroundSubagentExecutor: hosted.forceBackgroundSubagentExecutor
          })
        });
        const parentRequestContext = this.options.getParentRequestContext?.();
        const inheritedRequestContext = parentRequestContext === void 0 ? void 0 : sanitizeParentRequestContextForChild(parentRequestContext);
        const parentRequestContextDecoration = this.options.getParentRequestContextDecoration?.();
        if (inheritedRequestContext !== void 0) {
          mergeRequestContextOverlay(inheritedRequestContext, parentRequestContextDecoration);
        }
        const decoratedResources = withRequestContextDecoration(withParentRequestContext(baseResources, inheritedRequestContext), parentRequestContextDecoration);
        const resources = args.readonly ? createListableReadonlyResourceAccessor(decoratedResources) : decoratedResources;
        const action = await this.durableInvocations.createConversationAction(args, agentId, session.store.getConversationState(), resolveSubagentAgentMode(args));
        const retrySettings = this.options.getParentRetryStallSettings?.();
        const subagentModelSettings = this.options.getParentSubagentModelSettings?.();
        const blobEncryptionKey = this.options.getParentBlobEncryptionKey?.();
        const clientTurnSettings = this.options.getParentClientTurnSettings?.();
        const parentTurnLineage = this.options.getParentTurnLineage?.();
        const resumedLineage = hosted?.resumedDescendant?.taskLineage();
        const lineage = hostedChildLineageFromArgs(ctx, args, parentTurnLineage, resumedLineage === void 0 ? void 0 : {
          parentRequestId: resumedLineage.parentRequestId,
          rootSessionId: resolveLiveRootSessionId(this.options)
        });
        const toolRestriction = this.options.getParentToolRestriction?.();
        const customSubagents = this.options.getParentCustomSubagents?.();
        const projectFolder = this.options.getParentProjectFolder?.();
        if (inheritedRequestContext !== void 0) {
          applyParentFieldFallbacks(inheritedRequestContext, customSubagents, projectFolder);
        }
        await embedHostedChildRequestContext({
          ctx,
          action,
          resources,
          notesSessionId: agentId,
          ...(inheritedRequestContext === void 0 ? {} : {
            parentRequestContext: inheritedRequestContext
          }),
          ...(customSubagents === void 0 ? {} : {
            parentCustomSubagents: customSubagents
          }),
          ...(projectFolder === void 0 ? {} : {
            parentProjectFolder: projectFolder
          })
        });
        const requestContextBlobTransport = this.options.getParentRequestContextBlobTransportSettings?.();
        const {
          requestedModel,
          modelDetails,
          lastTurnModel: resolvedLastTurnModel
        } = await resolveHostedChildTurnModel({
          ctx,
          subagentArgs: args,
          parentMaxMode: session.parentMaxMode,
          retrySettings,
          requestContextBlobTransport,
          ...(subagentModelSettings === void 0 ? {} : {
            subagentModelSettings
          }),
          ...(blobEncryptionKey === void 0 ? {} : {
            blobEncryptionKey
          }),
          ...(clientTurnSettings === void 0 ? {} : {
            clientTurnSettings
          }),
          ...(toolRestriction === void 0 ? {} : {
            toolRestriction
          }),
          ...(customSubagents === void 0 ? {} : {
            customSubagents
          }),
          ...(projectFolder === void 0 ? {} : {
            projectFolder
          }),
          ...(inheritedRequestContext === void 0 ? {} : {
            requestContext: inheritedRequestContext
          }),
          ...(parentRequestContextDecoration?.smartModeClassifierAutoModeEnabled === void 0 ? {} : {
            subagentSmartModeAutoRun: parentRequestContextDecoration.smartModeClassifierAutoModeEnabled
          }),
          resolveSavedModelParameters: this.options.resolveSavedModelParameters,
          parentConversationId: this.options.parentConversationId,
          rootSessionId: resolveLiveRootSessionId(this.options)
        });
        const hostedTurnId = hosted === void 0 ? void 0 : (0, import_node_crypto54.randomUUID)();
        const childGenerationUuid = hostedTurnId ?? (0, import_node_crypto54.randomUUID)();
        const lastTurnModel = {
          ...resolvedLastTurnModel,
          requestId: childGenerationUuid,
          ...(lineage.parentRequestId === void 0 ? {} : {
            parentRequestId: lineage.parentRequestId
          }),
          ...(lineage.rootParentRequestId === void 0 ? {} : {
            rootParentRequestId: lineage.rootParentRequestId
          })
        };
        ctx.signal.throwIfAborted();
        const turnControl = new HostedSubagentTurnControl({
          ctx,
          onAbortRequested: () => this.turnAbortRequestedAgentIds.add(agentId)
        });
        const settleHostedTurn = settle2 => {
          if (hosted === void 0 || hostedTurnId === void 0 || !turnControl.claimSettle()) {
            return;
          }
          try {
            settle2(hosted, hostedTurnId);
          } catch (settleError) {
            logger135.warn(ctx, "Hosted child turn settle append failed", {
              turnId: hostedTurnId,
              error: String(settleError)
            });
          }
        };
        const cancelBubbledOnAbort = () => {
          const parentToolCallId = args.toolCallId.trim();
          if (!parentToolCallId) {
            return;
          }
          this.options.cancelBubbledInteractionToParent?.({
            childSessionId: agentId,
            parentToolCallId
          }, "Subagent was aborted; cancelling pending bubbled interaction");
        };
        let sawTerminalCheckpoint = false;
        const writeTranscriptTurnEnded = async turnEnded => {
          session.hosted?.setHostedTaskRunPhase?.("endingTurn");
          try {
            await session.transcriptWriter?.writeTurnEnded(ctx, session.store.getConversationState(), turnEnded);
          } finally {
            session.hosted?.setHostedTaskRunPhase?.("running");
          }
        };
        try {
          if (hosted !== void 0 && hostedTurnId !== void 0) {
            hosted.appendTurnStarted(hostedTurnId, withHostedChildRequestContextDecoration(lastTurnModel, parentRequestContextDecoration), turnControl.abortTurn, getAgentHostTurnClient(ctx));
            hosted.setActiveTurnId(hostedTurnId);
          }
          const blobReads = hosted?.beginBlobReadSummary(turnControl.turnCtx) ?? {
            ctx: turnControl.turnCtx,
            finish: () => {}
          };
          try {
            const childTurnCtx = withTurnRequestIdLineage(blobReads.ctx, {
              requestId: childGenerationUuid,
              parentRequestId: lineage.parentRequestId,
              rootParentRequestId: lineage.rootParentRequestId
            });
            await runTurn({
              ctx: childTurnCtx,
              adapter: this.options.adapter,
              conversationState: session.store.getConversationState(),
              action,
              interactionListener,
              resources,
              blobStore: session.store.getBlobStore(),
              checkpointHandler: {
                handleCheckpoint: async (checkpointCtx, checkpoint, metadata) => {
                  checkpointedFinalMessage = finalMessage.snapshot();
                  checkpointedToolCallCount = toolCallCount3;
                  if (metadata?.resumeEligibility === "ineligible_terminal_turn") {
                    sawTerminalCheckpoint = true;
                  }
                  const retained = cloneConversationState(checkpoint);
                  await session.store.handleCheckpoint(checkpointCtx, retained);
                  await this.durableInvocations.markCheckpointed(args, agentId);
                  hosted?.appendConversationState(retained);
                  session.transcriptWriter?.writeFromState(checkpointCtx, retained);
                },
                getLatestCheckpoint: () => session.store.getConversationState()
              },
              runOptions: {
                conversationId: agentId,
                conversationGroupId: resolveLiveRootSessionId(this.options),
                generationUUID: childGenerationUuid,
                ...lineage,
                selectedSubagentModels: [...(subagentModelSettings?.selectedSubagentModels ?? [])],
                subagentModelOverrides: [...(subagentModelSettings?.subagentModelOverrides ?? [])],
                privateInferenceTurnedOffModelIds: [...(subagentModelSettings?.privateInferenceTurnedOffModelIds ?? [])],
                enableAgentRetries: retrySettings?.enableAgentRetries ?? false,
                fixedRetryDelayMs: retrySettings?.fixedRetryDelayMs,
                endlessRetries: retrySettings?.endlessRetries,
                stallDetectorConfig: retrySettings?.stallDetectorConfig,
                isRunningInTest: retrySettings?.isRunningInTest,
                ...requestContextBlobTransport,
                headers: mergeRunRequestHeaders(clientTurnSettings?.headers, toBlobEncryptionKeyHeaders(blobEncryptionKey)),
                maxSteps: clientTurnSettings?.maxSteps,
                canCreateCloudSubagents: clientTurnSettings?.canCreateCloudSubagents,
                localLoopGateEnabled: clientTurnSettings?.localLoopGateEnabled,
                replaceRe2js: clientTurnSettings?.replaceRe2js,
                startedAsNewProject: clientTurnSettings?.startedAsNewProject,
                firstProjectOnboarding: clientTurnSettings?.firstProjectOnboarding,
                harness: clientTurnSettings?.harness,
                clientSupportsInlineImages: clientTurnSettings?.clientSupportsInlineImages,
                clientSupportsPreviewCard: clientTurnSettings?.clientSupportsPreviewCard,
                clientSupportsSendToUser: clientTurnSettings?.clientSupportsSendToUser,
                clientSupportsRoutedModelUpdate: clientTurnSettings?.clientSupportsRoutedModelUpdate,
                toolRestriction,
                ...(customSubagents === void 0 ? {} : {
                  customSubagents: [...customSubagents]
                }),
                ...(projectFolder === void 0 ? {} : {
                  projectFolder
                }),
                onRetryStarting: async (_attempt, info2) => {
                  if (info2.isResume) {
                    finalMessage.restore(checkpointedFinalMessage);
                    toolCallCount3 = checkpointedToolCallCount;
                  } else {
                    finalMessage.restore(EMPTY_SUBAGENT_FINAL_MESSAGE_SNAPSHOT);
                    toolCallCount3 = 0;
                    checkpointedFinalMessage = EMPTY_SUBAGENT_FINAL_MESSAGE_SNAPSHOT;
                    checkpointedToolCallCount = 0;
                  }
                  if (hosted !== void 0 && hostedTurnId !== void 0) {
                    hosted.appendTurnInteractionsSuperseded(hostedTurnId, info2.isResume ? {
                      case: "resumeFromCheckpoint",
                      value: info2.conversationState
                    } : {
                      case: "replayActionFromState",
                      value: info2.conversationState
                    });
                  }
                },
                ...(requestedModel === void 0 ? {} : {
                  requestedModel
                })
              },
              modelDetails,
              conversationActionManager: turnControl.conversationActionManager
            });
          } finally {
            blobReads.finish();
          }
          if (turnControl.isAborted()) {
            settleHostedTurn((hostedHandles, settledTurnId) => hostedHandles.appendTurnCancelled(settledTurnId, turnControl.abortReason ?? "Subagent was aborted", turnControl.abortInitiatedBy));
            cancelBubbledOnAbort();
            await writeTranscriptTurnEnded({
              status: "aborted"
            });
            return {
              status: "aborted",
              error: "Subagent was aborted"
            };
          }
          settleHostedTurn((hostedHandles, settledTurnId) => hostedHandles.appendTurnCompleted(settledTurnId));
          await writeTranscriptTurnEnded({
            status: "success"
          });
          return {
            status: "completed",
            finalMessage: finalMessage.finalize(),
            toolCallCount: toolCallCount3
          };
        } catch (error3) {
          if (turnControl.isAborted()) {
            settleHostedTurn((hostedHandles, settledTurnId) => hostedHandles.appendTurnCancelled(settledTurnId, turnControl.abortReason ?? (error3 instanceof Error ? error3.message : "Subagent was aborted"), turnControl.abortInitiatedBy));
            cancelBubbledOnAbort();
            await writeTranscriptTurnEnded({
              status: "aborted"
            });
            return {
              status: "aborted",
              error: "Subagent was aborted"
            };
          }
          if (sawTerminalCheckpoint) {
            finalMessage.restore(checkpointedFinalMessage);
            toolCallCount3 = checkpointedToolCallCount;
            settleHostedTurn((hostedHandles, settledTurnId) => hostedHandles.appendTurnCompleted(settledTurnId));
            await writeTranscriptTurnEnded({
              status: "success"
            });
            return {
              status: "completed",
              finalMessage: finalMessage.finalize(),
              toolCallCount: toolCallCount3
            };
          }
          settleHostedTurn((hostedHandles, settledTurnId) => hostedHandles.appendTurnSettledByError(settledTurnId, error3));
          await writeTranscriptTurnEnded({
            status: "error",
            error: error3 instanceof Error ? error3.message : String(error3)
          });
          return {
            status: "error",
            error: error3 instanceof Error ? error3.message : String(error3)
          };
        } finally {
          turnControl.dispose();
          this.turnAbortRequestedAgentIds.delete(agentId);
          if (hosted !== void 0 && hostedTurnId !== void 0) {
            try {
              hosted.setActiveTurnId(void 0);
            } catch (clearError) {
              logger135.warn(ctx, "Clearing hosted child active turn failed", {
                turnId: hostedTurnId,
                error: String(clearError)
              });
            }
          }
        }
      }
      removeCollectLinkUnlessBackgroundRun(agentId) {
        if (!this.isBackgroundRunBusy(agentId)) {
          this.childCompletions.removeParentChildLink(agentId);
        }
      }
      maybeCleanupReleasedChildCompletionState(agentId) {
        if (this.childCompletions.hasDeferredCleanup(agentId) && !this.isBackgroundRunBusy(agentId)) {
          this.childCompletions.cleanupChildCompletionState(agentId);
          this.sessions.get(agentId)?.hosted?.subagentCollectControl?.cleanup();
        }
      }
      async revalidateCachedResumedDescendant(ctx, agentId, args) {
        const createChildSession = this.options.createChildSession;
        if (createChildSession === void 0) {
          this.sessions.delete(agentId);
          throw new Error("subagentsAsSessions requires createChildSession to be configured");
        }
        try {
          await createChildSession(ctx, {
            sessionId: agentId
          }, {
            parent: {
              parentSessionId: this.options.parentConversationId,
              parentToolCallId: args.toolCallId.trim(),
              rootSessionId: resolveLiveRootSessionId(this.options)
            },
            requireExistingChild: true
          });
        } catch (error3) {
          this.sessions.delete(agentId);
          throw error3;
        }
      }