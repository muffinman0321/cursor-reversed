class Nn {
      constructor(e, t = {}) {
        if (this.transport = e, this.tokens = new Map(), this.refreshAtMs = new Map(), this.resolvedStoreIds = new Map(), this.storeIdMoves = new Map(), this.pinnedStoreIds = new Map(), this.notFoundRemintStoreIds = new Map(), this.inFlightMints = new Map(), this.mintNegativeCache = new Map(), this.metrics = t.metrics ?? Fn, this.now = t.now ?? Date.now, this.refreshBufferMs = t.refreshBufferMs ?? 6e4, this.tokenRefreshJitterRatio = On({
          value: t.tokenRefreshJitterRatio ?? .5,
          name: "tokenRefreshJitterRatio",
          context: "TokenCachingAgentStoreClient"
        }), this.minTokenSlackMs = s({
          value: t.minTokenSlackMs ?? 5e3,
          name: "minTokenSlackMs",
          context: "TokenCachingAgentStoreClient"
        }), this.mintNegativeCacheBaseMs = t.mintNegativeCacheBaseMs ?? 3e4, this.mintNegativeCacheMaxMs = t.mintNegativeCacheMaxMs ?? 9e5, this.mintTerminalDenialCacheMs = t.mintTerminalDenialCacheMs ?? Tn, this.mintHonorHintOnBackoffCodes = t.mintHonorHintOnBackoffCodes ?? !0, this.resolveTransientNegativeCacheBaseMs = Ln({
          value: t.mintTransientNegativeCacheBaseMs,
          fallback: 5e3,
          name: "mintTransientNegativeCacheBaseMs"
        }), this.resolveTransientNegativeCacheMaxMs = Ln({
          value: t.mintTransientNegativeCacheMaxMs,
          fallback: 12e4,
          name: "mintTransientNegativeCacheMaxMs"
        }), this.resolveMintRetryPolicyVersion = function (e) {
          if ("function" == typeof e) return e;
          const t = e ?? 1;
          return () => t;
        }(t.mintRetryPolicyVersion), this.mintRetryMaxAttempts = t.mintRetryMaxAttempts ?? 2, !Number.isInteger(this.mintRetryMaxAttempts) || this.mintRetryMaxAttempts < 1) throw new RangeError(`TokenCachingAgentStoreClient mintRetryMaxAttempts must be a positive integer, got ${this.mintRetryMaxAttempts}`);
        if (this.mintRetryBaseDelayMs = s({
          value: t.mintRetryBaseDelayMs ?? 250,
          name: "mintRetryBaseDelayMs",
          context: "TokenCachingAgentStoreClient"
        }), this.mintRetryMaxDelayMs = s({
          value: t.mintRetryMaxDelayMs ?? 2e3,
          name: "mintRetryMaxDelayMs",
          context: "TokenCachingAgentStoreClient"
        }), this.mintRetryBaseDelayMs > this.mintRetryMaxDelayMs) throw new RangeError(`TokenCachingAgentStoreClient mintRetryBaseDelayMs (${this.mintRetryBaseDelayMs}) must be <= mintRetryMaxDelayMs (${this.mintRetryMaxDelayMs})`);
        this.sleep = t.sleep ?? Bn, this.random = t.random ?? Math.random, this.mintRetryBudget = t.mintRetryBudget ?? new As({
          now: this.now
        }), this.mintGate = t.mintGate, this.onResolvedStoreIdChanged = t.onResolvedStoreIdChanged, this.onSyncDisabledMint = t.onSyncDisabledMint, this.onMintDenied = t.onMintDenied;
        const i = e.completeMultipartWrites;
        void 0 !== i && (this.completeMultipartWrites = t => this.callWithRefresh({
          cacheKey: t.agentId,
          mintAgentId: t.agentId,
          mintSourceKind: t.mintSourceKind,
          opName: "completeMultipartWrites",
          op: (s, n) => i.call(e, {
            completions: t.completions,
            storeId: n,
            token: s,
            signal: t.signal
          })
        }));
        const n = e.abortMultipartWrites;
        void 0 !== n && (this.abortMultipartWrites = t => this.callWithRefresh({
          cacheKey: t.agentId,
          mintAgentId: t.agentId,
          mintSourceKind: t.mintSourceKind,
          opName: "abortMultipartWrites",
          op: (i, s) => n.call(e, {
            uploads: t.uploads,
            storeId: s,
            token: i,
            signal: t.signal
          })
        }));
        const r = e.rmdir;
        void 0 !== r && (this.rmdir = t => this.callWithRefresh({
          cacheKey: t.agentId,
          mintAgentId: t.agentId,
          mintSourceKind: t.mintSourceKind,
          opName: "rmdir",
          signal: t.signal,
          op: (i, s) => r.call(e, {
            relPath: t.relPath,
            storeId: s,
            token: i,
            signal: t.signal
          })
        }));
      }
      getResolvedStoreId(e) {
        return this.resolvedStoreIds.get(Kn(e));
      }
      countStoreIdMoves(e) {
        return this.storeIdMoves.get(Kn(e))?.moves ?? 0;
      }
      pinStoreId(e, t) {
        void 0 === t ? this.pinnedStoreIds.delete(Kn(e)) : this.pinnedStoreIds.set(Kn(e), t);
      }
      async resolveStoreId(e) {
        const t = {
            cacheKey: Kn(e),
            mintAgentId: e.agentId,
            shareId: e.shareId
          },
          i = qn(await this.getValidToken({
            ...t,
            mintSourceKind: e.mintSourceKind,
            signal: e.signal
          }));
        return this.setResolvedStoreId(t, i), i;
      }
      async listFiles(e) {
        return await this.callWithRefresh({
          cacheKey: Kn(e),
          mintAgentId: e.agentId,
          shareId: e.shareId,
          mintSourceKind: e.mintSourceKind,
          opName: "listFiles",
          signal: e.signal,
          op: (t, i) => this.transport.listFiles({
            relPath: e.relPath,
            shareId: e.shareId,
            storeId: i,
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
          cacheKey: Kn(e),
          mintAgentId: e.agentId,
          shareId: e.shareId,
          mintSourceKind: e.mintSourceKind,
          opName: "presignReads",
          signal: e.signal,
          op: (t, i) => this.transport.presignReads({
            relPaths: e.relPaths,
            shareId: e.shareId,
            storeId: i,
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
          op: (t, i) => this.transport.presignWrites({
            files: e.files,
            storeId: i,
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
          op: (i, s) => t({
            files: e.files,
            storeId: s,
            token: i,
            signal: e.signal
          })
        });
      }
      versionProbeTarget(e) {
        const t = this.transport.rootListingPrefersCompleteFlatStore;
        if (void 0 === t) return;
        const i = Kn(e),
          s = this.tokens.get(i);
        if (void 0 === s || this.shouldRefreshToken(i, s)) return;
        const n = s.storeIds[0];
        return void 0 !== n && "" !== n ? {
          ...(void 0 !== e.shareId ? {
            shareId: e.shareId
          } : {
            storeId: n
          }),
          token: s.token,
          preferCompleteFlatStore: t.call(this.transport, {
            storeId: n,
            shareId: e.shareId
          })
        } : void 0;
      }
      invalidateListCache(e) {
        const t = this.tokens.get(Kn(e));
        if (void 0 === t) return;
        const i = t.storeIds[0];
        void 0 !== i && "" !== i && this.transport.invalidateListCache?.({
          storeId: i,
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
          i = qn(t);
        this.setResolvedStoreId(e, i), this.assertPinnedStoreId({
          cacheKey: e.cacheKey,
          storeId: i
        });
        try {
          return await e.op(t, i);
        } catch (t) {
          if (this.pinnedStoreIds.has(e.cacheKey) && oe(t) && this.notFoundRemintStoreIds.get(e.cacheKey) !== i) return await this.retryAfterStoreNotFound(e, i, t);
          if (!(t instanceof Error && jn(t) || "object" == typeof t && null !== t && jn(t))) throw t;
          this.metrics.tokenRefreshUnauthorized({
            agentId: e.mintAgentId,
            op: e.opName
          }), this.evictCachedToken(e.cacheKey), this.setResolvedStoreId(e, void 0);
          const s = await this.getValidToken({
              cacheKey: e.cacheKey,
              mintAgentId: e.mintAgentId,
              shareId: e.shareId,
              mintSourceKind: e.mintSourceKind,
              mintReason: "after_unauthorized",
              signal: e.signal
            }),
            n = qn(s);
          this.setResolvedStoreId(e, n), this.assertPinnedStoreId({
            cacheKey: e.cacheKey,
            storeId: n
          });
          try {
            return await e.op(s, n);
          } catch (t) {
            throw (t instanceof Error && jn(t) || "object" == typeof t && null !== t && jn(t)) && (this.evictCachedToken(e.cacheKey), this.setResolvedStoreId(e, void 0)), t;
          }
        }
      }
      async retryAfterStoreNotFound(e, t, i) {
        this.notFoundRemintStoreIds.set(e.cacheKey, t);
        const s = this.inFlightMints.get(e.cacheKey);
        if (void 0 !== s) try {
          await zn(s, e.signal);
        } catch (t) {
          if (_e(t)) throw this.notFoundRemintStoreIds.delete(e.cacheKey), t;
        }
        this.evictCachedToken(e.cacheKey), this.setResolvedStoreId(e, void 0);
        const n = await this.getValidToken({
            cacheKey: e.cacheKey,
            mintAgentId: e.mintAgentId,
            shareId: e.shareId,
            mintSourceKind: e.mintSourceKind,
            mintReason: "after_not_found",
            signal: e.signal
          }),
          r = qn(n);
        if (this.setResolvedStoreId(e, r), r === t) throw i;
        return this.assertPinnedStoreId({
          cacheKey: e.cacheKey,
          storeId: r
        }), await e.op(n, r);
      }
      assertPinnedStoreId({
        cacheKey: e,
        storeId: t
      }) {
        const i = this.pinnedStoreIds.get(e);
        if (void 0 !== i && i !== t) throw new An({
          expectedStoreId: i,
          storeId: t
        });
      }
      setResolvedStoreId(e, t) {
        if (void 0 !== t) {
          const i = this.storeIdMoves.get(e.cacheKey);
          void 0 === i ? this.storeIdMoves.set(e.cacheKey, {
            last: t,
            moves: 0
          }) : i.last !== t && (i.last = t, i.moves++);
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
            mintAgentId: i,
            shareId: s,
            mintSourceKind: n,
            mintReason: r,
            signal: o
          } = e,
          a = this.tokens.get(t),
          d = this.stillValidTokenDespiteTerminalDenial(t, a);
        if (void 0 !== d) return d;
        if (void 0 !== a && !Wn(r) && !this.shouldRefreshToken(t, a)) return a;
        const l = this.tryKeepThroughTransientNegativeCache({
          cacheKey: t,
          mintAgentId: i,
          existing: a,
          mintReason: r
        });
        if (void 0 !== l) return l;
        this.throwIfMintNegativeCached({
          cacheKey: t,
          mintAgentId: i,
          mintReason: r
        });
        let c = this.inFlightMints.get(t);
        if (void 0 === c) {
          const e = this.throwIfMintGateBlockedUnlessKept({
            cacheKey: t,
            mintAgentId: i,
            existing: a,
            mintReason: r
          });
          if (void 0 !== e) return e;
          const o = r ?? (void 0 === a ? "cold" : "near_expiry");
          c = this.mintWithRetries({
            cacheKey: t,
            mintAgentId: i,
            shareId: s,
            mintSourceKind: n,
            reason: o
          }).finally(() => {
            this.inFlightMints.delete(t);
          }), this.inFlightMints.set(t, c);
        }
        try {
          return await zn(c, o);
        } catch (e) {
          if (_e(e)) throw e;
          if (Ie(e)) {
            const s = this.tryKeepExistingToken({
              cacheKey: t,
              mintAgentId: i,
              existing: a,
              mintReason: r,
              emitMetric: !0,
              error: e
            });
            if (void 0 !== s) return s;
          }
          const s = e instanceof X ? e.cause : e,
            n = this.mintNegativeCache.get(t);
          if (("terminal" === n?.kind && this.now() < n.untilMs || ie(e)) && !de(s) && void 0 !== a && a.expiresAtMs > this.now() && this.tokens.get(t) === a) return a;
          throw e;
        }
      }
      setMintTiming(e) {
        let t = !1;
        if (void 0 !== e.refreshBufferMs) {
          const i = function ({
            value: e,
            name: t,
            context: i
          }) {
            if (!Number.isFinite(e) || e < 0) throw new RangeError(`${i} ${t} must be a finite non-negative number, got ${e}`);
            return e;
          }({
            value: e.refreshBufferMs,
            name: "refreshBufferMs",
            context: "TokenCachingAgentStoreClient"
          });
          i !== this.refreshBufferMs && (this.refreshBufferMs = i, t = !0);
        }
        if (void 0 !== e.tokenRefreshJitterRatio) {
          const i = On({
            value: e.tokenRefreshJitterRatio,
            name: "tokenRefreshJitterRatio",
            context: "TokenCachingAgentStoreClient"
          });
          i !== this.tokenRefreshJitterRatio && (this.tokenRefreshJitterRatio = i, t = !0);
        }
        if (t && this.rescheduleCachedTokenRefreshes(), void 0 !== e.minTokenSlackMs && (this.minTokenSlackMs = s({
          value: e.minTokenSlackMs,
          name: "minTokenSlackMs",
          context: "TokenCachingAgentStoreClient"
        })), void 0 !== e.mintRetryMaxAttempts) {
          if (!Number.isInteger(e.mintRetryMaxAttempts) || e.mintRetryMaxAttempts < 1) throw new RangeError(`TokenCachingAgentStoreClient mintRetryMaxAttempts must be a positive integer, got ${e.mintRetryMaxAttempts}`);
          this.mintRetryMaxAttempts = e.mintRetryMaxAttempts;
        }
        if (void 0 !== e.mintRetryBaseDelayMs && (this.mintRetryBaseDelayMs = s({
          value: e.mintRetryBaseDelayMs,
          name: "mintRetryBaseDelayMs",
          context: "TokenCachingAgentStoreClient"
        })), void 0 !== e.mintRetryMaxDelayMs && (this.mintRetryMaxDelayMs = s({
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
          const i = this.createMintNegativeCacheBackoff("transient");
          i.restoreFailures(t.backoff.failures), this.mintNegativeCache.set(e, {
            ...t,
            backoff: i
          });
        }
      }
      shouldRefreshToken(e, t) {
        if (this.resolveMintRetryPolicyVersion() < 1) return t.expiresAtMs - this.now() <= this.refreshBufferMs;
        let i = this.refreshAtMs.get(e);
        return void 0 === i && (i = this.computeRefreshAtMs(t), this.refreshAtMs.set(e, i)), this.now() >= i;
      }
      canKeepExistingToken(e, t, i) {
        return this.resolveMintRetryPolicyVersion() >= 1 && !Wn(t) && (void 0 === i || !de(i)) && e.expiresAtMs > this.now() + this.minTokenSlackMs;
      }
      throwIfMintGateBlockedUnlessKept(e) {
        if (this.resolveMintRetryPolicyVersion() < 1 || void 0 === this.mintGate) return;
        const t = this.mintGate.peek();
        if (t.allowed) return;
        const i = this.tryKeepExistingToken({
          ...e,
          emitMetric: !1
        });
        if (void 0 !== i) return i;
        throw this.metrics.tokenMintRetryDenied?.({
          agentId: e.mintAgentId,
          reason: "gate"
        }), t.error;
      }
      tryKeepExistingToken(e) {
        const {
          cacheKey: t,
          mintAgentId: i,
          existing: s,
          mintReason: n,
          emitMetric: r,
          error: o
        } = e;
        if (void 0 !== s && this.tokens.get(t) === s && this.canKeepExistingToken(s, n, o)) return this.deferRefreshAfterKeep(t, s), r && this.metrics.tokenRefreshFailedKeptExisting?.({
          agentId: i,
          remainingMs: s.expiresAtMs - this.now()
        }), s;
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
          i = 1 - t + 2 * this.unitRandom() * t;
        return e.expiresAtMs - Math.floor(this.refreshBufferMs * i);
      }
      deferRefreshAfterKeep(e, t) {
        const i = this.now();
        this.refreshAtMs.set(e, Math.min(t.expiresAtMs - this.minTokenSlackMs, i + this.minTokenSlackMs));
      }
      evictCachedToken(e) {
        this.tokens.delete(e), this.refreshAtMs.delete(e);
      }
      throwIfMintNegativeCached(e) {
        const {
            cacheKey: t,
            mintAgentId: i
          } = e,
          s = this.mintNegativeCache.get(t);
        if (void 0 !== s) if ("terminal" !== s.kind || 0 !== this.terminalDenialCacheMs()) {
          if (!(this.now() >= s.untilMs || this.resolveMintRetryPolicyVersion() < 1 && "transient" === s.kind)) {
            if (!Wn(e.mintReason) || "transient" !== s.kind) {
              if ("transient" === s.kind && this.resolveMintRetryPolicyVersion() >= 1 && void 0 !== this.mintGate) {
                const e = this.mintGate.peek();
                if (e.allowed && e.probe) return void this.mintNegativeCache.delete(t);
              }
              throw this.metrics.tokenMintNegativeCached?.({
                agentId: i,
                untilMs: s.untilMs,
                reason: s.kind
              }), s.error;
            }
            this.mintNegativeCache.delete(t);
          }
        } else this.mintNegativeCache.delete(t);
      }
      async mintWithRetries(e) {
        const t = this.resolveMintRetryPolicyVersion();
        let i = t >= 1 ? this.mintRetryMaxAttempts : 1;
        const s = function (e) {
          if (void 0 !== e.shareId) return {
            kind: "share",
            shareId: e.shareId
          };
          if (void 0 !== e.sourceKind) return {
            kind: "source",
            sourceKind: e.sourceKind,
            sourceId: e.agentId
          };
          if (ws.hG.test(e.agentId)) return {
            kind: "store",
            storeId: e.agentId
          };
          if ((0, ws.PZ)(e.agentId)) return {
            kind: "source",
            sourceKind: "cloud",
            sourceId: e.agentId
          };
          if ((0, ws.Ae)(e.agentId)) return {
            kind: "source",
            sourceKind: "local",
            sourceId: e.agentId
          };
          if (void 0 !== (0, ws.Z6)(e.agentId)) return {
            kind: "source",
            sourceKind: "user",
            sourceId: e.agentId
          };
          if (void 0 !== (0, ws.ZJ)(e.agentId)) return {
            kind: "source",
            sourceKind: "team",
            sourceId: e.agentId
          };
          throw new o("Agent store target is not a valid store or source id");
        }({
          agentId: e.mintAgentId,
          shareId: e.shareId,
          sourceKind: e.mintSourceKind
        });
        let n,
          r,
          a = 0,
          d = !1;
        const l = t >= 1 ? this.mintGate : void 0,
          c = l?.begin();
        if (void 0 !== c && !c.allowed) throw this.metrics.tokenMintRetryDenied?.({
          agentId: e.mintAgentId,
          reason: "gate"
        }), c.error;
        !0 === c?.probe && (i = 1);
        try {
          for (; a < i && (void 0 === c || c.allowed);) {
            a += 1, t >= 1 && this.mintRetryBudget.recordAttempt();
            try {
              const t = await this.transport.mintToken(s);
              return this.mintNegativeCache.delete(e.cacheKey), this.tokens.set(e.cacheKey, t), this.refreshAtMs.set(e.cacheKey, this.computeRefreshAtMs(t)), this.metrics.tokenMinted({
                agentId: e.mintAgentId,
                reason: e.reason
              }), d = !0, !0 === c?.allowed && l?.end({
                ok: !0
              }, c), t;
            } catch (s) {
              n = s, r = we(s)?.retryAfterMs;
              const o = this.classifyMintRetry({
                error: s,
                attempt: a,
                maxAttempts: i,
                policy: t,
                retryAfterMs: r
              });
              if ("stop" === o.kind) {
                void 0 !== o.denied && this.metrics.tokenMintRetryDenied?.({
                  agentId: e.mintAgentId,
                  reason: o.denied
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
                delayMs: o.delayMs
              }), await this.sleep(o.delayMs);
            }
          }
        } finally {
          !0 !== c?.allowed || d || void 0 === n || l?.end({
            ok: !1,
            error: new X({
              cause: n,
              attempts: a,
              retryAfterMs: r
            }),
            transient: Ie(n)
          }, c);
        }
        if (_e(n)) throw n;
        const h = t < 1 ? n : new X({
          cause: n,
          attempts: a,
          retryAfterMs: r
        });
        throw this.recordMintFailure({
          cacheKey: e.cacheKey,
          agentId: e.mintAgentId,
          error: h
        }), h;
      }
      classifyMintRetry(e) {
        if (e.policy < 1) return {
          kind: "stop"
        };
        if (_e(e.error)) return {
          kind: "stop"
        };
        if (!Ie(e.error)) return {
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
        return 0 === t ? 0 : "number" != typeof t || !Number.isFinite(t) || t < 0 ? Tn : t;
      }
      mintDeniedUntilMs(e) {
        const t = this.now();
        let i;
        const s = (e, s) => {
          "terminal" !== s.kind && "stand_down" !== s.kind || "terminal" === s.kind && 0 === this.terminalDenialCacheMs() || s.untilMs > t && !this.hasUnexpiredToken(e) && (void 0 === i || s.untilMs > i) && (i = s.untilMs);
        };
        if (void 0 !== e) {
          const t = this.mintNegativeCache.get(e);
          return void 0 !== t && s(e, t), i;
        }
        for (const [e, t] of this.mintNegativeCache) s(e, t);
        return i;
      }
      hasUnexpiredToken(e) {
        const t = this.tokens.get(e);
        return void 0 !== t && t.expiresAtMs > this.now();
      }
      stillValidTokenDespiteTerminalDenial(e, t) {
        if (void 0 === t || t.expiresAtMs <= this.now()) return;
        const i = this.mintNegativeCache.get(e);
        return void 0 === i || "terminal" !== i.kind || this.now() >= i.untilMs || 0 === this.terminalDenialCacheMs() ? void 0 : t;
      }
      recordMintFailure(e) {
        const {
            cacheKey: t,
            agentId: i,
            error: s
          } = e,
          n = s instanceof X ? s.cause : s,
          r = de(n),
          o = this.terminalDenialCacheMs();
        if (ie(n) && o > 0) {
          const e = ye(n),
            a = void 0 === e ? o : $n(e);
          r && this.evictCachedToken(t);
          const d = this.now() + a;
          return this.mintNegativeCache.set(t, {
            error: s,
            untilMs: d,
            backoff: this.createMintNegativeCacheBackoff("terminal"),
            kind: "terminal"
          }), this.metrics.tokenMintFailureCached?.({
            agentId: i,
            kind: "terminal"
          }), this.safeNotifyMintDenied({
            agentId: i,
            error: s,
            untilMs: d,
            kind: "terminal"
          }), void (r && this.safeNotifySyncDisabledMint({
            agentId: i,
            message: n instanceof Error ? n.message : String(n),
            retryAfterMs: Se(n)
          }));
        }
        if (r) {
          this.evictCachedToken(t);
          const e = this.mintNegativeCache.get(t),
            r = "stand_down" === e?.kind ? e.backoff : this.createMintNegativeCacheBackoff("stand_down");
          return this.mintNegativeCache.set(t, {
            error: s,
            untilMs: Dn,
            backoff: r,
            kind: "stand_down"
          }), this.metrics.tokenMintFailureCached?.({
            agentId: i,
            kind: "stand_down"
          }), this.safeNotifyMintDenied({
            agentId: i,
            error: s,
            untilMs: Dn,
            kind: "stand_down"
          }), void this.safeNotifySyncDisabledMint({
            agentId: i,
            message: n instanceof Error ? n.message : String(n),
            retryAfterMs: Se(n)
          });
        }
        if (this.honorHintOnBackoffCodes() && o > 0) {
          const e = ye(n);
          if (void 0 !== e) {
            const n = $n(e),
              r = this.now() + n;
            return this.mintNegativeCache.set(t, {
              error: s,
              untilMs: r,
              backoff: this.createMintNegativeCacheBackoff("terminal"),
              kind: "terminal"
            }), this.metrics.tokenMintFailureCached?.({
              agentId: i,
              kind: "terminal",
              hinted: !0
            }), void this.safeNotifyMintDenied({
              agentId: i,
              error: s,
              untilMs: r,
              kind: "terminal"
            });
          }
        }
        te(n) ? this.writeMintNegativeCache({
          cacheKey: t,
          agentId: i,
          error: s,
          kind: "backoff"
        }) : this.resolveMintRetryPolicyVersion() >= 1 && Ie(n) && this.writeMintNegativeCache({
          cacheKey: t,
          agentId: i,
          error: s,
          kind: "transient",
          retryAfterMs: s instanceof X ? s.retryAfterMs : we(n)?.retryAfterMs
        });
      }
      writeMintNegativeCache(e) {
        const t = this.mintNegativeCache.get(e.cacheKey),
          i = t?.kind === e.kind ? t.backoff : this.createMintNegativeCacheBackoff(e.kind),
          s = i.recordFailure(),
          n = e.retryAfterMs,
          r = void 0 !== n ? Math.max(s, this.jitteredRetryAfterMs(n)) : s;
        this.mintNegativeCache.set(e.cacheKey, {
          error: e.error,
          untilMs: this.now() + r,
          backoff: i,
          kind: e.kind
        }), this.metrics.tokenMintFailureCached?.({
          agentId: e.agentId,
          kind: e.kind
        });
      }
      createMintNegativeCacheBackoff(e) {
        const t = "transient" === e;
        return new n({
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
        let i;
        try {
          i = e(t);
        } catch {
          return;
        }
        null != i && "function" == typeof i.then && i.then(() => {}, () => {});
      }
    }
    function Ln(e) {
      if ("function" == typeof e.value) return e.value;
      const t = s({
        value: e.value ?? e.fallback,
        name: e.name,
        context: "TokenCachingAgentStoreClient"
      });
      return () => t;
    }
    function On(e) {
      const {
        value: t,
        name: i,
        context: s
      } = e;
      if (!Number.isFinite(t) || t < 0 || t > 1) throw new RangeError(`${s} ${i} must be a finite number in [0, 1], got ${t}`);
      return t;
    }
    function Bn(e) {
      return e <= 0 ? Promise.resolve() : new Promise(t => {
        setTimeout(t, e);
      });
    }
    function $n(e) {
      return Math.min(Math.max(Math.floor(e), 6e4), 864e5);
    }
    function Un(e) {
      const t = e.reason;
      return t instanceof Error ? t : new DOMException("The operation was aborted", "AbortError");
    }
    function Wn(e) {
      return "after_unauthorized" === e || "after_not_found" === e;
    }
    async function zn(e, t) {
      if (void 0 === t) return await e;
      if (t.aborted) throw Un(t);
      return await new Promise((i, s) => {
        const n = () => {
            r(), s(Un(t));
          },
          r = () => {
            t.removeEventListener("abort", n);
          };
        t.addEventListener("abort", n, {
          once: !0
        }), e.then(e => {
          r(), i(e);
        }, e => {
          r(), s(e);
        });
      });
    }
    function qn(e) {
      const t = e.storeIds[0];
      if (void 0 === t || "" === t) throw new o("Agent store token did not include a scoped store id");
      return t;
    }
    function Kn(e) {
      return e.shareId ?? e.agentId;
    }
    function jn(e) {
      if (e instanceof X && e.cause instanceof Error) return jn(e.cause);
      if (e instanceof o) return !0;
      const t = "status" in e ? e.status : void 0;
      if (401 === t || 403 === t) return !0;
      const i = "code" in e ? e.code : void 0;
      return 7 === i || 16 === i || "PermissionDenied" === i || "Unauthenticated" === i || "PERMISSION_DENIED" === i || "UNAUTHENTICATED" === i;
    }