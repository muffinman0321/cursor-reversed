_claimComposerGenerating(e) {
          const t = this._composerHandleForAgent(e);
          if (Sye(t, !1), t === void 0 || t.data.status === "generating") return;
          const n = t.data.status;
          return t.setData("status", "generating"), () => {
            this._composerHandleForAgent(e) === t && t.data.status === "generating" && t.setData("status", n);
          };
        }
        async _resumeRunAroundInteractionSubmit(e, t) {
          const n = this._claimComposerGenerating(e),
            i = n === void 0 ? this._maybeBeginOptimisticSubmitStatusTransition(e) : this._beginOptimisticBackgroundComposerStatusTransition(e, "submit", yo.RUNNING);
          i !== void 0 && (this._ensurePerAgent(e).interactionResumeTransition = i);
          const r = () => {
            this._perAgentState(e)?.optimisticStatusTransition === i && n?.(), this._rollbackOptimisticBackgroundComposerStatusTransition(e, i);
          };
          let s;
          try {
            s = await t();
          } catch (o) {
            throw r(), o;
          }
          return s === "not-paused" ? r() : i !== void 0 && this._armOptimisticStatusTransitionExpiry(e, i, r, hUn), this._recoverLoadedAgentStreamIfNeeded(e, "interaction_answered"), s;
        }
        async _submitCloudInteractionResponse(e, t, n, i) {
          const r = await this.aiService.backgroundComposerSyncClient.submitInteractionResponseBackgroundComposer(new qOn({
            bcId: e,
            askQuestionToolCallId: t,
            interactionResponse: new qD({
              id: n ?? 0,
              result: {
                case: "askQuestionInteractionResponse",
                value: new D8e({
                  result: i
                })
              }
            })
          }));
          return this._mapCloudInteractionResolutionOutcome(r.resolutionOutcome, n !== void 0 && n !== 0);
        }
        _resolveCloudMcpAuthBubble(e) {
          const {
              agentId: t,
              toolCallId: n
            } = e,
            i = this._perAgentState(t)?.loadedAgent?.composerDataHandle;
          if (!i) return;
          const r = v$e(i);
          if (!r) return;
          const s = r.getBubbleIdByToolCallId(n);
          if (!s) return;
          const o = r.getBubbleData(s);
          if (!(o?.tool !== ct.MCP_AUTH || !o.params?.serverIdentifier)) return {
            toolFormer: r,
            bubbleId: s,
            serverIdentifier: o.params.serverIdentifier
          };
        }
        _abortCloudMcpAuthWait(e) {
          const {
            agentId: t,
            toolCallId: n
          } = e;
          this._perAgentState(t)?.mcpAuthAbortControllers.get(n)?.abort(), this._perAgentState(t)?.mcpAuthAbortControllers.delete(n);
        }
        _restorePendingCloudMcpAuthAfterRetryableFailure(e) {
          const {
              agentId: t,
              toolCallId: n
            } = e,
            i = this._resolveCloudMcpAuthBubble({
              agentId: t,
              toolCallId: n
            }),
            r = i?.toolFormer.getBubbleData(i.bubbleId);
          return !i || !oA_({
            hasPendingQuery: this._perAgentState(t)?.mcpAuthQueryIds.has(n) === !0,
            userDecision: r?.userDecision
          }) ? !1 : (i.toolFormer.setBubbleData(i.bubbleId, {
            userDecision: void 0,
            status: "loading"
          }), !0);
        }
        _settleStaleCloudMcpAuthQueries(e, t) {
          const n = this._perAgentState(e);
          if (!n || (n.mcpAuthQueryIds?.size ?? 0) === 0 || t === void 0) return;
          if (t.hasPendingInteraction === !0) {
            for (const s of n.mcpAuthQueryIds.keys()) n.mcpAuthRowSawPendingToolCallIds?.add(s);
            return;
          }
          const i = t.status === yo.FINISHED || t.status === yo.ERROR || t.status === yo.EXPIRED;
          if (!i && (n.mcpAuthRowSawPendingToolCallIds?.size ?? 0) === 0) return;
          this._reconcileStoredCloudMcpAuthResolution?.();
          let r = !1;
          for (const [s, o] of [...n.mcpAuthQueryIds]) {
            if (!i && n.mcpAuthRowSawPendingToolCallIds?.has(s) !== !0 || !i && Date.now() - (n.mcpAuthQueryInstalledAtMs?.get(s) ?? 0) < F2h || n.mcpAuthSubmitsInFlight?.has(s) === !0) continue;
            const a = this._resolveCloudMcpAuthBubble({
                agentId: e,
                toolCallId: s
              }),
              c = a ? a.toolFormer.getBubbleData(a.bubbleId) : void 0;
            c?.userDecision === void 0 && (n.mcpAuthQueryIds.delete(s), n.mcpAuthQueryInstalledAtMs?.delete(s), n.mcpAuthRowSawPendingToolCallIds?.delete(s), n.mcpAuthSweptQueryIds?.set(s, o), r = !0, c?.result === void 0 && a?.toolFormer.setBubbleData(a.bubbleId, {
              status: "completed",
              result: new uoe({
                success: !1,
                message: D3o
              })
            }));
          }
          r && this._refreshCloudMcpAuthHeaderStatus(e);
        }
        _refreshCloudMcpAuthHeaderStatus(e) {
          this._refreshResolvedHeaderStatus(e);
          for (const t of this._projectManagerIdsForWorker(e)) this._refreshResolvedHeaderStatus(t);
        }
        _refreshResolvedHeaderStatus(e) {
          const t = this._getMutableAgentHeader?.(e) ?? this._agentHeaders?.value.find(n => n.id === e);
          t && (GTt(t.status, this._resolveCloudHeaderStatus(e)), t.hasPendingInteraction !== void 0 && GTt(t.hasPendingInteraction, this._resolveCloudHeaderPendingInteraction(e)));
        }
        _applyCloudMcpAuthResolution(e) {
          if (!e.authId || e.authId !== this.cursorAuthenticationService.getCurrentAuthId()) return !1;
          const t = this._perAgentState(e.agentId);
          if (!t) return !1;
          const n = N2h({
              resolution: e,
              agentId: e.agentId,
              toolCallId: e.toolCallId,
              queryId: t.mcpAuthQueryIds.get(e.toolCallId)
            }),
            i = !n && N2h({
              resolution: e,
              agentId: e.agentId,
              toolCallId: e.toolCallId,
              queryId: t.mcpAuthSweptQueryIds?.get(e.toolCallId)
            });
          if (!n && !i) return !1;
          this._abortCloudMcpAuthWait({
            agentId: e.agentId,
            toolCallId: e.toolCallId
          }), t.mcpAuthQueryIds.delete(e.toolCallId), t.mcpAuthQueryInstalledAtMs?.delete(e.toolCallId), t.mcpAuthRowSawPendingToolCallIds?.delete(e.toolCallId), t.mcpAuthSweptQueryIds?.delete(e.toolCallId);
          const r = this._resolveCloudMcpAuthBubble({
              agentId: e.agentId,
              toolCallId: e.toolCallId
            }),
            s = r ? r.toolFormer.getBubbleData(r.bubbleId)?.result : void 0,
            o = s instanceof uoe && s.success === !1 && s.message === D3o ? {
              result: void 0
            } : {},
            a = e.userDecision === "accepted" ? {
              userDecision: "accepted",
              status: "completed",
              ...o
            } : {
              userDecision: "rejected",
              status: "completed",
              ...o,
              ...(e.skipReason === "user" ? {
                additionalData: {
                  skipReason: "user"
                }
              } : {})
            };
          return r?.toolFormer.setBubbleData(r.bubbleId, a), this._refreshCloudMcpAuthHeaderStatus(e.agentId), !0;
        }
        _reconcileStoredCloudMcpAuthResolution() {
          const e = this.cursorAuthenticationService.getCurrentAuthId();
          if (!e) return !1;
          const t = aA_(this.storageService.get(Aar, 0), e);
          return t ? this._applyCloudMcpAuthResolution(t) : !1;
        }
        _publishCloudMcpAuthResolution(e) {
          const t = e.response.result.case;
          if (t !== "approved" && t !== "rejected") return;
          const n = {
            version: 1,
            authId: e.authId,
            agentId: e.agentId,
            toolCallId: e.toolCallId,
            queryId: e.queryId,
            userDecision: t === "approved" ? "accepted" : "rejected",
            ...(t === "rejected" && e.response.result.value.reason === "User skipped MCP authentication" ? {
              skipReason: "user"
            } : {}),
            nonce: zn()
          };
          this._applyCloudMcpAuthResolution(n);
          try {
            this.storageService.store(Aar, JSON.stringify(n), 0, 1);
          } catch (i) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to publish cloud MCP auth resolution", {
              error: i instanceof Error ? i : void 0,
              agentId: e.agentId,
              toolCallId: e.toolCallId,
              queryId: e.queryId
            });
          }
        }
        async _submitCloudMcpAuthResponse(e) {
          const {
              agentId: t,
              toolCallId: n,
              response: i
            } = e,
            r = this._perAgentState(t)?.mcpAuthQueryIds.get(n),
            s = this.cursorAuthenticationService.getCurrentAuthId(),
            o = this._perAgentState(t)?.mcpAuthSubmitsInFlight;
          o?.add(n);
          try {
            if ((await this._resumeRunAroundInteractionSubmit(t, () => this._submitCloudMcpAuthInteractionResponse(t, n, r, {
              case: "mcpAuthRequestResponse",
              value: i
            }))) === "not-paused") {
              this._abortCloudMcpAuthWait({
                agentId: t,
                toolCallId: n
              });
              const c = this._perAgentState(t);
              c?.mcpAuthQueryIds.delete(n), c?.mcpAuthQueryInstalledAtMs?.delete(n), c?.mcpAuthRowSawPendingToolCallIds?.delete(n), this._refreshCloudMcpAuthHeaderStatus(t);
              return;
            }
            if (this.cursorAuthenticationService.getCurrentAuthId() !== s) return;
            if (!s) {
              const c = this._perAgentState(t);
              c !== void 0 && c.mcpAuthQueryIds.get(n) === r && (this._abortCloudMcpAuthWait({
                agentId: t,
                toolCallId: n
              }), c.mcpAuthQueryIds.delete(n), c.mcpAuthQueryInstalledAtMs?.delete(n), c.mcpAuthRowSawPendingToolCallIds?.delete(n), this._refreshCloudMcpAuthHeaderStatus(t));
              return;
            }
            this._publishCloudMcpAuthResolution({
              agentId: t,
              toolCallId: n,
              queryId: r ?? 0,
              response: i,
              authId: s
            });
          } finally {
            o?.delete(n);
          }
        }
        async _submitCloudMcpAuthResponseWithBubble(e) {
          const {
              agentId: t,
              toolCallId: n
            } = e,
            i = this._resolveCloudMcpAuthBubble({
              agentId: t,
              toolCallId: n
            }),
            r = i?.toolFormer.getBubbleData(i.bubbleId);
          i?.toolFormer.setBubbleData(i.bubbleId, e.bubbleUpdate);
          try {
            await this._submitCloudMcpAuthResponse({
              agentId: t,
              toolCallId: n,
              response: e.response
            });
          } catch (s) {
            const o = e.onErrorRestore ? e.onErrorRestore(r) : r;
            if (o) {
              const a = this._resolveCloudMcpAuthBubble({
                agentId: t,
                toolCallId: n
              });
              a?.toolFormer.setBubbleData(a.bubbleId, o);
            }
            if (this.structuredLogService.error("background_composer", `CloudAgentRepository: ${e.logMessage}`, s instanceof Error ? s : void 0, {
              agentId: t,
              toolCallId: n
            }), !e.swallowSubmitError) throw s;
          }
        }
        async _approvePendingCloudMcpAuthForCompletedOAuth(e) {
          const t = XDh(e);
          for (const [n, i] of [...this._agentRecords]) {
            const r = i.loadedAgent?.agentEnvironment;
            if (r instanceof Yzt) for (const s of [...(i.mcpAuthQueryIds?.keys() ?? [])]) {
              if (i.mcpAuthQueryIds?.has(s) !== !0) continue;
              const o = this._resolveCloudMcpAuthBubble({
                agentId: n,
                toolCallId: s
              });
              if (!(!o || o.toolFormer.getBubbleData(o.bubbleId)?.userDecision === "rejected" || rir(r.mcpServers.value, o.serverIdentifier)?.id !== t)) try {
                await this._submitCloudMcpAuthResponse({
                  agentId: n,
                  toolCallId: s,
                  response: Tar()
                });
              } catch (l) {
                this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to approve cloud MCP auth after completed OAuth", l instanceof Error ? l : void 0, {
                  agentId: n,
                  toolCallId: s
                });
              }
            }
          }
        }
        async _acceptCloudMcpAuthForAgent(e) {
          const {
              agentId: t,
              toolCallId: n
            } = e,
            i = this._perAgentState(t)?.loadedAgent;
          if (!i) throw new Error("Cannot authenticate cloud MCP without a loaded agent");
          const r = this._resolveCloudMcpAuthBubble({
            agentId: t,
            toolCallId: n
          });
          if (!r) throw new Error("Missing MCP auth bubble for cloud authentication");
          const {
              toolFormer: s,
              bubbleId: o,
              serverIdentifier: a
            } = r,
            c = s.getBubbleData(o);
          if (c?.userDecision === "rejected") return;
          const l = i.agentEnvironment;
          if (!(l instanceof Yzt)) throw new Error("Cloud MCP authentication requires a cloud agent environment");
          const u = rir(l.mcpServers.value, a);
          if (IMo(u)) {
            await this._submitCloudMcpAuthResponseWithBubble({
              agentId: t,
              toolCallId: n,
              response: Tar(),
              bubbleUpdate: {
                userDecision: "accepted",
                status: "completed",
                additionalData: {
                  alreadyAuthenticated: !0
                }
              },
              logMessage: "Failed to approve already-connected cloud MCP auth"
            });
            return;
          }
          let h = dll(u?.authorizationUrl);
          if (c?.userDecision === "accepted" && c.status === "loading" && h) {
            await this.openerService.open(h, {
              openExternal: !0,
              skipValidation: !0
            });
            return;
          }
          const p = c?.tool === ct.MCP_AUTH && c.additionalData?.signInFailure !== void 0;
          let g;
          if (u && (!h || p)) {
            const y = await l.fetchCloudMcpAuthStatus(u.id, {
              forceReauth: p
            });
            if (s.getBubbleData(o)?.userDecision !== void 0) return;
            if (y?.isConnected === !0) {
              await this._submitCloudMcpAuthResponseWithBubble({
                agentId: t,
                toolCallId: n,
                response: Tar(),
                bubbleUpdate: {
                  userDecision: "accepted",
                  status: "completed",
                  additionalData: {
                    alreadyAuthenticated: !0
                  }
                },
                logMessage: "Failed to approve already-connected cloud MCP auth"
              });
              return;
            }
            h = dll(y?.authorizationUrl), g = y?.error?.trim() || void 0;
          }
          if (!u || !h) {
            const y = g ?? PYh;
            this.notificationService.notify({
              severity: _i.Error,
              message: `Couldn't start sign-in for ${RZg(a)}: ${y}`
            }), s.setBubbleData(o, {
              additionalData: {
                signInFailure: y
              }
            });
            return;
          }
          this._abortCloudMcpAuthWait({
            agentId: t,
            toolCallId: n
          });
          const f = new AbortController();
          this._ensurePerAgent(t).mcpAuthAbortControllers.set(n, f), s.setBubbleData(o, {
            userDecision: "accepted",
            status: "loading",
            ...(p ? {
              additionalData: {
                signInFailure: void 0
              }
            } : {})
          });
          const v = new URL(h).searchParams.get("state")?.trim() || void 0;
          try {
            await IDh({
              authUrlToOpen: h,
              loopback: {
                service: this.cloudMcpOAuthLoopbackService,
                cursorAuthenticationService: this.cursorAuthenticationService
              },
              encodedState: v,
              stateId: v === void 0 ? void 0 : $Ao(v),
              abortSignal: f.signal,
              open: () => this.openerService.open(h, {
                openExternal: !0,
                skipValidation: !0
              })
            });
          } catch (y) {
            this._abortCloudMcpAuthWait({
              agentId: t,
              toolCallId: n
            }), this.notificationService.error(y instanceof Error ? y.message : "Failed to open the MCP authentication flow."), this._restorePendingCloudMcpAuthAfterRetryableFailure({
              agentId: t,
              toolCallId: n
            });
            return;
          }
          const b = await cA_({
            mcpServers: l.mcpServers,
            plusMenuServerId: u.id,
            abortSignal: f.signal
          });
          if (this._perAgentState(t)?.mcpAuthAbortControllers.get(n) === f && this._abortCloudMcpAuthWait({
            agentId: t,
            toolCallId: n
          }), b === "aborted") {
            const y = this._resolveCloudMcpAuthBubble({
              agentId: t,
              toolCallId: n
            });
            if (y && y.toolFormer.getBubbleData(y.bubbleId)?.userDecision === "rejected" || this._perAgentState(t)?.mcpAuthAbortControllers.get(n) !== void 0 || this._perAgentState(t)?.mcpAuthQueryIds.get(n) === void 0) return;
            await this._submitCloudMcpAuthResponseWithBubble({
              agentId: t,
              toolCallId: n,
              response: h3o("MCP authentication was cancelled"),
              bubbleUpdate: {
                userDecision: "rejected",
                status: "completed",
                additionalData: {
                  skipReason: "user"
                }
              },
              logMessage: "Failed to reject aborted cloud MCP auth",
              swallowSubmitError: !0
            });
            return;
          }
          if (b === "timeout") {
            this._restorePendingCloudMcpAuthAfterRetryableFailure({
              agentId: t,
              toolCallId: n
            });
            return;
          }
          await this._submitCloudMcpAuthResponseWithBubble({
            agentId: t,
            toolCallId: n,
            response: Tar(),
            bubbleUpdate: {
              userDecision: "accepted",
              status: "completed"
            },
            onErrorRestore: y => y ?? {
              userDecision: void 0,
              status: "loading"
            },
            logMessage: "Failed to approve cloud MCP auth"
          });
        }
        async _skipCloudMcpAuthForAgent(e) {
          const {
            agentId: t,
            toolCallId: n
          } = e;
          if (this._abortCloudMcpAuthWait({
            agentId: t,
            toolCallId: n
          }), !this._resolveCloudMcpAuthBubble({
            agentId: t,
            toolCallId: n
          })) throw new Error("Missing MCP auth bubble for cloud skip");
          await this._submitCloudMcpAuthResponseWithBubble({
            agentId: t,
            toolCallId: n,
            response: h3o("User skipped MCP authentication"),
            bubbleUpdate: {
              userDecision: "rejected",
              status: "completed",
              additionalData: {
                skipReason: "user"
              }
            },
            logMessage: "Failed to skip cloud MCP auth"
          });
        }
        _resolveCloudConnectScmBubble(e) {
          const t = this._perAgentState(e.agentId)?.loadedAgent?.composerDataHandle,
            n = t ? v$e(t) : void 0,
            i = n?.getBubbleIdByToolCallId(e.toolCallId);
          if (!n || !i) return;
          const r = n.getBubbleData(i);
          if (r?.tool !== ct.CONNECT_SCM) return;
          const s = r.params?.github,
            o = s?.repository;
          return {
            toolFormer: n,
            bubbleId: i,
            githubRepo: o?.owner && o.repo ? `${o.owner}/${o.repo}` : void 0,
            gheApplication: s?.gheApplication || void 0,
            provider: r.params?.provider || void 0,
            providerInstance: r.params?.providerInstance || void 0,
            instanceHost: r.params?.instanceHost || void 0,
            reconnect: r.params?.reconnect === !0
          };
        }
        _patchCloudConnectScmBubble(e, t) {
          const n = this._resolveCloudConnectScmBubble(e);
          n?.toolFormer.setBubbleData(n.bubbleId, t);
        }
        async _submitCloudConnectScmResponse(e) {
          const {
            agentId: t,
            toolCallId: n,
            response: i
          } = e;
          return this._resumeRunAroundInteractionSubmit(t, async () => {
            const r = await this.aiService.backgroundComposerSyncClient.submitInteractionResponseBackgroundComposer(new qOn({
              bcId: t,
              interactionId: n,
              interactionResponse: new qD({
                result: {
                  case: "connectScmRequestResponse",
                  value: i
                }
              })
            }));
            return this._mapCloudInteractionResolutionOutcome(r.resolutionOutcome, !1);
          });
        }
        async _waitForCloudConnectScmAnswer(e) {
          const t = () => {
              const r = this._composerHandleForAgent(e.agentId);
              return r === void 0 ? void 0 : STh(this.composerDataService.getComposerBubbleUntracked(r, eul(e.toolCallId)));
            },
            n = Date.now() + MYh;
          let i = t();
          for (; i === void 0 && Date.now() < n;) await $l(DYh), i = t();
          return i;
        }
        async _startCloudConnectScmGithubConnect(e) {
          if (xi.getCommand(EEo) === void 0) return !1;
          try {
            return (await this.commandService.executeCommand(EEo, e)) === !0;
          } catch (t) {
            return this.structuredLogService.warn("background_composer", "CloudAgentRepository: In-app GitHub connect failed to start; falling back to the connect link", t instanceof Error ? t : void 0), !1;
          }
        }
        _trackCloudConnectScmOutcome(e, t, n) {
          this.analyticsService.trackEvent("connect_scm.outcome", {
            composerId: e.agentId,
            toolCallId: e.toolCallId,
            outcome: t,
            durationMs: Date.now() - n
          });
        }
        async _acceptCloudConnectScmForAgent(e) {
          const {
              agentId: t,
              toolCallId: n
            } = e,
            i = this._resolveCloudConnectScmBubble(e);
          if (!i) throw new Error("Missing ConnectScm bubble for cloud connect");
          const {
              githubRepo: r,
              gheApplication: s,
              provider: o,
              providerInstance: a,
              instanceHost: c,
              reconnect: l
            } = i,
            u = o === void 0 ? s : a ?? RYh[o],
            h = yQg({
              targetCase: o ?? "github",
              instanceId: o === void 0 ? s : o === "azureDevops" ? void 0 : a
            }),
            p = Date.now();
          this.analyticsService.trackEvent("connect_scm.decision", {
            composerId: t,
            toolCallId: n,
            decision: "connect"
          });
          const g = this._ensurePerAgent(t).connectScmAbortControllers;
          g.get(n)?.abort();
          const f = new AbortController();
          g.set(n, f);
          const v = () => this._patchCloudConnectScmBubble(e, $3o),
            b = () => {
              f.signal.reason !== U3o && this._trackCloudConnectScmOutcome(e, "canceled", p);
            };
          this._patchCloudConnectScmBubble(e, {
            userDecision: "accepted",
            status: "loading",
            additionalData: {
              connectOutcome: void 0,
              failureReason: void 0
            }
          });
          let y = !1;
          try {
            const E = await this.aiService.dashboardClient(),
              x = async () => {
                try {
                  return o === void 0 && r !== void 0 && s === void 0 ? (await E.getGithubRepoAccessStatus(new llo({
                    repoSlug: r
                  }))).granted : (await E.getScmConnectionStatus(new pCt({
                    gheApplication: u
                  }))).connected;
                } catch {
                  return !1;
                }
              };
            if (y = l ? !1 : await x(), !y) {
              const A = await this.cursorAuthenticationService.getAccessToken(),
                M = A ? this.cursorAuthenticationService.getAuthIdFromToken(A) : void 0;
              if (f.signal.aborted) {
                b();
                return;
              }
              if (!M) {
                this.notificationService.error(`Sign in to Cursor to connect ${jwn(o)}.`), v(), this._trackCloudConnectScmOutcome(e, "failed", p);
                return;
              }
              if (o === void 0 && s !== void 0 && (await this._startCloudConnectScmGithubConnect({
                githubRepo: r,
                gheApplication: s,
                instanceHost: c,
                forceOauth: l
              })) || (await this.openerService.open(o === void 0 ? this.cursorCredsService.getConnectGithubUrl({
                authId: M,
                githubRepo: r,
                gheApplication: s
              }) : `${this.cursorCredsService.getIntegrationsUrl()}&highlight=source-control`, {
                openExternal: !0,
                fromUserGesture: !0
              })), (await xk_({
                hasAccess: l ? async () => !1 : x,
                abortSignal: f.signal
              })) === "timeout") {
                v(), this._trackCloudConnectScmOutcome(e, "connect_timeout", p);
                return;
              }
            }
          } catch (E) {
            throw v(), this._trackCloudConnectScmOutcome(e, "failed", p), E;
          } finally {
            g.get(n) === f && g.delete(n);
          }
          if (f.signal.aborted) {
            b();
            return;
          }
          let w;
          try {
            w = await this._submitCloudConnectScmResponse({
              agentId: t,
              toolCallId: n,
              response: new SLe({
                result: {
                  case: "approved",
                  value: new HNn({
                    scmTarget: h
                  })
                }
              })
            });
          } catch (E) {
            throw v(), this._trackCloudConnectScmOutcome(e, "failed", p), this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to approve cloud ConnectScm", E instanceof Error ? E : void 0, {
              agentId: t,
              toolCallId: n
            }), E;
          }
          if (w === "not-paused") {
            const E = y ? await this._waitForCloudConnectScmAnswer(e) : "connected",
              x = this._resolveCloudConnectScmBubble(e);
            if (x?.toolFormer.getBubbleData(x.bubbleId)?.status !== "loading" || g.has(n)) return;
            if (E !== "connected") {
              this._patchCloudConnectScmBubble(e, {
                status: "cancelled"
              }), this._trackCloudConnectScmOutcome(e, "canceled", p);
              return;
            }
          }
          this._patchCloudConnectScmBubble(e, {
            status: "completed",
            additionalData: {
              alreadyConnected: y
            }
          }), this._trackCloudConnectScmOutcome(e, y ? "already_connected" : "connected", p);
        }
        async _skipCloudConnectScmForAgent(e) {
          const {
              agentId: t,
              toolCallId: n
            } = e,
            i = Date.now();
          this.analyticsService.trackEvent("connect_scm.decision", {
            composerId: t,
            toolCallId: n,
            decision: "skip"
          });
          const r = this._perAgentState(t)?.connectScmAbortControllers;
          r?.get(n)?.abort(U3o), r?.delete(n);
          const s = jwn(this._resolveCloudConnectScmBubble(e)?.provider);
          this._patchCloudConnectScmBubble(e, {
            userDecision: "rejected",
            status: "completed",
            additionalData: {
              skipReason: "user"
            }
          });
          try {
            await this._submitCloudConnectScmResponse({
              agentId: t,
              toolCallId: n,
              response: new SLe({
                result: {
                  case: "rejected",
                  value: new WNn({
                    reason: `User skipped connecting ${s}`
                  })
                }
              })
            });
          } catch (o) {
            throw this._patchCloudConnectScmBubble(e, $3o), this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to skip cloud ConnectScm", o instanceof Error ? o : void 0, {
              agentId: t,
              toolCallId: n
            }), o;
          }
          this._trackCloudConnectScmOutcome(e, "skipped", i);
        }
        async _settleCloudQuestionnaire(e) {
          const {
              agentId: t,
              questionnaire: n
            } = e,
            i = this._resolveAskQuestionQueryId(t, n.toolCallId, n.interactionQueryId),
            r = this._composerHandleForAgent(t),
            s = this._writeOptimisticQuestionnaireUpdate(t, r, n.bubbleId, e.optimisticUpdate);
          try {
            const o = await this._resumeRunAroundInteractionSubmit(t, () => this._submitCloudInteractionResponse(t, n.toolCallId, i, e.result));
            this._perAgentState(t)?.askQuestionQueryIds.delete(n.toolCallId);
            const a = this._composerHandleForAgent(t);
            this._writeAskQuestionBubbleUpdate(a, n.bubbleId, o === "not-paused" && e.notPausedUpdate ? e.notPausedUpdate : e.optimisticUpdate), this._dropAskQuestionPendingDecision(a, n.toolCallId);
          } catch (o) {
            throw s(), this.structuredLogService.error("background_composer", e.logMessage, o instanceof Error ? o : void 0, {
              agentId: t,
              toolCallId: n.toolCallId,
              queryId: i
            }), o;
          }
        }
        async _submitPendingQuestionnaireForAgent(e, t, n) {
          const i = Oir(t.params, n);
          if (!i) return !1;
          try {
            return await this._settleCloudQuestionnaire({
              agentId: e,
              questionnaire: t,
              optimisticUpdate: _D_(t.params, n),
              notPausedUpdate: Uir("timeout"),
              result: RDo(i),
              logMessage: "CloudAgentRepository: Failed to submit cloud questionnaire response"
            }), !0;
          } catch {
            return !1;
          }
        }
        _skipPendingQuestionnaireForAgent(e, t) {
          return this._settleCloudQuestionnaire({
            agentId: e,
            questionnaire: t,
            optimisticUpdate: Uir(),
            result: L6n("User cancelled questionnaire"),
            logMessage: "CloudAgentRepository: Failed to skip cloud questionnaire"
          });
        }
        _syncContextTokenDetailsFromState(e, t) {
          e.setData(UMo(t.tokenDetails, !0));
        }
        _rebindInteractionUpdateConsumer(e, t, n, i) {
          const r = this._perAgentState(e);
          r?.interactionConsumer?.dispose(), delete r?.interactionConsumer, this._startInteractionUpdateConsumer(e, t, n, i);
        }
        _refreshPrLifecycleFromSubscriptionEvent(e) {
          const t = T1h(e);
          t !== void 0 && this.prLifecycleStore.refreshNow(t, {
            skipCache: !0
          });
        }
        _refreshPrLifecycleFromPaintedSubscriptionEvents(e) {
          this.prLifecycleStore.refreshUnmergedNow(gS_(Object.values(e).map(t => t?.eventNotification)), {
            skipCache: !0
          });
        }