var dyo,
  hyo,
  rH,
  v0t,
  _0t,
  Vuh,
  quh,
  zuh,
  Kuh,
  Yuh,
  Xuh,
  Zuh,
  pyo,
  Quh,
  myo,
  Juh,
  gyo,
  fyo,
  vyo,
  BXi,
  $3n,
  _yo,
  edh,
  PVt = W({
    "composerDataHandle.js"() {
      "use strict";

      I(), ii(), Fo(), eo(), we(), Vn(), Na(), Gmo(), If(), ent(), jJd(), sXv(), cB(), sVt(), rnt(), XCt(), yJd(), fv(), Vw(), I1(), Dgo(), Ks(), tH(), wo(), g_o(), zy(), ti(), gn(), Sx(), Lk(), Tp(), O0(), di(), B0(), Xn(), T3n(), iH(), E1(), Uuh(), c0(), dyo = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), hyo = e => {
        throw TypeError(e);
      }, rH = (e, t) => (n, i) => t(n, i, e), v0t = (e, t, n) => {
        if (t != null) {
          typeof t != "object" && typeof t != "function" && hyo("Object expected");
          var i, r;
          n && (i = t[dyo("asyncDispose")]), i === void 0 && (i = t[dyo("dispose")], n && (r = i)), typeof i != "function" && hyo("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), e.push([n, i, t]);
        } else n && e.push([n]);
        return t;
      }, _0t = (e, t, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
            return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
          },
          r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = e.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
            } catch (c) {
              r(c);
            }
            if (n) throw t;
          };
        return s();
      }, Vuh = 2, quh = .01, zuh = "composer_header_log_storage", Kuh = 1e6, Yuh = new Set(["fullConversationHeadersOnly", "conversationState"]), Xuh = 3e4, Zuh = 3, pyo = 6e4, Quh = 1e3, myo = 6e4, Juh = 1e3, gyo = "ofsContent", fyo = !1, vyo = new Set(), BXi = class {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
          this.onDidPersistComposer = e, this.markRootDirty = t, this.storageService = n, this.composerCheckpointStorageService = i, this.composerMessageStorageService = r, this.composerCodeBlockDiffStorageService = s, this.modelConfigService = o, this.adminSettingsService = a, this.experimentService = c, this.reactiveStorageService = l, this.metricsService = u, this.aiServerConfigService = h, this.workspaceContextService = p, this.gitContextService = g, this._composerLogService = f, this._durableOfsContent = new WeakMap(), this._durableHeaderLog = new WeakMap(), this._needsRootRewrite = new WeakSet(), this._headerLogGateExposed = !1, this._drafts = new Kgo(n, HJd);
        }
        registerSaveHook(e) {
          return this.storageService.cursorDiskKVOnShouldSave(e);
        }
        _applyDraft(e, t) {
          t !== void 0 && (e.text = t.text, e.richText = t.richText ?? e.richText);
        }
        _headerLogLayout(e) {
          const t = this.experimentService.checkFeatureGate(zuh, {
            disableExposureLog: e === "read" || this._headerLogGateExposed
          });
          return e === "persist" && (this._headerLogGateExposed = !0), t ? "chunked" : "inline";
        }
        async readComposerRoot(e, t, n = 2) {
          const i = this.getComposerDataStorageKey(e),
            r = await this.storageService.cursorDiskKVGet(i, t);
          if (!r) return;
          const s = JSON.parse(r);
          if (uKi(s)) {
            const c = s.headerLog,
              l = await jXd(this.storageService, e, c);
            return s.fullConversationHeadersOnly = l.headers, Reflect.deleteProperty(s, "headerLog"), l.damage.length > 0 ? n > 0 && (await this.storageService.cursorDiskKVGet(i, t)) !== r ? this.readComposerRoot(e, t, n - 1) : (Efe("composer header log damaged", {
              level: "warning",
              tags: {
                client_error_type: "composer_header_log_damage",
                damage: l.damage.join(",")
              },
              extra: {
                expected: c.count,
                found: l.headers.length,
                missingChunkIndexes: l.missingChunkIndexes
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
                chunkCount: c.chunkCount,
                bytesByChunk: l.bytesByChunk,
                aligned: l.aligned,
                generation: c.generation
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
          const o = await this.storageService.cursorDiskKVGetPrefixKeys(xFn(e));
          if (o.length === 0) return {
            parsed: s,
            durable: {
              kind: "inline",
              leftoverKeys: o
            },
            needsRootRewrite: !1
          };
          const a = await this.storageService.cursorDiskKVGetBatch(o);
          return s.fullConversationHeadersOnly = ezv({
            chunked: Jqv(a),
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
        needsRootRewrite(e) {
          return this._needsRootRewrite.has(e);
        }
        adoptHeaderLogState(e, t) {
          this._durableHeaderLog.set(t, this._durableHeaderLog.get(e)), this._durableHeaderLog.delete(e), this._needsRootRewrite.delete(e) ? this._needsRootRewrite.add(t) : this._needsRootRewrite.delete(t);
        }
        async load(e, t) {
          const [n, i] = await Promise.all([this.readComposerRoot(e, t), this._drafts.read(e)]);
          if (t(`[composer] getHandle: ${e} value=${n ? "exists" : "undefined"}`), !n) return;
          const r = await Wuh(n.parsed.conversationState);
          r !== void 0 && Snt.seedPersistedRoot(e, r);
          const s = await VYv(n.parsed, {
            composerCheckpointStorageService: this.composerCheckpointStorageService,
            composerMessageStorageService: this.composerMessageStorageService,
            composerCodeBlockDiffStorageService: this.composerCodeBlockDiffStorageService,
            ...this._modelConfigMigrationInputs(),
            storageService: this.storageService,
            workspaceContextService: this.workspaceContextService,
            gitContextService: this.gitContextService,
            composerLogService: this._composerLogService
          });
          return t(`[composer] getHandle: ${e} deserialized`), s.text && (i === void 0 && (await this._drafts.write(e, s).catch(() => {})), this.markRootDirty(e)), this._applyDraft(s, i), s.hasLoaded = !1, this._durableHeaderLog.set(s, n.durable), n.needsRootRewrite && this._needsRootRewrite.add(s), s;
        }
        async loadForPeek(e) {
          const [t, n] = await Promise.all([this.readComposerRoot(e), this._drafts.read(e)]);
          if (!t) return;
          const i = zYv(t.parsed);
          if (i) return i.modelConfig && (i.modelConfig = eJd({
            modelConfig: i.modelConfig,
            ...this._modelConfigMigrationInputs()
          })), this._applyDraft(i, n), i.hasLoaded = !1, i;
        }
        _modelConfigMigrationInputs() {
          return {
            modelConfigService: this.modelConfigService,
            availableModelIds: QQd(this.modelConfigService.getAvailableDefaultModels(), this.reactiveStorageService.applicationUserPersistentStorage.localProviderModelIds ?? []),
            isModelBlocked: e => this.adminSettingsService.isModelBlocked(e),
            isAutoSmartCostMigrationEnabled: () => this.experimentService.checkFeatureGate(Mgo, {
              disableExposureLog: !1
            })
          };
        }
        async loadOfsContent(e, t) {
          return ds_(this.storageService, e, t);
        }
        _reportRootFieldBytes(e, t, n) {
          const i = e.keyBytes.get("fullConversationHeadersOnly") ?? 0,
            r = t.kind === "chunked" ? t.bytesByChunk.reduce((u, h) => u + (h ?? 0), 0) : i,
            s = e.keyBytes.get("conversationState") ?? 0,
            o = e.json.length - i - s,
            a = [["conversation_state", s], ["headers", r], ["other", o]];
          for (const [u, h] of a) this.metricsService.distribution({
            stat: "renderer.composer.persist.root_field_bytes",
            value: h,
            tags: {
              ...n,
              field: u
            }
          });
          if (o < Kuh) return;
          const c = Huh(e.keyBytes, Yuh);
          if (!c) return;
          const l = c.key === "context" && e.nestedKeyBytes ? Huh(e.nestedKeyBytes) : void 0;
          this.metricsService.distribution({
            stat: "renderer.composer.persist.root_top_field_bytes",
            value: c.bytes,
            tags: {
              ...n,
              top_field: c.key,
              ...(l ? {
                top_context_field: l.key
              } : {})
            }
          });
        }
        async _resolveDurableHeaderLog(e, t) {
          const n = this._durableHeaderLog.get(e);
          return n?.kind === "chunked" && t === "chunked" ? n : n?.kind === "chunked" ? {
            kind: "inline",
            leftoverKeys: await this.storageService.cursorDiskKVGetPrefixKeys(xFn(e.composerId))
          } : n?.leftoverKeys !== void 0 ? {
            kind: "inline",
            leftoverKeys: n.leftoverKeys
          } : t === "inline" ? {
            kind: "inline",
            leftoverKeys: []
          } : {
            kind: "inline",
            leftoverKeys: await this.storageService.cursorDiskKVGetPrefixKeys(xFn(e.composerId))
          };
        }
        async persistLoadedComposer(e, t, n, i) {
          var r = [];
          try {
            const b = this._headerLogLayout("persist"),
              y = {
                "metrics.version": Vuh.toString(),
                trigger: i?.trigger ?? "unspecified",
                layout: b
              },
              w = i?.rootUnchanged !== !0 || i.draftChanged === !0 && !e.text,
              E = [],
              x = new Map();
            let A = this._durableOfsContent.get(e);
            for (const [q, z] of Object.entries(e.originalFileStates ?? {})) z?.content !== void 0 && (x.set(q, uyo(e.composerId, q)), A?.get(q) !== z.content && E.push({
              uriStr: q,
              content: z.content
            }));
            if (A) for (const q of A.keys()) x.has(q) || A.delete(q);
            if (w && E.length > 0) {
              var s = [];
              try {
                const q = v0t(s, U3n(n, "ofsWrite"));
                q.setAttribute("ofsEntryCount", E.length);
                const z = performance.now();
                await us_(this.storageService, e.composerId, E).then(() => {
                  A || (A = new Map(), this._durableOfsContent.set(e, A));
                  for (const {
                    uriStr: Z,
                    content: X
                  } of E) A.set(Z, X);
                }, Z => {
                  q.setError(Z instanceof Error ? Z : String(Z)), Jm(Z, {
                    tags: {
                      client_error_type: "persistLoadedComposer_ofsContent"
                    }
                  });
                });
                const Y = performance.now() - z;
                q.end(), this.metricsService.distribution({
                  stat: "renderer.composer.persist.ofs_write_ms",
                  value: Y,
                  tags: y
                });
              } catch (q) {
                var o = q,
                  a = !0;
              } finally {
                _0t(s, o, a);
              }
            }
            let M, D, L;
            if (w) {
              var c = [];
              try {
                const q = await this._resolveDurableHeaderLog(e, b),
                  z = v0t(c, U3n(n, "serialize")),
                  Y = performance.now(),
                  Z = i?.headerDirty?.freeze() ?? "all",
                  X = rXv({
                    composerId: e.composerId,
                    headers: e.fullConversationHeadersOnly,
                    keep: NJd(e),
                    dirty: Z,
                    durable: q,
                    layout: b,
                    generation: zn()
                  }),
                  K = Math.random() < quh,
                  Q = k3n({
                    source: "persist",
                    messageCount: e.fullConversationHeadersOnly.length
                  }, () => {
                    const ce = Wgo({
                        ...e,
                        queueItems: void 0,
                        text: "",
                        richText: ""
                      }, x.size > 0 ? x : void 0, X.rootField),
                      le = K ? $uh(ce, "context") : void 0;
                    return {
                      toSave: ce,
                      measured: le,
                      json: le?.json ?? Ggo(ce)
                    };
                  }),
                  te = Q.json;
                M = {
                  rootWithoutQueue: te,
                  plan: X,
                  headerDirty: Z
                }, D = Snt.snapshot(e.composerId), L = Wuh(Q.toSave.conversationState);
                const ee = performance.now() - Y,
                  ne = te.length + X.chunkBytesWritten;
                z.setAttribute("serializedBytes", ne), z.setAttribute("messageCount", e.fullConversationHeadersOnly.length), z.setAttribute("headerChunksWritten", X.writes.length), z.end();
                const oe = [["serialize_ms", ee], ["serialize_bytes", ne], ["root_bytes", te.length], ["header_chunks_written", X.writes.length], ["header_chunk_bytes", X.chunkBytesWritten]];
                for (const [ce, le] of oe) this.metricsService.distribution({
                  stat: `renderer.composer.persist.${ce}`,
                  value: le,
                  tags: y
                });
                Q.measured && this._reportRootFieldBytes(Q.measured, X.nextDurable, y);
              } catch (q) {
                var l = q,
                  u = !0;
              } finally {
                _0t(c, l, u);
              }
            }
            let O;
            if (e.createdFromBackgroundAgent?.shouldStreamMessages) {
              const q = e.agentSessionId !== void 0 ? e.createdFromBackgroundAgent?.kickoffMessageId : void 0,
                z = q !== void 0 ? e.fullConversationHeadersOnly.findIndex(Y => Y.bubbleId === q || Y.serverBubbleId === q) : -1;
              O = e.fullConversationHeadersOnly.filter((Y, Z) => {
                const X = z !== -1 && Z <= z,
                  K = Y.serverBubbleId !== void 0 && Y.serverBubbleId.length > 0,
                  Q = q === void 0 && TFn(Y);
                return X || K || Q;
              }).map(Y => e.conversationMap[Y.bubbleId]).filter(Y => Y !== void 0);
            } else O = Object.values(e.conversationMap);
            O = O.filter(q => q != null && !PCt(q)), t !== void 0 && (O = O.filter(q => t.has(q.bubbleId)));
            const F = v0t(r, U3n(n, "messageLoop"));
            F.setAttribute("persistedMessageCount", O.length), F.setAttribute("dirtyScoped", t !== void 0);
            const H = performance.now(),
              B = 5;
            for (let q = 0; q < O.length; q += B) {
              const z = O.slice(q, q + B);
              await Promise.all(z.map(Y => this.composerMessageStorageService.storeMessage(e.composerId, Y, void 0, {
                suppressPersistEvent: !0
              }).catch(Z => {
                throw F.setError(Z instanceof Error ? Z : String(Z)), Jm(Z, {
                  tags: {
                    client_error_type: "persistLoadedComposer"
                  }
                }), Z;
              }))), await new Promise(Y => setTimeout(Y, 0));
            }
            const G = performance.now() - H;
            F.end(), this.metricsService.distribution({
              stat: "renderer.composer.persist.message_loop_ms",
              value: G,
              tags: y
            }), await this._drafts.write(e.composerId, e);
            let j = !0;
            if (M !== void 0) {
              var h = [];
              try {
                const {
                    plan: q,
                    headerDirty: z
                  } = M,
                  Y = v0t(h, U3n(n, "kvSet")),
                  Z = performance.now();
                let X = !1,
                  K;
                const Q = this.getComposerDataStorageKey(e.composerId),
                  te = [[Q, _s_(M.rootWithoutQueue, e.queueItems)], ...q.writes, ...q.deletes],
                  ee = q.expectedGeneration === void 0 ? void 0 : Umo({
                    rootKey: Q,
                    generation: q.expectedGeneration
                  });
                let ne = !1;
                j = await this.storageService.cursorDiskKVSetBatch(te, ee).then(ce => ce ? (this._durableHeaderLog.set(e, q.nextDurable), i?.headerDirty?.commit(z), !0) : (ne = ee !== void 0, !1), ce => (Y.setError(ce instanceof Error ? ce : String(ce)), Jm(ce, {
                  tags: {
                    client_error_type: "persistLoadedComposer"
                  }
                }), X = !0, K = ce, !1));
                const oe = performance.now() - Z;
                if (Y.end(), this.metricsService.distribution({
                  stat: "renderer.composer.persist.kv_set_ms",
                  value: oe,
                  tags: y
                }), ne) return this.metricsService.increment({
                  stat: "renderer.composer.persist.header_log_conflict",
                  tags: y
                }), this._durableHeaderLog.set(e, {
                  kind: "inline"
                }), this.persistLoadedComposer(e, t, n, i);
                if (X && i?.throwOnRootFailure) throw K;
              } catch (q) {
                var p = q,
                  g = !0;
              } finally {
                _0t(h, p, g);
              }
            }
            if (j && D !== void 0 && L !== void 0) {
              const q = await L.catch(() => {});
              if (q !== void 0) {
                const z = Snt.createDiagnostic(D, q, Date.now()),
                  Y = Xr_(z);
                await is_({
                  serializedDiagnostic: Y,
                  persist: async Z => await this.storageService.cursorDiskKVSet(Auh(e.composerId), Z),
                  acknowledge: () => Snt.acknowledgePersisted(e.composerId, D, q)
                });
              }
            }
            j && this.onDidPersistComposer?.(e.composerId);
          } catch (b) {
            var f = b,
              v = !0;
          } finally {
            _0t(r, f, v);
          }
        }
        async deleteComposer(e) {
          await Promise.all([this.storageService.cursorDiskKVSet(this.getComposerDataStorageKey(e), void 0), this._drafts.delete(e), hs_(this.storageService, e), this.storageService.cursorDiskKVClearPrefix(xFn(e))]), await this.storageService.cursorDiskKVSet(Auh(e), void 0).catch(() => {}), Snt.forget(e);
        }
        getComposerDataStorageKey(e) {
          return PJd(e);
        }
      }, BXi = re([rH(2, _n), rH(3, WCt), rH(4, c7e), rH(5, ont), rH(6, Jy), rH(7, kw), rH(8, zr), rH(9, Co), rH(10, yp), rH(11, KS), rH(12, ei), rH(13, Gk), rH(14, gb)], BXi), $3n = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c) {
          super(), this.backend = e, this.composerWasLoadedHook = t, this.composerWasUnloadedHook = n, this.loadedComposers = i, this.logService = r, this.composerLogService = s, this.experimentService = o, this.experimentRefreshService = a, this.authenticationService = c, this.refById = new Map(), this._handleFinalizationRegistry = new FinalizationRegistry(u => this._onHandleCollected(u)), this._pendingCollectedFinalizations = new Set(), this._runFinalizationDrainWhenIdle = this._register(new on()), this._gcSweepTimer = this._register(new IE()), this._isManagerDisposed = !1, this.finalizingComposers = new Set(), this.dirtyComposers = new Set(), this._rootDirtyComposers = new Set(), this._draftDirtyComposers = new Set(), this._dirtyMessages = new Map(), this._persistingMessages = new Map(), this._headerDirty = new Map(), this.dirtyPersistScheduler = this._register(new sc(() => this.doDirtyPersistWhenIdle(), Xuh)), this.runDirtyPersistWhenIdle = this._register(new on()), this._persistTailByComposerId = new Map(), this._lruCache = new Map(), this._loadedAtByComposerId = new Map(), this._gcSafetyNetExperimentRequested = !1, this._register(this.experimentRefreshService.onDidRefreshStatsigIdentity(() => {
            this._gcSafetyNetExperimentRequested && this._hasTrackedHandleRefs() && this._startGcSafetyNetExperimentResolution();
          }));
          const l = this.backend.registerSaveHook?.(async u => {
            if (u !== TY.SHUTDOWN) return;
            const h = xl(this.loadedComposers.byId);
            await Promise.allSettled([...Object.values(h).map(p => {
              const g = this._dirtyMessages.get(p.composerId) ?? new Set();
              return this.persistLoadedComposer(p, g, void 0, {
                trigger: "shutdown"
              }).catch(f => {
                Jm(f, {
                  tags: {
                    client_error_type: "persistLoadedComposer"
                  }
                });
              });
            })]), this.dirtyComposers.clear(), this._rootDirtyComposers.clear(), this._draftDirtyComposers.clear(), this._dirtyMessages.clear(), this._persistingMessages.clear();
          });
          l && this._register(l), this.dirtyPersistScheduler.schedule();
        }
        dispose() {
          this._isManagerDisposed = !0, this.dirtyPersistScheduler.dispose(), this.runDirtyPersistWhenIdle.dispose();
          try {
            for (const e of Object.values(xl(this.loadedComposers.byId))) UKi({
              capabilities: (e.capabilities ?? []).filter(t => t instanceof Gq)
            });
          } finally {
            super.dispose();
          }
        }
        doDirtyPersistWhenIdle() {
          this.runDirtyPersistWhenIdle.value = jfe(() => {
            this.persistDirtyComposers(), this.dirtyPersistScheduler.schedule();
          });
        }
        markDirty(e) {
          this.dirtyComposers.add(e), this._rootDirtyComposers.add(e);
        }
        markDraftDirty(e) {
          this.dirtyComposers.add(e), this._draftDirtyComposers.add(e);
        }
        markMessageDirty(e, t) {
          this.dirtyComposers.add(e);
          let n = this._dirtyMessages.get(e);
          n || (n = new Set(), this._dirtyMessages.set(e, n)), n.add(t);
        }
        recordHeaderWrite(e, t) {
          this._headerDirty.get(e)?.record(t);
        }
        updateWithoutMarkingDirty(e, ...t) {
          const n = this.loadedComposers.getUntrackedSnapshot(e);
          this.loadedComposers.update(e, ...t);
          const i = n && qJd(t, n);
          i !== void 0 && i !== "all" && this.recordHeaderWrite(e, i);
        }
        isMessageDirty(e, t) {
          const n = t;
          return (this._dirtyMessages.get(e)?.has(n) ?? !1) || (this._persistingMessages.get(e)?.has(n) ?? !1);
        }
        getTrackedDirtyMessageIds(e) {
          return new Set([...(this._dirtyMessages.get(e) ?? []), ...(this._persistingMessages.get(e) ?? [])]);
        }
        async loadOfsContent(e, t) {
          const n = yr(() => this.loadedComposers.byId[e]);
          if (!n) return;
          const i = n.originalFileStates[t];
          if (!i) return;
          if (i.content !== void 0) return i.content;
          if (!i.contentKey) return;
          const r = await this.backend.loadOfsContent(e, t),
            s = r ?? "";
          return r === void 0 && this.logService.warn(`[composer] Missing ofsContent for ${i.contentKey} in ${e.slice(0, 8)}`), this.loadedComposers.update(e, "originalFileStates", t, "content", s), s;
        }
        async persistDirtyComposers() {
          if (this.dirtyComposers.size === 0) return;
          const e = [...this.dirtyComposers];
          this.dirtyComposers.clear();
          const t = new Map(),
            n = new Map(),
            i = new Map();
          for (const s of e) {
            const o = this._dirtyMessages.get(s),
              a = o ? new Set(o) : new Set();
            this._persistingMessages.set(s, a), this._dirtyMessages.delete(s), t.set(s, a), n.set(s, this._rootDirtyComposers.delete(s)), i.set(s, this._draftDirtyComposers.delete(s));
          }
          const r = xl(this.loadedComposers.byId);
          await Promise.allSettled(e.map(async s => {
            const o = r[s];
            if (!o) {
              this._persistingMessages.delete(s);
              return;
            }
            const a = t.get(s),
              c = i.get(s) ?? !1,
              l = n.get(s) ?? !0;
            try {
              await this.persistLoadedComposer(o, a, void 0, l ? {
                trigger: "dirty_tick"
              } : {
                trigger: "dirty_tick",
                rootUnchanged: !0,
                draftChanged: c
              }), this._persistingMessages.delete(s);
            } catch (u) {
              this._persistingMessages.delete(s);
              const h = t.get(s);
              if (xl(this.loadedComposers.byId)[s] !== void 0 && h && h.size > 0) {
                const g = this._dirtyMessages.get(s);
                if (g) for (const f of h) g.add(f);else this._dirtyMessages.set(s, new Set(h));
              }
              this.dirtyComposers.add(s), l && this._rootDirtyComposers.add(s), c && this._draftDirtyComposers.add(s), Jm(u, {
                tags: {
                  client_error_type: "persistDirtyComposer"
                }
              });
            }
          }));
        }
        runGarbageCollection() {
          this._evictExpiredLruEntries();
          for (const [e, t] of this.refById) t.type === "REF" && !t.ref.deref() && this._finalizeCollectedHandle(e);
        }
        _evictExpiredLruEntries() {
          const e = Date.now();
          for (const [t, n] of this._lruCache) e - n.touchedAt > pyo && this._lruCache.delete(t);
        }
        getGcSafetyNetSweepMs() {
          return this._gcSafetyNetSweepMs !== void 0 ? this._gcSafetyNetSweepMs : (this._gcSafetyNetExperimentRequested = !0, this._startGcSafetyNetExperimentResolution(), myo);
        }
        _startGcSafetyNetExperimentResolution() {
          this._isManagerDisposed || this._gcSafetyNetSweepMs !== void 0 || this._gcSafetyNetResolve !== void 0 || (this._gcSafetyNetResolve = this._resolveGcSafetyNetExperiment());
        }
        async _resolveGcSafetyNetExperiment() {
          try {
            await this.experimentRefreshService.whenStartupRefreshComplete(), await this.experimentRefreshService.whenAuthChangeRefreshComplete();
          } catch {}
          if (this._isManagerDisposed) return;
          const e = this.authenticationService.getCurrentAuthId();
          if (e === void 0 || !this.experimentRefreshService.isInitializedForIdentity(e)) {
            this._gcSafetyNetResolve = void 0;
            return;
          }
          const t = this.experimentService.getExperimentParam("composer_gc_safety_net_1s", "enabled", {
            disableExposureLog: !1
          }) === !0;
          this._gcSafetyNetSweepMs = t ? Juh : myo, this._armGcSweepTimer();
        }
        _armGcSweepTimer() {
          if (this._isManagerDisposed) return;
          const e = Date.now();
          let t;
          if (this._lruCache.size > 0) {
            let n = 1 / 0;
            for (const i of this._lruCache.values()) n = Math.min(n, i.touchedAt + pyo);
            t = Math.max(e + Quh, n);
          } else if (this._hasTrackedHandleRefs()) t = e + this.getGcSafetyNetSweepMs();else {
            this._gcSweepDeadlineMs = void 0, this._gcSweepTimer.cancel();
            return;
          }
          this._gcSweepDeadlineMs !== void 0 && this._gcSweepDeadlineMs <= t || (this._gcSweepDeadlineMs = t, this._gcSweepTimer.cancelAndSet(() => {
            this._gcSweepDeadlineMs = void 0, this.runGarbageCollection(), this._armGcSweepTimer();
          }, t - e));
        }
        _hasTrackedHandleRefs() {
          for (const e of this.refById.values()) if (e.type === "REF") return !0;
          return !1;
        }
        _onHandleCollected(e) {
          this._isManagerDisposed || (this._pendingCollectedFinalizations.add(e), this._armFinalizationDrain());
        }
        _armFinalizationDrain() {
          this._isManagerDisposed || this._runFinalizationDrainWhenIdle.value !== void 0 || this._pendingCollectedFinalizations.size === 0 || (this._runFinalizationDrainWhenIdle.value = jfe(e => {
            this._runFinalizationDrainWhenIdle.clear(), this._drainPendingFinalizations(() => e.timeRemaining() > 0);
          }));
        }
        _drainPendingFinalizations(e) {
          for (const t of this._pendingCollectedFinalizations) if (this._pendingCollectedFinalizations.delete(t), this._finalizeCollectedHandle(t), !e()) break;
          this._armFinalizationDrain();
        }
        _finalizeCollectedHandle(e) {
          const t = this.refById.get(e);
          t?.type === "REF" && !t.ref.deref() && this.startFinalization(e, t.deleteOnUnload).finally(() => {
            this.refById.get(e)?.type === "FINALIZING" && this.refById.delete(e), this._armGcSweepTimer();
          });
        }
        startFinalization(e, t) {
          const n = this.finalizeComposer(e, t);
          return this.refById.set(e, {
            type: "FINALIZING",
            promise: n
          }), n;
        }
        async finalizeComposer(e, t) {
          if (this.finalizingComposers.has(e)) {
            const i = new Error(`[composer] Invariant violation: double finalization for composer: ${e}`);
            this.composerLogService.error(i.message), Jm(i, {
              tags: {
                client_error_type: "composer_invariant_violation",
                force_upload: "forced"
              }
            });
            return;
          }
          const n = xl(this.loadedComposers.byId)[e];
          if (n) {
            this.finalizingComposers.add(e);
            try {
              UKi(n), this.composerWasUnloadedHook(e);
              const i = new Set(this._dirtyMessages.get(e)),
                r = this._persistingMessages.get(e);
              if (r) for (const o of r) i.add(o);
              this.loadedComposers.delete(e), this._loadedAtByComposerId.delete(e), this._dirtyMessages.delete(e), this._persistingMessages.delete(e), this._headerDirty.delete(e);
              const s = this.refById.get(e);
              s?.type === "REF" && s.ref.deref()?.clearCachedData(), t ? await this.deletePersistedComposer(e) : IFn(n) || (await this.persistLoadedComposer(n, i, void 0, {
                trigger: "finalize"
              }));
            } finally {
              this.finalizingComposers.delete(e);
            }
          }
        }
        async persistLoadedComposer(e, t, n, i) {
          const r = e.composerId,
            s = e,
            o = this._persistTailByComposerId.get(r) ?? Promise.resolve(),
            c = (async () => {
              {
                var u = [];
                try {
                  const v = v0t(u, U3n(n, "queueWait"));
                  await o.catch(() => {});
                } catch (v) {
                  var h = v,
                    p = !0;
                } finally {
                  _0t(u, h, p);
                }
              }
              const g = xl(this.loadedComposers.byId)[r] ?? s,
                f = i?.trigger === "finalize" || i?.trigger === "shutdown";
              await this.backend.persistLoadedComposer(g, t, n, {
                ...i,
                headerDirty: f ? void 0 : this._headerDirty.get(r)
              });
            })(),
            l = c.catch(() => {});
          this._persistTailByComposerId.set(r, l);
          try {
            await c;
          } finally {
            this._persistTailByComposerId.get(r) === l && this._persistTailByComposerId.delete(r);
          }
        }
        async deletePersistedComposer(e) {
          const n = (this._persistTailByComposerId.get(e) ?? Promise.resolve()).catch(() => {}).then(() => this.backend.deleteComposer(e)),
            i = n.catch(() => {});
          this._persistTailByComposerId.set(e, i);
          try {
            await n;
          } finally {
            this._persistTailByComposerId.get(e) === i && this._persistTailByComposerId.delete(e);
          }
        }
        async restoreLoadedComposerFromDisk(e) {
          const t = await this.backend.load(e, () => {});
          if (!t) return;
          const n = this.loadedComposers.getUntrackedSnapshot(e);
          if (!n) return;
          const i = t.conversationCheckpointLastUpdatedAt ?? 0,
            r = n.conversationCheckpointLastUpdatedAt ?? 0;
          if (i <= r) return;
          const s = {
            ...t
          };
          delete s.capabilities, delete s.hasLoaded, this.loadedComposers.update(e, s), this.backend.adoptHeaderLogState?.(t, n), this.backend.needsRootRewrite?.(n) && this.markDirty(e);
        }
        getHandleIfLoaded(e) {
          const t = this.refById.get(e);
          if (t?.type === "REF") {
            const n = t.ref.deref();
            if (n) return n;
          }
        }
        async peekComposerData(e) {
          for (;;) {
            const t = this.refById.get(e);
            if (t?.type === "LOADING") {
              const i = await t.promise;
              if (this.refById.get(e) !== t) continue;
              if (i) return {
                source: "memory",
                handle: i
              };
            }
            if (t?.type === "REF") {
              const i = t.ref.deref();
              if (i) return {
                source: "memory",
                handle: i
              };
              this._finalizeCollectedHandle(e);
              continue;
            }
            if (t?.type === "FINALIZING" && (await t.promise, this.refById.get(e) !== t)) continue;
            const n = await this._loadComposerDataForPeek(e);
            if (this.refById.get(e) === t) return n;
          }
        }
        async _loadComposerDataForPeek(e) {
          try {
            const t = await this.backend.loadForPeek?.(e);
            return t ? {
              source: "storage",
              data: t
            } : void 0;
          } catch (t) {
            this.logService.error("[composer] Error peeking composer data:", t);
            return;
          }
        }
        getComposerDataIfLoaded(e) {
          return yr(() => this.loadedComposers.byId[e]);
        }
        getHandleLifecycle(e) {
          const t = this._loadedAtByComposerId.get(e),
            n = this.refById.get(e);
          return n === void 0 ? {
            state: "untracked",
            loadedAtMs: t
          } : n.type === "LOADING" ? {
            state: "loading",
            loadedAtMs: t
          } : n.type === "FINALIZING" ? {
            state: "finalizing",
            loadedAtMs: t
          } : {
            state: n.ref.deref() ? "live" : "collected-pending-finalization",
            loadedAtMs: t
          };
        }
        pushComposer(e) {
          const t = this.getHandleIfLoaded(e.composerId);
          if (t) return t;
          if (!this.refById.has(e.composerId)) return this.registerComposer(e);
        }
        createHandle(e) {
          return new _yo(e, this);
        }
        createWeakRef(e) {
          return new WeakRef(e);
        }
        registerComposer(e) {
          const t = this.createHandle(e.composerId);
          return this.refById.set(e.composerId, {
            type: "REF",
            ref: this.createWeakRef(t),
            deleteOnUnload: !1
          }), this._handleFinalizationRegistry.register(t, e.composerId), this._loadedAtByComposerId.set(e.composerId, Date.now()), this._headerDirty.set(e.composerId, new KJd()), this.loadedComposers.add(e), this._armGcSweepTimer(), this.composerWasLoadedHook(t.data), t;
        }
        async deleteComposer(e) {
          this._lruCache.delete(e), this._loadedAtByComposerId.delete(e), this._dirtyMessages.delete(e), this._persistingMessages.delete(e), this._headerDirty.delete(e);
          const t = this.refById.get(e);
          t?.type === "REF" ? (await this.startFinalization(e, !0), this.refById.delete(e)) : t?.type === "LOADING" ? t.deleteOnUnload = !0 : t?.type === "FINALIZING" ? (await t.promise, await this.deletePersistedComposer(e)) : await this.deletePersistedComposer(e), this._armGcSweepTimer();
        }
        async unloadComposer(e) {
          this.refById.get(e)?.type === "REF" && (this._lruCache.delete(e), await this.startFinalization(e, !1), this.refById.get(e)?.type === "FINALIZING" && this.refById.delete(e), this._armGcSweepTimer());
        }
        _touchLruCache(e, t) {
          for (this._lruCache.delete(e), this._lruCache.set(e, {
            handle: t,
            touchedAt: Date.now()
          }); this._lruCache.size > Zuh;) {
            const n = this._lruCache.keys().next().value;
            this._lruCache.delete(n);
          }
          this._armGcSweepTimer();
        }
        async getHandle(e, t, n) {
          var i = [];
          try {
            const o = v0t(i, zFt({
                parentSpanContext: n,
                name: "ComposerDataHandleStorageBackend.getHandle"
              })),
              a = await this._resolveHandle(e, t ?? (() => {}));
            return a && this._touchLruCache(e, a), a;
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            _0t(i, r, s);
          }
        }
        async _resolveHandle(e, t) {
          const n = this.refById.get(e);
          if (n?.type === "LOADING") return n.promise;
          if (n?.type === "FINALIZING") await n.promise;else if (n?.type === "REF") {
            const s = n.ref.deref();
            if (s) return s;
            await this.startFinalization(e, n.deleteOnUnload);
          }
          const i = this.refById.get(e);
          if (i?.type === "LOADING") return i.promise;
          if (i?.type === "REF") {
            const s = i.ref.deref();
            if (s) return s;
          }
          const r = this.loadFromStorage(e, t);
          return this.refById.set(e, {
            type: "LOADING",
            promise: r
          }), r;
        }
        async loadFromStorage(e, t) {
          const n = !fyo;
          n && (fyo = !0, Vl("code/willLoadComposerFromStorage"));
          try {
            const i = await this.backend.load(e, t).catch(s => {
                t(`[composer] getHandle: ${e} error=${s.stack}`);
              }),
              r = this.refById.get(e);
            if (r?.type === "LOADING" && r.deleteOnUnload) {
              t(`[composer] getHandle: ${e} delete requested during load`), await this.deletePersistedComposer(e), this.refById.delete(e);
              return;
            }
            if (i) {
              const s = this.registerComposer(i);
              return this.backend.needsRootRewrite?.(i) && this.markDirty(e), s;
            }
            this.refById.delete(e);
            return;
          } catch (i) {
            t(`[composer] getHandle: ${e} error=${i.stack}`), this.refById.delete(e), this.composerLogService.error("[composer] Error loading composer data:", i);
            return;
          } finally {
            n && Vl("code/didLoadComposerFromStorage");
          }
        }
      }, $3n = re([rH(4, Gn), rH(5, gb), rH(6, zr), rH(7, w8), rH(8, Xs)], $3n), _yo = class {
        constructor(e, t) {
          this.composerId = e, this.manager = t, this.__GC_COMPOSER_DATA_HANDLE__ = !0, this.setData = (...n) => {
            const i = this.manager.loadedComposers.getUntrackedSnapshot(this.composerId);
            if (i === void 0) {
              this.manager.composerLogService.warn("[composer] Attempting to set data on unloaded composer:", this.composerId);
              return;
            }
            if (this.manager.loadedComposers.update(this.composerId, ...n), tXv(n) ? this.manager.markDraftDirty(this.composerId) : n[0] !== "conversationMap" && (this.manager.markDirty(this.composerId), this.manager.recordHeaderWrite(this.composerId, qJd(n, i))), n[0] === "conversationMap" && typeof n[1] == "string") this.manager.markMessageDirty(this.composerId, n[1]);else if (n[0] === "conversationMap" && typeof n[1] == "object" && n[1] !== null) for (const c of Object.keys(n[1])) this.manager.markMessageDirty(this.composerId, c);else if (typeof n[0] == "object" && n[0] !== null && "conversationMap" in n[0]) {
              const c = n[0].conversationMap;
              if (typeof c == "object" && c !== null) for (const l of Object.keys(c)) this.manager.markMessageDirty(this.composerId, l);
            } else if (n[0] === "conversationMap" && typeof n[1] == "function" || typeof n[0] == "function") {
              const c = yr(() => this.manager.loadedComposers.byId[this.composerId]);
              for (const l of Object.keys(c?.conversationMap ?? {})) this.manager.markMessageDirty(this.composerId, l);
            }
            const r = n[0],
              s = n[1],
              o = r === "fullConversationHeadersOnly" && typeof s != "number",
              a = typeof r == "object" && r !== null && "fullConversationHeadersOnly" in r;
            if (o || a) {
              const c = yr(() => this.manager.loadedComposers.byId[this.composerId]);
              c && ps_(this.composerId, c.fullConversationHeadersOnly, "setData");
            }
          };
        }
        get data() {
          const e = this.manager.loadedComposers.getUntrackedSnapshot(this.composerId),
            t = this._cachedData;
          if (t !== void 0 && e === this._cachedDataRaw) return t;
          this.clearCachedData();
          const n = yr(() => this.manager.loadedComposers.byId[this.composerId]);
          if (!n) throw new m_o();
          return this._cachedDataRaw = e, this._cachedData = n, n;
        }
        clearCachedData() {
          this._cachedData = void 0, this._cachedDataRaw = void 0;
        }
        restore() {
          return this.manager.restoreLoadedComposerFromDisk(this.composerId);
        }
      }, edh = class {
        constructor(e) {
          this.setData = (...t) => {
            this.loadedComposerData[1](...t);
          }, this.loadedComposerData = e;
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
  UXi,
  tdh,
  ndh,
  byo,
  yyo,
  idh,
  rdh,
  Syo,
  sdh,
  kyo = W({
    "backgroundComposerConstants.js"() {
      "use strict";

      I(), UXi = "workbench.view.backgroundAgent.content", tdh = "workbench.action.backgroundComposer.restartSetup", ndh = "workbench.action.backgroundComposer.startSetup", byo = 100, yyo = 200, idh = 1024 * 1024, rdh = 3e3, Syo = "chat", sdh = ["package-lock.json", "yarn.lock", "pnpm-lock.yaml", "Cargo.lock", ".lock", ".lockfile"];
    }
  }),
  iE,
  $Xi,
  e9 = W({
    "backgroundComposerDataService.js"() {
      "use strict";

      I(), nt(), we(), Mn(), Vn(), di(), qjt(), xo(), zy(), PVt(), Na(), A_(), jr(), Wi(), Qt(), Vw(), kyo(), iE = vn("backgroundComposerDataService"), $Xi = class extends Ee {
        constructor(e, t, n, i, r, s) {
          super(), this.storageService = e, this.workspaceContextService = t, this.reactiveStorageService = n, this.workbenchEnvironmentService = i, this.fileService = r, [this.data, this.setData] = qqv(s);
          const o = $Xd(e, D_n),
            [a, c] = DV(o);
          this.persistentData = a, this.setPersistentData = c;
          const l = HXd(e, t, P_n),
            [u, h] = DV(l);
          this.workspacePersistentData = u, this.setWorkspacePersistentData = h, this._register(this.storageService.onDidChangeValue(-1, D_n, this._register(new We()))(p => {
            if (!p.external) return;
            const g = $Xd(e, D_n);
            this.setPersistentData(g);
          })), this._register(this.storageService.onDidChangeValue(1, P_n, this._register(new We()))(p => {
            if (!p.external) return;
            const g = HXd(e, t, P_n);
            this.setWorkspacePersistentData(g);
          })), this.setupEnvironmentJsonWatcher();
        }
        bcIdForThisWindow() {
          const e = this.workbenchEnvironmentService.remoteAuthority;
          if (e) return aG(e);
        }
        isBackgroundWindow() {
          return this.bcIdForThisWindow() !== void 0;
        }
        setupEnvironmentJsonWatcher() {
          const e = this.workspaceContextService.getWorkspace().folders.at(0)?.uri;
          if (!e) {
            this.setData("hasEnvironmentJsonOnDisk", !1);
            return;
          }
          const t = Ae.joinPath(e, ".cursor/environment.json");
          if (!t) {
            this.setData("hasEnvironmentJsonOnDisk", !1);
            return;
          }
          this.environmentJsonUri = t, this.checkEnvironmentJsonExists(), this._register(this.fileService.watch(t)), this._register(this.fileService.onDidFilesChange(n => {
            (n.contains(t, 1) || n.contains(t, 2)) && this.checkEnvironmentJsonExists();
          }));
        }
        async checkEnvironmentJsonExists() {
          if (!this.environmentJsonUri) {
            this.setData("hasEnvironmentJsonOnDisk", !1);
            return;
          }
          try {
            const e = await this.fileService.exists(this.environmentJsonUri);
            this.setData("hasEnvironmentJsonOnDisk", e);
          } catch (e) {
            console.error(`[Environment JSON] Error checking if environment.json exists: ${e}`), this.setData("hasEnvironmentJsonOnDisk", !1);
          }
        }
        getBackgroundComposerEnv() {
          return this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerEnv ?? "prod";
        }
        saveWorkspacePersistentData() {
          this.storageService.store(P_n, JSON.stringify(this.workspacePersistentData), 1, 1);
        }
        savePersistentData() {
          try {
            const e = UXd();
            this.storageService.store(D_n, JSON.stringify(this.persistentData), e, 1);
          } catch (e) {
            console.warn(`Error saving background composer data: ${e}`);
          }
        }
        getBackgroundComposerFollowUpInputDataHandle() {
          if (!this.data.backgroundComposerFollowUpInputData) throw new Error("No background composer follow up input data");
          return FXi(this.data.backgroundComposerFollowUpInputData);
        }
        focusBackgroundComposerFollowUp() {
          this.data.isBranchSelectorOpen || this.data.backgroundComposerFollowUpInputBoxDelegate.focus();
        }
        doesInWindowBCHaveDiffsReactive() {
          const e = this.data.inWindowBackgroundComposer?.detailedDiff;
          return (e && (e.diff && e.diff.diffs && e.diff.diffs.length > 0 || e.submoduleDiffs && e.submoduleDiffs.some(n => n.diff && n.diff.diffs && n.diff.diffs.length > 0))) ?? !1;
        }
        getInWindowBcData() {
          if (this.bcIdForThisWindow()) return this.data.inWindowBackgroundComposer;
        }
        getBcDataInMainWindow(e) {
          if (this.bcIdForThisWindow()) {
            console.error("getBcDataInMainWindow called in bc window. use getInWindowBcData instead");
            return;
          }
          return this.data.backgroundComposers.find(n => n.bcId === e);
        }
        setDisplayPreference(e, t) {
          this.setData("backgroundComposers", n => n.bcId === e, {
            displayPreference: t
          });
        }
        getDisplayPreference(e) {
          const t = this.data.backgroundComposers.find(n => n.bcId === e)?.displayPreference ?? (this.reactiveStorageService.applicationUserPersistentStorage.backgroundComposerState.defaultDisplayPreference4 || Syo);
          return t === "peek" ? "chat" : t;
        }
      }, $Xi = re([C(0, _n), C(1, ei), C(2, Co), C(3, nr), C(4, Mi), C(5, Jy)], $Xi), un(iE, $Xi, 2);
    }
  });