var Qtl,
  Ztl,
  fX,
  qzt,
  zzt,
  Bif,
  Uif,
  jif,
  $if,
  Hif,
  Wif,
  Gif,
  Jtl,
  qif,
  enl,
  zif,
  tnl,
  nnl,
  inl,
  zis,
  lEi,
  rnl,
  Vif,
  ATt = L({
    "composerDataHandle.js"() {
      "use strict";

      E(), bi(), za(), ta(), Ve(), er(), Ja(), QQa(), Vg(), mTt(), EXm(), lIk(), FB(), axn(), vTt(), Lzt(), ZYm(), g_(), qf(), Jy(), BZa(), bs(), CF(), Rs(), pJ(), D1(), _i(), Xn(), uP(), Zw(), rp(), Lk(), wr(), j1(), Xi(), GTi(), dV(), TE(), Mif(), cI(), Qtl = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), Ztl = t => {
        throw TypeError(t);
      }, fX = (t, e) => (n, i) => e(n, i, t), qzt = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && Ztl("Object expected");
          var i, r;
          n && (i = e[Qtl("asyncDispose")]), i === void 0 && (i = e[Qtl("dispose")], n && (r = i)), typeof i != "function" && Ztl("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, zzt = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      }, Bif = 2, Uif = .01, jif = "composer_header_log_storage", $if = 1e6, Hif = new Set(["fullConversationHeadersOnly", "conversationState"]), Wif = 3e4, Gif = 3, Jtl = 6e4, qif = 1e3, enl = 6e4, zif = 1e3, tnl = "ofsContent", nnl = !1, inl = new Set(), zis = class {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
          this.onDidPersistComposer = t, this.markRootDirty = e, this.storageService = n, this.composerCheckpointStorageService = i, this.composerMessageStorageService = r, this.composerCodeBlockDiffStorageService = s, this.modelConfigService = o, this.adminSettingsService = a, this.experimentService = l, this.reactiveStorageService = c, this.metricsService = u, this.aiServerConfigService = d, this.workspaceContextService = h, this.gitContextService = p, this._composerLogService = f, this._durableOfsContent = new WeakMap(), this._durableHeaderLog = new WeakMap(), this._needsRootRewrite = new WeakSet(), this._headerLogGateExposed = !1, this._drafts = new JZa(n, wXm);
        }
        registerSaveHook(t) {
          return this.storageService.cursorDiskKVOnShouldSave(t);
        }
        _applyDraft(t, e) {
          e !== void 0 && (t.text = e.text, t.richText = e.richText ?? t.richText);
        }
        _headerLogLayout(t) {
          const e = this.experimentService.checkFeatureGate(jif, {
            disableExposureLog: t === "read" || this._headerLogGateExposed
          });
          return t === "persist" && (this._headerLogGateExposed = !0), e ? "chunked" : "inline";
        }
        async readComposerRoot(t, e, n = 2) {
          const i = this.getComposerDataStorageKey(t),
            r = await this.storageService.cursorDiskKVGet(i, e);
          if (!r) return;
          const s = JSON.parse(r);
          if (zts(s)) {
            const l = s.headerLog,
              c = await kVm(this.storageService, t, l);
            return s.fullConversationHeadersOnly = c.headers, Reflect.deleteProperty(s, "headerLog"), c.damage.length > 0 ? n > 0 && (await this.storageService.cursorDiskKVGet(i, e)) !== r ? this.readComposerRoot(t, e, n - 1) : (Jxe("composer header log damaged", {
              level: "warning",
              tags: {
                client_error_type: "composer_header_log_damage",
                damage: c.damage.join(",")
              },
              extra: {
                expected: l.count,
                found: c.headers.length,
                missingChunkIndexes: c.missingChunkIndexes
              }
            }), {
              parsed: s,
              durable: {
                kind: "inline"
              },
              needsRootRewrite: !1
            }) : {
              parsed: s,
              durable: {
                kind: "chunked",
                chunkCount: l.chunkCount,
                bytesByChunk: c.bytesByChunk,
                aligned: c.aligned,
                generation: l.generation
              },
              needsRootRewrite: !1
            };
          }
          if (this._headerLogLayout("read") === "inline") return {
            parsed: s,
            durable: {
              kind: "inline"
            },
            needsRootRewrite: !1
          };
          const o = await this.storageService.cursorDiskKVGetPrefixKeys(rTi(t));
          if (o.length === 0) return {
            parsed: s,
            durable: {
              kind: "inline",
              leftoverKeys: o
            },
            needsRootRewrite: !1
          };
          const a = await this.storageService.cursorDiskKVGetBatch(o);
          return s.fullConversationHeadersOnly = tCk({
            chunked: eCk(a),
            inline: s.fullConversationHeadersOnly ?? []
          }), {
            parsed: s,
            durable: {
              kind: "inline",
              leftoverKeys: o
            },
            needsRootRewrite: !0
          };
        }
        needsRootRewrite(t) {
          return this._needsRootRewrite.has(t);
        }
        adoptHeaderLogState(t, e) {
          this._durableHeaderLog.set(e, this._durableHeaderLog.get(t)), this._durableHeaderLog.delete(t), this._needsRootRewrite.delete(t) ? this._needsRootRewrite.add(e) : this._needsRootRewrite.delete(e);
        }
        async load(t, e) {
          const [n, i] = await Promise.all([this.readComposerRoot(t, e), this._drafts.read(t)]);
          if (e(`[composer] getHandle: ${t} value=${n ? "exists" : "undefined"}`), !n) return;
          const r = await Lif(n.parsed.conversationState);
          r !== void 0 && xTt.seedPersistedRoot(t, r);
          const s = await KEk(n.parsed, {
            composerCheckpointStorageService: this.composerCheckpointStorageService,
            composerMessageStorageService: this.composerMessageStorageService,
            composerCodeBlockDiffStorageService: this.composerCodeBlockDiffStorageService,
            ...this._modelConfigMigrationInputs(),
            storageService: this.storageService,
            workspaceContextService: this.workspaceContextService,
            gitContextService: this.gitContextService,
            composerLogService: this._composerLogService
          });
          return e(`[composer] getHandle: ${t} deserialized`), s.text && (i === void 0 && (await this._drafts.write(t, s).catch(() => {})), this.markRootDirty(t)), this._applyDraft(s, i), s.hasLoaded = !1, this._durableHeaderLog.set(s, n.durable), n.needsRootRewrite && this._needsRootRewrite.add(s), s;
        }
        async loadForPeek(t) {
          const [e, n] = await Promise.all([this.readComposerRoot(t), this._drafts.read(t)]);
          if (!e) return;
          const i = XEk(e.parsed);
          if (i) return i.modelConfig && (i.modelConfig = MYm({
            modelConfig: i.modelConfig,
            ...this._modelConfigMigrationInputs()
          })), this._applyDraft(i, n), i.hasLoaded = !1, i;
        }
        _modelConfigMigrationInputs() {
          return {
            modelConfigService: this.modelConfigService,
            availableModelIds: RYm(this.modelConfigService.getAvailableDefaultModels(), this.reactiveStorageService.applicationUserPersistentStorage.localProviderModelIds ?? []),
            isModelBlocked: t => this.adminSettingsService.isModelBlocked(t),
            isAutoSmartCostMigrationEnabled: () => this.experimentService.checkFeatureGate(FZa, {
              disableExposureLog: !1
            })
          };
        }
        async loadOfsContent(t, e) {
          return ZDk(this.storageService, t, e);
        }
        _reportRootFieldBytes(t, e, n) {
          const i = t.keyBytes.get("fullConversationHeadersOnly") ?? 0,
            r = e.kind === "chunked" ? e.bytesByChunk.reduce((u, d) => u + (d ?? 0), 0) : i,
            s = t.keyBytes.get("conversationState") ?? 0,
            o = t.json.length - i - s,
            a = [["conversation_state", s], ["headers", r], ["other", o]];
          for (const [u, d] of a) this.metricsService.distribution({
            stat: "renderer.composer.persist.root_field_bytes",
            value: d,
            tags: {
              ...n,
              field: u
            }
          });
          if (o < $if) return;
          const l = Nif(t.keyBytes, Hif);
          if (!l) return;
          const c = l.key === "context" && t.nestedKeyBytes ? Nif(t.nestedKeyBytes) : void 0;
          this.metricsService.distribution({
            stat: "renderer.composer.persist.root_top_field_bytes",
            value: l.bytes,
            tags: {
              ...n,
              top_field: l.key,
              ...(c ? {
                top_context_field: c.key
              } : {})
            }
          });
        }
        async _resolveDurableHeaderLog(t, e) {
          const n = this._durableHeaderLog.get(t);
          return n?.kind === "chunked" && e === "chunked" ? n : n?.kind === "chunked" ? {
            kind: "inline",
            leftoverKeys: await this.storageService.cursorDiskKVGetPrefixKeys(rTi(t.composerId))
          } : n?.leftoverKeys !== void 0 ? {
            kind: "inline",
            leftoverKeys: n.leftoverKeys
          } : e === "inline" ? {
            kind: "inline",
            leftoverKeys: []
          } : {
            kind: "inline",
            leftoverKeys: await this.storageService.cursorDiskKVGetPrefixKeys(rTi(t.composerId))
          };
        }
        async persistLoadedComposer(t, e, n, i) {
          var r = [];
          try {
            const _ = this._headerLogLayout("persist"),
              b = {
                "metrics.version": Bif.toString(),
                trigger: i?.trigger ?? "unspecified",
                layout: _
              },
              y = i?.rootUnchanged !== !0 || i.draftChanged === !0 && !t.text,
              S = [],
              k = new Map();
            let w = this._durableOfsContent.get(t);
            for (const [$, H] of Object.entries(t.originalFileStates ?? {})) H?.content !== void 0 && (k.set($, Xtl(t.composerId, $)), w?.get($) !== H.content && S.push({
              uriStr: $,
              content: H.content
            }));
            if (w) for (const $ of w.keys()) k.has($) || w.delete($);
            if (y && S.length > 0) {
              var s = [];
              try {
                const $ = qzt(s, aEi(n, "ofsWrite"));
                $.setAttribute("ofsEntryCount", S.length);
                const H = performance.now();
                await QDk(this.storageService, t.composerId, S).then(() => {
                  w || (w = new Map(), this._durableOfsContent.set(t, w));
                  for (const {
                    uriStr: z,
                    content: K
                  } of S) w.set(z, K);
                }, z => {
                  $.setError(z instanceof Error ? z : String(z)), mv(z, {
                    tags: {
                      client_error_type: "persistLoadedComposer_ofsContent"
                    }
                  });
                });
                const W = performance.now() - H;
                $.end(), this.metricsService.distribution({
                  stat: "renderer.composer.persist.ofs_write_ms",
                  value: W,
                  tags: b
                });
              } catch ($) {
                var o = $,
                  a = !0;
              } finally {
                zzt(s, o, a);
              }
            }
            let T, I, A;
            if (y) {
              var l = [];
              try {
                const $ = await this._resolveDurableHeaderLog(t, _),
                  H = qzt(l, aEi(n, "serialize")),
                  W = performance.now(),
                  z = i?.headerDirty?.freeze() ?? "all",
                  K = aIk({
                    composerId: t.composerId,
                    headers: t.fullConversationHeadersOnly,
                    keep: vXm(t),
                    dirty: z,
                    durable: $,
                    layout: _,
                    generation: xi()
                  }),
                  G = Math.random() < Uif,
                  Y = $Ti({
                    source: "persist",
                    messageCount: t.fullConversationHeadersOnly.length
                  }, () => {
                    const ie = VZa({
                        ...t,
                        queueItems: void 0,
                        text: "",
                        richText: ""
                      }, k.size > 0 ? k : void 0, K.rootField),
                      re = G ? Dif(ie, "context") : void 0;
                    return {
                      toSave: ie,
                      measured: re,
                      json: re?.json ?? KZa(ie)
                    };
                  }),
                  Q = Y.json;
                T = {
                  rootWithoutQueue: Q,
                  plan: K,
                  headerDirty: z
                }, I = xTt.snapshot(t.composerId), A = Lif(Y.toSave.conversationState);
                const X = performance.now() - W,
                  ee = Q.length + K.chunkBytesWritten;
                H.setAttribute("serializedBytes", ee), H.setAttribute("messageCount", t.fullConversationHeadersOnly.length), H.setAttribute("headerChunksWritten", K.writes.length), H.end();
                const te = [["serialize_ms", X], ["serialize_bytes", ee], ["root_bytes", Q.length], ["header_chunks_written", K.writes.length], ["header_chunk_bytes", K.chunkBytesWritten]];
                for (const [ie, re] of te) this.metricsService.distribution({
                  stat: `renderer.composer.persist.${ie}`,
                  value: re,
                  tags: b
                });
                Y.measured && this._reportRootFieldBytes(Y.measured, K.nextDurable, b);
              } catch ($) {
                var c = $,
                  u = !0;
              } finally {
                zzt(l, c, u);
              }
            }
            let P;
            if (t.createdFromBackgroundAgent?.shouldStreamMessages) {
              const $ = t.agentSessionId !== void 0 ? t.createdFromBackgroundAgent?.kickoffMessageId : void 0,
                H = $ !== void 0 ? t.fullConversationHeadersOnly.findIndex(W => W.bubbleId === $ || W.serverBubbleId === $) : -1;
              P = t.fullConversationHeadersOnly.filter((W, z) => {
                const K = H !== -1 && z <= H,
                  G = W.serverBubbleId !== void 0 && W.serverBubbleId.length > 0,
                  Y = $ === void 0 && eTi(W);
                return K || G || Y;
              }).map(W => t.conversationMap[W.bubbleId]).filter(W => W !== void 0);
            } else P = Object.values(t.conversationMap);
            P = P.filter($ => $ != null && !gzt($)), e !== void 0 && (P = P.filter($ => e.has($.bubbleId)));
            const M = qzt(r, aEi(n, "messageLoop"));
            M.setAttribute("persistedMessageCount", P.length), M.setAttribute("dirtyScoped", e !== void 0);
            const N = performance.now(),
              O = 5;
            for (let $ = 0; $ < P.length; $ += O) {
              const H = P.slice($, $ + O);
              await Promise.all(H.map(W => this.composerMessageStorageService.storeMessage(t.composerId, W, void 0, {
                suppressPersistEvent: !0
              }).catch(z => {
                throw M.setError(z instanceof Error ? z : String(z)), mv(z, {
                  tags: {
                    client_error_type: "persistLoadedComposer"
                  }
                }), z;
              }))), await new Promise(W => setTimeout(W, 0));
            }
            const U = performance.now() - N;
            M.end(), this.metricsService.distribution({
              stat: "renderer.composer.persist.message_loop_ms",
              value: U,
              tags: b
            }), await this._drafts.write(t.composerId, t);
            let j = !0;
            if (T !== void 0) {
              var d = [];
              try {
                const {
                    plan: $,
                    headerDirty: H
                  } = T,
                  W = qzt(d, aEi(n, "kvSet")),
                  z = performance.now();
                let K = !1,
                  G;
                const Y = this.getComposerDataStorageKey(t.composerId),
                  Q = [[Y, s3k(T.rootWithoutQueue, t.queueItems)], ...$.writes, ...$.deletes],
                  X = $.expectedGeneration === void 0 ? void 0 : VQa({
                    rootKey: Y,
                    generation: $.expectedGeneration
                  });
                let ee = !1;
                j = await this.storageService.cursorDiskKVSetBatch(Q, X).then(ie => ie ? (this._durableHeaderLog.set(t, $.nextDurable), i?.headerDirty?.commit(H), !0) : (ee = X !== void 0, !1), ie => (W.setError(ie instanceof Error ? ie : String(ie)), mv(ie, {
                  tags: {
                    client_error_type: "persistLoadedComposer"
                  }
                }), K = !0, G = ie, !1));
                const te = performance.now() - z;
                if (W.end(), this.metricsService.distribution({
                  stat: "renderer.composer.persist.kv_set_ms",
                  value: te,
                  tags: b
                }), ee) return this.metricsService.increment({
                  stat: "renderer.composer.persist.header_log_conflict",
                  tags: b
                }), this._durableHeaderLog.set(t, {
                  kind: "inline"
                }), this.persistLoadedComposer(t, e, n, i);
                if (K && i?.throwOnRootFailure) throw G;
              } catch ($) {
                var h = $,
                  p = !0;
              } finally {
                zzt(d, h, p);
              }
            }
            if (j && I !== void 0 && A !== void 0) {
              const $ = await A.catch(() => {});
              if ($ !== void 0) {
                const H = xTt.createDiagnostic(I, $, Date.now()),
                  W = FDk(H);
                await GDk({
                  serializedDiagnostic: W,
                  persist: async z => await this.storageService.cursorDiskKVSet(kif(t.composerId), z),
                  acknowledge: () => xTt.acknowledgePersisted(t.composerId, I, $)
                });
              }
            }
            j && this.onDidPersistComposer?.(t.composerId);
          } catch (_) {
            var f = _,
              g = !0;
          } finally {
            zzt(r, f, g);
          }
        }
        async deleteComposer(t) {
          await Promise.all([this.storageService.cursorDiskKVSet(this.getComposerDataStorageKey(t), void 0), this._drafts.delete(t), JDk(this.storageService, t), this.storageService.cursorDiskKVClearPrefix(rTi(t))]), await this.storageService.cursorDiskKVSet(kif(t), void 0).catch(() => {}), xTt.forget(t);
        }
        getComposerDataStorageKey(t) {
          return fXm(t);
        }
      }, zis = Ae([fX(2, yi), fX(3, Ezt), fX(4, lat), fX(5, bTt), fX(6, Om), fX(7, fb), fX(8, Pr), fX(9, ia), fX(10, Mh), fX(11, Fy), fX(12, kr), fX(13, ob), fX(14, ES)], zis), lEi = class extends at {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(), this.backend = t, this.composerWasLoadedHook = e, this.composerWasUnloadedHook = n, this.loadedComposers = i, this.logService = r, this.composerLogService = s, this.experimentService = o, this.experimentRefreshService = a, this.authenticationService = l, this.refById = new Map(), this._handleFinalizationRegistry = new FinalizationRegistry(u => this._onHandleCollected(u)), this._pendingCollectedFinalizations = new Set(), this._runFinalizationDrainWhenIdle = this._register(new ei()), this._gcSweepTimer = this._register(new ZE()), this._isManagerDisposed = !1, this.finalizingComposers = new Set(), this.dirtyComposers = new Set(), this._rootDirtyComposers = new Set(), this._draftDirtyComposers = new Set(), this._dirtyMessages = new Map(), this._persistingMessages = new Map(), this._headerDirty = new Map(), this.dirtyPersistScheduler = this._register(new Wu(() => this.doDirtyPersistWhenIdle(), Wif)), this.runDirtyPersistWhenIdle = this._register(new ei()), this._persistTailByComposerId = new Map(), this._lruCache = new Map(), this._loadedAtByComposerId = new Map(), this._gcSafetyNetExperimentRequested = !1, this._register(this.experimentRefreshService.onDidRefreshStatsigIdentity(() => {
            this._gcSafetyNetExperimentRequested && this._hasTrackedHandleRefs() && this._startGcSafetyNetExperimentResolution();
          }));
          const c = this.backend.registerSaveHook?.(async u => {
            if (u !== uve.SHUTDOWN) return;
            const d = Jc(this.loadedComposers.byId);
            await Promise.allSettled([...Object.values(d).map(h => {
              const p = this._dirtyMessages.get(h.composerId) ?? new Set();
              return this.persistLoadedComposer(h, p, void 0, {
                trigger: "shutdown"
              }).catch(f => {
                mv(f, {
                  tags: {
                    client_error_type: "persistLoadedComposer"
                  }
                });
              });
            })]), this.dirtyComposers.clear(), this._rootDirtyComposers.clear(), this._draftDirtyComposers.clear(), this._dirtyMessages.clear(), this._persistingMessages.clear();
          });
          c && this._register(c), this.dirtyPersistScheduler.schedule();
        }
        dispose() {
          this._isManagerDisposed = !0, this.dirtyPersistScheduler.dispose(), this.runDirtyPersistWhenIdle.dispose();
          try {
            for (const t of Object.values(Jc(this.loadedComposers.byId))) wns({
              capabilities: (t.capabilities ?? []).filter(e => e instanceof lie)
            });
          } finally {
            super.dispose();
          }
        }
        doDirtyPersistWhenIdle() {
          this.runDirtyPersistWhenIdle.value = mAe(() => {
            this.persistDirtyComposers(), this.dirtyPersistScheduler.schedule();
          });
        }
        markDirty(t) {
          this.dirtyComposers.add(t), this._rootDirtyComposers.add(t);
        }
        markDraftDirty(t) {
          this.dirtyComposers.add(t), this._draftDirtyComposers.add(t);
        }
        markMessageDirty(t, e) {
          this.dirtyComposers.add(t);
          let n = this._dirtyMessages.get(t);
          n || (n = new Set(), this._dirtyMessages.set(t, n)), n.add(e);
        }
        recordHeaderWrite(t, e) {
          this._headerDirty.get(t)?.record(e);
        }
        updateWithoutMarkingDirty(t, ...e) {
          const n = this.loadedComposers.getUntrackedSnapshot(t);
          this.loadedComposers.update(t, ...e);
          const i = n && xXm(e, n);
          i !== void 0 && i !== "all" && this.recordHeaderWrite(t, i);
        }
        isMessageDirty(t, e) {
          const n = e;
          return (this._dirtyMessages.get(t)?.has(n) ?? !1) || (this._persistingMessages.get(t)?.has(n) ?? !1);
        }
        getTrackedDirtyMessageIds(t) {
          return new Set([...(this._dirtyMessages.get(t) ?? []), ...(this._persistingMessages.get(t) ?? [])]);
        }
        async loadOfsContent(t, e) {
          const n = ws(() => this.loadedComposers.byId[t]);
          if (!n) return;
          const i = n.originalFileStates[e];
          if (!i) return;
          if (i.content !== void 0) return i.content;
          if (!i.contentKey) return;
          const r = await this.backend.loadOfsContent(t, e),
            s = r ?? "";
          return r === void 0 && this.logService.warn(`[composer] Missing ofsContent for ${i.contentKey} in ${t.slice(0, 8)}`), this.loadedComposers.update(t, "originalFileStates", e, "content", s), s;
        }
        async persistDirtyComposers() {
          if (this.dirtyComposers.size === 0) return;
          const t = [...this.dirtyComposers];
          this.dirtyComposers.clear();
          const e = new Map(),
            n = new Map(),
            i = new Map();
          for (const s of t) {
            const o = this._dirtyMessages.get(s),
              a = o ? new Set(o) : new Set();
            this._persistingMessages.set(s, a), this._dirtyMessages.delete(s), e.set(s, a), n.set(s, this._rootDirtyComposers.delete(s)), i.set(s, this._draftDirtyComposers.delete(s));
          }
          const r = Jc(this.loadedComposers.byId);
          await Promise.allSettled(t.map(async s => {
            const o = r[s];
            if (!o) {
              this._persistingMessages.delete(s);
              return;
            }
            const a = e.get(s),
              l = i.get(s) ?? !1,
              c = n.get(s) ?? !0;
            try {
              await this.persistLoadedComposer(o, a, void 0, c ? {
                trigger: "dirty_tick"
              } : {
                trigger: "dirty_tick",
                rootUnchanged: !0,
                draftChanged: l
              }), this._persistingMessages.delete(s);
            } catch (u) {
              this._persistingMessages.delete(s);
              const d = e.get(s);
              if (Jc(this.loadedComposers.byId)[s] !== void 0 && d && d.size > 0) {
                const p = this._dirtyMessages.get(s);
                if (p) for (const f of d) p.add(f);else this._dirtyMessages.set(s, new Set(d));
              }
              this.dirtyComposers.add(s), c && this._rootDirtyComposers.add(s), l && this._draftDirtyComposers.add(s), mv(u, {
                tags: {
                  client_error_type: "persistDirtyComposer"
                }
              });
            }
          }));
        }
        runGarbageCollection() {
          this._evictExpiredLruEntries();
          for (const [t, e] of this.refById) e.type === "REF" && !e.ref.deref() && this._finalizeCollectedHandle(t);
        }
        _evictExpiredLruEntries() {
          const t = Date.now();
          for (const [e, n] of this._lruCache) t - n.touchedAt > Jtl && this._lruCache.delete(e);
        }
        getGcSafetyNetSweepMs() {
          return this._gcSafetyNetSweepMs !== void 0 ? this._gcSafetyNetSweepMs : (this._gcSafetyNetExperimentRequested = !0, this._startGcSafetyNetExperimentResolution(), enl);
        }
        _startGcSafetyNetExperimentResolution() {
          this._isManagerDisposed || this._gcSafetyNetSweepMs !== void 0 || this._gcSafetyNetResolve !== void 0 || (this._gcSafetyNetResolve = this._resolveGcSafetyNetExperiment());
        }
        async _resolveGcSafetyNetExperiment() {
          try {
            await this.experimentRefreshService.whenStartupRefreshComplete(), await this.experimentRefreshService.whenAuthChangeRefreshComplete();
          } catch {}
          if (this._isManagerDisposed) return;
          const t = this.authenticationService.getCurrentAuthId();
          if (t === void 0 || !this.experimentRefreshService.isInitializedForIdentity(t)) {
            this._gcSafetyNetResolve = void 0;
            return;
          }
          const e = this.experimentService.getExperimentParam("composer_gc_safety_net_1s", "enabled", {
            disableExposureLog: !1
          }) === !0;
          this._gcSafetyNetSweepMs = e ? zif : enl, this._armGcSweepTimer();
        }
        _armGcSweepTimer() {
          if (this._isManagerDisposed) return;
          const t = Date.now();
          let e;
          if (this._lruCache.size > 0) {
            let n = 1 / 0;
            for (const i of this._lruCache.values()) n = Math.min(n, i.touchedAt + Jtl);
            e = Math.max(t + qif, n);
          } else if (this._hasTrackedHandleRefs()) e = t + this.getGcSafetyNetSweepMs();else {
            this._gcSweepDeadlineMs = void 0, this._gcSweepTimer.cancel();
            return;
          }
          this._gcSweepDeadlineMs !== void 0 && this._gcSweepDeadlineMs <= e || (this._gcSweepDeadlineMs = e, this._gcSweepTimer.cancelAndSet(() => {
            this._gcSweepDeadlineMs = void 0, this.runGarbageCollection(), this._armGcSweepTimer();
          }, e - t));
        }
        _hasTrackedHandleRefs() {
          for (const t of this.refById.values()) if (t.type === "REF") return !0;
          return !1;
        }
        _onHandleCollected(t) {
          this._isManagerDisposed || (this._pendingCollectedFinalizations.add(t), this._armFinalizationDrain());
        }
        _armFinalizationDrain() {
          this._isManagerDisposed || this._runFinalizationDrainWhenIdle.value !== void 0 || this._pendingCollectedFinalizations.size === 0 || (this._runFinalizationDrainWhenIdle.value = mAe(t => {
            this._runFinalizationDrainWhenIdle.clear(), this._drainPendingFinalizations(() => t.timeRemaining() > 0);
          }));
        }
        _drainPendingFinalizations(t) {
          for (const e of this._pendingCollectedFinalizations) if (this._pendingCollectedFinalizations.delete(e), this._finalizeCollectedHandle(e), !t()) break;
          this._armFinalizationDrain();
        }
        _finalizeCollectedHandle(t) {
          const e = this.refById.get(t);
          e?.type === "REF" && !e.ref.deref() && this.startFinalization(t, e.deleteOnUnload).finally(() => {
            this.refById.get(t)?.type === "FINALIZING" && this.refById.delete(t), this._armGcSweepTimer();
          });
        }
        startFinalization(t, e) {
          const n = this.finalizeComposer(t, e);
          return this.refById.set(t, {
            type: "FINALIZING",
            promise: n
          }), n;
        }
        async finalizeComposer(t, e) {
          if (this.finalizingComposers.has(t)) {
            const i = new Error(`[composer] Invariant violation: double finalization for composer: ${t}`);
            this.composerLogService.error(i.message), mv(i, {
              tags: {
                client_error_type: "composer_invariant_violation",
                force_upload: "forced"
              }
            });
            return;
          }
          const n = Jc(this.loadedComposers.byId)[t];
          if (n) {
            this.finalizingComposers.add(t);
            try {
              wns(n), this.composerWasUnloadedHook(t);
              const i = new Set(this._dirtyMessages.get(t)),
                r = this._persistingMessages.get(t);
              if (r) for (const o of r) i.add(o);
              this.loadedComposers.delete(t), this._loadedAtByComposerId.delete(t), this._dirtyMessages.delete(t), this._persistingMessages.delete(t), this._headerDirty.delete(t);
              const s = this.refById.get(t);
              s?.type === "REF" && s.ref.deref()?.clearCachedData(), e ? await this.deletePersistedComposer(t) : iTi(n) || (await this.persistLoadedComposer(n, i, void 0, {
                trigger: "finalize"
              }));
            } finally {
              this.finalizingComposers.delete(t);
            }
          }
        }
        async persistLoadedComposer(t, e, n, i) {
          const r = t.composerId,
            s = t,
            o = this._persistTailByComposerId.get(r) ?? Promise.resolve(),
            l = (async () => {
              {
                var u = [];
                try {
                  const g = qzt(u, aEi(n, "queueWait"));
                  await o.catch(() => {});
                } catch (g) {
                  var d = g,
                    h = !0;
                } finally {
                  zzt(u, d, h);
                }
              }
              const p = Jc(this.loadedComposers.byId)[r] ?? s,
                f = i?.trigger === "finalize" || i?.trigger === "shutdown";
              await this.backend.persistLoadedComposer(p, e, n, {
                ...i,
                headerDirty: f ? void 0 : this._headerDirty.get(r)
              });
            })(),
            c = l.catch(() => {});
          this._persistTailByComposerId.set(r, c);
          try {
            await l;
          } finally {
            this._persistTailByComposerId.get(r) === c && this._persistTailByComposerId.delete(r);
          }
        }
        async deletePersistedComposer(t) {
          const n = (this._persistTailByComposerId.get(t) ?? Promise.resolve()).catch(() => {}).then(() => this.backend.deleteComposer(t)),
            i = n.catch(() => {});
          this._persistTailByComposerId.set(t, i);
          try {
            await n;
          } finally {
            this._persistTailByComposerId.get(t) === i && this._persistTailByComposerId.delete(t);
          }
        }
        async restoreLoadedComposerFromDisk(t) {
          const e = await this.backend.load(t, () => {});
          if (!e) return;
          const n = this.loadedComposers.getUntrackedSnapshot(t);
          if (!n) return;
          const i = e.conversationCheckpointLastUpdatedAt ?? 0,
            r = n.conversationCheckpointLastUpdatedAt ?? 0;
          if (i <= r) return;
          const s = {
            ...e
          };
          delete s.capabilities, delete s.hasLoaded, this.loadedComposers.update(t, s), this.backend.adoptHeaderLogState?.(e, n), this.backend.needsRootRewrite?.(n) && this.markDirty(t);
        }
        getHandleIfLoaded(t) {
          const e = this.refById.get(t);
          if (e?.type === "REF") {
            const n = e.ref.deref();
            if (n) return n;
          }
        }
        async peekComposerData(t) {
          for (;;) {
            const e = this.refById.get(t);
            if (e?.type === "LOADING") {
              const i = await e.promise;
              if (this.refById.get(t) !== e) continue;
              if (i) return {
                source: "memory",
                handle: i
              };
            }
            if (e?.type === "REF") {
              const i = e.ref.deref();
              if (i) return {
                source: "memory",
                handle: i
              };
              this._finalizeCollectedHandle(t);
              continue;
            }
            if (e?.type === "FINALIZING" && (await e.promise, this.refById.get(t) !== e)) continue;
            const n = await this._loadComposerDataForPeek(t);
            if (this.refById.get(t) === e) return n;
          }
        }
        async _loadComposerDataForPeek(t) {
          try {
            const e = await this.backend.loadForPeek?.(t);
            return e ? {
              source: "storage",
              data: e
            } : void 0;
          } catch (e) {
            this.logService.error("[composer] Error peeking composer data:", e);
            return;
          }
        }
        getComposerDataIfLoaded(t) {
          return ws(() => this.loadedComposers.byId[t]);
        }
        getHandleLifecycle(t) {
          const e = this._loadedAtByComposerId.get(t),
            n = this.refById.get(t);
          return n === void 0 ? {
            state: "untracked",
            loadedAtMs: e
          } : n.type === "LOADING" ? {
            state: "loading",
            loadedAtMs: e
          } : n.type === "FINALIZING" ? {
            state: "finalizing",
            loadedAtMs: e
          } : {
            state: n.ref.deref() ? "live" : "collected-pending-finalization",
            loadedAtMs: e
          };
        }
        pushComposer(t) {
          const e = this.getHandleIfLoaded(t.composerId);
          if (e) return e;
          if (!this.refById.has(t.composerId)) return this.registerComposer(t);
        }
        createHandle(t) {
          return new rnl(t, this);
        }
        createWeakRef(t) {
          return new WeakRef(t);
        }
        registerComposer(t) {
          const e = this.createHandle(t.composerId);
          return this.refById.set(t.composerId, {
            type: "REF",
            ref: this.createWeakRef(e),
            deleteOnUnload: !1
          }), this._handleFinalizationRegistry.register(e, t.composerId), this._loadedAtByComposerId.set(t.composerId, Date.now()), this._headerDirty.set(t.composerId, new RXm()), this.loadedComposers.add(t), this._armGcSweepTimer(), this.composerWasLoadedHook(e.data), e;
        }
        async deleteComposer(t) {
          this._lruCache.delete(t), this._loadedAtByComposerId.delete(t), this._dirtyMessages.delete(t), this._persistingMessages.delete(t), this._headerDirty.delete(t);
          const e = this.refById.get(t);
          e?.type === "REF" ? (await this.startFinalization(t, !0), this.refById.delete(t)) : e?.type === "LOADING" ? e.deleteOnUnload = !0 : e?.type === "FINALIZING" ? (await e.promise, await this.deletePersistedComposer(t)) : await this.deletePersistedComposer(t), this._armGcSweepTimer();
        }
        async unloadComposer(t) {
          this.refById.get(t)?.type === "REF" && (this._lruCache.delete(t), await this.startFinalization(t, !1), this.refById.get(t)?.type === "FINALIZING" && this.refById.delete(t), this._armGcSweepTimer());
        }
        _touchLruCache(t, e) {
          for (this._lruCache.delete(t), this._lruCache.set(t, {
            handle: e,
            touchedAt: Date.now()
          }); this._lruCache.size > Gif;) {
            const n = this._lruCache.keys().next().value;
            this._lruCache.delete(n);
          }
          this._armGcSweepTimer();
        }
        async getHandle(t, e, n) {
          var i = [];
          try {
            const o = qzt(i, s9t({
                parentSpanContext: n,
                name: "ComposerDataHandleStorageBackend.getHandle"
              })),
              a = await this._resolveHandle(t, e ?? (() => {}));
            return a && this._touchLruCache(t, a), a;
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            zzt(i, r, s);
          }
        }
        async _resolveHandle(t, e) {
          const n = this.refById.get(t);
          if (n?.type === "LOADING") return n.promise;
          if (n?.type === "FINALIZING") await n.promise;else if (n?.type === "REF") {
            const s = n.ref.deref();
            if (s) return s;
            await this.startFinalization(t, n.deleteOnUnload);
          }
          const i = this.refById.get(t);
          if (i?.type === "LOADING") return i.promise;
          if (i?.type === "REF") {
            const s = i.ref.deref();
            if (s) return s;
          }
          const r = this.loadFromStorage(t, e);
          return this.refById.set(t, {
            type: "LOADING",
            promise: r
          }), r;
        }
        async loadFromStorage(t, e) {
          const n = !nnl;
          n && (nnl = !0, ad("code/willLoadComposerFromStorage"));
          try {
            const i = await this.backend.load(t, e).catch(s => {
                e(`[composer] getHandle: ${t} error=${s.stack}`);
              }),
              r = this.refById.get(t);
            if (r?.type === "LOADING" && r.deleteOnUnload) {
              e(`[composer] getHandle: ${t} delete requested during load`), await this.deletePersistedComposer(t), this.refById.delete(t);
              return;
            }
            if (i) {
              const s = this.registerComposer(i);
              return this.backend.needsRootRewrite?.(i) && this.markDirty(t), s;
            }
            this.refById.delete(t);
            return;
          } catch (i) {
            e(`[composer] getHandle: ${t} error=${i.stack}`), this.refById.delete(t), this.composerLogService.error("[composer] Error loading composer data:", i);
            return;
          } finally {
            n && ad("code/didLoadComposerFromStorage");
          }
        }
      }, lEi = Ae([fX(4, Ni), fX(5, ES), fX(6, Pr), fX(7, AO), fX(8, ts)], lEi), rnl = class {
        constructor(t, e) {
          this.composerId = t, this.manager = e, this.__GC_COMPOSER_DATA_HANDLE__ = !0, this.setData = (...n) => {
            const i = this.manager.loadedComposers.getUntrackedSnapshot(this.composerId);
            if (i === void 0) {
              this.manager.composerLogService.warn("[composer] Attempting to set data on unloaded composer:", this.composerId);
              return;
            }
            if (this.manager.loadedComposers.update(this.composerId, ...n), rIk(n) ? this.manager.markDraftDirty(this.composerId) : n[0] !== "conversationMap" && (this.manager.markDirty(this.composerId), this.manager.recordHeaderWrite(this.composerId, xXm(n, i))), n[0] === "conversationMap" && typeof n[1] == "string") this.manager.markMessageDirty(this.composerId, n[1]);else if (n[0] === "conversationMap" && typeof n[1] == "object" && n[1] !== null) for (const l of Object.keys(n[1])) this.manager.markMessageDirty(this.composerId, l);else if (typeof n[0] == "object" && n[0] !== null && "conversationMap" in n[0]) {
              const l = n[0].conversationMap;
              if (typeof l == "object" && l !== null) for (const c of Object.keys(l)) this.manager.markMessageDirty(this.composerId, c);
            } else if (n[0] === "conversationMap" && typeof n[1] == "function" || typeof n[0] == "function") {
              const l = ws(() => this.manager.loadedComposers.byId[this.composerId]);
              for (const c of Object.keys(l?.conversationMap ?? {})) this.manager.markMessageDirty(this.composerId, c);
            }
            const r = n[0],
              s = n[1],
              o = r === "fullConversationHeadersOnly" && typeof s != "number",
              a = typeof r == "object" && r !== null && "fullConversationHeadersOnly" in r;
            if (o || a) {
              const l = ws(() => this.manager.loadedComposers.byId[this.composerId]);
              l && e3k(this.composerId, l.fullConversationHeadersOnly, "setData");
            }
          };
        }
        get data() {
          const t = this.manager.loadedComposers.getUntrackedSnapshot(this.composerId),
            e = this._cachedData;
          if (e !== void 0 && t === this._cachedDataRaw) return e;
          this.clearCachedData();
          const n = ws(() => this.manager.loadedComposers.byId[this.composerId]);
          if (!n) throw new KJa();
          return this._cachedDataRaw = t, this._cachedData = n, n;
        }
        clearCachedData() {
          this._cachedData = void 0, this._cachedDataRaw = void 0;
        }
        restore() {
          return this.manager.restoreLoadedComposerFromDisk(this.composerId);
        }
      }, Vif = class {
        constructor(t) {
          this.setData = (...e) => {
            this.loadedComposerData[1](...e);
          }, this.loadedComposerData = t;
        }
        get composerId() {
          return this.loadedComposerData[0].composerId;
        }
        get data() {
          return this.loadedComposerData[0];
        }
        async restore() {}
      };
    }
  }),
  Vis,
  Kif,
  Kis,
  snl,
  onl,
  Yif,
  Xif,
  anl,
  Qif,
  Yis = L({
    "backgroundComposerConstants.js"() {
      "use strict";

      E(), Vis = "workbench.view.backgroundAgent.content", Kif = "workbench.action.backgroundComposer.restartSetup", Kis = "workbench.action.backgroundComposer.startSetup", snl = 100, onl = 200, Yif = 1024 * 1024, Xif = 3e3, anl = "chat", Qif = ["package-lock.json", "yarn.lock", "pnpm-lock.yaml", "Cargo.lock", ".lock", ".lockfile"];
    }
  }),
  RA,
  Xis,
  jB = L({
    "backgroundComposerDataService.js"() {
      "use strict";

      E(), kt(), Ve(), Un(), er(), wr(), KIn(), ba(), D1(), ATt(), Ja(), mp(), ao(), fs(), Sn(), qf(), Yis(), RA = Qn("backgroundComposerDataService"), Xis = class extends at {
        constructor(t, e, n, i, r, s) {
          super(), this.storageService = t, this.workspaceContextService = e, this.reactiveStorageService = n, this.workbenchEnvironmentService = i, this.fileService = r, [this.data, this.setData] = Vwk(s);
          const o = _Vm(t, Oni),
            [a, l] = m0e(o);
          this.persistentData = a, this.setPersistentData = l;
          const c = bVm(t, e, Fni),
            [u, d] = m0e(c);
          this.workspacePersistentData = u, this.setWorkspacePersistentData = d, this._register(this.storageService.onDidChangeValue(-1, Oni, this._register(new Pt()))(h => {
            if (!h.external) return;
            const p = _Vm(t, Oni);
            this.setPersistentData(p);
          })), this._register(this.storageService.onDidChangeValue(1, Fni, this._register(new Pt()))(h => {
            if (!h.external) return;
            const p = bVm(t, e, Fni);
            this.setWorkspacePersistentData(p);
          })), this.setupEnvironmentJsonWatcher();
        }
        bcIdForThisWindow() {
          const t = this.workbenchEnvironmentService.remoteAuthority;
          if (t) return pF(t);
        }
        isBackgroundWindow() {
          return this.bcIdForThisWindow() !== void 0;
        }
        setupEnvironmentJsonWatcher() {
          const t = this.workspaceContextService.getWorkspace().folders.at(0)?.uri;
          if (!t) {
            this.setData("hasEnvironmentJsonOnDisk", !1);
            return;
          }
          const e = st.joinPath(t, ".cursor/environment.json");
          if (!e) {
            this.setData("hasEnvironmentJsonOnDisk", !1);
            return;
          }
          this.environmentJsonUri = e, this.checkEnvironmentJsonExists(), this._register(this.fileService.watch(e)), this._register(this.fileService.onDidFilesChange(n => {
            (n.contains(e, 1) || n.contains(e, 2)) && this.checkEnvironmentJsonExists();
          }));
        }
        async checkEnvironmentJsonExists() {
          if (!this.environmentJsonUri) {
            this.setData("hasEnvironmentJsonOnDisk", !1);
            return;
          }
          try {
            const t = await this.fileService.exists(this.environmentJsonUri);
            this.setData("hasEnvironmentJsonOnDisk", t);
          } catch (t) {
            console.error(`[Environment JSON] Error checking if environment.json exists: ${t}`), this.setData("hasEnvironmentJsonOnDisk", !1);
          }
        }
        getBackgroundComposerEnv() {
          return this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerEnv ?? "prod";
        }
        saveWorkspacePersistentData() {
          this.storageService.store(Fni, JSON.stringify(this.workspacePersistentData), 1, 1);
        }
        savePersistentData() {
          try {
            const t = vVm();
            this.storageService.store(Oni, JSON.stringify(this.persistentData), t, 1);
          } catch (t) {
            console.warn(`Error saving background composer data: ${t}`);
          }
        }
        getBackgroundComposerFollowUpInputDataHandle() {
          if (!this.data.backgroundComposerFollowUpInputData) throw new Error("No background composer follow up input data");
          return Gzt(this.data.backgroundComposerFollowUpInputData);
        }
        focusBackgroundComposerFollowUp() {
          this.data.isBranchSelectorOpen || this.data.backgroundComposerFollowUpInputBoxDelegate.focus();
        }
        doesInWindowBCHaveDiffsReactive() {
          const t = this.data.inWindowBackgroundComposer?.detailedDiff;
          return (t && (t.diff && t.diff.diffs && t.diff.diffs.length > 0 || t.submoduleDiffs && t.submoduleDiffs.some(n => n.diff && n.diff.diffs && n.diff.diffs.length > 0))) ?? !1;
        }
        getInWindowBcData() {
          if (this.bcIdForThisWindow()) return this.data.inWindowBackgroundComposer;
        }
        getBcDataInMainWindow(t) {
          if (this.bcIdForThisWindow()) {
            console.error("getBcDataInMainWindow called in bc window. use getInWindowBcData instead");
            return;
          }
          return this.data.backgroundComposers.find(n => n.bcId === t);
        }
        setDisplayPreference(t, e) {
          this.setData("backgroundComposers", n => n.bcId === t, {
            displayPreference: e
          });
        }
        getDisplayPreference(t) {
          const e = this.data.backgroundComposers.find(n => n.bcId === t)?.displayPreference ?? (this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerState.defaultDisplayPreference4 || anl);
          return e === "peek" ? "chat" : e;
        }
      }, Xis = Ae([F(0, yi), F(1, kr), F(2, ia), F(3, cs), F(4, Vr), F(5, Om)], Xis), Cn(RA, Xis, 2);
    }
  });