function GOs({
  agentReference: t,
  workspace: e,
  agentWorkspace: n,
  gitActionWorkspace: i,
  followupSource: r = "prompt_bar",
  onDidSendFollowupUserMessage: s,
  onPendingComputeTargetMigrationSubmit: o,
  disableComputeTargetMigration: a = !1,
  disableGitActionSlashCommands: l = !1,
  shouldSuppressMissingWorktreeQuickActions: c = !1,
  shouldPersistEditorChange: u,
  disableVoice: d = !1,
  hydrationFocusMode: h = "default",
  focusOnEditorReady: p = !0,
  submissionDisabled: f = !1,
  replyTo: g,
  subagentPreview: _,
  projectRootAgentId: b
}) {
  const y = Qe(i0),
    S = Qe(Zr),
    k = Qe(Pr),
    w = ji(e, gle),
    T = Qe(ts),
    I = ji(e, Gx),
    A = ji(e, Om),
    P = Qe(oa),
    M = ji(e, hk),
    N = Qe($1),
    O = Qe(ia),
    U = ji(e, el),
    j = ji(e, Vu),
    $ = JBe(),
    H = ST(() => {
      HlC({
        analyticsService: S,
        notificationService: U,
        storageService: j,
        onOpenSettings: () => $({
          openTab: "chat",
          idToScrollTo: tYt
        })
      });
    }, [S, j, U, $]),
    W = ji(e, Lc),
    z = Q5i(e),
    K = Qe(LP),
    G = Qe(tg),
    Y = nPt(() => mNn(T), [T]),
    Q = Pme(dW),
    ee = Pme(xAe) === "steer",
    te = jf(t.header),
    ie = ST(Ms => Ugl({
      queueDefaultBehavior: Q,
      promptInputForceSubmit: Ms
    }), [Q]),
    re = ie(!1),
    se = t.header.id,
    oe = R7i(void 0),
    le = t.composerDataHandle,
    ce = le.composerId;
  QKv(le);
  const ae = ihC(P, se),
    de = rhC(P, se),
    pe = s6(n === void 0 ? t : void 0, Oc.Composer),
    me = n ?? pe,
    fe = ehC(me),
    be = _l("cloud_agent_side_chats"),
    ge = ji(me ?? e, J_),
    _e = ji(me ?? e, r9),
    Ee = zu(t.header.environment);
  Gm(t.header.privateWorkerId);
  const ye = lut(t.header, G),
    Te = qU0(t.header, G) && cBl(t.header),
    Ce = zl(le, Ms => t.header.source === "draft" && Ms?.data.cloudProjectWorkerDraft !== void 0),
    De = (t.header.source === "cloud" || Ce) && !Te,
    Re = _l("enable_watch_video_in_ide"),
    Me = !De && Re,
    {
      repoUrls: Fe
    } = G$(t.header),
    we = t.agentEnvironment,
    $e = zAt(),
    {
      cloudProjects: Le
    } = e1e({
      cloudEnvService: N
    }),
    qe = nPt(() => De ? Fe[0] ? fZt(Fe, Le) : void 0 : {
      type: "workspace",
      id: Ee,
      displayName: RF(Ee),
      repoUrls: Fe,
      remoteAuthority: N0(G, Ee)
    }, [Le, Ee, De, Fe, G]),
    Ue = nPt(() => hTs(t.header), [t.header]),
    {
      pending: Pe,
      replace: Oe,
      clear: Je,
      consume: it
    } = kdC(se),
    rt = Pe?.target,
    Ke = Pe?.pillKind ?? "default",
    [nt, ze] = JdC(!1),
    ct = ST(() => {
      ze(!1), ae(Ms => Ms.setData("submitErrorDetails", void 0));
    }, [ae]),
    ht = zl(le, Ms => Ms ? (Ms.data.context.subagentSelections ?? []).map(da => da.name) : []),
    xe = ST(Ms => {
      Oe(jAt(Ms, t.header), {
        entrypoint: "slash_command"
      });
    }, [t.header, Oe]),
    lt = ST((Ms, da) => {
      Oe(Ms, da);
    }, [Oe]),
    He = ST(Ms => {}, []),
    Ne = ST(Ms => {}, []),
    tt = ST(Ms => {}, []),
    {
      additionalActions: ot
    } = sVv({
      selectedTarget: qe,
      cloudProjects: Le,
      recentProjects: $e,
      setSelectedTarget: tt,
      addSessionRecentTarget: He,
      addSessionRecentWorkspaceProject: Ne,
      onTargetAction: xe
    }),
    gt = !te && J9l(t.header.cloudSource) !== "setup" && !a && o !== void 0,
    pt = gt && t.header.source !== "draft" && rt !== void 0,
    mt = TKv({
      agentReference: t,
      forceSubmit: re,
      hasPendingMigration: pt
    }),
    bt = XdC(t, pt),
    It = nPt(() => {
      if (gt) {
        if (rt) return {
          ...dzv(rt, Ke),
          onClose: Je
        };
        if (nt) return {
          ...uzv(),
          onClose: ct
        };
      }
    }, [Je, ct, gt, rt, Ke, nt]),
    Et = nPt(() => gt && rt !== void 0 && eFn(rt), [gt, rt]),
    Tt = Me && !Et,
    Gt = !De && !Et,
    jt = nPt(() => VNn(t.header, {
      isOnThisComputersWorker: ye
    }), [t.header, ye]),
    Ft = ST(Ms => {
      ct(), lt(Ms, {
        entrypoint: "slash_command",
        pillKind: "remote-control"
      });
    }, [ct, lt]),
    Wt = ST(() => {
      ze(!0), pOs(y);
    }, [y]),
    nn = VdC({
      agentReference: t,
      cloudProjects: Le,
      workspaceMetadataService: G,
      reactiveStorageService: O,
      repoUrls: Fe,
      migrationDirections: jt,
      shouldSuppressMissingWorktreeQuickActions: c,
      hasActiveComputeTargetPill: rt !== void 0,
      enabled: gt,
      onActivateTarget: Ft,
      remoteControlPending: nt,
      onActivatePending: Wt,
      onClearPending: ct
    }),
    tn = gt ? ot : rYv,
    gn = ST((Ms, da, fl, ya, yc) => {
      const jd = y1(t.header) ? t.header.subagentParentId : se;
      return JU0({
        baseItems: Ms,
        query: da,
        cancellationToken: fl,
        scope: ya?.scope,
        owns: yc,
        parentConversationId: jd,
        excludeConversationId: se,
        agentHeaders: P.agents.value,
        workspace: ge.getWorkspace(),
        pathService: _e,
        cloudParent: wc(jd)
      });
    }, [P, se, ge, _e, t.header]),
    Tn = zl(le, Ms => Ms ? UTe(Ms.data) : void 0),
    In = Tn?.kind === "queue-item" ? Tn : void 0,
    en = In?.targetId,
    wn = In ? {
      id: In.targetId,
      query: In.snapshot.text,
      richText: In.snapshot.richText,
      contextSnapshot: In.snapshot.context
    } : void 0,
    fn = u ?? Tn === void 0,
    {
      promptInputRef: xn,
      submitFromVoiceRef: di,
      voiceState: Vn,
      stopVoice: Ti,
      flushDraft: hi,
      discardPendingDraft: Ai,
      images: Ci,
      videos: un,
      handleImageDrop: Ln,
      handleAttachmentDrop: Jn,
      handleImageSelect: Pi,
      handleAttachmentSelect: Mi,
      handleImageRemove: $n,
      handleSaveImageDrawing: Nn,
      handleVideoRemove: Gn,
      clearImages: Ei,
      clearAttachments: Pn,
      clearAttachmentsWithContext: An,
      appendPreparedImagesLocally: zn,
      removeVisibleImagePreview: kn,
      replaceVisibleImagePreviewWithSavedImage: Di,
      restoreImagesFromFiles: on,
      restoreImagesFromPersistedChatImages: Xt,
      restoreAttachmentsFromComposerContext: vn,
      restoreVideosFromPersistedChatVideos: Hn,
      saveVideoAttachmentFiles: Rn,
      appendVideoAttachments: Bn,
      registerCloudDocumentFile: Hi,
      getCloudDocumentFiles: vi,
      getLocalDocumentFileSelections: nr,
      clearCloudDocumentFiles: $i,
      restoreCloudDocumentFiles: mi,
      waitForPendingImagePersists: _r,
      mentionItems: rs,
      resolvePastChatFirstPrompt: As,
      isMentionItemsLoading: Wr,
      handleMentionQueryChange: Ji,
      plusMenuFilePickerMode: gs,
      slashMenuItems: zs,
      mcpServers: Jr,
      applySelectionSideEffects: mo,
      applySkillSelectionSideEffects: ml,
      toggleMCPServer: Pa,
      connectMCPServer: Or,
      runMCPServerAttentionAction: go
    } = Kzv({
      workspace: e,
      agentReference: t,
      agentWorkspace: me,
      agentEnvironment: we,
      shouldPersistEditorChange: fn,
      disableVoice: d,
      supportsLocalFilePicker: Gt,
      cloudAgentMode: De,
      getAdditionalMentionItems: gn
    });
  ihc(() => {
    if (!fn) return;
    const Ms = Pqw(se, () => {
      hi();
      const da = xn.current?.getSubmitData(),
        fl = t.composerDataHandle.data,
        ya = da?.text ?? fl.text ?? "",
        yc = da?.richText ?? fl.richText ?? ya,
        jd = fl.hasChangedContext === !0 && !!fl.context;
      return {
        text: ya,
        richText: yc,
        hasUserContext: jd,
        context: jd ? fl.context : void 0
      };
    });
    return () => Ms.dispose();
  }, [se, t, hi, xn, fn]);
  const $s = R7i(void 0),
    ha = R7i(void 0),
    Jo = nPt(() => edv(zs), [zs]),
    Ol = rhw({
      disableGitActionSlashCommands: l,
      submissionDisabled: f,
      hasPendingComputeTarget: rt !== void 0,
      remoteControlPending: nt
    }),
    {
      commands: Zs,
      submitGitAction: io
    } = mdC(t, i, {
      enabled: Ol
    }),
    Yo = nPt(() => {
      const Ms = ihw({
          isRemoteControlEnvironment: Ue,
          pendingComputeTargetPillKind: Ke
        }),
        da = rt !== void 0 && Ke !== "remote-control";
      let fl = ohw(zs, ht, tn);
      return nn && !Ue && !da && (fl = [...fl, nn]), Ms && (fl = [...shw(fl)]), Zs.length > 0 && (fl = [...fl, ...Zs]), fl;
    }, [tn, ht, Zs, Ue, rt, Ke, nn, zs]),
    {
      createSideChat: nc
    } = IKv({
      agentReference: t,
      agentWorkspace: me
    }),
    wo = ST(() => {
      h !== "none" && xn.current?.focus(h === "instant" ? {
        dynamicIslandActivation: "instant"
      } : void 0);
    }, [h, xn]),
    bl = ST((Ms, da) => {
      const fl = ae(fm => fm);
      if (!fl) return;
      const ya = fl.composerId,
        yc = ha.current;
      yc !== void 0 && yc !== ya && P7i.delete(yc), ha.current = ya;
      const jd = UTe(fl.data);
      if (jd) {
        const fm = jd.snapshot.context.selectedImages ?? [],
          xf = Tt ? jd.snapshot.context.selectedVideos ?? [] : [];
        _zv(Ms, jd), shc(ya, Ms), $s.current = edc(jd), Xt(fm), Hn(xf), da && wo();
        return;
      }
      $s.current = void 0;
      const Tm = fl.data.text ?? "",
        Jd = fl.data.richText,
        Hd = P7i.get(ya);
      Yhe(Ms, dbe(Jd, Tm), Hd === void 0 ? void 0 : {
        caret: Hd
      }), vn(), da && wo();
    }, [wo, Xt, vn, Hn, Tt, ae]);
  ihc(() => {
    if (ha.current === ce) return;
    const Ms = xn.current?.editor;
    Ms && bl(Ms, !0);
  }, [ce, bl, xn]);
  const hl = ST(Ms => {
      bl(Ms, p), Ms.on("selectionUpdate", () => {
        const da = ha.current;
        da !== void 0 && !Ms.isDestroyed && Ms.view.hasFocus() && P7i.set(da, Ms.state.selection.head);
      });
    }, [p, bl]),
    Fi = pre(),
    Kn = JKv(ttn),
    dr = JKv(TYe),
    Gr = ST(() => ae(Ms => ({
      text: Ms.data.text ?? "",
      richText: Ms.data.richText
    })), [ae]),
    es = ST(() => {
      const Ms = xn.current?.editor;
      Ms && bl(Ms, !1);
    }, [bl, xn]);
  NlC({
    covered: Fi && (Kn || dr),
    flushDraft: hi,
    readDraft: Gr,
    hydrate: es
  }), eYv(() => () => {
    Ei();
  }, [Ei]), ihc(() => {
    if (!icC(Tn, $s.current)) {
      Tn === void 0 && ($s.current = void 0);
      return;
    }
    const Ms = xn.current?.editor;
    if (!Ms) return;
    const da = Tn.snapshot.context.selectedImages ?? [],
      fl = Tt ? Tn.snapshot.context.selectedVideos ?? [] : [];
    _zv(Ms, Tn), shc(ce, Ms), $s.current = edc(Tn), Xt(da), Hn(fl), wo();
  }, [ce, Tn, wo, xn, Xt, Hn, Tt]);
  const Si = ST(({
      restoredPrompt: Ms,
      forceEmpty: da
    } = {}) => {
      const fl = xn.current?.editor,
        ya = () => {
          fl && shc(ce, fl);
        };
      if (Ms === void 0) {
        const Jd = ae(C_ => C_);
        if (!Jd) return;
        const Hd = Jd.data.text ?? "",
          fm = Jd.data.richText,
          xf = Hd.length > 0 || (fm?.length ?? 0) > 0;
        (da || xf) && (xf ? fl && (Yhe(fl, dbe(fm, Hd)), ya()) : fl && (Yhe(fl, Kyi), ya())), vn(), xn.current?.focus();
        return;
      }
      const yc = Ms.text,
        jd = Ms.richText;
      yc.length > 0 || (jd?.length ?? 0) > 0 ? fl && (Yhe(fl, dbe(jd, yc)), ya()) : fl && (Yhe(fl, Kyi), ya()), Ms.persistedContextImages !== void 0 ? Xt(Ms.persistedContextImages, {
        preserveContextUuids: !0
      }) : on([...(Ms.images ?? [])], Ms.imageContextUuids), Hn(Ms.persistedContextVideos ?? []), xn.current?.focus();
    }, [ce, xn, on, Xt, vn, Hn, ae]),
    Bs = ST(Ms => {
      const da = ae(yc => yc),
        fl = da ? lAt(da.data) : void 0;
      if (!da || fl?.editId !== Ms.editId) return !1;
      const ya = Ms.restoreSnapshot;
      return da.setData({
        ...OLl(Ms),
        context: SS(ya.context)
      }), Pn(), Si({
        restoredPrompt: {
          text: ya.text,
          richText: ya.richText,
          persistedContextImages: ya.context.selectedImages ?? [],
          persistedContextVideos: ya.context.selectedVideos ?? []
        },
        forceEmpty: !0
      }), !0;
    }, [Pn, Si, ae]),
    Cr = ST((Ms = !0, da) => {
      let fl = !1;
      return fle(P, se, ya => {
        const yc = ya.composerDataHandle,
          jd = yc.data.editingQueueItemGeneration;
        if (da !== void 0 && jd !== da) return;
        const Tm = yc.data.editingQueueItemId,
          Jd = HV(yc.data)?.targetId,
          Hd = Jd ?? wn?.id ?? Tm;
        if (KlC({
          expectedGeneration: da,
          currentGeneration: jd,
          leaseQueueItemId: Tm,
          sessionTargetId: Jd,
          notifyRepository: Ms
        }) && (yc.setData(f3n()), fl = !0, !(!Hd || !Ms))) return ya.setQueueItemEditing(Hd, !1).catch(fm => W.error("[useAgentFollowup] Failed to clear queue editing state:", fm));
      }), fl;
    }, [se, P, wn?.id, W]),
    Hr = ST(() => ae(Ms => ({
      text: Ms?.data.text ?? "",
      richText: Ms?.data.richText,
      persistedContextImages: [...(Ms?.data.context?.selectedImages ?? [])],
      persistedContextVideos: [...(Ms?.data.context?.selectedVideos ?? [])]
    })) ?? {
      text: "",
      richText: void 0,
      persistedContextImages: [],
      persistedContextVideos: []
    }, [ae]),
    Us = ST((Ms = Hr(), da) => {
      Cr(da?.notifyRepository, da?.expectedGeneration) && (Ei(), Si({
        restoredPrompt: Ms
      }));
    }, [Ei, Cr, Hr, Si]),
    _o = ST(() => {
      K.recordProjectActivity(oGf(t.header));
    }, [t, K]),
    Li = R7i(new vzv()),
    cr = R7i(void 0);
  eYv(() => {
    Li.current.advanceLifecycleGeneration();
  }, [en, Tt]);
  const ar = ST(Ms => {
      if (Ms.length === 0) return;
      const da = ae(yc => yc),
        fl = da ? HV(da.data) : void 0;
      if (!da || !fl) return;
      const ya = SS(fl.snapshot.context);
      ya.selectedVideos = [...(ya.selectedVideos ?? []), ...Ms], da.setData(pks({
        ...fl,
        kind: "queue-item",
        snapshot: {
          ...fl.snapshot,
          context: ya
        }
      })), Bn(Ms);
    }, [Bn, ae]),
    Ki = ST(async Ms => {
      try {
        await z.fileService.del(st.file(Ms.path), {
          useTrash: !1
        });
      } catch (da) {
        W.error("[useAgentFollowup] Failed to clean up stale queue edit image:", da);
      }
    }, [W, z.fileService]),
    _s = ST((Ms, da, fl) => {
      (async () => {
        if (!Li.current.isConversionGenerationCurrent(fl)) return;
        let ya;
        try {
          ya = await zuv(Ms, z);
        } catch (jd) {
          Li.current.isConversionGenerationCurrent(fl) && (W.error("[useAgentFollowup] Failed to convert queue edit prompt image:", jd), kn(da));
          return;
        }
        if (!ya) {
          Li.current.isConversionGenerationCurrent(fl) && (W.error("[useAgentFollowup] Failed to convert queue edit prompt image: no saved image was returned"), kn(da));
          return;
        }
        if (!Li.current.isConversionGenerationCurrent(fl)) {
          Ki(ya);
          return;
        }
        (await Di(da, ya)) || (Ki(ya), Li.current.isConversionGenerationCurrent(fl) && kn(da));
      })();
    }, [Ki, W, z, kn, Di]),
    Hs = ST((Ms, da) => {
      const {
          imageFiles: fl,
          videoFiles: ya
        } = Kuv(Ms),
        yc = Tt ? ya : [],
        jd = Li.current.captureAppendGeneration(),
        Tm = Li.current.captureConversionGeneration();
      fl.length > 0 && (async () => {
        const Jd = await Vuv(fl, {
          includeConversionPreviewImages: !0,
          onNormalizationError: (fm, xf) => {
            W.error("[useAgentFollowup] Failed to prepare queue edit prompt image:", xf);
          }
        });
        if (Jd.length === 0 || !Li.current.isAppendGenerationCurrent(jd)) return;
        const Hd = zn(Jd, da);
        for (const [fm, xf] of Jd.entries()) {
          if (xf.kind !== "requires-conversion-preview") continue;
          const C_ = Hd[fm];
          C_ && _s(xf.file, C_.id, Tm);
        }
      })(), yc.length > 0 && (async () => {
        const Jd = await Rn(yc);
        Jd.length === 0 || !Li.current.isAppendGenerationCurrent(jd) || ar(Jd);
      })();
    }, [zn, ar, _s, W, Rn, Tt]),
    Is = ST((Ms, da = "drop") => {
      if (!en) {
        Tt ? Jn(Ms, da) : Ln(Ms, da);
        return;
      }
      Hs(Ms, da);
    }, [en, Jn, Hs, Ln, Tt]),
    Ls = ST(Ms => {
      if (!en) {
        Tt ? Mi(Ms) : Pi(Ms);
        return;
      }
      Hs(Array.from(Ms), "select");
    }, [en, Mi, Hs, Pi, Tt]),
    xa = ST(Ms => {
      if (!en) {
        $n(Ms);
        return;
      }
      kn(Ms);
    }, [en, $n, kn]),
    pa = ST(Ms => {
      if (!en) {
        Gn(Ms);
        return;
      }
      const da = ae(yc => yc),
        fl = da ? HV(da.data) : void 0;
      if (!da || !fl) return;
      const ya = SS(fl.snapshot.context);
      ya.selectedVideos = (ya.selectedVideos ?? []).filter(yc => yc.uuid !== Ms), da.setData(pks({
        ...fl,
        kind: "queue-item",
        snapshot: {
          ...fl.snapshot,
          context: ya
        }
      })), Hn(ya.selectedVideos ?? []);
    }, [en, Gn, Hn, ae]),
    yl = thC(xn, Ci, U, wn?.contextSnapshot, Tt),
    fr = ST(Ms => {
      const da = ae(Hd => Hd);
      if (!da) return;
      const fl = lAt(da.data);
      if (fl && Bs(fl), HV(da.data)?.targetId === Ms.id) {
        xn.current?.focus();
        return;
      }
      const ya = SS(Ms.contextOverride ?? Ly()),
        yc = ya.selectedImages ?? [],
        jd = Tt ? ya.selectedVideos ?? [] : [],
        Tm = Ms.richText ?? "",
        Jd = Ms.query;
      cr.current = {
        queueItemId: Ms.id,
        replyTo: Ms.replyTo
      }, da.setData(pks(LLl({
        targetId: Ms.id,
        text: Jd,
        richText: Tm,
        context: ya
      }))), (Ms.modelOverride !== void 0 || Ms.maxModeOverride !== void 0) && A.setModelConfigForComposer(da, {
        ...(Ms.modelOverride !== void 0 ? {
          modelName: Ms.modelOverride
        } : {}),
        ...(Ms.maxModeOverride !== void 0 ? {
          maxMode: Ms.maxModeOverride
        } : {})
      }), Ms.unifiedModeOverride !== void 0 && M.setComposerUnifiedMode(da, Ms.unifiedModeOverride), Si({
        restoredPrompt: {
          text: Jd,
          richText: Tm,
          persistedContextImages: yc,
          persistedContextVideos: jd
        }
      }), xn.current?.focus(), de(Hd => Hd.setQueueItemEditing(Ms.id, !0)).catch(Hd => {
        W.error("[useAgentFollowup] Failed to hold queued message for editing:", Hd);
      });
    }, [M, W, A, xn, Si, Bs, Tt, de, ae]),
    Qa = ST(Ms => {
      f || !t || (async () => {
        try {
          const da = ae(Hd => Hd);
          if (!da) return;
          if (!(HV(da.data)?.targetId === Ms)) {
            s?.(), await t.submitQueueItemNow(Ms);
            return;
          }
          const ya = yl();
          if (!ya) return;
          const yc = Hr(),
            jd = da.data.editingQueueItemGeneration,
            Tm = t.getQueueItems();
          if (!pzv(Ms, Tm)) {
            Cr();
            return;
          }
          try {
            da.setData({
              context: ya.derivedState.context
            }), await t.updateQueueItem(Ms, {
              text: ya.data.text ?? "",
              richText: ya.data.richText,
              images: ya.images,
              context: ya.derivedState.context
            }), ya.derivedState.hasBrowserMention && O.setApplicationUserPersistentStorage("lastBrowserConnectionMode", "editor");
          } catch (Hd) {
            tYv(U), W.error("[useAgentFollowup] updateQueueItem failed before submit now:", Hd), Us(yc, {
              expectedGeneration: jd
            });
            return;
          }
          s?.();
          const Jd = t.submitQueueItemNow(Ms);
          Us(yc, {
            expectedGeneration: jd
          }), await Jd;
        } catch (da) {
          ae(ya => ya)?.data.editingQueueItemId === Ms && (t.getQueueItems().some(yc => yc.id === Ms) || Cr()), W.error("[useAgentFollowup] submitQueueItemNow failed:", da);
        }
      })();
    }, [t, Cr, yl, Hr, W, U, O, Us, f, ae, s]),
    mc = ST(async Ms => ONi(Ms, {
      goal: async da => Bs(da),
      queueItem: da => ecC({
        session: da,
        releaseAndDispatch: fl => de(ya => ya.setQueueItemEditing(fl, !1)),
        restore: () => Us(void 0, {
          notifyRepository: !1
        }),
        onFailure: () => U.error("Couldn't cancel the edit. Try again.")
      })
    }), [U, Bs, Us, de]),
    Fc = ST(() => {
      const Ms = ae(da => UTe(da.data));
      Ms && mc(Ms);
    }, [mc, ae]),
    ac = ST(Ms => {
      (async () => {
        if (f || t.header.source !== "local") return;
        const da = ae(jd => UTe(jd.data));
        if (da?.kind === "goal" && da.targetId === Ms.id) {
          xn.current?.focus();
          return;
        }
        if (da && !(await tcC({
          session: da,
          cancelGoal: mc,
          leaveQueueLocally: () => Us(void 0, {
            notifyRepository: !1
          })
        }))) return;
        hi();
        const fl = ae(jd => jd),
          ya = fl?.data.conversationState?.goalState;
        if (!fl || ya?.goalId !== Ms.id || !VTi(ya) && !Tis(ya)) return;
        const yc = aPg({
          targetId: Ms.id,
          editId: xi(),
          objective: ya.objective,
          emptyContext: Ly(),
          restoreSnapshot: {
            text: fl.data.text ?? "",
            richText: fl.data.richText ?? fl.data.text ?? "",
            context: SS(fl.data.context ?? Ly())
          }
        });
        ae(jd => jd.setData(lPg(yc))), Pn(), Si({
          restoredPrompt: {
            text: yc.snapshot.text,
            richText: yc.snapshot.richText,
            persistedContextImages: [],
            persistedContextVideos: []
          },
          forceEmpty: !0
        });
      })();
    }, [t, mc, Pn, hi, xn, Si, Us, f, ae]);
  $zv({
    composerId: le.composerId,
    onShouldForceText: () => Si()
  });
  const Bu = ST(Ms => {
      const da = ae(fl => fl);
      da && w.addContext({
        composerHandle: da,
        contextType: "cursorRules",
        value: {
          filename: Ms
        }
      });
    }, [w, ae]),
    Qd = ST(Ms => {
      const da = ae(fl => fl);
      da && (da.setData("pluginFlowState", {
        step: "confirm",
        action: Ms.action,
        selectedPlugin: Ms.selectedPlugin
      }), UTe(da.data) || xn.current?.clear());
    }, [xn, ae]),
    dd = ST(async Ms => {
      const da = ohc.exec(Ms.trim());
      if (!da) return null;
      const fl = da[1],
        ya = da[2]?.trim().toLowerCase();
      if (!ya) return {
        action: fl,
        selectedPlugin: null
      };
      const yc = () => {
        const Tm = I.pluginsCache.get(),
          Jd = Tm?.installedPlugins ?? [];
        if (fl === "remove") {
          const xf = Jd.find(C_ => {
            const bo = C_.plugin.name.trim().toLowerCase(),
              cp = C_.plugin.displayName.trim().toLowerCase();
            return C_.sources.includes("user") && (bo === ya || cp === ya);
          });
          return xf ? XMe(xf.plugin, {
            installedSources: fl === "remove" ? xf.sources : void 0
          }) : null;
        }
        const fm = (Tm?.allMarketplacePlugins ?? []).find(xf => {
          const C_ = xf.name.trim().toLowerCase(),
            bo = xf.displayName.trim().toLowerCase();
          return C_ === ya || bo === ya;
        });
        return fm ? XMe(fm) : null;
      };
      let jd = yc();
      if (jd) return {
        action: fl,
        selectedPlugin: jd
      };
      try {
        fl === "add" ? await Promise.all([I.refreshInstalledPlugins({
          useReplica: !0
        }), I.refreshMarketplacePlugins(Y)]) : await I.refreshInstalledPlugins({
          useReplica: !0
        });
      } catch {
        return {
          action: fl,
          selectedPlugin: null
        };
      }
      return jd = yc(), {
        action: fl,
        selectedPlugin: jd
      };
    }, [Y, I]),
    wd = ST(async (Ms, da) => {
      if (f) return;
      const fl = Ms.text?.trim() ?? "",
        ya = ae(Ed => lAt(Ed.data));
      if (ya) {
        const Ed = ae(Rg => Rg),
          zm = zlC({
            agentSource: t.header.source,
            composerData: Ed?.data,
            session: ya,
            draftObjective: fl
          });
        if (zm.action === "keep-editing") return;
        if (zm.action === "cancel-stale" || !Ed) {
          Bs(ya), rhc(U);
          return;
        }
        if (zm.action === "cancel-unchanged") {
          Bs(ya);
          return;
        }
        if (fe === void 0) {
          Bs(ya), rhc(U);
          return;
        }
        try {
          await fe.updateGoalObjective(Ed.composerId, zm.objective), Bs(ya);
        } catch (Rg) {
          W.error("[useAgentFollowup] goal update failed:", Rg), rhc(U);
        }
        return;
      }
      const yc = !gt || t.header.source === "draft" ? void 0 : da?.pendingComputeTarget ?? rt,
        jd = GlC({
          remoteControlPending: nt,
          pendingMigrationTarget: yc
        });
      if (jd) {
        ae(Ed => Ed.setData("submitErrorDetails", jd));
        return;
      }
      const Tm = yc !== void 0 && eFn(yc),
        Jd = !Tm && Tt && un.length > 0,
        Hd = Tm,
        fm = bt.prepareSubmission(Ms, {
          hasPendingMigration: yc !== void 0
        }),
        xf = fm ? i9v(Ms, fm.turn) : Ms;
      if (!Juc(xf, {
        imageCount: Ci.length,
        videoCount: !De && Jd ? un.length : 0,
        blockAttachmentOnlySubmit: Hd
      })) {
        if (ZlC(Ms, {
          imageCount: Ci.length,
          videoCount: un.length,
          blockAttachmentOnlySubmit: Hd
        })) return;
        const Ed = ae(zm => zm);
        if (t && Ed) {
          const zm = t.getQueueItems();
          if (zm.length > 0 && !UTe(Ed.data)) {
            s?.();
            const Rg = zm[0];
            if (Rg.delivery !== void 0 || ee && t.isQueueSteeringAvailable() && (await t.promoteQueueItemToSteer(Rg.id))) return;
            await t.submitQueueItemNow(Rg.id);
          }
        }
        return;
      }
      if ((De || Tm) && !fzv({
        text: xf.text ?? "",
        imageCount: Ci.length
      })) return;
      const bo = ae(Ed => Ed);
      if (!t || !bo || t.header.source === "draft" && !Ce) return;
      const cp = HV(bo.data) !== void 0;
      if (cp && quv(Ci)) {
        nYv(U);
        return;
      }
      const Ag = DNn({
          header: t.header,
          conversationData: bo.data,
          cloudSideChatsEnabled: be,
          getAgentHeader: Ed => P.getAgentHeader(Ed),
          projectRootAgentId: b
        }),
        jv = !cp && Ag ? XU0(Ms) : null;
      if (jv !== null) {
        const Ed = {
            text: Ms.text ?? "",
            richText: Ms.richText
          },
          zm = KU0({
            current: oe.current,
            parentAgentId: se,
            request: jv,
            mintCreationId: xi
          });
        oe.current = zm;
        let Rg = !1;
        const Tb = () => oe.current?.creationId === zm.creationId,
          B_ = () => {
            Tb() && (oe.current = void 0);
          },
          f_ = () => {
            Tb() && (Rg = !0, Si({
              restoredPrompt: Ed
            }));
          };
        An(), xn.current?.clear(), nc(jv.prompt, {
          creationMethod: jv.method,
          nameText: jv.nameText,
          initialRichText: jv.initialRichText,
          creationId: zm.creationId,
          onCreationSettled: $c => {
            VU0($c) === "restore" ? f_() : B_();
          }
        }).then($c => {
          $c || Rg || f_();
        });
        return;
      }
      if (oe.current = void 0, bo.data?.hasCorruptedCheckpoints || wcC({
        data: Ms,
        isEditingQueueItem: cp,
        submitGitAction: io,
        onSubmitted: () => {
          s?.(), _o(), Ti();
        },
        clearAttachmentsWithContext: An,
        clearPrompt: () => xn.current?.clear()
      })) return;
      const Zg = yc && o ? {
          ...it(yc),
          submit: o
        } : void 0,
        ga = bo.data.pluginFlowState;
      if (!ga && Zg === void 0) {
        const Ed = await dd(fl);
        if (Ed) {
          Ed.selectedPlugin ? Qd({
            action: Ed.action,
            selectedPlugin: Ed.selectedPlugin
          }) : bo.setData("pluginFlowState", p4l(Ed.action));
          return;
        }
      }
      if (ga && Zg === void 0) {
        if (ga.step === "pending" && ga.selectedPlugin) {
          Qd({
            action: ga.action,
            selectedPlugin: ga.selectedPlugin
          });
          return;
        }
        if (ga.step === "confirm" || ga.step === "search" && ohc.test(fl)) return;
      }
      const th = _?.getActiveEntry() ?? null,
        Hh = th !== null ? [Wew(th.agentId, th.agentName)] : void 0,
        lb = cp ? void 0 : g,
        s1 = lb?.quoteForUnseenId === void 0 ? Hh : [...(Hh ?? []), lb.quoteForUnseenId];
      if (th !== null) {
        try {
          await _?.ensureParentLink(th.agentId);
        } catch (Ed) {
          W.error("[useAgentFollowup] failed to link previewed subagent before submit:", Ed);
        }
        _?.closeOnSubmitted(th.agentId);
      }
      Ci.length > 0 && (await _r());
      const yv = cp ? iYv(wn?.contextSnapshot, {
          supportsPromptAttachments: Tt
        }) : bo.data.context,
        $v = BLn(yv, Ms.commands, Ms.mentions),
        qy = s1 !== void 0 ? BLn(yv, Ms.commands, Ms.mentions, {
          extraContext: s1
        }) : $v,
        V1 = $v.context,
        fy = Jd ? un.map(Ed => Ed.attachment) : void 0,
        pS = Tm ? bMr(qy.context) : qy.context,
        o1 = fy !== void 0 ? {
          ...pS,
          selectedVideos: fy
        } : pS;
      s?.(th?.agentId), _o(), Ti();
      const Af = $i(Ms.mentions),
        Cb = De ? [...Af.values()] : [],
        C1 = cp ? Pn() : An();
      xn.current?.clear();
      const m_ = C1.images.map(Ed => Ed.file),
        Qm = cp ? Hr() : void 0;
      cp || bo.setData("context", yMr(V1)), $v.hasBrowserMention && O.setApplicationUserPersistentStorage("lastBrowserConnectionMode", "editor");
      const Qf = QX(bo, A),
        bf = Ms.submitEntry ?? "keyboard",
        pg = {
          entry: bf,
          source: r,
          submitRequestedAt: Ms.submitRequestedAt
        },
        rf = Quc(bo.data, k, P7f({
          agentSource: Ce ? "cloud" : t.header.source,
          isSubmittingToCloudMigration: Tm
        }));
      try {
        if (Zg) {
          await Zg.submit({
            sourceAgentId: t.header.id,
            target: Zg.target,
            message: fl,
            submitOptions: {
              modelConfig: Qf,
              richText: Ms.richText,
              images: m_,
              documents: Cb,
              context: o1,
              forceSubmit: ie(Ms.forceSubmit),
              submitEventCtx: {
                entry: bf,
                source: "migration"
              },
              ...rf
            },
            entrypoint: Zg.entrypoint,
            pillKind: Zg.pillKind
          });
          return;
        }
        let Ed = HV(bo.data)?.targetId,
          zm;
        if (Ed) {
          const B_ = t.getQueueItems(),
            f_ = pzv(Ed, B_);
          zm = VlC(Ed, B_, cr.current), f_ || Cr(), Ed = f_;
        }
        if (Ed) {
          const B_ = t.header.status.value,
            f_ = bo.data.editingQueueItemGeneration;
          try {
            await t.updateQueueItem(Ed, {
              text: fl,
              richText: Ms.richText,
              images: m_,
              context: o1
            });
          } catch (tm) {
            if (XlC(B_, tm)) {
              const Ld = t.submitMessage(fl, {
                modelConfig: Qf,
                richText: Ms.richText,
                images: m_,
                documents: Cb,
                context: o1,
                forceSubmit: ie(Ms.forceSubmit),
                modifierKeyStatus: oRi(Ms.forceSubmit),
                submitEventCtx: {
                  entry: bf,
                  source: "queue",
                  submitRequestedAt: Ms.submitRequestedAt
                },
                ...(zm === void 0 ? {} : {
                  replyTo: zm
                }),
                ...rf
              });
              Us(Qm, {
                expectedGeneration: f_
              }), await Ld;
              return;
            }
            throw Cr(!0, f_), tYv(U), tm;
          }
          if (t.header.status.value !== "in_progress") {
            const tm = t.submitQueueItemNow(Ed);
            Us(Qm, {
              expectedGeneration: f_
            }), await tm;
            return;
          }
          Us(Qm, {
            expectedGeneration: f_
          });
          return;
        }
        const Rg = Moc(fm?.turn, {
            text: fl,
            richText: Ms.richText,
            images: m_,
            context: o1
          }),
          Tb = async () => {
            if (Ce) await P.promoteCloudProjectWorkerDraft(se, Rg.text, {
              modelConfig: Qf,
              richText: Rg.richText,
              images: Rg.images,
              documents: Cb,
              context: Rg.context,
              unifiedMode: bo.data.unifiedMode,
              submitEventCtx: pg,
              ...rf
            });else {
              const B_ = Q === "steer" && Ms.forceSubmit !== !0 && t.isQueueSteeringAvailable() ? new Set(bo.data.fullConversationHeadersOnly.map(f_ => f_.bubbleId)) : void 0;
              await t.submitMessage(Rg.text, {
                modelConfig: Qf,
                richText: Rg.richText,
                images: Rg.images,
                documents: Cb,
                context: Rg.context,
                forceSubmit: ie(Ms.forceSubmit),
                modifierKeyStatus: oRi(Ms.forceSubmit),
                submitEventCtx: pg,
                ...(lb !== void 0 ? {
                  replyTo: lb.messageId
                } : zm !== void 0 ? {
                  replyTo: zm
                } : {}),
                ...rf
              }), B_ !== void 0 && uFg(B_, bo.data.fullConversationHeadersOnly) && H();
            }
          };
        fm ? await fm.send(Tb) : await Tb(), odc({
          data: Ms,
          analyticsService: S,
          experimentService: k
        }), cp && Us(Qm);
      } catch (Ed) {
        const zm = HV(bo.data)?.targetId;
        zm && (t.getQueueItems().some(Tb => Tb.id === zm) || Cr()), cp || bo.setData("context", V1), mi(Af), Si({
          restoredPrompt: {
            text: fl,
            richText: Ms.richText,
            images: m_,
            persistedContextVideos: C1.videos
          }
        }), Zg !== void 0 && Oe(Zg.target, {
          entrypoint: Zg.entrypoint,
          pillKind: Zg.pillKind
        }), Ra(Ed) || W.error("[useAgentFollowup] submitMessage failed:", Ed);
      }
    }, [se, t, P, S, fe, Cr, bt, wn?.contextSnapshot, k, Hr, W, A, U, O, Ti, f, g, Ci, un, _r, rt, nt, gt, Oe, Bs, Tt, De, Ce, io, $i, mi, it, Pn, An, xn, dd, Si, Us, _o, Qd, s, o, r, ie, Q, H, ee, _, be, b, nc, ae]),
    Zd = ST(async Ms => {
      if (f) return;
      const da = Ms.text?.trim() ?? "",
        fl = da.length > 0 || Ms.hasCommands || Ms.hasMentions,
        ya = ae(Jd => Jd);
      if (!fl || !t || !ya || t.header.source === "draft" && !Ce || ya.data?.hasCorruptedCheckpoints) return;
      const yc = BLn(ya.data.context, Ms.commands, Ms.mentions);
      s?.(), _o(), Ti();
      const jd = QX(ya, A),
        Tm = Quc(ya.data, k, P7f({
          agentSource: Ce ? "cloud" : t.header.source,
          isSubmittingToCloudMigration: !1
        }));
      try {
        const Jd = {
          entry: Ms.submitEntry ?? "click",
          source: r,
          submitRequestedAt: Ms.submitRequestedAt
        };
        Ce ? await P.promoteCloudProjectWorkerDraft(se, da, {
          modelConfig: jd,
          richText: Ms.richText,
          context: yc.context,
          unifiedMode: ya.data.unifiedMode,
          submitEventCtx: Jd,
          ...Tm
        }) : await t.submitMessage(da, {
          modelConfig: jd,
          richText: Ms.richText,
          context: yc.context,
          forceSubmit: ie(Ms.forceSubmit),
          modifierKeyStatus: oRi(Ms.forceSubmit),
          submitEventCtx: Jd,
          ...Tm
        }), odc({
          data: Ms,
          analyticsService: S,
          experimentService: k
        });
      } catch {
        U.notify({
          severity: ii.Error,
          message: D("glassFollowupSubmitWithoutClearingPromptFailed", "Failed to send follow-up."),
          id: lm.followupSubmitFailed
        });
      }
    }, [se, t, P, S, k, r, Ce, A, U, s, ie, _o, Ti, f, ae]),
    $h = ST(() => {
      t && t.abortChat();
    }, [t]),
    eo = ST(Ms => {
      const da = xn.current?.getSubmitData?.();
      return da ? wd(da, Ms) : void 0;
    }, [wd, xn]);
  hdc(di, () => eo());
  const Vl = bt.sendsNotes && !f && !(t.header.source === "draft" && !Ce) && !nt;
  return {
    promptInputRef: xn,
    handleEditorReady: hl,
    triggerSubmit: eo,
    designAnnotationsSendable: Vl,
    createSideChat: nc,
    slashCommands: Yo,
    mentionItems: rs,
    resolvePastChatFirstPrompt: As,
    isMentionItemsLoading: Wr,
    handleMentionQueryChange: Ji,
    voiceState: Vn,
    skillsItems: Jo,
    mcpServers: Jr,
    primarySubmitAction: mt,
    computeTargetPill: It,
    isPendingComputeTargetCloud: Et,
    clearComputeTargetPill: Je,
    setComputeTargetPill: lt,
    applySelectionSideEffects: mo,
    applySkillSelectionSideEffects: ml,
    toggleMCPServer: Pa,
    connectMCPServer: Or,
    runMCPServerAttentionAction: go,
    images: Ci,
    videos: Tt ? un : void 0,
    includeDocumentAttachments: !1,
    includeVideoAttachments: Tt,
    handleImageDrop: Is,
    handleImageSelect: Ls,
    handleImageRemove: xa,
    handleSaveImageDrawing: Nn,
    handleVideoRemove: pa,
    plusMenuFilePickerMode: gs,
    isCloudAgent: De,
    registerCloudDocumentFile: Hi,
    getCloudDocumentFiles: vi,
    getLocalDocumentFileSelections: nr,
    clearCloudDocumentFiles: $i,
    restoreCloudDocumentFiles: mi,
    waitForPendingImagePersists: _r,
    handleSubmit: wd,
    submitFollowupWithoutClearingPrompt: Zd,
    handleStop: $h,
    handleSkillSelected: Bu,
    handleQueueItemEdit: fr,
    handleQueueItemSubmit: Qa,
    inputEditSession: Tn,
    editingQueueItemId: en,
    handleGoalEdit: ac,
    handleCancelInputEdit: Fc,
    handleCancelQueueItemEdit: Fc,
    clearImages: Ei,
    clearAttachmentsWithContext: An,
    stopVoice: Ti,
    flushDraft: hi,
    discardPendingDraft: Ai
  };
}