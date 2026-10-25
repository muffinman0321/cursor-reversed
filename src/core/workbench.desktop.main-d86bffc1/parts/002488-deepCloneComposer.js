async deepCloneComposer(e, t, n) {
    const i = performance.now();
    t = t ?? zn();
    const r = n?.cloneState ?? {
        composerIdRemap: new Map()
      },
      s = new WeakMap(),
      o = X => {
        if (X === null || typeof X != "object" || X instanceof Ae) return X;
        if (X instanceof Cg) return X.clone();
        if (X instanceof Uint8Array) return new Uint8Array(X);
        if (s.has(X)) return s.get(X);
        if (Array.isArray(X)) {
          const Q = [];
          s.set(X, Q);
          for (const te of X) Q.push(o(te));
          return Q;
        }
        const K = {};
        s.set(X, K);
        for (const [Q, te] of Object.entries(X)) K[Q] = o(te);
        return K;
      },
      a = X => o(CTe(X)),
      c = X => X === "running" || X === "loading" ? "cancelled" : X,
      l = CTe(e);
    r.composerIdRemap.set(l.composerId, t);
    const {
        capabilities: u,
        conversationActionManager: h,
        agentSessionId: p,
        ...g
      } = l,
      f = l.composerId,
      v = l.conversationMap,
      b = X => {
        const K = X.toolFormerData;
        if (!K || K.tool !== ct.TASK_V2) return X;
        const Q = K.additionalData,
          te = Q?.composerData;
        if (!te) return X;
        const ee = CTe(te),
          {
            capabilities: ne,
            conversationActionManager: oe,
            agentSessionId: ce,
            ...le
          } = ee,
          ue = {
            ...le,
            capabilities: []
          },
          de = c(Q?.status ?? "pending");
        return {
          ...X,
          toolFormerData: {
            ...K,
            additionalData: {
              ...(Q ?? {
                status: de
              }),
              status: de,
              composerData: ue
            }
          }
        };
      },
      y = {};
    if (v) for (const [X, K] of Object.entries(v)) {
      const Q = K.toolFormerData;
      if (Q && Q.tool === ct.TASK_V2) {
        const te = Q.additionalData;
        if (te?.composerData) {
          const ne = c(te?.status ?? "pending");
          y[X] = {
            ...K,
            toolFormerData: {
              ...Q,
              additionalData: {
                ...(te ?? {
                  status: ne
                }),
                status: ne,
                composerData: void 0
              }
            }
          };
          continue;
        }
      }
      y[X] = K;
    }
    const {
        conversationMap: w,
        ...E
      } = g,
      x = {
        ...Q5(l.modelConfig, t),
        ...a(E),
        conversationMap: {}
      };
    x.composerId = t;
    const A = X => _or(X) ?? new ig();
    x.conversationState = A(x.conversationState), x.status === "generating" && (x.status = "aborted");
    const M = l.fullConversationHeadersOnly ?? [],
      D = KM_(M);
    x.conversationState.goalState = void 0;
    const L = {},
      O = new wbe(BIy);
    for (const [X, K] of Object.entries(y)) {
      const Q = a(b(K));
      Q.bubbleId = X, Q.conversationState && (Q.conversationState = A(Q.conversationState), Q.conversationState.goalState = void 0), L[X] = Q, await O.yieldIfExhausted();
    }
    x.conversationMap = L;
    const F = new Set([x.conversationState]);
    for (const X of Object.values(x.conversationMap)) X.type === kr.HUMAN && F.add(X.conversationState);
    const H = await this._composerMessageStorageService.copyMessages(f, t, D),
      B = this._dropOrphanedBubbleHeaders(x, f, M, H.missing, v),
      G = new Set(H.copied);
    await Promise.all(Object.values(x.conversationMap).filter(X => !G.has(X.bubbleId)).map(X => this._composerMessageStorageService.storeMessage(t, X))), await Promise.all([this._composerCheckpointStorageService.copyComposerCheckpoints({
      srcComposerId: f,
      destComposerId: t
    }), this._composerCodeBlockDiffStorageService.copyComposerDiffs({
      srcComposerId: f,
      destComposerId: t
    })]);
    const j = x.codeBlockData;
    for (const X of Object.keys(j)) for (const K of Object.values(j[X])) K.applyGenerationUUID = void 0, K.latestApplyGenerationUUID = void 0, K.status === "generating" && (K.status = "completed"), K.status === "applying" && (K.status = "cancelled");
    {
      const X = [],
        K = new Set(TDo(B, ct.TASK_V2));
      if (v) for (const [te, ee] of Object.entries(v)) ee.toolFormerData?.tool === ct.TASK_V2 && K.add(te);
      const Q = x.conversationMap;
      for (const te of K) {
        const ee = async () => {
          const ne = Q[te];
          return ne || (await this._composerMessageStorageService.retrieveMessagesBatch(t, [te])).get(te);
        };
        X.push((async () => {
          let ne;
          try {
            let oe = v?.[te];
            oe || (oe = (await this._composerMessageStorageService.retrieveMessagesBatch(f, [te])).get(te));
            const ce = oe?.toolFormerData;
            if (!ce || ce.tool !== ct.TASK_V2) return;
            const le = ce.additionalData;
            if (ne = await ee(), !ne?.toolFormerData || ne.toolFormerData.tool !== ct.TASK_V2) return;
            let ue = le?.composerData;
            if (!ue && le?.subagentComposerId) {
              const Ne = await this._composerDataService.getComposerHandleById(le.subagentComposerId);
              ue = Ne ? this._composerDataService.getComposerData(Ne) : void 0;
            }
            if (!ue) return;
            const de = `${MTt}${zn()}`,
              pe = await this.deepCloneComposer(ue, de, {
                skipCapabilities: !0,
                cloneState: r
              }),
              fe = [],
              me = ue.capabilities;
            if (Array.isArray(me)) {
              const Ne = [...me];
              for (const Ke of Ne) {
                if (Ke instanceof Gq) {
                  const qe = Ke.toJSON();
                  fe.push({
                    type: qe.type,
                    data: a(qe.data)
                  });
                  continue;
                }
                if (Ke && typeof Ke == "object") {
                  const qe = Ke,
                    je = qe.type,
                    it = qe.data;
                  typeof je == "number" && it !== void 0 && fe.push({
                    type: je,
                    data: a(it)
                  });
                }
              }
            }
            pe.capabilities = fe, await this._composerDataService.appendSubComposer(pe);
            const Ce = ne.toolFormerData;
            if (!Ce || Ce.tool !== ct.TASK_V2) return;
            const ye = Ce.additionalData,
              ke = c(ye?.status ?? "pending");
            Ce.additionalData = {
              ...(ye ?? {
                status: ke
              }),
              status: ke,
              composerData: pe,
              subagentComposerId: de
            };
            const Re = x.subagentComposerIds ??= [];
            exy(Re, de), await this._composerMessageStorageService.storeMessage(t, ne);
          } catch (oe) {
            this._composerLogService.error(`[composer] Failed to clone TASK_V2 subagent ${te}:`, oe);
            const ce = "cancelled",
              le = ne ?? (await ee());
            if (le?.toolFormerData && le.toolFormerData.tool === ct.TASK_V2) {
              const ue = le.toolFormerData.additionalData;
              le.toolFormerData.additionalData = {
                ...(ue ?? {
                  status: ce
                }),
                status: ce,
                composerData: void 0,
                subagentComposerId: void 0
              }, await this._composerMessageStorageService.storeMessage(t, le);
            }
          }
        })());
      }
      await Promise.all(X);
    }
    for (const X of F) BHp(X, r.composerIdRemap);
    const q = Object.values(x.conversationMap).filter(X => X.type === kr.HUMAN).map(X => this._composerMessageStorageService.storeMessage(t, X)),
      z = B.filter(X => X.type === kr.HUMAN && x.conversationMap[X.bubbleId] === void 0).map(X => X.bubbleId);
    if (z.length > 0) {
      const X = await this._composerMessageStorageService.retrieveMessagesBatch(t, z);
      for (const K of X.values()) nxy(K.conversationState, r.composerIdRemap) && (K.conversationState && (K.conversationState.goalState = void 0), BHp(K.conversationState, r.composerIdRemap), q.push(this._composerMessageStorageService.storeMessage(t, K)));
    }
    await Promise.all(q);
    const Y = [],
      Z = [...(e.subComposerIds ?? [])];
    if (Z.length > 0) for (const X of Z) try {
      const K = await this._composerDataService.getComposerHandleById(X);
      if (K) {
        const Q = zn();
        Y.push(Q), r.composerIdRemap.set(X, Q);
        const te = await this.deepCloneComposer(K.data, Q, {
          cloneState: r
        });
        await this._composerDataService.appendSubComposer(te);
      }
    } catch (K) {
      this._composerLogService.error(`[composer] Failed to clone subComposer ${X}:`, K);
    }
    if (x.subComposerIds = Y, x.subagentComposerIds = JIy(x.subagentComposerIds, r.composerIdRemap), x.selectedSubComposerId && (x.selectedSubComposerId = r.composerIdRemap.get(x.selectedSubComposerId) ?? x.selectedSubComposerId), x.subagentInfo?.parentComposerId && (x.subagentInfo.parentComposerId = r.composerIdRemap.get(x.subagentInfo.parentComposerId) ?? x.subagentInfo.parentComposerId), txy(x.codeBlockData, r.composerIdRemap), !n?.skipCapabilities) {
      const X = e.capabilities.map(K => ({
        type: K.type,
        data: a(K.toJSON().data)
      }));
      x.capabilities = kTe(this._instantiationService, t, {
        savedCapabilityData: X
      });
    }
    if (!Dc.localMode && this._experimentService.checkFeatureGate("clone_blob_upload", {
      disableExposureLog: !1
    }) && this._cursorAuthenticationService.reactivePrivacyMode() !== !0) {
      let X = "";
      const K = e.fullConversationHeadersOnly ?? [],
        Q = e.conversationMap;
      for (let te = K.length - 1; te >= 0; te--) {
        const ee = Q[K[te].bubbleId];
        if (ee?.requestId) {
          X = ee.requestId;
          break;
        }
      }
      X || (X = e.latestChatGenerationUUID ?? zn()), this._blobUploadService.notifyClone({
        conversationId: x.composerId,
        sourceConversationId: e.composerId,
        sourceRequestId: X
      });
    }
    return this._metricsService.distribution({
      stat: "composer.deepCloneComposer",
      value: performance.now() - i,
      tags: {
        messageCount: String(D.length)
      }
    }), x;
  }
  async extractSummaryFromSubagent(e) {
    const t = this._composerDataService.getHandleIfLoaded(e),
      n = t ? this._composerDataService.getLoadedConversation(t) : [];
    if (!n || n.length === 0) throw new iKi({
      clientVisibleErrorMessage: "Failed to get subagent conversation",
      modelVisibleErrorMessage: "Tool call failed",
      actualErrorMessage: "No conversation found for subagent composer"
    });
    const i = n[n.length - 1];
    return i.type === kr.HUMAN ? "" : i.text || "Task completed";
  }
  shouldSuggestPlanMode(e) {
    if (!this._composerModesService.getAllModes().find(c => c.id === "plan") || !e || e.trim().length === 0) return !1;
    const i = ["plan", "planning", "refactor", "migrate", "restructure", "design", "architect", "spec", "specify", "outline", "draft", "blueprint", "proposal", "roadmap", "strategy", "approach", "steps", "checklist", "timeline", "milestones", "phased", "staged", "rollout", "implementation", "execution", "workflow", "scope", "estimate", "breakdown", "roadmap", "todo", "acceptance criteria", "definition of done", "\u8BA1\u5212", "\u91CD\u6784", "\u8FC1\u79FB", "\u91CD\u7EC4", "\u8BBE\u8BA1", "\u65B9\u6848", "\u8DEF\u7EBF\u56FE", "\u6B65\u9AA4", "\u8349\u6848", "\u84DD\u56FE", "\u7B56\u7565", "\u5DE5\u4F5C\u6D41", "\u65F6\u95F4\u8868", "\u9636\u6BB5\u6027", "\u6267\u884C", "\u8303\u56F4", "\u4F30\u7B97", "\u4EFB\u52A1\u5206\u89E3", "\u9A8C\u6536\u6807\u51C6", "\u5B8C\u6210\u5B9A\u4E49", "jihua", "chonggou", "qianyi", "chongzu", "sheji", "fangan", "luxiantu", "buzhou", "caoan", "lantu", "celue", "gongzuoliu", "shijianbiao", "jieduanxing", "zhixing", "fanwei", "gusun", "renwufenjie", "yanshoubiaozhun", "wanchengdingyi", "\u092F\u094B\u091C\u0928\u093E", "\u092A\u0941\u0928\u0930\u094D\u0917\u0920\u0928", "\u0938\u094D\u0925\u093E\u0928\u093E\u0902\u0924\u0930\u0923", "\u092A\u0941\u0928\u0930\u094D\u0938\u0902\u0930\u091A\u0928\u093E", "\u0930\u0942\u092A\u0930\u0947\u0916\u093E", "\u0921\u093F\u091C\u093C\u093E\u0907\u0928", "\u0916\u093E\u0915\u093E", "\u0915\u093E\u0930\u094D\u092F\u092F\u094B\u091C\u0928\u093E", "\u0938\u092E\u092F\u0930\u0947\u0916\u093E", "\u0930\u0923\u0928\u0940\u0924\u093F", "\u0915\u093E\u0930\u094D\u092F\u093E\u0928\u094D\u0935\u092F\u0928", "\u091A\u0930\u0923\u092C\u0926\u094D\u0927", "\u0928\u0915\u094D\u0936\u093E", "\u0905\u0928\u0941\u092E\u093E\u0928", "\u0935\u093F\u092D\u093E\u091C\u0928", "\u0938\u094D\u0935\u0940\u0915\u0943\u0924\u093F \u092E\u093E\u092A\u0926\u0902\u0921", "\u092A\u0942\u0930\u094D\u0923\u0924\u093E \u092A\u0930\u093F\u092D\u093E\u0937\u093E", "plan", "planificar", "planificaci\xF3n", "refactorizaci\xF3n", "migrar", "reestructurar", "dise\xF1ar", "especificar", "hoja de ruta", "borrador", "pasos", "estrategia", "implementaci\xF3n", "ejecuci\xF3n", "flujo de trabajo", "cronograma", "etapas", "estimaci\xF3n", "desglose", "criterios de aceptaci\xF3n", "definici\xF3n de hecho", "plan", "planifier", "refactoriser", "migrer", "restructurer", "concevoir", "sp\xE9cifier", "feuille de route", "brouillon", "\xE9tapes", "strat\xE9gie", "mise en \u0153uvre", "ex\xE9cution", "flux de travail", "calendrier", "phases", "estimation", "d\xE9composition", "crit\xE8res d'acceptation", "d\xE9finition de termin\xE9", "\u062E\u0637\u0629", "\u062A\u062E\u0637\u064A\u0637", "\u0625\u0639\u0627\u062F\u0629 \u0647\u064A\u0643\u0644\u0629", "\u062A\u0631\u062D\u064A\u0644", "\u0625\u0639\u0627\u062F\u0629 \u062A\u0635\u0645\u064A\u0645", "\u062A\u0635\u0645\u064A\u0645", "\u0645\u062E\u0637\u0637", "\u062E\u0627\u0631\u0637\u0629 \u0637\u0631\u064A\u0642", "\u0645\u0633\u0648\u062F\u0629", "\u062E\u0637\u0648\u0627\u062A", "\u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0629", "\u062A\u0646\u0641\u064A\u0630", "\u062C\u062F\u0648\u0644 \u0632\u0645\u0646\u064A", "\u0645\u0631\u0627\u062D\u0644", "\u062A\u0642\u062F\u064A\u0631", "\u0646\u0637\u0627\u0642", "\u0627\u0646\u0647\u064A\u0627\u0631 \u0627\u0644\u0645\u0647\u0627\u0645", "\u0645\u0639\u0627\u064A\u064A\u0631 \u0627\u0644\u0642\u0628\u0648\u0644", "\u062A\u0639\u0631\u064A\u0641 \u0627\u0644\u0627\u0643\u062A\u0645\u0627\u0644", "\u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE", "\u09AA\u09C1\u09A8\u09B0\u09CD\u0997\u09A0\u09A8", "\u09B8\u09CD\u09A5\u09BE\u09A8\u09BE\u09A8\u09CD\u09A4\u09B0", "\u09A8\u0995\u09B6\u09BE", "\u09B0\u09C2\u09AA\u09B0\u09C7\u0996\u09BE", "\u09B0\u09CB\u09A1\u09AE\u09CD\u09AF\u09BE\u09AA", "\u0996\u09B8\u09DC\u09BE", "\u09A7\u09BE\u09AA", "\u0995\u09CC\u09B6\u09B2", "\u09B8\u09AE\u09AF\u09BC\u09B8\u09C2\u099A\u09C0", "\u09AC\u09BE\u09B8\u09CD\u09A4\u09AC\u09BE\u09AF\u09BC\u09A8", "\u09AA\u09B0\u09CD\u09AF\u09BE\u09AF\u09BC", "\u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995", "\u09AA\u09B0\u09BF\u09B8\u09B0", "\u0995\u09BE\u099C\u09C7\u09B0 \u09AA\u09CD\u09B0\u09AC\u09BE\u09B9", "\u0997\u09CD\u09B0\u09B9\u09A3\u09AF\u09CB\u0997\u09CD\u09AF\u09A4\u09BE\u09B0 \u09AE\u09BE\u09A8\u09A6\u09A3\u09CD\u09A1", "\u09B8\u09AE\u09CD\u09AA\u09C2\u09B0\u09CD\u09A3\u09A4\u09BE\u09B0 \u09B8\u0982\u099C\u09CD\u099E\u09BE", "planejar", "planejamento", "refatorar", "migrar", "reestruturar", "desenhar", "especificar", "roteiro", "rascunho", "etapas", "estrat\xE9gia", "implementa\xE7\xE3o", "execu\xE7\xE3o", "fluxo de trabalho", "cronograma", "fases", "estimativa", "escopo", "decomposi\xE7\xE3o", "crit\xE9rios de aceita\xE7\xE3o", "defini\xE7\xE3o de conclu\xEDdo", "\u043F\u043B\u0430\u043D", "\u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C", "\u0440\u0435\u0444\u0430\u043A\u0442\u043E\u0440\u0438\u043D\u0433", "\u043C\u0438\u0433\u0440\u0430\u0446\u0438\u044F", "\u0440\u0435\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0438\u0437\u0430\u0446\u0438\u044F", "\u0430\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430", "\u0441\u043F\u0435\u0446\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u044F", "\u0434\u043E\u0440\u043E\u0436\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430", "\u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A", "\u0448\u0430\u0433\u0438", "\u0441\u0442\u0440\u0430\u0442\u0435\u0433\u0438\u044F", "\u0440\u0435\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F", "\u0438\u0441\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0435", "\u0440\u0430\u0431\u043E\u0447\u0438\u0439 \u043F\u0440\u043E\u0446\u0435\u0441\u0441", "\u0433\u0440\u0430\u0444\u0438\u043A", "\u044D\u0442\u0430\u043F\u044B", "\u043E\u0446\u0435\u043D\u043A\u0430", "\u043E\u0431\u044A\u0435\u043C", "\u0440\u0430\u0437\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u0437\u0430\u0434\u0430\u0447", "\u043A\u0440\u0438\u0442\u0435\u0440\u0438\u0438 \u043F\u0440\u0438\u0451\u043C\u043A\u0438", "\u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u0433\u043E\u0442\u043E\u0432\u043D\u043E\u0441\u0442\u0438", "\u8A08\u753B", "\u30EA\u30D5\u30A1\u30AF\u30BF\u30EA\u30F3\u30B0", "\u79FB\u884C", "\u518D\u69CB\u7BC9", "\u8A2D\u8A08", "\u4ED5\u69D8", "\u4ED5\u69D8\u66F8", "\u30ED\u30FC\u30C9\u30DE\u30C3\u30D7", "\u8349\u6848", "\u6226\u7565", "\u5B9F\u88C5", "\u5B9F\u884C", "\u30EF\u30FC\u30AF\u30D5\u30ED\u30FC", "\u30BF\u30A4\u30E0\u30E9\u30A4\u30F3", "\u6BB5\u968E\u7684", "\u898B\u7A4D\u3082\u308A", "\u7BC4\u56F2", "\u5206\u89E3", "\u53D7\u3051\u5165\u308C\u57FA\u6E96", "\u5B8C\u4E86\u306E\u5B9A\u7FA9", "keikaku", "rifakutaringu", "ikou", "saikouchiku", "sekkei", "shiyou", "shiyousho", "roodomaapu", "soun", "senryaku", "jissou", "jikkou", "waakufurou", "taimurain", "dankaiteki", "mitsumori", "han'i", "bunkai", "ukeire kijun", "kanryou no teigi"],
      r = e.toLowerCase();
    return !!(i.some(c => r.includes(c)) || (e.match(/[.!?]+/g) || []).length >= 1 || e.trim().split(/\s+/).filter(c => c.length > 0).length >= 35);
  }
  shouldSuggestDebugMode(e) {
    if (!this._composerModesService.getAllModes().find(s => s.id === "debug") || !e || e.trim().length === 0) return !1;
    const i = ["debug", "bug", "debugging"],
      r = e.toLowerCase();
    return !!i.some(s => r.includes(s));
  }
  shouldSuggestReviewCta(e) {
    return !1;
  }
  getPluginKeywordSuggestion(e) {
    const t = this._pluginsProviderService.pluginsCache.get();
    if (t?.allMarketplacePlugins) return ZIy(e, t.allMarketplacePlugins, VIy(t.installedPlugins));
  }