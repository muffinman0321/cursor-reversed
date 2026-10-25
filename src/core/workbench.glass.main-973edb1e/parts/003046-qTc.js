function qTc(t) {
  const {
      resolvedAgentReference: e,
      workspace: n
    } = t,
    i = ji(n, Ql),
    r = ji(n, el),
    s = ji(n, eb),
    o = Qe(ts),
    a = Qe(Fv),
    l = Qe(ia),
    c = Qe(ll),
    {
      repoUrls: u
    } = G$(e.header),
    d = Q7s(u[0] ?? ""),
    h = Hce(() => D2_(u, d.candidateRepoUrls), [d.candidateRepoUrls, u]),
    p = Hce(() => u.map(Ki => ({
      repoUrl: Ki
    })), [u]),
    f = Hce(() => new lJ({
      repos: p
    }), [p]),
    g = jsT({
      aiService: i,
      authenticationService: o
    }),
    _ = Hce(() => O2_({
      primaryOptions: g.data ?? [],
      fallbackOptions: u.map(Ki => ({
        label: J5v(Ki),
        url: Ki
      })),
      pinnedRepoUrls: u
    }), [g.data, u]),
    y = zu(e.header.status) === "in_progress",
    S = e.header.id,
    k = o.getTeamId(),
    w = k !== void 0,
    T = LsT(Ki => {
      const _s = l.onChangeEffectManuallyDisposed({
        deps: [() => l.applicationUserPersistentStorage.isEnterprise],
        onChange: () => {
          Ki();
        }
      });
      return () => _s.dispose();
    }, () => l.applicationUserPersistentStorage.isEnterprise ?? !1, () => l.applicationUserPersistentStorage.isEnterprise ?? !1),
    I = !0,
    A = i5n(),
    P = zl(e.composerDataHandle, Ki => sFv(Ki.data, {
      generalizedEnvSetupEnabled: A,
      isAgentRunning: y
    })),
    M = Hce(() => P.actionHistory.filter(Ki => Ki.isActive).flatMap(Ki => Ki.actions), [P.actionHistory]),
    N = _3s(S, {
      enabled: S.trim().length > 0
    }),
    O = hFv(S, {
      enabled: S.trim().length > 0,
      isAgentRunning: y
    }),
    U = mFv({
      bcId: S,
      target: "personal"
    }),
    j = mFv({
      bcId: S,
      target: "team"
    }),
    $ = Gsc({
      enabled: u.length > 0,
      includeEnvironmentJson: !0
    }),
    H = zsc(S.trim().length > 0 ? [S] : [], {
      enabled: S.trim().length > 0,
      usePrimary: !0
    }),
    W = NGw({
      bcId: S,
      enabled: A && u.length > 0,
      repoConfig: f,
      repoUrl: u[0] ?? ""
    }),
    z = N.data,
    K = z?.environmentJson,
    Y = H.data?.get(S)?.snapshotId,
    Q = j.data ?? U.data,
    X = Q === void 0 ? void 0 : {
      publicId: Q.publicId,
      target: b3s(Q)
    },
    ee = pas({
      environments: v3s($.data?.environments, iV.PERSONAL),
      normalizeRepoUrl: cg,
      repoUrls: h,
      setupRunSnapshotId: Y
    }),
    te = pas({
      environments: v3s($.data?.environments, iV.TEAM),
      normalizeRepoUrl: cg,
      repoUrls: h,
      setupRunSnapshotId: Y
    }),
    ie = ee?.environmentJson ?? te?.environmentJson ?? K,
    re = Z5v(ie),
    se = z?.sourceKind,
    oe = se === cPe.DATABASE_USER || se === cPe.DATABASE_TEAM,
    le = XWw({
      sessionDraftPublicId: X?.publicId,
      savedPersonalEnvironmentPublicId: ee?.environmentPublicId,
      savedTeamEnvironmentPublicId: te?.environmentPublicId,
      serverResolvedSetupDraftPublicId: W.data?.publicId,
      environmentVersionPublicId: z?.environmentPublicId,
      isEnvironmentVersionDatabaseSaved: oe
    }),
    ce = le?.trim() ?? "",
    ae = ce.length > 0,
    de = PGw({
      enabled: A,
      environmentPublicId: ce
    }),
    ue = A ? de.data?.latestBootBuildId : void 0,
    pe = jTc(n, {
      kind: "user"
    }),
    me = jTc(n, {
      kind: "team"
    }),
    fe = jTc(n, {
      environmentId: ce,
      kind: "environment"
    }, {
      enabled: ae
    }),
    be = R2_({
      enabled: w,
      teamId: k
    }),
    ge = wGw({
      enabled: A && u.length > 0
    }),
    _e = A && eGw({
      repos: ge.data ?? [],
      repoUrls: h
    }),
    Ee = O.data?.latestLegacyInstallScript,
    ye = Hce(() => A ? O.data?.mcpCalls ?? [] : [], [O.data, A]),
    Te = Hce(() => hWw(ye), [ye]),
    Ce = Hce(() => pWw(ye), [ye]),
    {
      hasBeenSaveReady: De,
      markSaveReady: Re,
      savedOverrideState: Me,
      scriptInteractionState: Fe,
      setSavedOverrideState: we,
      setScriptInteractionState: $e
    } = F2_(S),
    Le = Hce(() => SWw({
      interactionState: Fe,
      bcId: S,
      generalizedEnvSetupEnabled: A,
      savedInstallScript: re.installScript,
      savedStartScript: re.startScript,
      savedBaselineInstallScript: re.installScript.length > 0 ? re.installScript : void 0,
      savedBaselineStartScript: re.startScript.length > 0 ? re.startScript : void 0,
      latestProposal: Te,
      latestBuildBackedProposal: Ce,
      latestLegacyInstallScript: Ee ?? null,
      fallbackInstallScript: null
    }), [S, re.installScript, re.startScript, A, Ce, Te, Ee, Fe]),
    qe = re.installScript || Ee || "",
    Ue = [z?.environmentPublicId ?? "none", qe].join(":"),
    [Pe, Oe] = _3e({
      draft: qe,
      versionKey: Ue
    }),
    Je = Pe.versionKey === Ue ? Pe.draft : qe,
    it = A ? Le.installScript : Je,
    rt = A ? Le.startScript : "",
    [Ke, nt] = _3e(!1),
    [ze, ct] = _3e(void 0),
    [ht, xe] = _3e(null);
  W2_(() => {
    P.isSaveEnvironmentReady && Re();
  }, [Re, P.isSaveEnvironmentReady]);
  const [lt, He] = _3e(!1),
    [Ne, tt] = _3e(() => BAn()),
    [ot, gt] = _3e(() => w ? "team" : "personal"),
    [pt, mt] = _3e(() => u.length > 0 ? [...u] : null),
    [bt, It] = _3e(void 0),
    [Et, Tt] = _3e(void 0),
    [Gt, jt] = _3e(void 0),
    [Ft, Wt] = _3e(void 0),
    nn = LGw(),
    tn = BGw(),
    gn = UGw(),
    Tn = lsT(n),
    In = csT(n),
    en = usT(n),
    wn = async () => {
      await GWw({
        bcId: S,
        updateBackgroundComposerEnvironment: Ki => gn.mutateAsync(Ki)
      });
    },
    fn = SGw(),
    xn = gn.isPending,
    di = Tn.isPending || fn || xn,
    Vn = A ? Le.isScriptDirty : Je !== qe,
    Ti = Ki => N.isLoading || Ki.length === 0 && O.isLoading,
    hi = Ti(re.installScript),
    Ai = A && Ti(re.startScript),
    Ci = Hce(() => JWw({
      activeScope: "this_repo",
      environmentSecrets: fe.data ?? [],
      personalSecrets: pe.data ?? [],
      repoUrls: u,
      teamSecrets: me.data ?? []
    }), [fe.data, pe.data, u, me.data]),
    Jn = !((S.trim().length === 0 || N.isFetched) && (u.length === 0 || $.isFetched) && (S.trim().length === 0 || H.isFetched) && pe.isFetched && me.isFetched && (!ae || fe.isFetched)),
    Pi = Hce(() => Cjk(M), [M]),
    Mi = be.data?.isTeamAdmin === !0,
    $n = be.data?.restrictTeamSecretsToAdmins === !0 && !Mi,
    Nn = be.data?.restrictTeamEnvironmentWritesToAdmins === !0 && !Mi,
    Gn = (!w || $n) && ot === "team" ? "personal" : ot,
    Ei = Hce(() => wjk(Ne), [Ne]),
    Pn = Hce(() => Gn === "environment" || pt === null ? [] : DPe(pt), [pt, Gn]),
    An = Hce(() => {
      const Ki = Gn === "environment" ? "Environment" : Gn === "team" ? "Team" : "Personal";
      return new Set(Ci.filter(_s => _s.scopeLabel === Ki).filter(_s => BsT(_s.secret.scopedToRepos, Pn)).map(_s => _s.secret.name));
    }, [Pn, Gn, Ci]),
    zn = Hce(() => Tjk(M), [M]),
    kn = be.data?.egressProtectionMode,
    Di = (be.data?.lockEgressProtectionMode ?? T) && kn !== void 0,
    on = A ? DWw({
      draftEnvironmentJson: W.data?.environmentJson,
      actualPersonalEnvironmentJson: ee?.environmentJson,
      actualTeamEnvironmentJson: te?.environmentJson,
      panelEnvironmentJson: ie
    }) : ie,
    Xt = Hce(() => Z5v(on), [on]),
    vn = MsT({
      documentAllowlist: Xt.egressAllowlist,
      documentMode: Xt.egressMode,
      environmentRepoConfig: f,
      isLockedByAdmin: Di,
      primaryRepoUrl: u[0] ?? "",
      resolveLiveSaveDraftEnvironment: () => Or("personal"),
      resolvedAgentReference: e,
      suggestedEgressDomains: zn,
      workspace: n
    }),
    Hn = vn.allowlist,
    Rn = vn.mode,
    Bn = vn.isDirty,
    Hi = OsT(u),
    vi = FsT(z?.sourceKind),
    nr = ee !== void 0,
    $i = te !== void 0,
    mi = Me !== null && Me.installScript === it && Me.startScript === rt && !Vn && !Bn,
    _r = nr || mi && Me?.target === "personal" || oe && vi === "personal",
    rs = $i || mi && Me?.target === "team" || oe && vi === "team",
    As = _r || rs,
    Wr = CWw({
      isScriptDirty: Vn,
      originatingBuildId: A ? Le.originatingBuildId : void 0,
      hasBuildScriptChanges: A ? Le.hasBuildScriptChanges : !1,
      generalizedEnvSetupEnabled: A,
      isSaveReady: P.isSaveEnvironmentReady,
      isEnvironmentSaved: As,
      hasBeenSaveReady: De,
      hasNonScriptChanges: Bn
    }),
    Ji = A ? Wr.isDirty : Vn || Bn,
    gs = As && !Ji,
    zs = QWw({
      hasBeenSaveReady: De,
      isAgentRunning: y,
      isEnvironmentSaved: As,
      isSaveEnvironmentReady: P.isSaveEnvironmentReady
    }),
    Jr = $.data?.environments.find(Ki => Ki.publicId === le)?.name?.trim(),
    mo = Me?.environmentName ?? (Jr && Jr.length > 0 ? Jr : void 0) ?? z?.environmentName,
    ml = w$k({
      environmentName: mo,
      repositoryLabel: Hi
    }),
    Pa = X?.target ?? Me?.target ?? (Nn ? "personal" : rs ? "team" : _r ? "personal" : w ? "team" : "personal"),
    Or = async Ki => {
      const _s = Ki === "team" ? j.data : U.data;
      return _s !== void 0 ? _s : await nn.mutateAsync({
        bcId: S,
        repoConfig: f,
        repoUrl: u[0] ?? "",
        target: Ki
      });
    },
    go = async Ki => {
      const _s = await Or(Ki);
      return {
        publicId: _s.publicId,
        target: b3s(_s)
      };
    },
    $s = As ? _e ? "Repository" : rs ? "Team" : "Personal" : void 0,
    ha = k$k({
      generalizedEnvSetupEnabled: A,
      isBlocked: P.hasBlockingActions,
      isDirty: Ji,
      isSaved: gs,
      isSaveReady: P.isSaveEnvironmentReady || A && De && Te !== null,
      isSettingUp: A ? Wr.isSettingUp : y && !P.hasBlockingActions,
      needsBuild: Wr.needsBuild
    }),
    {
      isSaveEnvironmentBusy: Jo,
      isTabSaveButtonDisabled: Ol,
      isTabSaveButtonVisible: Zs
    } = KWw({
      generalizedEnvSetupEnabled: A,
      hasBeenSaveReady: De,
      isInstallScriptLoading: hi || Ai,
      isSaveEnvironmentReady: P.isSaveEnvironmentReady,
      isSavedToTarget: As,
      isSaving: fn,
      isUpToDate: gs
    }),
    io = () => {
      Ke || y || (nt(!0), Promise.resolve(e.submitMessage(TWw({
        installScript: it,
        startScript: rt
      }))).catch(() => {}).finally(() => {
        nt(!1);
      }));
    },
    Yo = Ki => {
      if (ct(void 0), A) {
        $e(_s => H5v(_s, {
          bcId: S,
          proposalRevision: Te?.revision ?? null,
          installScript: Ki
        }));
        return;
      }
      Oe({
        draft: Ki,
        versionKey: Ue
      });
    },
    nc = Ki => {
      ct(void 0), $e(_s => W5v(_s, {
        bcId: S,
        proposalRevision: Te?.revision ?? null,
        startScript: Ki
      }));
    },
    wo = () => {
      if (ct(void 0), A) {
        const {
          baselineInstallScript: Ki,
          baselineStartScript: _s
        } = Le;
        $e(Hs => VWw(Hs, {
          baselineInstallScript: Ki,
          baselineStartScript: _s,
          bcId: S,
          proposalRevision: Te?.revision ?? null
        }));
      } else Oe({
        draft: qe,
        versionKey: Ue
      });
      vn.onCancelEdits();
    },
    bl = () => {
      !Zs || Ol || (ct(void 0), xe({
        environmentName: mo ?? Hi,
        target: Pa
      }));
    },
    hl = () => {
      fn || xe(null);
    },
    Fi = Ki => {
      ct(void 0), xe(_s => _s === null ? null : {
        ..._s,
        environmentName: Ki
      });
    },
    Kn = Ki => {
      X === void 0 && (ct(void 0), xe(_s => _s === null ? null : {
        ..._s,
        target: Q5v({
          hasTeam: w,
          isTeamEnvironmentWriteRestricted: Nn,
          requestedTarget: Ki
        })
      }));
    },
    dr = async () => {
      if (Jo || ht === null || o8s.has(S)) return;
      const Ki = !(_r || rs),
        _s = u[0];
      if (_s === void 0) {
        ct("Repository is not ready yet.");
        return;
      }
      o8s.add(S);
      try {
        const Hs = X?.target ?? Q5v({
            hasTeam: w,
            isTeamEnvironmentWriteRestricted: Nn,
            requestedTarget: ht.target
          }),
          Is = ht.environmentName.trim(),
          Ls = Is.length > 0 ? Is : void 0,
          xa = z?.environmentPublicId?.trim(),
          pa = {
            target: Hs,
            bcId: S,
            repoUrl: _s,
            teamId: k ?? null,
            isTeamEnvironmentWriteRestricted: Nn,
            installCommand: it.trim() || void 0,
            startCommand: A && Le.startScript.trim() || void 0,
            environmentBuildId: A ? Le.originatingBuildId : void 0,
            environmentName: Ls,
            repoConfig: {
              repos: p
            },
            currentEnvironment: vi !== void 0 && xa !== void 0 && xa.length > 0 ? {
              scope: vi,
              environmentPublicId: xa
            } : void 0,
            egressConfig: I && !Di && Rn !== void 0 ? {
              mode: Rn,
              allowlist: [...Hn]
            } : void 0,
            scmRepoNodeId: null,
            gitEnterpriseUuid: null
          },
          yl = await zWw({
            activeDraftEnvironment: X,
            planArgs: pa,
            resolveDraftEnvironment: go
          });
        if (yl.kind === "error") {
          ct(yl.message);
          return;
        }
        await tn.mutateAsync(yl.request), A ? $e(fr => wWw(kWw(fr, {
          bcId: S,
          proposalRevision: Te?.revision ?? null,
          proposalIndex: Te?.proposalIndex ?? null,
          installScript: it,
          startScript: Le.startScript
        }), {
          bcId: S,
          proposal: Te
        })) : Oe({
          draft: it,
          versionKey: Ue
        }), vn.onMarkPersistedAfterPaneSave(), we({
          environmentName: Ls,
          target: Hs,
          installScript: it,
          startScript: rt
        }), xe(null), I && !Di && e8s({
          agentId: e.header.id,
          itemKey: "egress"
        }), r.notify({
          severity: ii.Info,
          message: "Successfully saved environment",
          toastDurationMs: 5e3,
          closeNotificationOnToastDismiss: !0,
          actions: {
            primary: [...(Ki ? [new rl("glass.environmentSetup.startAgentAfterSave", "Start Agent", "", !0, () => {
              c.emit({
                type: "newAgentRequested",
                payload: void 0
              });
            })] : []), new rl("glass.environmentSetup.editSavedEnvironmentDetails", "Edit Details", "", !0, () => {
              ct(void 0), xe({
                environmentName: Ls ?? Hi,
                target: Hs
              });
            })]
          }
        });
      } catch (Hs) {
        ct(Hs instanceof Error ? Hs.message : "Failed to save environment");
      } finally {
        o8s.delete(S);
      }
    },
    Gr = () => {
      s.open(`${a.getWebsiteUrl()}${G2_}`, {
        openExternal: !0
      });
    },
    es = () => {
      s.open(q2_, {
        openExternal: !0
      });
    },
    Si = () => {
      s.open(`${a.getWebsiteUrl()}${z2_}`, {
        openExternal: !0
      });
    },
    Bs = () => {
      s.open(`${a.getWebsiteUrl()}${V2_}`, {
        openExternal: !0
      });
    },
    Cr = () => {
      It(void 0), mt(u.length > 0 ? [...u] : null), gt(X5v()), tt(Ki => tFv({
        requestedSecretNames: Pi,
        rows: Ki
      })), He(!0);
    },
    Hr = async () => le !== void 0 ? le : (await go(Pa)).publicId,
    Us = vn.onRequestFocus;
  W2_(() => {
    const Ki = Is => {
        if (Is === "secrets") {
          It(void 0), mt(u.length > 0 ? [...u] : null), gt(X5v()), tt(Ls => tFv({
            requestedSecretNames: Pi,
            rows: Ls
          })), He(!0);
          return;
        }
        Is === "egress" && Us();
      },
      _s = U2_(e.header.id);
    _s !== void 0 && Ki(_s);
    const Hs = Is => {
      const Ls = Is.detail;
      if (Ls?.agentId !== e.header.id) return;
      const xa = U2_(Ls.agentId);
      Ki(xa ?? Ls.target);
    };
    return Ut.addEventListener(t8s, Hs), () => {
      Ut.removeEventListener(t8s, Hs);
    };
  }, [Pi, Us, e.header.id, u]);
  const _o = Ki => {
      tt(bal(Ki)), It(void 0);
    },
    Li = async () => {
      if (Ei.length === 0) {
        It("Add at least one secret before saving.");
        return;
      }
      if (Gn === "environment" && u[0] === void 0) {
        It("Repository is not ready yet.");
        return;
      }
      let Ki = le;
      if (Gn === "environment") try {
        Ki = await Hr();
      } catch (Hs) {
        It(Hs instanceof Error ? `Failed to save environment: ${Hs.message}` : "Failed to save environment.");
        return;
      }
      const _s = zTc({
        environmentId: Ki,
        permission: Gn
      });
      if (_s === void 0) {
        It("Environment secrets are not ready yet.");
        return;
      }
      if (Gn !== "environment" && pt !== null && pt.length === 0) {
        It("Select at least one repository.");
        return;
      }
      It(void 0), Wt(void 0);
      try {
        const Is = (await Tn.mutateAsync({
          owner: X7s(_s),
          scopedToRepos: Gn === "environment" || pt === null ? [] : [...Pn],
          secrets: Ei.map(UsT),
          teamScope: Gn === "team"
        })).results.filter(Ls => Ls.status === $Wa.ERROR);
        if (Is.length > 0) {
          const Ls = new Set(Is.map(pa => pa.name)),
            xa = Ne.filter(pa => Ls.has(pa.name.trim()));
          tt(bal(xa.length === 0 ? BAn() : xa)), It(`Failed to save secrets: ${Is.map(pa => `"${pa.name}": ${pa.errorMessage ?? "Unknown error"}`).join("; ")}`);
          return;
        }
        tt(BAn()), He(!1);
        try {
          await wn();
        } catch (Ls) {
          Wt($sc(Ls));
          return;
        }
        e8s({
          agentId: e.header.id,
          itemKey: "secrets"
        });
      } catch (Hs) {
        It(Hs instanceof Error ? `Failed to save secrets: ${Hs.message}` : "Failed to save secrets.");
      }
    },
    cr = Ki => {
      const _s = Ki.ownerKind === "team" ? `"${Ki.secret.name}" is a TEAM secret shared with your entire team.

Deleting it removes it for every team member and every environment and Cloud Agent that uses it \u2014 not just this environment.` : Ki.ownerKind === "personal" ? `"${Ki.secret.name}" is a personal secret. Deleting it removes it from all of your Cloud Agents.` : `"${Ki.secret.name}" is an environment secret. Deleting it removes it from this environment only.`;
      if (!Ut.confirm(`Delete this secret?

${_s}

This action cannot be undone.`)) return;
      const Is = zTc({
        environmentId: le,
        permission: Ki.ownerKind
      });
      if (Is === void 0) {
        Wt("Environment secrets are not ready yet.");
        return;
      }
      jt(Ki.secret.id), Wt(void 0), (async () => {
        let Ls = !1;
        try {
          await en.mutateAsync({
            id: Ki.secret.id,
            name: Ki.secret.name,
            owner: X7s(Is),
            teamScope: Ki.ownerKind === "team"
          }), Ls = !0, await wn();
        } catch (xa) {
          Wt(Ls ? $sc(xa) : xa instanceof Error ? xa.message : "Failed to delete secret.");
        } finally {
          jt(void 0);
        }
      })();
    },
    ar = async Ki => {
      if (Et === void 0) return;
      const _s = zTc({
        environmentId: le,
        permission: Ki.ownerKind
      });
      if (_s === void 0) throw new Error("Environment secrets are not ready yet.");
      await In.mutateAsync({
        id: Ki.id,
        level: iFv(Ki.level),
        name: Et.secret.name,
        owner: X7s(_s),
        scopedToRepos: [...Ki.scopedToRepos],
        teamScope: Ki.ownerKind === "team",
        value: Ki.value
      });
      try {
        await wn();
      } catch (Hs) {
        throw new Error($sc(Hs));
      }
      Tt(void 0), ZWw({
        ownerKind: Ki.ownerKind,
        repoUrls: u,
        requestedSecretNames: Pi,
        scopedToRepos: Ki.scopedToRepos,
        secretName: Et.secret.name
      }) && e8s({
        agentId: e.header.id,
        itemKey: "secrets"
      });
    };
  return {
    isEnvironmentSavedToTarget: As,
    header: {
      environmentName: ml,
      repositoryLabel: Hi,
      scopeLabel: $s,
      latestBuildId: ue,
      isCancelVisible: Vn || Bn,
      isTabSaveButtonVisible: Zs,
      isTabSaveButtonDisabled: Ol,
      isSaveEnvironmentBusy: Jo,
      onCancel: wo,
      onSave: bl,
      saveButtonLabel: fn ? "Saving..." : "Save",
      status: ha,
      installScriptStatusLabel: it.trim().length > 0 ? "Configured" : void 0
    },
    saveModal: {
      environmentName: ht?.environmentName ?? mo ?? Hi,
      errorMessage: ze,
      hasTeam: w,
      isOpen: ht !== null,
      isSaving: fn,
      isTargetLocked: X !== void 0,
      onClose: hl,
      onConfirm: dr,
      onEnvironmentNameChange: Fi,
      onTargetChange: Kn,
      repositoryLabel: Hi,
      target: X?.target ?? ht?.target ?? Pa
    },
    network: {
      allowlist: Hn,
      errorMessage: vn.errorMessage,
      focusRequestVersion: vn.focusRequestVersion,
      hasTeam: w,
      inheritedSettingsLabel: w && !(_r && !rs) ? "Inherit team settings" : "Inherit user settings",
      isEnabled: I,
      isLoading: N.isLoading || be.isLoading,
      isLockedByAdmin: Di,
      isSaving: fn,
      mode: Rn,
      onClearMode: vn.onClearMode,
      onManageTeamSettings: Bs,
      onManageUserSettings: Si,
      onSaveAllowlist: vn.onSaveAllowlist,
      onSelectMode: vn.onSelectMode,
      suggestedDomains: zn,
      teamMode: kn
    },
    readiness: P,
    secrets: {
      addModal: {
        applyToRepos: pt,
        environmentName: ml,
        errorMessage: bt,
        existingSecretNames: An,
        hasTeam: w && !$n,
        isOpen: lt,
        isSaving: di,
        onApplyToReposChange: mt,
        onClose: () => {
          di || He(!1);
        },
        onOpenDocs: es,
        onPermissionChange: gt,
        onRowsChange: _o,
        onSave: Li,
        parsedEntriesCount: Ei.length,
        permission: Gn,
        repoOptions: _,
        rows: Ne,
        showBuildSecret: Gn === "team" || Gn === "environment" && Pa === "team"
      },
      deletingSecretId: Gt,
      editModal: {
        isOpen: Et !== void 0,
        isSaving: In.isPending || xn,
        onClose: () => {
          !In.isPending && !xn && Tt(void 0);
        },
        onSave: ar,
        row: Et,
        showBuildSecret: Et?.ownerKind === "team" || Et?.ownerKind === "environment" && Pa === "team"
      },
      errorMessage: Ft,
      isLoading: Jn,
      onAddSecret: Cr,
      onDeleteSecret: cr,
      onEditSecret: Ki => {
        Wt(void 0), Tt(Ki);
      },
      onManageSettings: Gr,
      rows: Ci
    },
    installScript: {
      errorMessage: ze,
      isReadOnly: zs,
      isLoading: hi,
      isSaving: fn,
      onChange: Yo,
      value: it
    },
    startScript: {
      isEnabled: A,
      isReadOnly: zs,
      isLoading: Ai,
      isSaving: fn,
      onChange: nc,
      value: rt
    },
    buildBanner: {
      isAgentRunning: y,
      isRequesting: Ke,
      isVisible: Wr.needsBuild,
      onRequestBuild: io
    }
  };
}
function OsT(t) {
  const [e, ...n] = t;
  return e === void 0 ? "Environment setup" : xye({
    repoUrls: [e, ...n],
    type: "repo"
  });
}
function FsT(t) {
  switch (t) {
    case cPe.DATABASE_TEAM:
      return "team";
    case cPe.DATABASE_USER:
      return "personal";
    default:
      return;
  }
}
function zTc({
  environmentId: t,
  permission: e
}) {
  switch (e) {
    case "environment":
      return t === void 0 ? void 0 : {
        environmentId: t,
        kind: "environment"
      };
    case "personal":
      return {
        kind: "user"
      };
    case "team":
      return {
        kind: "team"
      };
    default:
      return e;
  }
}
function BsT(t, e) {
  const n = DPe(t).sort(),
    i = DPe(e).sort();
  return n.length !== i.length ? !1 : n.every((r, s) => r === i[s]);
}
function UsT(t) {
  return {
    level: iFv(t.level),
    name: t.name,
    value: t.value
  };
}
function jsT(t) {
  const e = NsT(9),
    {
      aiService: n,
      authenticationService: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = ["environment-setup", "github-repo-options"], e[0] = r) : r = e[0];
  let s;
  e[1] !== n ? (s = async c => {
    const {
        signal: u
      } = c,
      d = await n.dashboardClient(),
      h = await d.getGithubInstallations(new zqt({}), {
        signal: u
      }),
      p = [];
    for (const f of h.installations) {
      if (!f.hasMoreRepos) {
        p.push(f);
        continue;
      }
      const g = await d.fetchAllInstallationRepos(new Uwi({
          installationId: f.installationId,
          totalPages: f.totalPages
        }), {
          signal: u
        }),
        _ = new VZr(f);
      _.repos = g.repos, _.hasMoreRepos = !1, p.push(_);
    }
    return O2_({
      primaryOptions: p.flatMap($sT),
      fallbackOptions: []
    });
  }, e[1] = n, e[2] = s) : s = e[2];
  let o;
  e[3] !== i ? (o = i.isAuthenticated(), e[3] = i, e[4] = o) : o = e[4];
  let a;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (a = rS(2), e[5] = a) : a = e[5];
  let l;
  return e[6] !== s || e[7] !== o ? (l = {
    queryKey: r,
    queryFn: s,
    enabled: o,
    staleTime: 6e4,
    retry: a
  }, e[6] = s, e[7] = o, e[8] = l) : l = e[8], em(l, b7);
}
function $sT(t) {
  return t.repos.map(gsT);
}
var G2_,
  q2_,
  z2_,
  V2_,
  o8s,
  VTc = L({
    "use-environment-setup-tab-state.react.js"() {
      "use strict";

      E(), lp(), _2t(), xh(), Hu(), Mu(), Ns(), gu(), S_(), Ja(), jc(), s_(), pf(), Rs(), r5n(), dsT(), P2_(), vdt(), GG(), kd(), $X(), Z7s(), Yn(), zf(), Dw(), t5n(), xc(), Bb(), vsT(), B2_(), e5n(), i8s(), DsT(), G2_ = "/dashboard/cloud-agents#team-secrets", q2_ = "https://cursor.com/docs/cloud-agent/security-network#secret-protection", z2_ = "/dashboard/cloud-agents#my-security", V2_ = "/dashboard/cloud-agents#team-security", o8s = new Set();
    }
  }),
  K2_ = {};
fa(K2_, {
  EnvironmentSetupTabContent: () => GsT
});
import { c as KTc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as HsT } from "./react-runtime/react/esm-index-production.js";
import { jsx as r3, jsxs as OEe, Fragment as WsT } from "./react-runtime/react/esm-jsx-runtime-production.js";