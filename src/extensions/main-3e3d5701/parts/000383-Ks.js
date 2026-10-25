class Ks {
        constructor(e, t = {}) {
          if (this.transport = e, this.tokens = new Map(), this.refreshAtMs = new Map(), this.resolvedStoreIds = new Map(), this.storeIdMoves = new Map(), this.pinnedStoreIds = new Map(), this.notFoundRemintStoreIds = new Map(), this.inFlightMints = new Map(), this.mintNegativeCache = new Map(), this.metrics = t.metrics ?? Hs, this.now = t.now ?? Date.now, this.refreshBufferMs = t.refreshBufferMs ?? 6e4, this.tokenRefreshJitterRatio = Ys({
            value: t.tokenRefreshJitterRatio ?? .5,
            name: "tokenRefreshJitterRatio",
            context: "TokenCachingAgentStoreClient"
          }), this.minTokenSlackMs = n({
            value: t.minTokenSlackMs ?? 5e3,
            name: "minTokenSlackMs",
            context: "TokenCachingAgentStoreClient"
          }), this.mintNegativeCacheBaseMs = t.mintNegativeCacheBaseMs ?? 3e4, this.mintNegativeCacheMaxMs = t.mintNegativeCacheMaxMs ?? 9e5, this.mintTerminalDenialCacheMs = t.mintTerminalDenialCacheMs ?? zs, this.mintHonorHintOnBackoffCodes = t.mintHonorHintOnBackoffCodes ?? !0, this.resolveTransientNegativeCacheBaseMs = Vs({
            value: t.mintTransientNegativeCacheBaseMs,
            fallback: 5e3,
            name: "mintTransientNegativeCacheBaseMs"
          }), this.resolveTransientNegativeCacheMaxMs = Vs({
            value: t.mintTransientNegativeCacheMaxMs,
            fallback: 12e4,
            name: "mintTransientNegativeCacheMaxMs"
          }), this.resolveMintRetryPolicyVersion = function (e) {
            if ("function" == typeof e) return e;
            const t = e ?? 1;
            return () => t;
          }(t.mintRetryPolicyVersion), this.mintRetryMaxAttempts = t.mintRetryMaxAttempts ?? 2, !Number.isInteger(this.mintRetryMaxAttempts) || this.mintRetryMaxAttempts < 1) throw new RangeError(`TokenCachingAgentStoreClient mintRetryMaxAttempts must be a positive integer, got ${this.mintRetryMaxAttempts}`);
          if (this.mintRetryBaseDelayMs = n({
            value: t.mintRetryBaseDelayMs ?? 250,
            name: "mintRetryBaseDelayMs",
            context: "TokenCachingAgentStoreClient"
          }), this.mintRetryMaxDelayMs = n({
            value: t.mintRetryMaxDelayMs ?? 2e3,
            name: "mintRetryMaxDelayMs",
            context: "TokenCachingAgentStoreClient"
          }), this.mintRetryBaseDelayMs > this.mintRetryMaxDelayMs) throw new RangeError(`TokenCachingAgentStoreClient mintRetryBaseDelayMs (${this.mintRetryBaseDelayMs}) must be <= mintRetryMaxDelayMs (${this.mintRetryMaxDelayMs})`);
          this.sleep = t.sleep ?? Qs, this.random = t.random ?? Math.random, this.mintRetryBudget = t.mintRetryBudget ?? new zn({
            now: this.now
          }), this.mintGate = t.mintGate, this.onResolvedStoreIdChanged = t.onResolvedStoreIdChanged, this.onSyncDisabledMint = t.onSyncDisabledMint, this.onMintDenied = t.onMintDenied;
          const r = e.completeMultipartWrites;
          void 0 !== r && (this.completeMultipartWrites = t => this.callWithRefresh({
            cacheKey: t.agentId,
            mintAgentId: t.agentId,
            mintSourceKind: t.mintSourceKind,
            opName: "completeMultipartWrites",
            op: (n, s) => r.call(e, {
              completions: t.completions,
              storeId: s,
              token: n,
              signal: t.signal
            })
          }));
          const s = e.abortMultipartWrites;
          void 0 !== s && (this.abortMultipartWrites = t => this.callWithRefresh({
            cacheKey: t.agentId,
            mintAgentId: t.agentId,
            mintSourceKind: t.mintSourceKind,
            opName: "abortMultipartWrites",
            op: (r, n) => s.call(e, {
              uploads: t.uploads,
              storeId: n,
              token: r,
              signal: t.signal
            })
          }));
          const o = e.rmdir;
          void 0 !== o && (this.rmdir = t => this.callWithRefresh({
            cacheKey: t.agentId,
            mintAgentId: t.agentId,
            mintSourceKind: t.mintSourceKind,
            opName: "rmdir",
            signal: t.signal,
            op: (r, n) => o.call(e, {
              relPath: t.relPath,
              storeId: n,
              token: r,
              signal: t.signal
            })
          }));
        }
        getResolvedStoreId(e) {
          return this.resolvedStoreIds.get(no(e));
        }
        countStoreIdMoves(e) {
          return this.storeIdMoves.get(no(e))?.moves ?? 0;
        }
        pinStoreId(e, t) {
          void 0 === t ? this.pinnedStoreIds.delete(no(e)) : this.pinnedStoreIds.set(no(e), t);
        }
        async resolveStoreId(e) {
          const t = {
              cacheKey: no(e),
              mintAgentId: e.agentId,
              shareId: e.shareId
            },
            r = ro(await this.getValidToken({
              ...t,
              mintSourceKind: e.mintSourceKind,
              signal: e.signal
            }));
          return this.setResolvedStoreId(t, r), r;
        }
        async listFiles(e) {
          return await this.callWithRefresh({
            cacheKey: no(e),
            mintAgentId: e.agentId,
            shareId: e.shareId,
            mintSourceKind: e.mintSourceKind,
            opName: "listFiles",
            signal: e.signal,
            op: (t, r) => this.transport.listFiles({
              relPath: e.relPath,
              shareId: e.shareId,
              storeId: r,
              token: t,
              signal: e.signal,
              tombstoneMode: e.tombstoneMode,
              tombstonesSinceMs: e.tombstonesSinceMs,
              ifVersionEqual: e.ifVersionEqual
            })
          });
        }
        async presignReads(e) {
          return await this.callWithRefresh({
            cacheKey: no(e),
            mintAgentId: e.agentId,
            shareId: e.shareId,
            mintSourceKind: e.mintSourceKind,
            opName: "presignReads",
            signal: e.signal,
            op: (t, r) => this.transport.presignReads({
              relPaths: e.relPaths,
              shareId: e.shareId,
              storeId: r,
              token: t,
              signal: e.signal
            })
          });
        }
        async presignWrites(e) {
          return await this.callWithRefresh({
            cacheKey: e.agentId,
            mintAgentId: e.agentId,
            mintSourceKind: e.mintSourceKind,
            opName: "presignWrites",
            signal: e.signal,
            op: (t, r) => this.transport.presignWrites({
              files: e.files,
              storeId: r,
              token: t,
              signal: e.signal
            })
          });
        }
        async deleteFiles(e) {
          const t = this.transport.deleteFiles?.bind(this.transport);
          if (void 0 === t) throw new Error("TokenCachingAgentStoreClient: transport does not support deleteFiles");
          return await this.callWithRefresh({
            cacheKey: e.agentId,
            mintAgentId: e.agentId,
            mintSourceKind: e.mintSourceKind,
            opName: "deleteFiles",
            signal: e.signal,
            op: (r, n) => t({
              files: e.files,
              storeId: n,
              token: r,
              signal: e.signal
            })
          });
        }
        versionProbeTarget(e) {
          const t = this.transport.rootListingPrefersCompleteFlatStore;
          if (void 0 === t) return;
          const r = no(e),
            n = this.tokens.get(r);
          if (void 0 === n || this.shouldRefreshToken(r, n)) return;
          const s = n.storeIds[0];
          return void 0 !== s && "" !== s ? {
            ...(void 0 !== e.shareId ? {
              shareId: e.shareId
            } : {
              storeId: s
            }),
            token: n.token,
            preferCompleteFlatStore: t.call(this.transport, {
              storeId: s,
              shareId: e.shareId
            })
          } : void 0;
        }
        invalidateListCache(e) {
          const t = this.tokens.get(no(e));
          if (void 0 === t) return;
          const r = t.storeIds[0];
          void 0 !== r && "" !== r && this.transport.invalidateListCache?.({
            storeId: r,
            shareId: e.shareId
          });
        }
        async callWithRefresh(e) {
          const t = await this.getValidToken({
              cacheKey: e.cacheKey,
              mintAgentId: e.mintAgentId,
              shareId: e.shareId,
              mintSourceKind: e.mintSourceKind,
              signal: e.signal
            }),
            r = ro(t);
          this.setResolvedStoreId(e, r), this.assertPinnedStoreId({
            cacheKey: e.cacheKey,
            storeId: r
          });
          try {
            return await e.op(t, r);
          } catch (t) {
            if (this.pinnedStoreIds.has(e.cacheKey) && ge(t) && this.notFoundRemintStoreIds.get(e.cacheKey) !== r) return await this.retryAfterStoreNotFound(e, r, t);
            if (!(t instanceof Error && so(t) || "object" == typeof t && null !== t && so(t))) throw t;
            this.metrics.tokenRefreshUnauthorized({
              agentId: e.mintAgentId,
              op: e.opName
            }), this.evictCachedToken(e.cacheKey), this.setResolvedStoreId(e, void 0);
            const n = await this.getValidToken({
                cacheKey: e.cacheKey,
                mintAgentId: e.mintAgentId,
                shareId: e.shareId,
                mintSourceKind: e.mintSourceKind,
                mintReason: "after_unauthorized",
                signal: e.signal
              }),
              s = ro(n);
            this.setResolvedStoreId(e, s), this.assertPinnedStoreId({
              cacheKey: e.cacheKey,
              storeId: s
            });
            try {
              return await e.op(n, s);
            } catch (t) {
              throw (t instanceof Error && so(t) || "object" == typeof t && null !== t && so(t)) && (this.evictCachedToken(e.cacheKey), this.setResolvedStoreId(e, void 0)), t;
            }
          }
        }
        async retryAfterStoreNotFound(e, t, r) {
          this.notFoundRemintStoreIds.set(e.cacheKey, t);
          const n = this.inFlightMints.get(e.cacheKey);
          if (void 0 !== n) try {
            await to(n, e.signal);
          } catch (t) {
            if (qe(t)) throw this.notFoundRemintStoreIds.delete(e.cacheKey), t;
          }
          this.evictCachedToken(e.cacheKey), this.setResolvedStoreId(e, void 0);
          const s = await this.getValidToken({
              cacheKey: e.cacheKey,
              mintAgentId: e.mintAgentId,
              shareId: e.shareId,
              mintSourceKind: e.mintSourceKind,
              mintReason: "after_not_found",
              signal: e.signal
            }),
            o = ro(s);
          if (this.setResolvedStoreId(e, o), o === t) throw r;
          return this.assertPinnedStoreId({
            cacheKey: e.cacheKey,
            storeId: o
          }), await e.op(s, o);
        }
        assertPinnedStoreId({
          cacheKey: e,
          storeId: t
        }) {
          const r = this.pinnedStoreIds.get(e);
          if (void 0 !== r && r !== t) throw new Gs({
            expectedStoreId: r,
            storeId: t
          });
        }
        setResolvedStoreId(e, t) {
          if (void 0 !== t) {
            const r = this.storeIdMoves.get(e.cacheKey);
            void 0 === r ? this.storeIdMoves.set(e.cacheKey, {
              last: t,
              moves: 0
            }) : r.last !== t && (r.last = t, r.moves++);
          }
          if (this.resolvedStoreIds.get(e.cacheKey) !== t) {
            void 0 === t ? this.resolvedStoreIds.delete(e.cacheKey) : this.resolvedStoreIds.set(e.cacheKey, t);
            try {
              this.onResolvedStoreIdChanged?.({
                agentId: e.mintAgentId,
                shareId: e.shareId,
                storeId: t
              });
            } catch {}
          }
        }
        async getValidToken(e) {
          const {
              cacheKey: t,
              mintAgentId: r,
              shareId: n,
              mintSourceKind: s,
              mintReason: o,
              signal: i
            } = e,
            a = this.tokens.get(t),
            c = this.stillValidTokenDespiteTerminalDenial(t, a);
          if (void 0 !== c) return c;
          if (void 0 !== a && !eo(o) && !this.shouldRefreshToken(t, a)) return a;
          const l = this.tryKeepThroughTransientNegativeCache({
            cacheKey: t,
            mintAgentId: r,
            existing: a,
            mintReason: o
          });
          if (void 0 !== l) return l;
          this.throwIfMintNegativeCached({
            cacheKey: t,
            mintAgentId: r,
            mintReason: o
          });
          let u = this.inFlightMints.get(t);
          if (void 0 === u) {
            const e = this.throwIfMintGateBlockedUnlessKept({
              cacheKey: t,
              mintAgentId: r,
              existing: a,
              mintReason: o
            });
            if (void 0 !== e) return e;
            const i = o ?? (void 0 === a ? "cold" : "near_expiry");
            u = this.mintWithRetries({
              cacheKey: t,
              mintAgentId: r,
              shareId: n,
              mintSourceKind: s,
              reason: i
            }).finally(() => {
              this.inFlightMints.delete(t);
            }), this.inFlightMints.set(t, u);
          }
          try {
            return await to(u, i);
          } catch (e) {
            if (qe(e)) throw e;
            if (De(e)) {
              const n = this.tryKeepExistingToken({
                cacheKey: t,
                mintAgentId: r,
                existing: a,
                mintReason: o,
                emitMetric: !0,
                error: e
              });
              if (void 0 !== n) return n;
            }
            const n = e instanceof ae ? e.cause : e,
              s = this.mintNegativeCache.get(t);
            if (("terminal" === s?.kind && this.now() < s.untilMs || pe(e)) && !we(n) && void 0 !== a && a.expiresAtMs > this.now() && this.tokens.get(t) === a) return a;
            throw e;
          }
        }
        setMintTiming(e) {
          let t = !1;
          if (void 0 !== e.refreshBufferMs) {
            const r = function ({
              value: e,
              name: t,
              context: r
            }) {
              if (!Number.isFinite(e) || e < 0) throw new RangeError(`${r} ${t} must be a finite non-negative number, got ${e}`);
              return e;
            }({
              value: e.refreshBufferMs,
              name: "refreshBufferMs",
              context: "TokenCachingAgentStoreClient"
            });
            r !== this.refreshBufferMs && (this.refreshBufferMs = r, t = !0);
          }
          if (void 0 !== e.tokenRefreshJitterRatio) {
            const r = Ys({
              value: e.tokenRefreshJitterRatio,
              name: "tokenRefreshJitterRatio",
              context: "TokenCachingAgentStoreClient"
            });
            r !== this.tokenRefreshJitterRatio && (this.tokenRefreshJitterRatio = r, t = !0);
          }
          if (t && this.rescheduleCachedTokenRefreshes(), void 0 !== e.minTokenSlackMs && (this.minTokenSlackMs = n({
            value: e.minTokenSlackMs,
            name: "minTokenSlackMs",
            context: "TokenCachingAgentStoreClient"
          })), void 0 !== e.mintRetryMaxAttempts) {
            if (!Number.isInteger(e.mintRetryMaxAttempts) || e.mintRetryMaxAttempts < 1) throw new RangeError(`TokenCachingAgentStoreClient mintRetryMaxAttempts must be a positive integer, got ${e.mintRetryMaxAttempts}`);
            this.mintRetryMaxAttempts = e.mintRetryMaxAttempts;
          }
          if (void 0 !== e.mintRetryBaseDelayMs && (this.mintRetryBaseDelayMs = n({
            value: e.mintRetryBaseDelayMs,
            name: "mintRetryBaseDelayMs",
            context: "TokenCachingAgentStoreClient"
          })), void 0 !== e.mintRetryMaxDelayMs && (this.mintRetryMaxDelayMs = n({
            value: e.mintRetryMaxDelayMs,
            name: "mintRetryMaxDelayMs",
            context: "TokenCachingAgentStoreClient"
          })), (void 0 !== e.mintRetryBaseDelayMs || void 0 !== e.mintRetryMaxDelayMs) && this.mintRetryBaseDelayMs > this.mintRetryMaxDelayMs) throw new RangeError(`TokenCachingAgentStoreClient mintRetryBaseDelayMs (${this.mintRetryBaseDelayMs}) must be <= mintRetryMaxDelayMs (${this.mintRetryMaxDelayMs})`);
        }
        rescheduleCachedTokenRefreshes() {
          for (const [e, t] of this.tokens) this.refreshAtMs.set(e, this.computeRefreshAtMs(t));
        }
        retuneTransientMintBackoffs() {
          for (const [e, t] of this.mintNegativeCache) {
            if ("transient" !== t.kind) continue;
            const r = this.createMintNegativeCacheBackoff("transient");
            r.restoreFailures(t.backoff.failures), this.mintNegativeCache.set(e, {
              ...t,
              backoff: r
            });
          }
        }
        shouldRefreshToken(e, t) {
          if (this.resolveMintRetryPolicyVersion() < 1) return t.expiresAtMs - this.now() <= this.refreshBufferMs;
          let r = this.refreshAtMs.get(e);
          return void 0 === r && (r = this.computeRefreshAtMs(t), this.refreshAtMs.set(e, r)), this.now() >= r;
        }
        canKeepExistingToken(e, t, r) {
          return this.resolveMintRetryPolicyVersion() >= 1 && !eo(t) && (void 0 === r || !we(r)) && e.expiresAtMs > this.now() + this.minTokenSlackMs;
        }
        throwIfMintGateBlockedUnlessKept(e) {
          if (this.resolveMintRetryPolicyVersion() < 1 || void 0 === this.mintGate) return;
          const t = this.mintGate.peek();
          if (t.allowed) return;
          const r = this.tryKeepExistingToken({
            ...e,
            emitMetric: !1
          });
          if (void 0 !== r) return r;
          throw this.metrics.tokenMintRetryDenied?.({
            agentId: e.mintAgentId,
            reason: "gate"
          }), t.error;
        }
        tryKeepExistingToken(e) {
          const {
            cacheKey: t,
            mintAgentId: r,
            existing: n,
            mintReason: s,
            emitMetric: o,
            error: i
          } = e;
          if (void 0 !== n && this.tokens.get(t) === n && this.canKeepExistingToken(n, s, i)) return this.deferRefreshAfterKeep(t, n), o && this.metrics.tokenRefreshFailedKeptExisting?.({
            agentId: r,
            remainingMs: n.expiresAtMs - this.now()
          }), n;
        }
        tryKeepThroughTransientNegativeCache(e) {
          const t = this.mintNegativeCache.get(e.cacheKey);
          if (!(void 0 === t || "transient" !== t.kind || this.now() >= t.untilMs)) return this.tryKeepExistingToken({
            ...e,
            emitMetric: !0
          });
        }
        computeRefreshAtMs(e) {
          const t = this.tokenRefreshJitterRatio,
            r = 1 - t + 2 * this.unitRandom() * t;
          return e.expiresAtMs - Math.floor(this.refreshBufferMs * r);
        }
        deferRefreshAfterKeep(e, t) {
          const r = this.now();
          this.refreshAtMs.set(e, Math.min(t.expiresAtMs - this.minTokenSlackMs, r + this.minTokenSlackMs));
        }
        evictCachedToken(e) {
          this.tokens.delete(e), this.refreshAtMs.delete(e);
        }
        throwIfMintNegativeCached(e) {
          const {
              cacheKey: t,
              mintAgentId: r
            } = e,
            n = this.mintNegativeCache.get(t);
          if (void 0 !== n) if ("terminal" !== n.kind || 0 !== this.terminalDenialCacheMs()) {
            if (!(this.now() >= n.untilMs || this.resolveMintRetryPolicyVersion() < 1 && "transient" === n.kind)) {
              if (!eo(e.mintReason) || "transient" !== n.kind) {
                if ("transient" === n.kind && this.resolveMintRetryPolicyVersion() >= 1 && void 0 !== this.mintGate) {
                  const e = this.mintGate.peek();
                  if (e.allowed && e.probe) return void this.mintNegativeCache.delete(t);
                }
                throw this.metrics.tokenMintNegativeCached?.({
                  agentId: r,
                  untilMs: n.untilMs,
                  reason: n.kind
                }), n.error;
              }
              this.mintNegativeCache.delete(t);
            }
          } else this.mintNegativeCache.delete(t);
        }
        async mintWithRetries(e) {
          const t = this.resolveMintRetryPolicyVersion();
          let r = t >= 1 ? this.mintRetryMaxAttempts : 1;
          const n = function (e) {
            if (void 0 !== e.shareId) return {
              kind: "share",
              shareId: e.shareId
            };
            if (void 0 !== e.sourceKind) return {
              kind: "source",
              sourceKind: e.sourceKind,
              sourceId: e.agentId
            };
            if (Mn.hG.test(e.agentId)) return {
              kind: "store",
              storeId: e.agentId
            };
            if ((0, Mn.PZ)(e.agentId)) return {
              kind: "source",
              sourceKind: "cloud",
              sourceId: e.agentId
            };
            if ((0, Mn.Ae)(e.agentId)) return {
              kind: "source",
              sourceKind: "local",
              sourceId: e.agentId
            };
            if (void 0 !== (0, Mn.Z6)(e.agentId)) return {
              kind: "source",
              sourceKind: "user",
              sourceId: e.agentId
            };
            if (void 0 !== (0, Mn.ZJ)(e.agentId)) return {
              kind: "source",
              sourceKind: "team",
              sourceId: e.agentId
            };
            throw new i("Agent store target is not a valid store or source id");
          }({
            agentId: e.mintAgentId,
            shareId: e.shareId,
            sourceKind: e.mintSourceKind
          });
          let s,
            o,
            a = 0,
            c = !1;
          const l = t >= 1 ? this.mintGate : void 0,
            u = l?.begin();
          if (void 0 !== u && !u.allowed) throw this.metrics.tokenMintRetryDenied?.({
            agentId: e.mintAgentId,
            reason: "gate"
          }), u.error;
          !0 === u?.probe && (r = 1);
          try {
            for (; a < r && (void 0 === u || u.allowed);) {
              a += 1, t >= 1 && this.mintRetryBudget.recordAttempt();
              try {
                const t = await this.transport.mintToken(n);
                return this.mintNegativeCache.delete(e.cacheKey), this.tokens.set(e.cacheKey, t), this.refreshAtMs.set(e.cacheKey, this.computeRefreshAtMs(t)), this.metrics.tokenMinted({
                  agentId: e.mintAgentId,
                  reason: e.reason
                }), c = !0, !0 === u?.allowed && l?.end({
                  ok: !0
                }, u), t;
              } catch (n) {
                s = n, o = Re(n)?.retryAfterMs;
                const i = this.classifyMintRetry({
                  error: n,
                  attempt: a,
                  maxAttempts: r,
                  policy: t,
                  retryAfterMs: o
                });
                if ("stop" === i.kind) {
                  void 0 !== i.denied && this.metrics.tokenMintRetryDenied?.({
                    agentId: e.mintAgentId,
                    reason: i.denied
                  });
                  break;
                }
                if (t >= 1 && !this.mintRetryBudget.tryConsumeRetry()) {
                  this.metrics.tokenMintRetryDenied?.({
                    agentId: e.mintAgentId,
                    reason: "budget"
                  });
                  break;
                }
                this.metrics.tokenMintRetried?.({
                  agentId: e.mintAgentId,
                  attempt: a,
                  delayMs: i.delayMs
                }), await this.sleep(i.delayMs);
              }
            }
          } finally {
            !0 !== u?.allowed || c || void 0 === s || l?.end({
              ok: !1,
              error: new ae({
                cause: s,
                attempts: a,
                retryAfterMs: o
              }),
              transient: De(s)
            }, u);
          }
          if (qe(s)) throw s;
          const d = t < 1 ? s : new ae({
            cause: s,
            attempts: a,
            retryAfterMs: o
          });
          throw this.recordMintFailure({
            cacheKey: e.cacheKey,
            agentId: e.mintAgentId,
            error: d
          }), d;
        }
        classifyMintRetry(e) {
          if (e.policy < 1) return {
            kind: "stop"
          };
          if (qe(e.error)) return {
            kind: "stop"
          };
          if (!De(e.error)) return {
            kind: "stop"
          };
          if (void 0 !== e.retryAfterMs && e.retryAfterMs > this.mintRetryMaxDelayMs) return {
            kind: "stop",
            denied: "retry_after"
          };
          if (e.attempt >= e.maxAttempts) return {
            kind: "stop",
            denied: "max_attempts"
          };
          return {
            kind: "retry",
            delayMs: void 0 !== e.retryAfterMs ? e.retryAfterMs : this.jitteredMintRetryDelayMs()
          };
        }
        unitRandom() {
          const e = this.random();
          return Number.isFinite(e) ? Math.max(0, Math.min(e, 1)) : 0;
        }
        jitteredMintRetryDelayMs() {
          const e = .8 + 2 * this.unitRandom() * .2;
          return Math.max(1, Math.min(this.mintRetryMaxDelayMs, Math.floor(this.mintRetryBaseDelayMs * e)));
        }
        honorHintOnBackoffCodes() {
          const e = this.mintHonorHintOnBackoffCodes;
          return "function" == typeof e ? e() : e;
        }
        terminalDenialCacheMs() {
          const e = this.mintTerminalDenialCacheMs,
            t = "function" == typeof e ? e() : e;
          return 0 === t ? 0 : "number" != typeof t || !Number.isFinite(t) || t < 0 ? zs : t;
        }
        mintDeniedUntilMs(e) {
          const t = this.now();
          let r;
          const n = (e, n) => {
            "terminal" !== n.kind && "stand_down" !== n.kind || "terminal" === n.kind && 0 === this.terminalDenialCacheMs() || n.untilMs > t && !this.hasUnexpiredToken(e) && (void 0 === r || n.untilMs > r) && (r = n.untilMs);
          };
          if (void 0 !== e) {
            const t = this.mintNegativeCache.get(e);
            return void 0 !== t && n(e, t), r;
          }
          for (const [e, t] of this.mintNegativeCache) n(e, t);
          return r;
        }
        hasUnexpiredToken(e) {
          const t = this.tokens.get(e);
          return void 0 !== t && t.expiresAtMs > this.now();
        }
        stillValidTokenDespiteTerminalDenial(e, t) {
          if (void 0 === t || t.expiresAtMs <= this.now()) return;
          const r = this.mintNegativeCache.get(e);
          return void 0 === r || "terminal" !== r.kind || this.now() >= r.untilMs || 0 === this.terminalDenialCacheMs() ? void 0 : t;
        }
        recordMintFailure(e) {
          const {
              cacheKey: t,
              agentId: r,
              error: n
            } = e,
            s = n instanceof ae ? n.cause : n,
            o = we(s),
            i = this.terminalDenialCacheMs();
          if (pe(s) && i > 0) {
            const e = Te(s),
              a = void 0 === e ? i : Xs(e);
            o && this.evictCachedToken(t);
            const c = this.now() + a;
            return this.mintNegativeCache.set(t, {
              error: n,
              untilMs: c,
              backoff: this.createMintNegativeCacheBackoff("terminal"),
              kind: "terminal"
            }), this.metrics.tokenMintFailureCached?.({
              agentId: r,
              kind: "terminal"
            }), this.safeNotifyMintDenied({
              agentId: r,
              error: n,
              untilMs: c,
              kind: "terminal"
            }), void (o && this.safeNotifySyncDisabledMint({
              agentId: r,
              message: s instanceof Error ? s.message : String(s),
              retryAfterMs: Ae(s)
            }));
          }
          if (o) {
            this.evictCachedToken(t);
            const e = this.mintNegativeCache.get(t),
              o = "stand_down" === e?.kind ? e.backoff : this.createMintNegativeCacheBackoff("stand_down");
            return this.mintNegativeCache.set(t, {
              error: n,
              untilMs: Ws,
              backoff: o,
              kind: "stand_down"
            }), this.metrics.tokenMintFailureCached?.({
              agentId: r,
              kind: "stand_down"
            }), this.safeNotifyMintDenied({
              agentId: r,
              error: n,
              untilMs: Ws,
              kind: "stand_down"
            }), void this.safeNotifySyncDisabledMint({
              agentId: r,
              message: s instanceof Error ? s.message : String(s),
              retryAfterMs: Ae(s)
            });
          }
          if (this.honorHintOnBackoffCodes() && i > 0) {
            const e = Te(s);
            if (void 0 !== e) {
              const s = Xs(e),
                o = this.now() + s;
              return this.mintNegativeCache.set(t, {
                error: n,
                untilMs: o,
                backoff: this.createMintNegativeCacheBackoff("terminal"),
                kind: "terminal"
              }), this.metrics.tokenMintFailureCached?.({
                agentId: r,
                kind: "terminal",
                hinted: !0
              }), void this.safeNotifyMintDenied({
                agentId: r,
                error: n,
                untilMs: o,
                kind: "terminal"
              });
            }
          }
          de(s) ? this.writeMintNegativeCache({
            cacheKey: t,
            agentId: r,
            error: n,
            kind: "backoff"
          }) : this.resolveMintRetryPolicyVersion() >= 1 && De(s) && this.writeMintNegativeCache({
            cacheKey: t,
            agentId: r,
            error: n,
            kind: "transient",
            retryAfterMs: n instanceof ae ? n.retryAfterMs : Re(s)?.retryAfterMs
          });
        }
        writeMintNegativeCache(e) {
          const t = this.mintNegativeCache.get(e.cacheKey),
            r = t?.kind === e.kind ? t.backoff : this.createMintNegativeCacheBackoff(e.kind),
            n = r.recordFailure(),
            s = e.retryAfterMs,
            o = void 0 !== s ? Math.max(n, this.jitteredRetryAfterMs(s)) : n;
          this.mintNegativeCache.set(e.cacheKey, {
            error: e.error,
            untilMs: this.now() + o,
            backoff: r,
            kind: e.kind
          }), this.metrics.tokenMintFailureCached?.({
            agentId: e.agentId,
            kind: e.kind
          });
        }
        createMintNegativeCacheBackoff(e) {
          const t = "transient" === e;
          return new s({
            baseDelayMs: t ? this.resolveTransientNegativeCacheBaseMs() : this.mintNegativeCacheBaseMs,
            maxDelayMs: t ? this.resolveTransientNegativeCacheMaxMs() : this.mintNegativeCacheMaxMs,
            jitter: .2,
            random: this.random
          });
        }
        jitteredRetryAfterMs(e) {
          const t = .8 + 2 * this.unitRandom() * .2;
          return Math.max(e, Math.floor(e * t));
        }
        safeNotifySyncDisabledMint(e) {
          this.safeNotifyCallback(this.onSyncDisabledMint, e);
        }
        safeNotifyMintDenied(e) {
          this.safeNotifyCallback(this.onMintDenied, e);
        }
        safeNotifyCallback(e, t) {
          if (void 0 === e) return;
          let r;
          try {
            r = e(t);
          } catch {
            return;
          }
          null != r && "function" == typeof r.then && r.then(() => {}, () => {});
        }
      }
      function Vs(e) {
        if ("function" == typeof e.value) return e.value;
        const t = n({
          value: e.value ?? e.fallback,
          name: e.name,
          context: "TokenCachingAgentStoreClient"
        });
        return () => t;
      }
      function Ys(e) {
        const {
          value: t,
          name: r,
          context: n
        } = e;
        if (!Number.isFinite(t) || t < 0 || t > 1) throw new RangeError(`${n} ${r} must be a finite number in [0, 1], got ${t}`);
        return t;
      }
      function Qs(e) {
        return e <= 0 ? Promise.resolve() : new Promise(t => {
          setTimeout(t, e);
        });
      }
      function Xs(e) {
        return Math.min(Math.max(Math.floor(e), 6e4), 864e5);
      }
      function Zs(e) {
        const t = e.reason;
        return t instanceof Error ? t : new DOMException("The operation was aborted", "AbortError");
      }
      function eo(e) {
        return "after_unauthorized" === e || "after_not_found" === e;
      }
      async function to(e, t) {
        if (void 0 === t) return await e;
        if (t.aborted) throw Zs(t);
        return await new Promise((r, n) => {
          const s = () => {
              o(), n(Zs(t));
            },
            o = () => {
              t.removeEventListener("abort", s);
            };
          t.addEventListener("abort", s, {
            once: !0
          }), e.then(e => {
            o(), r(e);
          }, e => {
            o(), n(e);
          });
        });
      }
      function ro(e) {
        const t = e.storeIds[0];
        if (void 0 === t || "" === t) throw new i("Agent store token did not include a scoped store id");
        return t;
      }
      function no(e) {
        return e.shareId ?? e.agentId;
      }
      function so(e) {
        if (e instanceof ae && e.cause instanceof Error) return so(e.cause);
        if (e instanceof i) return !0;
        const t = "status" in e ? e.status : void 0;
        if (401 === t || 403 === t) return !0;
        const r = "code" in e ? e.code : void 0;
        return 7 === r || 16 === r || "PermissionDenied" === r || "Unauthenticated" === r || "PERMISSION_DENIED" === r || "UNAUTHENTICATED" === r;
      }