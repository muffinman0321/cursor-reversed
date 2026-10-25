_dropOrphanedBubbleHeaders(t, e, n, i, r) {
          const s = i.filter(l => r?.[l] === void 0);
          if (s.length === 0) return n;
          const o = new Set(s),
            a = n.filter(l => !o.has(l.bubbleId));
          if (a.length === 0) throw new Error(`[composer] Failed to clone stored messages: ${s.join(", ")}`);
          return t.fullConversationHeadersOnly = t.fullConversationHeadersOnly.filter(l => !o.has(l.bubbleId)), this._metricsService.increment({
            stat: "composer.deepCloneComposer.orphanedHeadersDropped",
            value: s.length
          }), hR0(e, s, n.length), a;
        }
        async deepCloneComposer(t, e, n) {
          const i = performance.now();
          e = e ?? xi();
          const r = n?.cloneState ?? {
              composerIdRemap: new Map()
            },
            s = new WeakMap(),
            o = K => {
              if (K === null || typeof K != "object" || K instanceof st) return K;
              if (K instanceof Rm) return K.clone();
              if (K instanceof Uint8Array) return new Uint8Array(K);
              if (s.has(K)) return s.get(K);
              if (Array.isArray(K)) {
                const Y = [];
                s.set(K, Y);
                for (const Q of K) Y.push(o(Q));
                return Y;
              }
              const G = {};
              s.set(K, G);
              for (const [Y, Q] of Object.entries(K)) G[Y] = o(Q);
              return G;
            },
            a = K => o($Fe(K)),
            l = K => K === "running" || K === "loading" ? "cancelled" : K,
            c = $Fe(t);
          r.composerIdRemap.set(c.composerId, e);
          const {
              capabilities: u,
              conversationActionManager: d,
              agentSessionId: h,
              ...p
            } = c,
            f = c.composerId,
            g = c.conversationMap,
            _ = K => {
              const G = K.toolFormerData;
              if (!G || G.tool !== St.TASK_V2) return K;
              const Y = G.additionalData,
                Q = Y?.composerData;
              if (!Q) return K;
              const X = $Fe(Q),
                {
                  capabilities: ee,
                  conversationActionManager: te,
                  agentSessionId: ie,
                  ...re
                } = X,
                se = {
                  ...re,
                  capabilities: []
                },
                oe = l(Y?.status ?? "pending");
              return {
                ...K,
                toolFormerData: {
                  ...G,
                  additionalData: {
                    ...(Y ?? {
                      status: oe
                    }),
                    status: oe,
                    composerData: se
                  }
                }
              };
            },
            b = {};
          if (g) for (const [K, G] of Object.entries(g)) {
            const Y = G.toolFormerData;
            if (Y && Y.tool === St.TASK_V2) {
              const Q = Y.additionalData;
              if (Q?.composerData) {
                const ee = l(Q?.status ?? "pending");
                b[K] = {
                  ...G,
                  toolFormerData: {
                    ...Y,
                    additionalData: {
                      ...(Q ?? {
                        status: ee
                      }),
                      status: ee,
                      composerData: void 0
                    }
                  }
                };
                continue;
              }
            }
            b[K] = G;
          }
          const {
              conversationMap: y,
              ...S
            } = p,
            k = {
              ...wF(c.modelConfig, e),
              ...a(S),
              conversationMap: {}
            };
          k.composerId = e;
          const w = K => q2i(K) ?? new mg();
          k.conversationState = w(k.conversationState), k.status === "generating" && (k.status = "aborted");
          const T = c.fullConversationHeadersOnly ?? [],
            I = BPf(T);
          k.conversationState.goalState = void 0;
          const A = {},
            P = new _be(mRg);
          for (const [K, G] of Object.entries(b)) {
            const Y = a(_(G));
            Y.bubbleId = K, Y.conversationState && (Y.conversationState = w(Y.conversationState), Y.conversationState.goalState = void 0), A[K] = Y, await P.yieldIfExhausted();
          }
          k.conversationMap = A;
          const M = new Set([k.conversationState]);
          for (const K of Object.values(k.conversationMap)) K.type === qr.HUMAN && M.add(K.conversationState);
          const N = await this._composerMessageStorageService.copyMessages(f, e, I),
            O = this._dropOrphanedBubbleHeaders(k, f, T, N.missing, g),
            U = new Set(N.copied);
          await Promise.all(Object.values(k.conversationMap).filter(K => !U.has(K.bubbleId)).map(K => this._composerMessageStorageService.storeMessage(e, K))), await Promise.all([this._composerCheckpointStorageService.copyComposerCheckpoints({
            srcComposerId: f,
            destComposerId: e
          }), this._composerCodeBlockDiffStorageService.copyComposerDiffs({
            srcComposerId: f,
            destComposerId: e
          })]);
          const j = k.codeBlockData;
          for (const K of Object.keys(j)) for (const G of Object.values(j[K])) G.applyGenerationUUID = void 0, G.latestApplyGenerationUUID = void 0, G.status === "generating" && (G.status = "completed"), G.status === "applying" && (G.status = "cancelled");
          {
            const K = [],
              G = new Set(Evl(O, St.TASK_V2));
            if (g) for (const [Q, X] of Object.entries(g)) X.toolFormerData?.tool === St.TASK_V2 && G.add(Q);
            const Y = k.conversationMap;
            for (const Q of G) {
              const X = async () => {
                const ee = Y[Q];
                return ee || (await this._composerMessageStorageService.retrieveMessagesBatch(e, [Q])).get(Q);
              };
              K.push((async () => {
                let ee;
                try {
                  let te = g?.[Q];
                  te || (te = (await this._composerMessageStorageService.retrieveMessagesBatch(f, [Q])).get(Q));
                  const ie = te?.toolFormerData;
                  if (!ie || ie.tool !== St.TASK_V2) return;
                  const re = ie.additionalData;
                  if (ee = await X(), !ee?.toolFormerData || ee.toolFormerData.tool !== St.TASK_V2) return;
                  let se = re?.composerData;
                  if (!se && re?.subagentComposerId) {
                    const fe = await this._composerDataService.getComposerHandleById(re.subagentComposerId);
                    se = fe ? this._composerDataService.getComposerData(fe) : void 0;
                  }
                  if (!se) return;
                  const oe = `${lIt}${xi()}`,
                    le = await this.deepCloneComposer(se, oe, {
                      skipCapabilities: !0,
                      cloneState: r
                    }),
                    ce = [],
                    ae = se.capabilities;
                  if (Array.isArray(ae)) {
                    const fe = [...ae];
                    for (const be of fe) {
                      if (be instanceof lie) {
                        const ge = be.toJSON();
                        ce.push({
                          type: ge.type,
                          data: a(ge.data)
                        });
                        continue;
                      }
                      if (be && typeof be == "object") {
                        const ge = be,
                          _e = ge.type,
                          Ee = ge.data;
                        typeof _e == "number" && Ee !== void 0 && ce.push({
                          type: _e,
                          data: a(Ee)
                        });
                      }
                    }
                  }
                  le.capabilities = ce, await this._composerDataService.appendSubComposer(le);
                  const de = ee.toolFormerData;
                  if (!de || de.tool !== St.TASK_V2) return;
                  const ue = de.additionalData,
                    pe = l(ue?.status ?? "pending");
                  de.additionalData = {
                    ...(ue ?? {
                      status: pe
                    }),
                    status: pe,
                    composerData: le,
                    subagentComposerId: oe
                  };
                  const me = k.subagentComposerIds ??= [];
                  bR0(me, oe), await this._composerMessageStorageService.storeMessage(e, ee);
                } catch (te) {
                  this._composerLogService.error(`[composer] Failed to clone TASK_V2 subagent ${Q}:`, te);
                  const ie = "cancelled",
                    re = ee ?? (await X());
                  if (re?.toolFormerData && re.toolFormerData.tool === St.TASK_V2) {
                    const se = re.toolFormerData.additionalData;
                    re.toolFormerData.additionalData = {
                      ...(se ?? {
                        status: ie
                      }),
                      status: ie,
                      composerData: void 0,
                      subagentComposerId: void 0
                    }, await this._composerMessageStorageService.storeMessage(e, re);
                  }
                }
              })());
            }
            await Promise.all(K);
          }
          for (const K of M) hRg(K, r.composerIdRemap);
          const $ = Object.values(k.conversationMap).filter(K => K.type === qr.HUMAN).map(K => this._composerMessageStorageService.storeMessage(e, K)),
            H = O.filter(K => K.type === qr.HUMAN && k.conversationMap[K.bubbleId] === void 0).map(K => K.bubbleId);
          if (H.length > 0) {
            const K = await this._composerMessageStorageService.retrieveMessagesBatch(e, H);
            for (const G of K.values()) SR0(G.conversationState, r.composerIdRemap) && (G.conversationState && (G.conversationState.goalState = void 0), hRg(G.conversationState, r.composerIdRemap), $.push(this._composerMessageStorageService.storeMessage(e, G)));
          }
          await Promise.all($);
          const W = [],
            z = [...(t.subComposerIds ?? [])];
          if (z.length > 0) for (const K of z) try {
            const G = await this._composerDataService.getComposerHandleById(K);
            if (G) {
              const Y = xi();
              W.push(Y), r.composerIdRemap.set(K, Y);
              const Q = await this.deepCloneComposer(G.data, Y, {
                cloneState: r
              });
              await this._composerDataService.appendSubComposer(Q);
            }
          } catch (G) {
            this._composerLogService.error(`[composer] Failed to clone subComposer ${K}:`, G);
          }
          if (k.subComposerIds = W, k.subagentComposerIds = _R0(k.subagentComposerIds, r.composerIdRemap), k.selectedSubComposerId && (k.selectedSubComposerId = r.composerIdRemap.get(k.selectedSubComposerId) ?? k.selectedSubComposerId), k.subagentInfo?.parentComposerId && (k.subagentInfo.parentComposerId = r.composerIdRemap.get(k.subagentInfo.parentComposerId) ?? k.subagentInfo.parentComposerId), yR0(k.codeBlockData, r.composerIdRemap), !n?.skipCapabilities) {
            const K = t.capabilities.map(G => ({
              type: G.type,
              data: a(G.toJSON().data)
            }));
            k.capabilities = mbe(this._instantiationService, e, {
              savedCapabilityData: K
            });
          }
          if (!Rl.localMode && this._experimentService.checkFeatureGate("clone_blob_upload", {
            disableExposureLog: !1
          }) && this._cursorAuthenticationService.reactivePrivacyMode() !== !0) {
            let K = "";
            const G = t.fullConversationHeadersOnly ?? [],
              Y = t.conversationMap;
            for (let Q = G.length - 1; Q >= 0; Q--) {
              const X = Y[G[Q].bubbleId];
              if (X?.requestId) {
                K = X.requestId;
                break;
              }
            }
            K || (K = t.latestChatGenerationUUID ?? xi()), this._blobUploadService.notifyClone({
              conversationId: k.composerId,
              sourceConversationId: t.composerId,
              sourceRequestId: K
            });
          }
          return this._metricsService.distribution({
            stat: "composer.deepCloneComposer",
            value: performance.now() - i,
            tags: {
              messageCount: String(I.length)
            }
          }), k;
        }
        async extractSummaryFromSubagent(t) {
          const e = this._composerDataService.getHandleIfLoaded(t),
            n = e ? this._composerDataService.getLoadedConversation(e) : [];
          if (!n || n.length === 0) throw new Uts({
            clientVisibleErrorMessage: "Failed to get subagent conversation",
            modelVisibleErrorMessage: "Tool call failed",
            actualErrorMessage: "No conversation found for subagent composer"
          });
          const i = n[n.length - 1];
          return i.type === qr.HUMAN ? "" : i.text || "Task completed";
        }
        shouldSuggestPlanMode(t) {
          if (!this._composerModesService.getAllModes().find(l => l.id === "plan") || !t || t.trim().length === 0) return !1;
          const i = ["plan", "planning", "refactor", "migrate", "restructure", "design", "architect", "spec", "specify", "outline", "draft", "blueprint", "proposal", "roadmap", "strategy", "approach", "steps", "checklist", "timeline", "milestones", "phased", "staged", "rollout", "implementation", "execution", "workflow", "scope", "estimate", "breakdown", "roadmap", "todo", "acceptance criteria", "definition of done", "\u8BA1\u5212", "\u91CD\u6784", "\u8FC1\u79FB", "\u91CD\u7EC4", "\u8BBE\u8BA1", "\u65B9\u6848", "\u8DEF\u7EBF\u56FE", "\u6B65\u9AA4", "\u8349\u6848", "\u84DD\u56FE", "\u7B56\u7565", "\u5DE5\u4F5C\u6D41", "\u65F6\u95F4\u8868", "\u9636\u6BB5\u6027", "\u6267\u884C", "\u8303\u56F4", "\u4F30\u7B97", "\u4EFB\u52A1\u5206\u89E3", "\u9A8C\u6536\u6807\u51C6", "\u5B8C\u6210\u5B9A\u4E49", "jihua", "chonggou", "qianyi", "chongzu", "sheji", "fangan", "luxiantu", "buzhou", "caoan", "lantu", "celue", "gongzuoliu", "shijianbiao", "jieduanxing", "zhixing", "fanwei", "gusun", "renwufenjie", "yanshoubiaozhun", "wanchengdingyi", "\u092F\u094B\u091C\u0928\u093E", "\u092A\u0941\u0928\u0930\u094D\u0917\u0920\u0928", "\u0938\u094D\u0925\u093E\u0928\u093E\u0902\u0924\u0930\u0923", "\u092A\u0941\u0928\u0930\u094D\u0938\u0902\u0930\u091A\u0928\u093E", "\u0930\u0942\u092A\u0930\u0947\u0916\u093E", "\u0921\u093F\u091C\u093C\u093E\u0907\u0928", "\u0916\u093E\u0915\u093E", "\u0915\u093E\u0930\u094D\u092F\u092F\u094B\u091C\u0928\u093E", "\u0938\u092E\u092F\u0930\u0947\u0916\u093E", "\u0930\u0923\u0928\u0940\u0924\u093F", "\u0915\u093E\u0930\u094D\u092F\u093E\u0928\u094D\u0935\u092F\u0928", "\u091A\u0930\u0923\u092C\u0926\u094D\u0927", "\u0928\u0915\u094D\u0936\u093E", "\u0905\u0928\u0941\u092E\u093E\u0928", "\u0935\u093F\u092D\u093E\u091C\u0928", "\u0938\u094D\u0935\u0940\u0915\u0943\u0924\u093F \u092E\u093E\u092A\u0926\u0902\u0921", "\u092A\u0942\u0930\u094D\u0923\u0924\u093E \u092A\u0930\u093F\u092D\u093E\u0937\u093E", "plan", "planificar", "planificaci\xF3n", "refactorizaci\xF3n", "migrar", "reestructurar", "dise\xF1ar", "especificar", "hoja de ruta", "borrador", "pasos", "estrategia", "implementaci\xF3n", "ejecuci\xF3n", "flujo de trabajo", "cronograma", "etapas", "estimaci\xF3n", "desglose", "criterios de aceptaci\xF3n", "definici\xF3n de hecho", "plan", "planifier", "refactoriser", "migrer", "restructurer", "concevoir", "sp\xE9cifier", "feuille de route", "brouillon", "\xE9tapes", "strat\xE9gie", "mise en \u0153uvre", "ex\xE9cution", "flux de travail", "calendrier", "phases", "estimation", "d\xE9composition", "crit\xE8res d'acceptation", "d\xE9finition de termin\xE9", "\u062E\u0637\u0629", "\u062A\u062E\u0637\u064A\u0637", "\u0625\u0639\u0627\u062F\u0629 \u0647\u064A\u0643\u0644\u0629", "\u062A\u0631\u062D\u064A\u0644", "\u0625\u0639\u0627\u062F\u0629 \u062A\u0635\u0645\u064A\u0645", "\u062A\u0635\u0645\u064A\u0645", "\u0645\u062E\u0637\u0637", "\u062E\u0627\u0631\u0637\u0629 \u0637\u0631\u064A\u0642", "\u0645\u0633\u0648\u062F\u0629", "\u062E\u0637\u0648\u0627\u062A", "\u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0629", "\u062A\u0646\u0641\u064A\u0630", "\u062C\u062F\u0648\u0644 \u0632\u0645\u0646\u064A", "\u0645\u0631\u0627\u062D\u0644", "\u062A\u0642\u062F\u064A\u0631", "\u0646\u0637\u0627\u0642", "\u0627\u0646\u0647\u064A\u0627\u0631 \u0627\u0644\u0645\u0647\u0627\u0645", "\u0645\u0639\u0627\u064A\u064A\u0631 \u0627\u0644\u0642\u0628\u0648\u0644", "\u062A\u0639\u0631\u064A\u0641 \u0627\u0644\u0627\u0643\u062A\u0645\u0627\u0644", "\u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE", "\u09AA\u09C1\u09A8\u09B0\u09CD\u0997\u09A0\u09A8", "\u09B8\u09CD\u09A5\u09BE\u09A8\u09BE\u09A8\u09CD\u09A4\u09B0", "\u09A8\u0995\u09B6\u09BE", "\u09B0\u09C2\u09AA\u09B0\u09C7\u0996\u09BE", "\u09B0\u09CB\u09A1\u09AE\u09CD\u09AF\u09BE\u09AA", "\u0996\u09B8\u09DC\u09BE", "\u09A7\u09BE\u09AA", "\u0995\u09CC\u09B6\u09B2", "\u09B8\u09AE\u09AF\u09BC\u09B8\u09C2\u099A\u09C0", "\u09AC\u09BE\u09B8\u09CD\u09A4\u09AC\u09BE\u09AF\u09BC\u09A8", "\u09AA\u09B0\u09CD\u09AF\u09BE\u09AF\u09BC", "\u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995", "\u09AA\u09B0\u09BF\u09B8\u09B0", "\u0995\u09BE\u099C\u09C7\u09B0 \u09AA\u09CD\u09B0\u09AC\u09BE\u09B9", "\u0997\u09CD\u09B0\u09B9\u09A3\u09AF\u09CB\u0997\u09CD\u09AF\u09A4\u09BE\u09B0 \u09AE\u09BE\u09A8\u09A6\u09A3\u09CD\u09A1", "\u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3\u09A4\u09BE\u09B0 \u09B8\u0982\u099C\u09CD\u099E\u09BE", "planejar", "planejamento", "refatorar", "migrar", "reestruturar", "desenhar", "especificar", "roteiro", "rascunho", "etapas", "estrat\xE9gia", "implementa\xE7\xE3o", "execu\xE7\xE3o", "fluxo de trabalho", "cronograma", "fases", "estimativa", "escopo", "decomposi\xE7\xE3o", "crit\xE9rios de aceita\xE7\xE3o", "defini\xE7\xE3o de conclu\xEDdo", "\u043F\u043B\u0430\u043D", "\u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C", "\u0440\u0435\u0444\u0430\u043A\u0442\u043E\u0440\u0438\u043D\u0433", "\u043C\u0438\u0433\u0440\u0430\u0446\u0438\u044F", "\u0440\u0435\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0438\u0437\u0430\u0446\u0438\u044F", "\u0430\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430", "\u0441\u043F\u0435\u0446\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u044F", "\u0434\u043E\u0440\u043E\u0436\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430", "\u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A", "\u0448\u0430\u0433\u0438", "\u0441\u0442\u0440\u0430\u0442\u0435\u0433\u0438\u044F", "\u0440\u0435\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F", "\u0438\u0441\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435", "\u0440\u0430\u0431\u043E\u0447\u0438\u0439 \u043F\u0440\u043E\u0446\u0435\u0441\u0441", "\u0433\u0440\u0430\u0444\u0438\u043A", "\u044D\u0442\u0430\u043F\u044B", "\u043E\u0446\u0435\u043D\u043A\u0430", "\u043E\u0431\u044A\u0435\u043C", "\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u0437\u0430\u0434\u0430\u0447", "\u043A\u0440\u0438\u0442\u0435\u0440\u0438\u0438 \u043F\u0440\u0438\u0451\u043C\u043A\u0438", "\u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u0433\u043E\u0442\u043E\u0432\u043D\u043E\u0441\u0442\u0438", "\u8A08\u753B", "\u30EA\u30D5\u30A1\u30AF\u30BF\u30EA\u30F3\u30B0", "\u79FB\u884C", "\u518D\u69CB\u7BC9", "\u8A2D\u8A08", "\u4ED5\u69D8", "\u4ED5\u69D8\u66F8", "\u30ED\u30FC\u30C9\u30DE\u30C3\u30D7", "\u8349\u6848", "\u6226\u7565", "\u5B9F\u88C5", "\u5B9F\u884C", "\u30EF\u30FC\u30AF\u30D5\u30ED\u30FC", "\u30BF\u30A4\u30E0\u30E9\u30A4\u30F3", "\u6BB5\u968E\u7684", "\u898B\u7A4D\u3082\u308A", "\u7BC4\u56F2", "\u5206\u89E3", "\u53D7\u3051\u5165\u308C\u57FA\u6E96", "\u5B8C\u4E86\u306E\u5B9A\u7FA9", "keikaku", "rifakutaringu", "ikou", "saikouchiku", "sekkei", "shiyou", "shiyousho", "roodomaapu", "soun", "senryaku", "jissou", "jikkou", "waakufurou", "taimurain", "dankaiteki", "mitsumori", "han'i", "bunkai", "ukeire kijun", "kanryou no teigi"],
            r = t.toLowerCase();
          return !!(i.some(l => r.includes(l)) || (t.match(/[.!?]+/g) || []).length >= 1 || t.trim().split(/\s+/).filter(l => l.length > 0).length >= 35);
        }
        shouldSuggestDebugMode(t) {
          if (!this._composerModesService.getAllModes().find(s => s.id === "debug") || !t || t.trim().length === 0) return !1;
          const i = ["debug", "bug", "debugging"],
            r = t.toLowerCase();
          return !!i.some(s => r.includes(s));
        }
        shouldSuggestReviewCta(t) {
          return !1;
        }
        getPluginKeywordSuggestion(t) {
          const e = this._pluginsProviderService.pluginsCache.get();
          if (e?.allMarketplacePlugins) return gR0(t, e.allMarketplacePlugins, mR0(e.installedPlugins));
        }