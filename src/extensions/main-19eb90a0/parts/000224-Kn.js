class Kn {
        constructor(e) {
          this.options = e, this.sessions = new Map(), this.creatingSessionIds = new Set(), this.deletingSessionIds = new Set(), this.announcedSessions = new WeakSet(), this.startingGoalContinuations = new WeakSet(), this.sessionTitles = new Map(), this.archivedSessionIds = new Set(), this.catalogUpdatedAt = new Map(), this.catalogModelIds = new Map(), this.sessionRequestedModels = new Map(), this.catalogWorkspaces = new Map(), this.catalogOwningClientInstanceIds = new Map(), this.catalogHostOwnedStorage = new Map(), this.sessionWatchers = new On(), this.turnWatchers = new Hn.m(), this.appendSessionUpdates = new qr({
            isLive: e => this.isLiveSessionInstance(e),
            emitUpdated: e => this.emitSessionUpdatedNow(e)
          });
          const t = e.sessionCatalog?.onTitleChanged;
          void 0 !== t && (this.unsubscribeCatalogTitleChanged = t((e, t) => {
            this.applyExternalSessionTitle(e, t);
          }));
          const r = e.sessionCatalog?.onArchivedChanged;
          void 0 !== r && (this.unsubscribeCatalogArchivedChanged = r((e, t) => {
            this.applyExternalSessionArchived(e, t);
          }));
          const n = e.sessionCatalog?.onModelChanged;
          void 0 !== n && (this.unsubscribeCatalogModelChanged = n((e, t) => {
            this.applyExternalSessionModel(e, t);
          }));
          const s = e.sessionCatalog?.onHostOwnedStorageChanged;
          void 0 !== s && (this.unsubscribeCatalogHostOwnedStorageChanged = s((e, t) => {
            this.applyExternalSessionHostOwnedStorage(e, t);
          }));
        }
        dispose() {
          return this.appendSessionUpdates.cancelAll(), this.disposePromise ??= this.disposeInternal(), this.disposePromise;
        }
        async deleteSession(e, t) {
          this.ensureNotDisposing(), Vn(t.sessionId);
          const r = this.sessions.get(t.sessionId);
          if (void 0 === r) {
            const r = await this.hasLiveOrCatalogSession(e, t.sessionId);
            if (this.sessionWatchers.emitDeleted(t.sessionId), this.catalogWorkspaces.delete(t.sessionId), this.catalogOwningClientInstanceIds.delete(t.sessionId), this.catalogUpdatedAt.delete(t.sessionId), this.catalogModelIds.delete(t.sessionId), this.sessionRequestedModels.delete(t.sessionId), this.sessionTitles.delete(t.sessionId), !r) throw new Error(`Agent host session not found: ${t.sessionId}`);
            return this.options.onSessionDeleted?.(t.sessionId), {};
          }
          const n = !0 === this.options.subagentsAsSessions && void 0 === r.parent ? function (e, t) {
            const r = [];
            for (const [n, s] of e) n !== t && s.parent?.rootSessionId === t && !0 !== s.deleted && r.push(n);
            return [...r, t];
          }(this.sessions, t.sessionId) : [t.sessionId];
          for (const e of n) await this.deleteHostedSession(e);
          return {};
        }
        async interruptTurn(e, t) {
          if (this.ensureNotDisposing(), !0 === t.sessionTree) return Vn(t.sessionId), {
            interrupted: Nn(this.sessions, t.sessionId, t.reason, {
              initiatedBy: t.initiatedBy
            })
          };
          const r = this.getSession(t.sessionId);
          return {
            interrupted: (0, Wr.ht)(r, t.turnId, t.reason, {
              initiatedBy: t.initiatedBy
            })
          };
        }
        async pauseGoal(e) {
          if (this.ensureNotDisposing(), !0 === this.options.surfaceOwnsBackgroundWakeups) return !1;
          const t = this.getSession(e),
            r = t.store.getConversationState().goalState,
            n = (0, Wr.Mk)(t);
          if (r?.status === or.O4.ACTIVE) {
            const e = this.pauseActiveGoal(t);
            return (0, Wr.d_)(t, n, e), e;
          }
          return void 0 !== n && (n.pauseGoalOnceActive = !0, !0);
        }
        async resumeGoal(e) {
          if (this.ensureNotDisposing(), !0 === this.options.surfaceOwnsBackgroundWakeups) return !1;
          const t = this.getSession(e);
          let r = t.store.getConversationState().goalState;
          const n = (0, Wr.Mk)(t);
          if (void 0 !== n && (n.pauseGoalOnceActive = !1), r?.status === or.O4.PAUSED) {
            if (s = r, r = new st.dDN({
              ...s,
              status: or.O4.ACTIVE,
              idleContinuationsWithoutToolCalls: 0,
              ...(0, sr.fT)(s, Date.now())
            }), t.goalRevision.advance(), !(await Tn(t, r))) return !1;
            const e = (0, Wr.Mk)(t);
            void 0 !== e?.goalPauseInterruption && (e.goalPauseInterruption.resumeGoalAfterTurn = !0);
          }
          var s;
          return r?.status === or.O4.ACTIVE && (this.startGoalContinuationIfReady(t), !0);
        }
        async cancelQueuedTurn(e, t) {
          this.ensureNotDisposing();
          const r = this.getSession(t.sessionId),
            n = (0, Wr.VG)(r, t.turnId, t.reason, {
              initiatedBy: t.initiatedBy
            });
          return n && this.emitSessionUpdated(r), {
            cancelled: n
          };
        }
        async respondToInteraction(e, t) {
          this.ensureNotDisposing();
          const r = this.getSession(t.sessionId).interactionRegistry,
            {
              answer: n
            } = t;
          return {
            status: "interactionResponse" === n.case ? r.respond(t.interactionId, n.value) : r.respondToHostQuestion(t.interactionId, n)
          };
        }
        watchSessionInteractions(e, t) {
          return this.ensureNotDisposing(), this.getSession(t.sessionId).interactionRegistry.watch(e);
        }
        async createSession(e, t, r) {
          this.ensureNotDisposing(), this.reserveSessionId(t.sessionId);
          try {
            return await this.createReservedSession(e, t, {
              ...(void 0 === r?.parent ? {} : {
                parent: r.parent
              }),
              initialHistoryMode: r?.initialHistoryMode
            });
          } finally {
            this.creatingSessionIds.delete(t.sessionId);
          }
        }
        async forkSession(e, t) {
          this.ensureNotDisposing();
          const r = function (e) {
            return void 0 === e.workspace ? void 0 : (0, wn.ZS)(e.workspace, {
              field: "workspace"
            });
          }(t);
          await this.ensureSessionLoaded(e, t.sessionId);
          const n = this.getSession(t.sessionId),
            s = crypto.randomUUID();
          this.reserveSessionId(s);
          const o = [],
            i = [];
          let a = [];
          try {
            const c = function (e, t) {
              if (void 0 === t) return (0, zr.ks)(e.store.getConversationState());
              if (0 === t.trim().length) throw new Error("throughTurnId cannot be empty");
              return e.events.getSessionHistoryThroughTurn(t);
            }(n, t.throughTurnId);
            let l;
            a = await mn(e, {
              listLiveSessions: () => this.sessions.values(),
              getSession: e => this.sessions.get(e),
              sessionCatalog: this.options.sessionCatalog,
              reserveSessionId: e => this.reserveSessionId(e)
            }, {
              source: n,
              copiedHistory: c,
              destinationParentSessionId: s,
              destinationRootSessionId: s,
              includeCurrentChildren: void 0 === t.throughTurnId,
              idRemap: new Map(),
              visiting: new Set(),
              reservedChildIds: o
            });
            try {
              l = await n.store.createFork(e, {
                sessionId: s,
                initialHistory: c,
                ...(void 0 === r ? {} : {
                  workspace: r
                })
              }), this.sessionRequestedModels.has(n.sessionId) && this.sessionRequestedModels.set(s, this.sessionRequestedModels.get(n.sessionId));
              const t = Sn(n.sessionOptions, r);
              await this.createReservedSession(e, {
                sessionId: s,
                initialHistory: c,
                ...(void 0 === t ? {} : {
                  sessionOptions: t
                }),
                ...(void 0 === n.owningClientInstanceId ? {} : {
                  owningClientInstanceId: n.owningClientInstanceId
                })
              }, {
                forkedFromSessionId: n.sessionId
              }, l), i.push(s), await hn(e, a, i, async (e, t) => {
                const n = Sn(t.sessionOptions, r);
                await this.createReservedSession(e, {
                  sessionId: t.destinationSessionId,
                  initialHistory: t.history,
                  ...(void 0 === n ? {} : {
                    sessionOptions: n
                  }),
                  ...(void 0 === t.owningClientInstanceId ? {} : {
                    owningClientInstanceId: t.owningClientInstanceId
                  })
                }, {
                  forkedFromSessionId: t.sourceSessionId,
                  parent: {
                    parentSessionId: t.destinationParentSessionId,
                    parentToolCallId: t.parentToolCallId,
                    rootSessionId: t.destinationRootSessionId
                  }
                }, t.store);
              });
            } catch (t) {
              throw this.sessionRequestedModels.delete(s), await async function (e, t, r, n, s) {
                for (const r of [...t].reverse()) s(r) && (await n(e, r));
                await yn(r, new Set(t));
              }(e, i, a, async (e, t) => {
                await this.deleteSession(e, {
                  sessionId: t
                });
              }, e => this.sessions.has(e)), void 0 === l || i.includes(s) || (await l.dispose?.()), t;
            }
            return {
              sessionId: s
            };
          } finally {
            this.creatingSessionIds.delete(s);
            for (const e of o) this.creatingSessionIds.delete(e);
          }
        }
        async createReservedSession(e, t, r, n, s) {
          const {
            session: o,
            events: i
          } = await this.options.createHostedSession(e, t, n, {
            ...(void 0 === r?.parent ? {} : {
              parent: r.parent
            }),
            ...(void 0 === r?.forkedFromSessionId ? {} : {
              forkedFromSessionId: r.forkedFromSessionId
            }),
            initialHistoryMode: r?.initialHistoryMode,
            hostHooks: {
              queueBackgroundWakeup: e => {
                this.queueHostOwnedBackgroundWakeup(t.sessionId, e);
              },
              createChildSession: async (e, r, n, s) => {
                const o = await async function (e, t, r, n, s) {
                  const o = e.sessions.get(r);
                  if (void 0 !== o) {
                    if (!0 === o.deleted) return;
                    return void 0 !== n && $n(o.parent, n) ? o : void 0 === o.parent && s ? (void 0 !== n && (o.parent = n, e.emitSessionUpdated(o)), o) : void 0;
                  }
                  if (!s) return;
                  await e.ensureSessionLoaded(t, r);
                  const i = e.sessions.get(r);
                  return void 0 !== i && !0 !== i.deleted ? void 0 !== i.parent ? void 0 !== n && $n(i.parent, n) ? i : void 0 : (void 0 !== n && (i.parent = n, e.emitSessionUpdated(i)), i) : void 0;
                }(this.sessionTreeHost(), e, r.sessionId, n?.parent, !0 === n?.adoptVerifiedDurableChild);
                if (void 0 !== o) return o;
                if (!0 === n?.requireExistingChild) {
                  const t = await async function (e, t, r, n) {
                    if (void 0 === n) return;
                    const s = await Gn(e, t, r);
                    let o = Un(e.sessions.get(r));
                    if (void 0 !== s && !o) {
                      if (!(await Fn(e, t, s.parent, n))) return;
                      o = Un(e.sessions.get(r));
                    }
                    await e.ensureSessionLoaded(t, r);
                    const i = e.sessions.get(r);
                    if (void 0 === i || !0 === i?.deleted) return;
                    if (void 0 !== i.parent) {
                      const s = await Fn(e, t, i.parent, n),
                        o = e.sessions.get(r);
                      return s && o === i && !0 !== i.deleted ? i : void 0;
                    }
                    if (o) return;
                    const a = s?.parent;
                    return void 0 === a || $n(a, n) ? i.parent = n : i.parent = a, e.emitSessionUpdated(i), i;
                  }(this.sessionTreeHost(), e, r.sessionId, n.parent);
                  if (void 0 === t) throw new Error(`Subagent ${r.sessionId} not found.`);
                  return t;
                }
                const i = _n(t.sessionOptions, r.sessionOptions),
                  a = r.owningClientInstanceId ?? r.clientInstanceId ?? t.owningClientInstanceId ?? t.clientInstanceId,
                  c = {
                    ...r,
                    ...(void 0 === i ? {} : {
                      sessionOptions: i
                    }),
                    ...(void 0 === a ? {} : {
                      owningClientInstanceId: a
                    })
                  };
                if (void 0 === r.initialHistory) await this.createSession(e, c, n);else {
                  let s;
                  this.reserveSessionId(r.sessionId);
                  try {
                    s = await this.getSession(t.sessionId).store.createFork(e, {
                      sessionId: r.sessionId,
                      initialHistory: r.initialHistory
                    }), await this.createReservedSession(e, c, void 0 === n?.parent ? void 0 : {
                      parent: n.parent
                    }, s), s = void 0;
                  } finally {
                    await s?.dispose?.(), this.creatingSessionIds.delete(r.sessionId);
                  }
                }
                return this.getSession(r.sessionId);
              }
            }
          }, s);
          o.forkedFromSessionId = r?.forkedFromSessionId, i.setOnAppend(e => {
            bn(o), this.appendSessionUpdates.schedule(o), this.turnWatchers.note(o, e);
          }), o.onAwaitingInputChanged = () => this.emitSessionUpdated(o), o.onBackgroundWorkChanged = () => this.emitSessionUpdated(o), o.onCheckpointApplied = () => {
            const e = (0, Wr.Mk)(o);
            if (!0 === e?.pauseGoalOnceActive && o.store.getConversationState().goalState?.status === or.O4.ACTIVE) {
              e.pauseGoalOnceActive = !1;
              const t = this.pauseActiveGoal(o);
              (0, Wr.d_)(o, e, t);
            }
          }, await this.restoreSessionRequestedModel(e, o), this.sessions.set(t.sessionId, o), o.store.markLive?.();
          const a = o.owningClientInstanceId?.trim();
          return void 0 !== a && a.length > 0 && this.catalogOwningClientInstanceIds.set(t.sessionId, a), void 0 !== o.sessionOptions?.workspacePaths && this.rememberCatalogWorkspace({
            sessionId: t.sessionId,
            workspace: {
              workspacePaths: o.sessionOptions.workspacePaths,
              worktreeMainPath: o.sessionOptions.worktreeMainPath
            }
          }), this.emitSessionUpdatedNow(o), {};
        }
        hasHostedSession(e) {
          return !!this.creatingSessionIds.has(e) || this.hasLiveSession(e);
        }
        hasLiveSession(e) {
          const t = this.sessions.get(e);
          return void 0 !== t && !0 !== t.deleted;
        }
        servingModule() {
          return this.options.servingModule?.current();
        }
        onDidChangeServingModule(e) {
          return this.options.servingModule?.onDidChange(e) ?? (() => {});
        }
        async hasSession(e, t) {
          return {
            exists: this.hasHostedSession(t.sessionId)
          };
        }
        countHostedSessions() {
          let e = 0;
          for (const t of this.sessions.values()) !0 !== t.deleted && (e += 1);
          for (const t of this.creatingSessionIds) {
            const r = this.sessions.get(t);
            void 0 !== r && !0 !== r.deleted || (e += 1);
          }
          return e += this.deletingSessionIds.size, e;
        }
        async listSessions(e, t) {
          return {
            sessions: await this.listSessionSummaries(e, t)
          };
        }
        watchSessions(e, t) {
          const r = void 0 === t ? void 0 : {
              workspacePathsFilter: t.workspacePathsFilter,
              matchAnyWorkspaceRoot: t.matchAnyWorkspaceRoot,
              ownerClientInstanceId: t.ownerClientInstanceId,
              includeOwnerUnrootedSessions: t.includeOwnerUnrootedSessions
            },
            n = function (e) {
              return void 0 !== e && ((e.workspacePathsFilter?.length ?? 0) > 0 || !0 === e.includeOwnerUnrootedSessions);
            }(r);
          return this.sessionWatchers.subscribe(e, () => this.listSessionSummaries(e, r), n ? e => (0, Br.zl)(e, r) : void 0);
        }
        async listWorkspaces(e, t) {
          const r = await this.options.workspaceCatalog?.listWorkspaces(e);
          if (void 0 === r) throw new Hr.YE();
          return {
            workspaces: (0, Hr.Qj)(r)
          };
        }
        async setSessionTitle(e, t) {
          if (this.ensureNotDisposing(), Vn(t.sessionId), !(await this.hasLiveOrCatalogSession(e, t.sessionId))) throw new Error(`Agent host session not found: ${t.sessionId}`);
          const r = t.title;
          if (void 0 === r) return await this.options.sessionCatalog?.setTitle?.(e, t.sessionId, void 0), void this.emitSessionCatalogFieldsUpdated(t.sessionId);
          this.sessionTitles.set(t.sessionId, r);
          const n = this.sessions.get(t.sessionId);
          void 0 !== n && !0 !== n.deleted && (n.title = r), await this.options.sessionCatalog?.setTitle?.(e, t.sessionId, r), this.emitSessionCatalogFieldsUpdated(t.sessionId);
        }
        async restoreSessionRequestedModel(e, t) {
          if (!this.sessionRequestedModels.has(t.sessionId)) {
            const r = await this.options.sessionCatalog?.getRequestedModel?.(e, t.sessionId);
            void 0 !== r && r.modelId.trim().length > 0 && this.sessionRequestedModels.set(t.sessionId, r);
          }
          Mn(t, this.sessionRequestedModels.get(t.sessionId));
        }
        async sendMessage(e, t) {
          return this.sendAction(e, {
            sessionId: t.sessionId,
            action: (0, ir.J2)(t.text, t.messageId),
            modelId: t.modelId,
            modelDetails: t.modelDetails,
            requestedModel: t.requestedModel,
            turnOptions: t.turnOptions,
            clientInstanceId: t.clientInstanceId
          });
        }
        async sendAction(e, t, r) {
          if (this.ensureNotDisposing(), (0, Pn.lw)(t) && "userMessageAction" !== t.action.action.case) throw new Pn.Ym();
          (0, ir.G5)(t.turnOptions);
          const n = this.getSession(t.sessionId),
            s = t.replaceQueuedTurnId,
            o = {
              getSendNowBehavior: this.options.getSendNowBehavior,
              emitSessionUpdated: e => this.emitSessionUpdated(e),
              enqueueOrStartAction: (e, t, n, s) => this.enqueueOrStartAction(e, t, n, {
                ...r,
                ...s
              })
            };
          if (void 0 !== s && "" !== s) return (0, Pn.OC)({
            session: n,
            request: t,
            turnId: s,
            host: o
          });
          const i = function (e, t, r) {
            return void 0 === r || "" === r ? {
              kind: "new",
              turnId: crypto.randomUUID()
            } : pr(r) ? function (e, t) {
              return e.turns.has(t) || e.hostedTaskTurnCompleters.has(t) || e.events.hasRetainedTurn(t);
            }(t, r) ? {
              kind: "known",
              turnId: r
            } : {
              kind: "new",
              turnId: r
            } : (Dn.warn(e, "Ignored a proposed turn ID that is not a UUID", {
              sessionId: t.sessionId,
              proposedTurnId: r
            }), {
              kind: "new",
              turnId: crypto.randomUUID()
            });
          }(e, n, void 0 !== t.action && (0, zn.n$)(t.action) ? void 0 : t.turnOptions?.generationUuid);
          if ("known" === i.kind) return {
            turnId: i.turnId,
            deliveredAs: Rr.CD.QUEUE
          };
          const {
            turnId: a
          } = i;
          return (0, Pn.Sd)(t) ? (0, Pn.Kg)(n, t, o.getSendNowBehavior) ?? (0, Pn.fP)({
            ctx: e,
            session: n,
            request: t,
            turnId: a,
            host: o
          }) : this.enqueueOrStartAction(e, t, a, r);
        }
        enqueueOrStartAction(e, t, r, n) {
          const s = this.getSession(t.sessionId),
            o = void 0 === t.action ? void 0 : (0, zn.xL)(s, t.action);
          if ("steer" === o?.kind) return {
            turnId: o.turnId,
            deliveredAs: Rr.CD.STEERED
          };
          if ("reject" === o?.kind) throw new Error(`Agent host rejected context injection: ${o.reason}`);
          const i = Nr(s, t.action);
          if (void 0 !== i) return {
            turnId: i,
            deliveredAs: Rr.CD.QUEUE
          };
          const a = (0, ir.pA)(t.turnOptions),
            c = void 0 === t.requestedModel ? a : {
              ...a,
              requestedModel: t.requestedModel
            },
            l = t.modelDetails ?? (void 0 === t.requestedModel ? this.options.createModelDetails?.(t.modelId) ?? zt(t.modelId) : void 0);
          return bn(s), s.lastTurnModel = function (e) {
            const {
                previous: t,
                request: r
              } = e,
              n = r.requestContextDecoration ?? t?.requestContextDecoration;
            return {
              ...(void 0 === r.modelId ? {} : {
                modelId: r.modelId
              }),
              ...(void 0 === r.modelDetails ? {} : {
                modelDetails: r.modelDetails
              }),
              ...(void 0 === r.requestedModel ? {} : {
                requestedModel: r.requestedModel
              }),
              ...(void 0 === r.turnOptions ? {} : {
                turnOptions: r.turnOptions
              }),
              ...(void 0 === n ? {} : {
                requestContextDecoration: n
              }),
              ...(void 0 === t?.customSubagents ? {} : {
                customSubagents: t.customSubagents
              }),
              ...(void 0 === t?.projectFolder ? {} : {
                projectFolder: t.projectFolder
              }),
              ...(void 0 === t?.requestContext ? {} : {
                requestContext: t.requestContext
              }),
              ...(void 0 === t?.requestId ? {} : {
                requestId: t.requestId
              }),
              ...(void 0 === t?.parentRequestId ? {} : {
                parentRequestId: t.parentRequestId
              }),
              ...(void 0 === t?.rootParentRequestId ? {} : {
                rootParentRequestId: t.rootParentRequestId
              }),
              ...(void 0 === t?.replaceRe2js ? {} : {
                replaceRe2js: t.replaceRe2js
              })
            };
          }({
            previous: s.lastTurnModel,
            request: {
              ...(void 0 === t.modelId ? {} : {
                modelId: t.modelId
              }),
              ...(void 0 === l ? {} : {
                modelDetails: l
              }),
              ...(void 0 === t.requestedModel ? {} : {
                requestedModel: t.requestedModel
              }),
              ...(void 0 === t.turnOptions ? {} : {
                turnOptions: t.turnOptions
              }),
              ...(void 0 === t.requestContextDecoration ? {} : {
                requestContextDecoration: t.requestContextDecoration
              })
            }
          }), !0 !== n?.preserveRequestedModel && (s.catalogRestoredRequestedModel = !1, this.recordSessionRequestedModel(e, s.sessionId, t.requestedModel)), function (e, t, r) {
            if (void 0 === t) return;
            const n = Or(t);
            if (void 0 !== n) for (const t of n) e.backgroundWorkRegistry.rememberWakeupTurn({
              taskId: t,
              turnId: r
            });
          }(s, t.action, r), (0, Wr.rW)({
            ctx: e,
            request: "enqueue" === o?.kind ? {
              ...t,
              action: o.action
            } : t,
            session: s,
            turnId: r,
            modelDetails: l,
            runOptions: c,
            onSessionUpdated: e => this.emitSessionUpdated(e),
            onTurnFinished: (e, t, r, n) => {
              this.maybeStartGoalContinuation(e, t, r, n);
            },
            ...(!0 === n?.insertAtHead ? {
              insertAtHead: !0
            } : {}),
            ...(void 0 === this.options.beginSteerHandoff ? {} : {
              beginSteerHandoff: this.options.beginSteerHandoff
            })
          }), {
            turnId: r,
            deliveredAs: Rr.CD.QUEUE
          };
        }
        watchSessionBackgroundWork(e, t) {
          const r = this.getSession(t.sessionId),
            n = {
              kind: Ur(t.kind),
              state: Fr(t.state),
              ownerId: t.ownerId ?? void 0
            };
          return r.backgroundWorkWatchers.subscribe(e, () => r.backgroundWorkRegistry.listWork(n).map(jr));
        }
        watchSessionTurnLifecycle(e, t) {
          return this.getSession(t.sessionId).turnLifecycleWatchers.subscribe(e);
        }
        watchTurns(e, t) {
          return this.ensureNotDisposing(), this.turnWatchers.subscribe(e, t);
        }
        async abortBackgroundWork(e, t) {
          return {
            aborted: this.getSession(t.sessionId).backgroundWorkRegistry.abortWork(t.workId)
          };
        }
        async abortAllBackgroundWork(e, t) {
          return {
            abortedCount: this.getSession(t.sessionId).backgroundWorkRegistry.abortAllWork({
              kind: Ur(t.kind),
              state: Fr(t.state),
              ownerId: t.ownerId ?? void 0
            })
          };
        }
        attachSession(e, t) {
          return this.ensureNotDisposing(), this.attachSessionInternal(e, t);
        }
        async *attachSessionInternal(e, t) {
          await this.ensureSessionLoaded(e, t.sessionId);
          const r = this.getSession(t.sessionId);
          this.startGoalContinuationIfReady(r), yield* r.events.subscribe(e, t.lastEventId, {
            backgroundTaskCompletionsOnly: !0 === t.backgroundTaskCompletionsOnly,
            turnId: t.turnId
          });
        }
        async getSessionBlobs(e, t) {
          if (this.ensureNotDisposing(), t.blobIds.length > 64) throw new Error(`blobIds must be at most 64 per request, got ${t.blobIds.length}`);
          if (t.blobIds.some(e => e.byteLength > 64)) throw new Error("blobIds must be at most 64 bytes each");
          await this.ensureSessionLoaded(e, t.sessionId);
          return An(e, this.getSession(t.sessionId).store.getBlobStore(), t.blobIds, t.maxResponseBytes);
        }
        readFile(e, t) {
          return this.ensureNotDisposing(), (0, en.yv)(e, t);
        }
        sessionTreeHost() {
          return {
            sessions: this.sessions,
            sessionCatalog: this.options.sessionCatalog,
            allowAncestorSubagentFollowups: !0 === this.options.allowAncestorSubagentFollowups,
            ensureSessionLoaded: (e, t) => this.ensureSessionLoaded(e, t),
            emitSessionUpdated: e => this.emitSessionUpdated(e)
          };
        }
        async ensureSessionLoaded(e, t) {
          Vn(t);
          const r = this.sessions.get(t);
          if (void 0 !== r && !0 !== r.deleted) return;
          if (!0 === r?.deleted) return;
          const n = this.options.sessionCatalog;
          if (void 0 === n?.ensureLoaded) return;
          if (!(await n.ensureLoaded(e, t))) return;
          const s = this.sessions.get(t);
          if (void 0 === s || !0 === s.deleted) throw new Error(`Agent host session catalog ensureLoaded returned true but session is not hosted: ${t}`);
        }
        async disposeInternal() {
          let e;
          this.unsubscribeCatalogTitleChanged?.(), this.unsubscribeCatalogArchivedChanged?.(), this.unsubscribeCatalogModelChanged?.(), this.unsubscribeCatalogHostOwnedStorageChanged?.();
          const t = [...this.sessions.values()];
          this.appendSessionUpdates.cancelAll();
          for (const e of t) {
            e.disposing = !0;
            const t = e.interactionRegistry.close("Agent host is disposing");
            for (const r of t) (0, Wr.ht)(e, r, "Agent host is disposing", {
              immediate: !0,
              initiatedBy: Rr.TQ.HOST
            });
            (0, Wr.l$)(e, "Agent host is disposing");
            for (const t of [...e.hostedTaskTurnAborts.values()]) t("Agent host is disposing", {
              immediate: !0,
              initiatedBy: Rr.TQ.HOST
            });
            (0, Wr.sl)(e);
          }
          for (const r of t) try {
            await r.turnChain;
          } catch (t) {
            e ??= t;
          }
          for (const e of t) e.events.close(), e.backgroundWorkWatchers.close(), e.turnLifecycleWatchers.close(), this.turnWatchers.noteSessionClosed(e, "Agent host is disposing");
          this.turnWatchers.close();
          for (const r of t) {
            try {
              await r.disposeResources();
            } catch (t) {
              e ??= t;
            }
            try {
              await r.store.dispose?.();
            } catch (t) {
              e ??= t;
            }
          }
          try {
            await this.options.dispose?.();
          } catch (t) {
            e ??= t;
          }
          if (void 0 !== e) throw e;
        }
        getSession(e) {
          Vn(e);
          const t = this.sessions.get(e);
          if (void 0 === t || t.deleted) throw new Error(`Agent host session not found: ${e}`);
          return t;
        }
        async listSessionSummaries(e, t) {
          const r = (0, Xr.oF)(t?.limit),
            n = {
              ...t,
              limit: r
            },
            s = this.options.sessionCatalog,
            o = new Map(this.catalogModelIds),
            i = e => (0, Br.Gk)(e.parent, t) && (0, Br.zl)(this.catalogEntryFilterIdentity(e), t),
            a = void 0 === s ? [] : await s.listSessions(e, n, i),
            c = new Map(this.catalogModelIds);
          this.seedCatalogSessionMetadata(a, t), (0, Xr.sZ)({
            catalogModelIds: this.catalogModelIds,
            beforeList: o,
            afterList: c
          });
          const l = new Map();
          for (const e of this.sessions.values()) !0 !== e.deleted && (0, Br.Gk)(e.parent, t) && (0, Br.zl)(this.sessionFilterIdentity(e), t) && (0, Xr.j7)(e) && (this.archivedSessionIds.has(e.sessionId) || l.set(e.sessionId, this.toSessionSummary(e)));
          if (void 0 === s) return [...l.values()].sort(Xr.zZ).slice(0, r);
          const u = new Map();
          for (const e of a) i(e) && (l.has(e.sessionId) || u.set(e.sessionId, Yr(e, this.catalogMirrors())));
          for (const [e, t] of l) u.set(e, t);
          return [...u.values()].sort(Xr.zZ).slice(0, r);
        }
        seedCatalogSessionMetadata(e, t) {
          for (const r of e) {
            if (!(0, Br.Gk)(r.parent, t)) continue;
            void 0 === r.updatedAt || Number.isNaN(new Date(r.updatedAt).getTime()) || this.catalogUpdatedAt.set(r.sessionId, r.updatedAt);
            const e = r.modelId?.trim();
            if (void 0 !== e && e.length > 0 ? this.catalogModelIds.set(r.sessionId, e) : this.catalogModelIds.delete(r.sessionId), r.requestedModel?.modelId.trim() && !this.sessionRequestedModels.has(r.sessionId)) {
              this.sessionRequestedModels.set(r.sessionId, r.requestedModel);
              const e = this.sessions.get(r.sessionId);
              void 0 !== e && Mn(e, r.requestedModel);
            }
            const n = void 0 === r.workspace ? void 0 : (0, Hr.r6)(r.workspace);
            void 0 !== n && this.rememberCatalogWorkspace({
              sessionId: r.sessionId,
              workspace: n
            });
            const s = r.owningClientInstanceId?.trim();
            void 0 !== s && s.length > 0 && this.catalogOwningClientInstanceIds.set(r.sessionId, s), !0 !== r.hostOwnedStorage || this.catalogHostOwnedStorage.has(r.sessionId) || this.catalogHostOwnedStorage.set(r.sessionId, !0);
            const o = r.title?.trim();
            void 0 !== o && o.length > 0 && (this.sessionTitles.has(r.sessionId) || this.sessionTitles.set(r.sessionId, o));
            const i = this.sessions.get(r.sessionId);
            void 0 !== i && !0 !== i.deleted && void 0 === i.title && void 0 !== o && (i.title = o);
          }
        }
        catalogMirrors() {
          return {
            titles: this.sessionTitles,
            updatedAt: this.catalogUpdatedAt,
            modelIds: this.catalogModelIds,
            requestedModels: this.sessionRequestedModels,
            workspaces: this.catalogWorkspaces
          };
        }
        rememberCatalogWorkspace({
          sessionId: e,
          workspace: t
        }) {
          const r = this.catalogWorkspaces.get(e),
            n = void 0 !== r && r.workspacePaths.length === t.workspacePaths.length && r.workspacePaths.every((e, r) => e === t.workspacePaths[r]),
            s = t.displayPath ?? (n ? r.displayPath : void 0);
          this.catalogWorkspaces.set(e, {
            workspacePaths: t.workspacePaths,
            ...(void 0 === t.worktreeMainPath ? {} : {
              worktreeMainPath: t.worktreeMainPath
            }),
            ...(void 0 === s ? {} : {
              displayPath: s
            })
          });
        }
        sessionFilterIdentity(e) {
          return Jn(e, {
            sessions: this.sessions,
            catalogWorkspaces: this.catalogWorkspaces,
            catalogOwningClientInstanceIds: this.catalogOwningClientInstanceIds
          });
        }
        catalogEntryFilterIdentity(e) {
          const t = void 0 === e.workspace ? void 0 : (0, Hr.r6)(e.workspace),
            r = e.owningClientInstanceId?.trim();
          return function (e, t) {
            const r = e.owningClientInstanceId ?? t.catalogOwningClientInstanceIds.get(e.sessionId);
            return {
              sessionId: e.sessionId,
              workspacePaths: e.workspacePaths ?? t.catalogWorkspaces.get(e.sessionId)?.workspacePaths ?? [],
              ...(void 0 === r ? {} : {
                owningClientInstanceId: r
              }),
              ...(void 0 === e.parent ? {} : {
                parent: e.parent
              })
            };
          }({
            sessionId: e.sessionId,
            ...(void 0 === e.parent ? {} : {
              parent: e.parent
            }),
            ...(void 0 === t ? {} : {
              workspacePaths: t.workspacePaths
            }),
            ...(void 0 === r || 0 === r.length ? {} : {
              owningClientInstanceId: r
            })
          }, {
            catalogWorkspaces: this.catalogWorkspaces,
            catalogOwningClientInstanceIds: this.catalogOwningClientInstanceIds
          });
        }
        toSessionSummary(e) {
          return Qr(e, this.catalogMirrors(), this.options.userHomeDirectory);
        }
        applyExternalSessionTitle(e, t) {
          if (void 0 !== this.disposePromise) return;
          if (this.sessionTitles.get(e) === t) return;
          this.sessionTitles.set(e, t);
          const r = this.sessions.get(e);
          void 0 !== r && !0 !== r.deleted && (r.title = t), this.emitSessionCatalogFieldsUpdated(e);
        }
        recordSessionRequestedModel(e, t, r) {
          const n = function (e) {
            if (void 0 !== e && 0 !== e.modelId.trim().length) return new Rr.V4({
              modelId: e.modelId,
              maxMode: e.maxMode,
              parameters: e.parameters.map(({
                id: e,
                value: t
              }) => new ot.SR({
                id: e,
                value: t
              }))
            });
          }(r);
          this.sessionRequestedModels.set(t, n);
          const s = e => {
            Wn.warn((0, o.q6)(), "Persisting the session's requested model failed", {
              sessionId: t,
              error: e
            });
          };
          try {
            this.options.sessionCatalog?.setRequestedModel?.(e, t, n)?.catch(s);
          } catch (e) {
            s(e);
          }
        }
        applyExternalSessionModel(e, t) {
          if (void 0 !== this.disposePromise) return;
          const r = t?.trim(),
            n = r || void 0;
          this.catalogModelIds.get(e) !== n && (void 0 === n ? this.catalogModelIds.delete(e) : this.catalogModelIds.set(e, n), this.emitSessionCatalogFieldsUpdated(e));
        }
        applyExternalSessionArchived(e, t) {
          if (void 0 !== this.disposePromise) return;
          if (this.archivedSessionIds.has(e) === t) return;
          const r = this.sessions.get(e);
          if (t) return this.archivedSessionIds.add(e), void 0 !== r && this.announcedSessions.delete(r), void this.sessionWatchers.emitDeleted(e);
          if (this.archivedSessionIds.delete(e), void 0 !== r && this.isLiveSessionInstance(r)) return void this.emitSessionUpdatedNow(r);
          const n = Yr({
            sessionId: e
          }, this.catalogMirrors());
          this.sessionWatchers.emitAdded(n, this.catalogEntryFilterIdentity({
            sessionId: e
          }));
        }
        applyExternalSessionHostOwnedStorage(e, t) {
          if (void 0 !== this.disposePromise) return;
          const r = this.catalogHostOwnedStorage.get(e) ?? !1;
          if (this.catalogHostOwnedStorage.set(e, t), r === t) return;
          const n = this.sessions.get(e);
          void 0 !== n && this.isLiveSessionInstance(n) ? this.emitSessionUpdated(n) : t ? this.archivedSessionIds.has(e) || this.sessionWatchers.emitAdded(Yr({
            sessionId: e
          }, this.catalogMirrors()), this.catalogEntryFilterIdentity({
            sessionId: e
          })) : this.sessionWatchers.emitDeleted(e);
        }
        emitSessionCatalogFieldsUpdated(e) {
          if (void 0 !== this.disposePromise) return;
          if (this.archivedSessionIds.has(e)) return;
          const t = this.sessions.get(e);
          if (void 0 !== t && this.isLiveSessionInstance(t) && this.announcedSessions.has(t)) return void this.emitSessionUpdated(t);
          const r = Yr({
            sessionId: e
          }, this.catalogMirrors());
          this.sessionWatchers.emitUpdated(r, this.catalogEntryFilterIdentity({
            sessionId: e
          }));
        }
        queueHostOwnedBackgroundWakeup(e, t) {
          if (0 === t.length || !0 === this.options.surfaceOwnsBackgroundWakeups) return;
          const r = this.sessions.get(e);
          if (void 0 === r || r.deleted) return;
          const n = function (e) {
            return new st.QFf({
              action: {
                case: "backgroundTaskCompletionAction",
                value: new st.Kwc({
                  completions: [...e]
                })
              }
            });
          }(t);
          void 0 === Nr(r, n) && this.startHostOwnedBackgroundWakeupTurn(r, n);
        }
        isSessionReadyForFollowUp(e) {
          return this.isLiveSessionInstance(e) && Zr(e) === Rr.g6.IDLE;
        }
        maybeStartGoalContinuation(e, t, r, n) {
          r !== Rr.TQ.USER_STOP ? t === Rr.jz.COMPLETED && this.startGoalContinuationIfReady(e) : void 0 === n ? this.pauseActiveGoal(e) : n.resumeGoalAfterTurn && this.startGoalContinuationIfReady(e);
        }
        startGoalContinuationIfReady(e) {
          !0 !== this.options.surfaceOwnsBackgroundWakeups && this.isSessionReadyForFollowUp(e) && void 0 !== (0, sr.qb)(function (e) {
            const t = e.store.getConversationState(),
              r = In(e);
            return {
              conversationId: e.sessionId,
              ...(void 0 === r ? {} : {
                agentSessionId: r
              }),
              goalState: t.goalState,
              featureEnabled: !0,
              pendingToolCallMessages: t.pendingToolCalls
            };
          }(e)) && this.startGoalContinuationTurn(e);
        }
        pauseActiveGoal(e) {
          const t = e.store.getConversationState().goalState;
          return t?.status === or.O4.ACTIVE && this.isLiveSessionInstance(e) ? (e.goalRevision.advance(), Tn(e, (r = t, new st.dDN({
            ...r,
            status: or.O4.PAUSED,
            ...(0, sr.e1)(r, Date.now())
          })))) : Promise.resolve(!1);
          var r;
        }
        async startGoalContinuationTurn(e) {
          if (!this.startingGoalContinuations.has(e)) {
            this.startingGoalContinuations.add(e);
            try {
              await this.sendAction((0, o.q6)(), xn(e), {
                preserveRequestedModel: !0
              });
            } catch (t) {
              Wn.warn((0, o.q6)(), "Agent host goal continuation failed", {
                sessionId: e.sessionId,
                error: t
              });
            } finally {
              this.startingGoalContinuations.delete(e);
            }
          }
        }
        async startHostOwnedBackgroundWakeupTurn(e, t) {
          try {
            await this.sendAction((0, o.q6)(), Dr(e, t), {
              preserveRequestedModel: !0
            });
          } catch (t) {
            Wn.warn((0, o.q6)(), "Host-owned background wakeup failed", {
              sessionId: e.sessionId,
              error: t
            });
          }
        }
        emitSessionUpdated(e) {
          this.appendSessionUpdates.cancel(e), this.emitSessionUpdatedNow(e);
        }
        emitSessionUpdatedNow(e) {
          this.isLiveSessionInstance(e) && (this.archivedSessionIds.has(e.sessionId) || (this.announcedSessions.has(e) ? this.sessionWatchers.emitUpdated(this.toSessionSummary(e), this.sessionFilterIdentity(e)) : (0, Xr.j7)(e) && (this.announcedSessions.add(e), this.sessionWatchers.emitAdded(this.toSessionSummary(e), this.sessionFilterIdentity(e)))));
        }
        isLiveSessionInstance(e) {
          return void 0 === this.disposePromise && !e.deleted && this.sessions.get(e.sessionId) === e;
        }
        async deleteHostedSession(e) {
          Vn(e);
          const t = this.sessions.get(e);
          if (void 0 !== t && !t.deleted) {
            t.deleted = !0, this.deletingSessionIds.add(e);
            try {
              let r;
              this.appendSessionUpdates.cancel(t), t.backgroundWorkWatchers.close(), t.turnLifecycleWatchers.close(), (0, Wr.EL)(t, "session deleted"), (0, Wr.sl)(t), t.backgroundWorkRegistry.abortAllWork();
              try {
                await t.turnChain;
              } catch (e) {
                r ??= e;
              }
              this.sessions.delete(e), this.sessionRequestedModels.delete(e), this.turnWatchers.noteSessionClosed(t, "session deleted");
              try {
                this.options.onSessionDeleted?.(e);
              } catch (e) {
                r ??= e;
              }
              t.interactionRegistry.close("session deleted"), t.events.close();
              try {
                await t.disposeResources();
              } catch (e) {
                r ??= e;
              }
              try {
                await t.store.dispose?.();
              } catch (e) {
                r ??= e;
              }
              if (this.sessionWatchers.emitDeleted(e), void 0 !== r) throw r;
            } finally {
              this.deletingSessionIds.delete(e);
            }
          }
        }
        async hasLiveOrCatalogSession(e, t) {
          const r = this.sessions.get(t);
          if (void 0 !== r && !0 !== r.deleted) return !0;
          const n = this.options.sessionCatalog;
          if (void 0 === n) return !1;
          if (void 0 !== n.hasSession) return n.hasSession(e, t);
          return (await n.listSessions(e, {
            limit: 200
          })).some(e => e.sessionId === t);
        }
        reserveSessionId(e) {
          if (Vn(e), this.sessions.has(e) || this.creatingSessionIds.has(e)) throw new Error(`Agent host session already exists: ${e}`);
          this.creatingSessionIds.add(e);
        }
        ensureNotDisposing() {
          if (void 0 !== this.disposePromise) throw new Error("Agent host is disposing");
        }
      }