_claimComposerGenerating(t) {
          const e = this._composerHandleForAgent(t);
          if (bMe(e, !1), e === void 0 || e.data.status === "generating") return;
          const n = e.data.status;
          return e.setData("status", "generating"), () => {
            this._composerHandleForAgent(t) === e && e.data.status === "generating" && e.setData("status", n);
          };
        }
        async _resumeRunAroundInteractionSubmit(t, e) {
          const n = this._claimComposerGenerating(t),
            i = n === void 0 ? this._maybeBeginOptimisticSubmitStatusTransition(t) : this._beginOptimisticBackgroundComposerStatusTransition(t, "submit", Io.RUNNING);
          i !== void 0 && (this._ensurePerAgent(t).interactionResumeTransition = i);
          const r = () => {
            this._perAgentState(t)?.optimisticStatusTransition === i && n?.(), this._rollbackOptimisticBackgroundComposerStatusTransition(t, i);
          };
          let s;
          try {
            s = await e();
          } catch (o) {
            throw r(), o;
          }
          return s === "not-paused" ? r() : i !== void 0 && this._armOptimisticStatusTransitionExpiry(t, i, r, kPi), this._recoverLoadedAgentStreamIfNeeded(t, "interaction_answered"), s;
        }
        async _submitCloudInteractionResponse(t, e, n, i) {
          const r = await this.aiService.backgroundComposerSyncClient.submitInteractionResponseBackgroundComposer(new hCi({
            bcId: t,
            askQuestionToolCallId: e,
            interactionResponse: new iO({
              id: n ?? 0,
              result: {
                case: "askQuestionInteractionResponse",
                value: new Gtt({
                  result: i
                })
              }
            })
          }));
          return this._mapCloudInteractionResolutionOutcome(r.resolutionOutcome, n !== void 0 && n !== 0);
        }
        _resolveCloudMcpAuthBubble(t) {
          const {
              agentId: e,
              toolCallId: n
            } = t,
            i = this._perAgentState(e)?.loadedAgent?.composerDataHandle;
          if (!i) return;
          const r = oMe(i);
          if (!r) return;
          const s = r.getBubbleIdByToolCallId(n);
          if (!s) return;
          const o = r.getBubbleData(s);
          if (!(o?.tool !== St.MCP_AUTH || !o.params?.serverIdentifier)) return {
            toolFormer: r,
            bubbleId: s,
            serverIdentifier: o.params.serverIdentifier
          };
        }
        _abortCloudMcpAuthWait(t) {
          const {
            agentId: e,
            toolCallId: n
          } = t;
          this._perAgentState(e)?.mcpAuthAbortControllers.get(n)?.abort(), this._perAgentState(e)?.mcpAuthAbortControllers.delete(n);
        }
        _restorePendingCloudMcpAuthAfterRetryableFailure(t) {
          const {
              agentId: e,
              toolCallId: n
            } = t,
            i = this._resolveCloudMcpAuthBubble({
              agentId: e,
              toolCallId: n
            }),
            r = i?.toolFormer.getBubbleData(i.bubbleId);
          return !i || !Oe0({
            hasPendingQuery: this._perAgentState(e)?.mcpAuthQueryIds.has(n) === !0,
            userDecision: r?.userDecision
          }) ? !1 : (i.toolFormer.setBubbleData(i.bubbleId, {
            userDecision: void 0,
            status: "loading"
          }), !0);
        }
        _settleStaleCloudMcpAuthQueries(t, e) {
          const n = this._perAgentState(t);
          if (!n || (n.mcpAuthQueryIds?.size ?? 0) === 0 || e === void 0) return;
          if (e.hasPendingInteraction === !0) {
            for (const s of n.mcpAuthQueryIds.keys()) n.mcpAuthRowSawPendingToolCallIds?.add(s);
            return;
          }
          const i = e.status === Io.FINISHED || e.status === Io.ERROR || e.status === Io.EXPIRED;
          if (!i && (n.mcpAuthRowSawPendingToolCallIds?.size ?? 0) === 0) return;
          this._reconcileStoredCloudMcpAuthResolution?.();
          let r = !1;
          for (const [s, o] of [...n.mcpAuthQueryIds]) {
            if (!i && n.mcpAuthRowSawPendingToolCallIds?.has(s) !== !0 || !i && Date.now() - (n.mcpAuthQueryInstalledAtMs?.get(s) ?? 0) < SRf || n.mcpAuthSubmitsInFlight?.has(s) === !0) continue;
            const a = this._resolveCloudMcpAuthBubble({
                agentId: t,
                toolCallId: s
              }),
              l = a ? a.toolFormer.getBubbleData(a.bubbleId) : void 0;
            l?.userDecision === void 0 && (n.mcpAuthQueryIds.delete(s), n.mcpAuthQueryInstalledAtMs?.delete(s), n.mcpAuthRowSawPendingToolCallIds?.delete(s), n.mcpAuthSweptQueryIds?.set(s, o), r = !0, l?.result === void 0 && a?.toolFormer.setBubbleData(a.bubbleId, {
              status: "completed",
              result: new Sve({
                success: !1,
                message: uwl
              })
            }));
          }
          r && this._refreshCloudMcpAuthHeaderStatus(t);
        }
        _refreshCloudMcpAuthHeaderStatus(t) {
          this._refreshResolvedHeaderStatus(t);
          for (const e of this._projectManagerIdsForWorker(t)) this._refreshResolvedHeaderStatus(e);
        }
        _refreshResolvedHeaderStatus(t) {
          const e = this._getMutableAgentHeader?.(t) ?? this._agentHeaders?.value.find(n => n.id === t);
          e && (UYt(e.status, this._resolveCloudHeaderStatus(t)), e.hasPendingInteraction !== void 0 && UYt(e.hasPendingInteraction, this._resolveCloudHeaderPendingInteraction(t)));
        }
        _applyCloudMcpAuthResolution(t) {
          if (!t.authId || t.authId !== this.cursorAuthenticationService.getCurrentAuthId()) return !1;
          const e = this._perAgentState(t.agentId);
          if (!e) return !1;
          const n = bRf({
              resolution: t,
              agentId: t.agentId,
              toolCallId: t.toolCallId,
              queryId: e.mcpAuthQueryIds.get(t.toolCallId)
            }),
            i = !n && bRf({
              resolution: t,
              agentId: t.agentId,
              toolCallId: t.toolCallId,
              queryId: e.mcpAuthSweptQueryIds?.get(t.toolCallId)
            });
          if (!n && !i) return !1;
          this._abortCloudMcpAuthWait({
            agentId: t.agentId,
            toolCallId: t.toolCallId
          }), e.mcpAuthQueryIds.delete(t.toolCallId), e.mcpAuthQueryInstalledAtMs?.delete(t.toolCallId), e.mcpAuthRowSawPendingToolCallIds?.delete(t.toolCallId), e.mcpAuthSweptQueryIds?.delete(t.toolCallId);
          const r = this._resolveCloudMcpAuthBubble({
              agentId: t.agentId,
              toolCallId: t.toolCallId
            }),
            s = r ? r.toolFormer.getBubbleData(r.bubbleId)?.result : void 0,
            o = s instanceof Sve && s.success === !1 && s.message === uwl ? {
              result: void 0
            } : {},
            a = t.userDecision === "accepted" ? {
              userDecision: "accepted",
              status: "completed",
              ...o
            } : {
              userDecision: "rejected",
              status: "completed",
              ...o,
              ...(t.skipReason === "user" ? {
                additionalData: {
                  skipReason: "user"
                }
              } : {})
            };
          return r?.toolFormer.setBubbleData(r.bubbleId, a), this._refreshCloudMcpAuthHeaderStatus(t.agentId), !0;
        }
        _reconcileStoredCloudMcpAuthResolution() {
          const t = this.cursorAuthenticationService.getCurrentAuthId();
          if (!t) return !1;
          const e = Fe0(this.storageService.get(Hfs, 0), t);
          return e ? this._applyCloudMcpAuthResolution(e) : !1;
        }
        _publishCloudMcpAuthResolution(t) {
          const e = t.response.result.case;
          if (e !== "approved" && e !== "rejected") return;
          const n = {
            version: 1,
            authId: t.authId,
            agentId: t.agentId,
            toolCallId: t.toolCallId,
            queryId: t.queryId,
            userDecision: e === "approved" ? "accepted" : "rejected",
            ...(e === "rejected" && t.response.result.value.reason === "User skipped MCP authentication" ? {
              skipReason: "user"
            } : {}),
            nonce: xi()
          };
          this._applyCloudMcpAuthResolution(n);
          try {
            this.storageService.store(Hfs, JSON.stringify(n), 0, 1);
          } catch (i) {
            this.structuredLogService.warn("background_composer", "CloudAgentRepository: Failed to publish cloud MCP auth resolution", {
              error: i instanceof Error ? i : void 0,
              agentId: t.agentId,
              toolCallId: t.toolCallId,
              queryId: t.queryId
            });
          }
        }
        async _submitCloudMcpAuthResponse(t) {
          const {
              agentId: e,
              toolCallId: n,
              response: i
            } = t,
            r = this._perAgentState(e)?.mcpAuthQueryIds.get(n),
            s = this.cursorAuthenticationService.getCurrentAuthId(),
            o = this._perAgentState(e)?.mcpAuthSubmitsInFlight;
          o?.add(n);
          try {
            if ((await this._resumeRunAroundInteractionSubmit(e, () => this._submitCloudMcpAuthInteractionResponse(e, n, r, {
              case: "mcpAuthRequestResponse",
              value: i
            }))) === "not-paused") {
              this._abortCloudMcpAuthWait({
                agentId: e,
                toolCallId: n
              });
              const l = this._perAgentState(e);
              l?.mcpAuthQueryIds.delete(n), l?.mcpAuthQueryInstalledAtMs?.delete(n), l?.mcpAuthRowSawPendingToolCallIds?.delete(n), this._refreshCloudMcpAuthHeaderStatus(e);
              return;
            }
            if (this.cursorAuthenticationService.getCurrentAuthId() !== s) return;
            if (!s) {
              const l = this._perAgentState(e);
              l !== void 0 && l.mcpAuthQueryIds.get(n) === r && (this._abortCloudMcpAuthWait({
                agentId: e,
                toolCallId: n
              }), l.mcpAuthQueryIds.delete(n), l.mcpAuthQueryInstalledAtMs?.delete(n), l.mcpAuthRowSawPendingToolCallIds?.delete(n), this._refreshCloudMcpAuthHeaderStatus(e));
              return;
            }
            this._publishCloudMcpAuthResolution({
              agentId: e,
              toolCallId: n,
              queryId: r ?? 0,
              response: i,
              authId: s
            });
          } finally {
            o?.delete(n);
          }
        }
        async _submitCloudMcpAuthResponseWithBubble(t) {
          const {
              agentId: e,
              toolCallId: n
            } = t,
            i = this._resolveCloudMcpAuthBubble({
              agentId: e,
              toolCallId: n
            }),
            r = i?.toolFormer.getBubbleData(i.bubbleId);
          i?.toolFormer.setBubbleData(i.bubbleId, t.bubbleUpdate);
          try {
            await this._submitCloudMcpAuthResponse({
              agentId: e,
              toolCallId: n,
              response: t.response
            });
          } catch (s) {
            const o = t.onErrorRestore ? t.onErrorRestore(r) : r;
            if (o) {
              const a = this._resolveCloudMcpAuthBubble({
                agentId: e,
                toolCallId: n
              });
              a?.toolFormer.setBubbleData(a.bubbleId, o);
            }
            if (this.structuredLogService.error("background_composer", `CloudAgentRepository: ${t.logMessage}`, s instanceof Error ? s : void 0, {
              agentId: e,
              toolCallId: n
            }), !t.swallowSubmitError) throw s;
          }
        }
        async _approvePendingCloudMcpAuthForCompletedOAuth(t) {
          const e = Lml(t);
          for (const [n, i] of [...this._agentRecords]) {
            const r = i.loadedAgent?.agentEnvironment;
            if (r instanceof PKt) for (const s of [...(i.mcpAuthQueryIds?.keys() ?? [])]) {
              if (i.mcpAuthQueryIds?.has(s) !== !0) continue;
              const o = this._resolveCloudMcpAuthBubble({
                agentId: n,
                toolCallId: s
              });
              if (!(!o || o.toolFormer.getBubbleData(o.bubbleId)?.userDecision === "rejected" || qus(r.mcpServers.value, o.serverIdentifier)?.id !== e)) try {
                await this._submitCloudMcpAuthResponse({
                  agentId: n,
                  toolCallId: s,
                  response: Bfs()
                });
              } catch (c) {
                this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to approve cloud MCP auth after completed OAuth", c instanceof Error ? c : void 0, {
                  agentId: n,
                  toolCallId: s
                });
              }
            }
          }
        }
        async _acceptCloudMcpAuthForAgent(t) {
          const {
              agentId: e,
              toolCallId: n
            } = t,
            i = this._perAgentState(e)?.loadedAgent;
          if (!i) throw new Error("Cannot authenticate cloud MCP without a loaded agent");
          const r = this._resolveCloudMcpAuthBubble({
            agentId: e,
            toolCallId: n
          });
          if (!r) throw new Error("Missing MCP auth bubble for cloud authentication");
          const {
              toolFormer: s,
              bubbleId: o,
              serverIdentifier: a
            } = r,
            l = s.getBubbleData(o);
          if (l?.userDecision === "rejected") return;
          const c = i.agentEnvironment;
          if (!(c instanceof PKt)) throw new Error("Cloud MCP authentication requires a cloud agent environment");
          const u = qus(c.mcpServers.value, a);
          if (Tgl(u)) {
            await this._submitCloudMcpAuthResponseWithBubble({
              agentId: e,
              toolCallId: n,
              response: Bfs(),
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
          let d = PNo(u?.authorizationUrl);
          if (l?.userDecision === "accepted" && l.status === "loading" && d) {
            await this.openerService.open(d, {
              openExternal: !0,
              skipValidation: !0
            });
            return;
          }
          const h = l?.tool === St.MCP_AUTH && l.additionalData?.signInFailure !== void 0;
          let p;
          if (u && (!d || h)) {
            const b = await c.fetchCloudMcpAuthStatus(u.id, {
              forceReauth: h
            });
            if (s.getBubbleData(o)?.userDecision !== void 0) return;
            if (b?.isConnected === !0) {
              await this._submitCloudMcpAuthResponseWithBubble({
                agentId: e,
                toolCallId: n,
                response: Bfs(),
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
            d = PNo(b?.authorizationUrl), p = b?.error?.trim() || void 0;
          }
          if (!u || !d) {
            const b = p ?? MWf;
            this.notificationService.notify({
              severity: ii.Error,
              message: `Couldn't start sign-in for ${Me1(a)}: ${b}`
            }), s.setBubbleData(o, {
              additionalData: {
                signInFailure: b
              }
            });
            return;
          }
          this._abortCloudMcpAuthWait({
            agentId: e,
            toolCallId: n
          });
          const f = new AbortController();
          this._ensurePerAgent(e).mcpAuthAbortControllers.set(n, f), s.setBubbleData(o, {
            userDecision: "accepted",
            status: "loading",
            ...(h ? {
              additionalData: {
                signInFailure: void 0
              }
            } : {})
          });
          const g = new URL(d).searchParams.get("state")?.trim() || void 0;
          try {
            await Iml({
              authUrlToOpen: d,
              loopback: {
                service: this.cloudMcpOAuthLoopbackService,
                cursorAuthenticationService: this.cursorAuthenticationService
              },
              encodedState: g,
              stateId: g === void 0 ? void 0 : Ycs(g),
              abortSignal: f.signal,
              open: () => this.openerService.open(d, {
                openExternal: !0,
                skipValidation: !0
              })
            });
          } catch (b) {
            this._abortCloudMcpAuthWait({
              agentId: e,
              toolCallId: n
            }), this.notificationService.error(b instanceof Error ? b.message : "Failed to open the MCP authentication flow."), this._restorePendingCloudMcpAuthAfterRetryableFailure({
              agentId: e,
              toolCallId: n
            });
            return;
          }
          const _ = await Be0({
            mcpServers: c.mcpServers,
            plusMenuServerId: u.id,
            abortSignal: f.signal
          });
          if (this._perAgentState(e)?.mcpAuthAbortControllers.get(n) === f && this._abortCloudMcpAuthWait({
            agentId: e,
            toolCallId: n
          }), _ === "aborted") {
            const b = this._resolveCloudMcpAuthBubble({
              agentId: e,
              toolCallId: n
            });
            if (b && b.toolFormer.getBubbleData(b.bubbleId)?.userDecision === "rejected" || this._perAgentState(e)?.mcpAuthAbortControllers.get(n) !== void 0 || this._perAgentState(e)?.mcpAuthQueryIds.get(n) === void 0) return;
            await this._submitCloudMcpAuthResponseWithBubble({
              agentId: e,
              toolCallId: n,
              response: G0l("MCP authentication was cancelled"),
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
          if (_ === "timeout") {
            this._restorePendingCloudMcpAuthAfterRetryableFailure({
              agentId: e,
              toolCallId: n
            });
            return;
          }
          await this._submitCloudMcpAuthResponseWithBubble({
            agentId: e,
            toolCallId: n,
            response: Bfs(),
            bubbleUpdate: {
              userDecision: "accepted",
              status: "completed"
            },
            onErrorRestore: b => b ?? {
              userDecision: void 0,
              status: "loading"
            },
            logMessage: "Failed to approve cloud MCP auth"
          });
        }
        async _skipCloudMcpAuthForAgent(t) {
          const {
            agentId: e,
            toolCallId: n
          } = t;
          if (this._abortCloudMcpAuthWait({
            agentId: e,
            toolCallId: n
          }), !this._resolveCloudMcpAuthBubble({
            agentId: e,
            toolCallId: n
          })) throw new Error("Missing MCP auth bubble for cloud skip");
          await this._submitCloudMcpAuthResponseWithBubble({
            agentId: e,
            toolCallId: n,
            response: G0l("User skipped MCP authentication"),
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
        _resolveCloudConnectScmBubble(t) {
          const e = this._perAgentState(t.agentId)?.loadedAgent?.composerDataHandle,
            n = e ? oMe(e) : void 0,
            i = n?.getBubbleIdByToolCallId(t.toolCallId);
          if (!n || !i) return;
          const r = n.getBubbleData(i);
          if (r?.tool !== St.CONNECT_SCM) return;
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
        _patchCloudConnectScmBubble(t, e) {
          const n = this._resolveCloudConnectScmBubble(t);
          n?.toolFormer.setBubbleData(n.bubbleId, e);
        }
        async _submitCloudConnectScmResponse(t) {
          const {
            agentId: e,
            toolCallId: n,
            response: i
          } = t;
          return this._resumeRunAroundInteractionSubmit(e, async () => {
            const r = await this.aiService.backgroundComposerSyncClient.submitInteractionResponseBackgroundComposer(new hCi({
              bcId: e,
              interactionId: n,
              interactionResponse: new iO({
                result: {
                  case: "connectScmRequestResponse",
                  value: i
                }
              })
            }));
            return this._mapCloudInteractionResolutionOutcome(r.resolutionOutcome, !1);
          });
        }
        async _waitForCloudConnectScmAnswer(t) {
          const e = () => {
              const r = this._composerHandleForAgent(t.agentId);
              return r === void 0 ? void 0 : m1f(this.composerDataService.getComposerBubbleUntracked(r, w1d(t.toolCallId)));
            },
            n = Date.now() + RWf;
          let i = e();
          for (; i === void 0 && Date.now() < n;) await pd(PWf), i = e();
          return i;
        }
        async _startCloudConnectScmGithubConnect(t) {
          if (us.getCommand(Ils) === void 0) return !1;
          try {
            return (await this.commandService.executeCommand(Ils, t)) === !0;
          } catch (e) {
            return this.structuredLogService.warn("background_composer", "CloudAgentRepository: In-app GitHub connect failed to start; falling back to the connect link", e instanceof Error ? e : void 0), !1;
          }
        }
        _trackCloudConnectScmOutcome(t, e, n) {
          this.analyticsService.trackEvent("connect_scm.outcome", {
            composerId: t.agentId,
            toolCallId: t.toolCallId,
            outcome: e,
            durationMs: Date.now() - n
          });
        }
        async _acceptCloudConnectScmForAgent(t) {
          const {
              agentId: e,
              toolCallId: n
            } = t,
            i = this._resolveCloudConnectScmBubble(t);
          if (!i) throw new Error("Missing ConnectScm bubble for cloud connect");
          const {
              githubRepo: r,
              gheApplication: s,
              provider: o,
              providerInstance: a,
              instanceHost: l,
              reconnect: c
            } = i,
            u = o === void 0 ? s : a ?? AWf[o],
            d = It1({
              targetCase: o ?? "github",
              instanceId: o === void 0 ? s : o === "azureDevops" ? void 0 : a
            }),
            h = Date.now();
          this.analyticsService.trackEvent("connect_scm.decision", {
            composerId: e,
            toolCallId: n,
            decision: "connect"
          });
          const p = this._ensurePerAgent(e).connectScmAbortControllers;
          p.get(n)?.abort();
          const f = new AbortController();
          p.set(n, f);
          const g = () => this._patchCloudConnectScmBubble(t, _wl),
            _ = () => {
              f.signal.reason !== vwl && this._trackCloudConnectScmOutcome(t, "canceled", h);
            };
          this._patchCloudConnectScmBubble(t, {
            userDecision: "accepted",
            status: "loading",
            additionalData: {
              connectOutcome: void 0,
              failureReason: void 0
            }
          });
          let b = !1;
          try {
            const S = await this.aiService.dashboardClient(),
              k = async () => {
                try {
                  return o === void 0 && r !== void 0 && s === void 0 ? (await S.getGithubRepoAccessStatus(new lqa({
                    repoSlug: r
                  }))).granted : (await S.getScmConnectionStatus(new Vqt({
                    gheApplication: u
                  }))).connected;
                } catch {
                  return !1;
                }
              };
            if (b = c ? !1 : await k(), !b) {
              const w = await this.cursorAuthenticationService.getAccessToken(),
                T = w ? this.cursorAuthenticationService.getAuthIdFromToken(w) : void 0;
              if (f.signal.aborted) {
                _();
                return;
              }
              if (!T) {
                this.notificationService.error(`Sign in to Cursor to connect ${Sti(o)}.`), g(), this._trackCloudConnectScmOutcome(t, "failed", h);
                return;
              }
              if (o === void 0 && s !== void 0 && (await this._startCloudConnectScmGithubConnect({
                githubRepo: r,
                gheApplication: s,
                instanceHost: l,
                forceOauth: c
              })) || (await this.openerService.open(o === void 0 ? this.cursorCredsService.getConnectGithubUrl({
                authId: T,
                githubRepo: r,
                gheApplication: s
              }) : `${this.cursorCredsService.getIntegrationsUrl()}&highlight=source-control`, {
                openExternal: !0,
                fromUserGesture: !0
              })), (await ezk({
                hasAccess: c ? async () => !1 : k,
                abortSignal: f.signal
              })) === "timeout") {
                g(), this._trackCloudConnectScmOutcome(t, "connect_timeout", h);
                return;
              }
            }
          } catch (S) {
            throw g(), this._trackCloudConnectScmOutcome(t, "failed", h), S;
          } finally {
            p.get(n) === f && p.delete(n);
          }
          if (f.signal.aborted) {
            _();
            return;
          }
          let y;
          try {
            y = await this._submitCloudConnectScmResponse({
              agentId: e,
              toolCallId: n,
              response: new q$e({
                result: {
                  case: "approved",
                  value: new Osi({
                    scmTarget: d
                  })
                }
              })
            });
          } catch (S) {
            throw g(), this._trackCloudConnectScmOutcome(t, "failed", h), this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to approve cloud ConnectScm", S instanceof Error ? S : void 0, {
              agentId: e,
              toolCallId: n
            }), S;
          }
          if (y === "not-paused") {
            const S = b ? await this._waitForCloudConnectScmAnswer(t) : "connected",
              k = this._resolveCloudConnectScmBubble(t);
            if (k?.toolFormer.getBubbleData(k.bubbleId)?.status !== "loading" || p.has(n)) return;
            if (S !== "connected") {
              this._patchCloudConnectScmBubble(t, {
                status: "cancelled"
              }), this._trackCloudConnectScmOutcome(t, "canceled", h);
              return;
            }
          }
          this._patchCloudConnectScmBubble(t, {
            status: "completed",
            additionalData: {
              alreadyConnected: b
            }
          }), this._trackCloudConnectScmOutcome(t, b ? "already_connected" : "connected", h);
        }
        async _skipCloudConnectScmForAgent(t) {
          const {
              agentId: e,
              toolCallId: n
            } = t,
            i = Date.now();
          this.analyticsService.trackEvent("connect_scm.decision", {
            composerId: e,
            toolCallId: n,
            decision: "skip"
          });
          const r = this._perAgentState(e)?.connectScmAbortControllers;
          r?.get(n)?.abort(vwl), r?.delete(n);
          const s = Sti(this._resolveCloudConnectScmBubble(t)?.provider);
          this._patchCloudConnectScmBubble(t, {
            userDecision: "rejected",
            status: "completed",
            additionalData: {
              skipReason: "user"
            }
          });
          try {
            await this._submitCloudConnectScmResponse({
              agentId: e,
              toolCallId: n,
              response: new q$e({
                result: {
                  case: "rejected",
                  value: new Fsi({
                    reason: `User skipped connecting ${s}`
                  })
                }
              })
            });
          } catch (o) {
            throw this._patchCloudConnectScmBubble(t, _wl), this.structuredLogService.error("background_composer", "CloudAgentRepository: Failed to skip cloud ConnectScm", o instanceof Error ? o : void 0, {
              agentId: e,
              toolCallId: n
            }), o;
          }
          this._trackCloudConnectScmOutcome(t, "skipped", i);
        }
        async _settleCloudQuestionnaire(t) {
          const {
              agentId: e,
              questionnaire: n
            } = t,
            i = this._resolveAskQuestionQueryId(e, n.toolCallId, n.interactionQueryId),
            r = this._composerHandleForAgent(e),
            s = this._writeOptimisticQuestionnaireUpdate(e, r, n.bubbleId, t.optimisticUpdate);
          try {
            const o = await this._resumeRunAroundInteractionSubmit(e, () => this._submitCloudInteractionResponse(e, n.toolCallId, i, t.result));
            this._perAgentState(e)?.askQuestionQueryIds.delete(n.toolCallId);
            const a = this._composerHandleForAgent(e);
            this._writeAskQuestionBubbleUpdate(a, n.bubbleId, o === "not-paused" && t.notPausedUpdate ? t.notPausedUpdate : t.optimisticUpdate), this._dropAskQuestionPendingDecision(a, n.toolCallId);
          } catch (o) {
            throw s(), this.structuredLogService.error("background_composer", t.logMessage, o instanceof Error ? o : void 0, {
              agentId: e,
              toolCallId: n.toolCallId,
              queryId: i
            }), o;
          }
        }
        async _submitPendingQuestionnaireForAgent(t, e, n) {
          const i = Rds(e.params, n);
          if (!i) return !1;
          try {
            return await this._settleCloudQuestionnaire({
              agentId: t,
              questionnaire: e,
              optimisticUpdate: Oi0(e.params, n),
              notPausedUpdate: Mds("timeout"),
              result: Dvl(i),
              logMessage: "CloudAgentRepository: Failed to submit cloud questionnaire response"
            }), !0;
          } catch {
            return !1;
          }
        }
        _skipPendingQuestionnaireForAgent(t, e) {
          return this._settleCloudQuestionnaire({
            agentId: t,
            questionnaire: e,
            optimisticUpdate: Mds(),
            result: wRi("User cancelled questionnaire"),
            logMessage: "CloudAgentRepository: Failed to skip cloud questionnaire"
          });
        }
        _syncContextTokenDetailsFromState(t, e) {
          t.setData(Jus(e.tokenDetails, !0));
        }
        _rebindInteractionUpdateConsumer(t, e, n, i) {
          const r = this._perAgentState(t);
          r?.interactionConsumer?.dispose(), delete r?.interactionConsumer, this._startInteractionUpdateConsumer(t, e, n, i);
        }
        _refreshPrLifecycleFromSubscriptionEvent(t) {
          const e = Tyf(t);
          e !== void 0 && this.prLifecycleStore.refreshNow(e, {
            skipCache: !0
          });
        }
        _refreshPrLifecycleFromPaintedSubscriptionEvents(t) {
          this.prLifecycleStore.refreshUnmergedNow(ZGk(Object.values(t).map(e => e?.eventNotification)), {
            skipCache: !0
          });
        }