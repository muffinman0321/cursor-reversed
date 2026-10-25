async function JP(e, t) {
  const r = await zd(e, t);
  if (!r) return;
  const [n, s] = await Promise.all([r.clientInformation?.client_secret ? void 0 : e.getSecret(Wa(t)), e.getSecret(Wr(t))]);
  return !n && !s ? r : {
    ...r,
    ...(s ? {
      codeVerifier: s
    } : {}),
    ...(n && r.clientInformation ? {
      clientInformation: {
        ...r.clientInformation,
        client_secret: n
      }
    } : {})
  };
}
async function ZP(e, t, r) {
  const n = t.id;
  if (t.owner.workspaceId !== r.workspaceId) return {
    kind: "ignored",
    reason: "workspace_mismatch",
    identifier: n,
    attemptId: t.attemptId
  };
  if (!t.attemptId) return {
    kind: "ignored",
    reason: "legacy_callback_unsupported",
    identifier: n
  };
  const s = await JP(e, t.attemptId);
  return s ? s.identifier !== n || s.owner.workspaceId !== t.owner.workspaceId ? {
    kind: "ignored",
    reason: "attempt_identifier_mismatch",
    identifier: n,
    attemptId: t.attemptId
  } : s.serverUrl ? s.clientInformation ? {
    kind: "resolved",
    identifier: n,
    serverUrl: s.serverUrl,
    transportServerUrl: s.transportServerUrl ?? s.serverUrl,
    attemptState: s
  } : {
    kind: "error",
    reason: "missing_client_information",
    identifier: n,
    attemptId: t.attemptId,
    serverUrl: s.serverUrl,
    transportServerUrl: s.transportServerUrl ?? s.serverUrl
  } : {
    kind: "error",
    reason: "missing_server_url",
    identifier: n,
    attemptId: t.attemptId
  } : {
    kind: "ignored",
    reason: "stale_missing_attempt",
    identifier: n,
    attemptId: t.attemptId
  };
}
async function M4(e) {
  const t = await e.storage.getSecret(e.primaryKey);
  if (t !== void 0) {
    const n = await e.storage.getGlobalState(e.serverUrlKey);
    if (typeof n == "string" && wt(n) === e.normalizedServerUrl) return t;
    if (n === void 0) return await e.storage.updateGlobalState(e.migrationCompleteKey, !0), await e.storage.updateGlobalState(e.serverUrlKey, e.serverUrl), t;
    Gr({
      identifier: xf(e.primaryKey) ?? "unknown",
      reason: "canonical_server_url_mismatch",
      clearScope: Mf(e.primaryKey),
      storageKey: e.primaryKey
    }), await e.storage.deleteSecret(e.primaryKey);
  } else if (await e.storage.getGlobalState(e.migrationCompleteKey)) return;
  const r = await e.storage.getSecret(e.canonicalKey);
  if (r === void 0) {
    await e.storage.updateGlobalState(e.migrationCompleteKey, !0);
    return;
  }
  return await e.storage.setSecret(e.primaryKey, r), await e.storage.updateGlobalState(e.migrationCompleteKey, !0), await e.storage.updateGlobalState(e.serverUrlKey, e.serverUrl), r;
}
function QP(e) {
  const {
      identifier: t,
      serverUrl: r,
      storage: n
    } = e,
    s = e.oauthHttpFetchBase !== void 0 ? Hl({
      identifier: t,
      baseFetch: e.oauthHttpFetchBase,
      serverUrl: r,
      transportType: "oauth",
      processRegistryKey: e.processRegistryKey,
      resolvedConfigHash: e.resolvedConfigHash,
      clientSurface: e.oauthHttpClientSurface
    }) : void 0,
    i = e.scopeKey ?? (w => w),
    o = e.transportServerUrl ?? r,
    a = s,
    c = _P(r, a),
    l = CP(r),
    u = i(ke({
      baseKey: ee.TOKENS,
      identifier: t
    })),
    d = i(ke({
      baseKey: ee.CLIENT_INFORMATION,
      identifier: t
    })),
    f = i(ke({
      baseKey: ee.UPDATED_AT,
      identifier: t
    })),
    p = i(mi({
      baseKey: ee.TOKENS,
      serverUrl: r
    })),
    g = i(mi({
      baseKey: ee.CLIENT_INFORMATION,
      serverUrl: r
    })),
    _ = i(ke({
      baseKey: ee.CODE_VERIFIER,
      identifier: t
    })),
    m = i(ke({
      baseKey: ee.SERVER_URL,
      identifier: t
    })),
    v = i(ke({
      baseKey: ee.OAUTH_RETENTION,
      identifier: t
    })),
    A = i(ke({
      baseKey: "mcp_tokens_canonical_migration_complete",
      identifier: t
    })),
    y = i(ke({
      baseKey: "mcp_client_information_canonical_migration_complete",
      identifier: t
    })),
    b = wt(r),
    S = e.refreshLockScope ?? "identifier",
    I = e.refreshLockTtlMs ?? $P,
    P = Math.max(e.refreshLockMaxHoldMs ?? FP, I),
    M = i(BP(S, t, r));
  let F = e.oauthAttemptId,
    H,
    z = !1,
    Z,
    Q,
    C,
    R,
    T,
    O = !1;
  const L = Math.max(2e3, Math.floor(I / 3));
  let D, N, W, he, q, me;
  const se = e.redirectUrl;
  let E = se,
    x,
    U;
  const K = e.createRedirectHandle !== void 0,
    ue = K && e.armLoopbackOnRedirect === !0,
    ht = K && e.hostedCallback === !0 && e.staticClientInformation === void 0,
    xn = () => ht ? di : E,
    Mn = async () => {
      const w = e.createRedirectHandle;
      if (!(!w || x)) {
        if (!U) {
          let $;
          U = w(() => {
            x === $ && (x = void 0, E = se);
          }).then(async B => {
            if (!B) return;
            $ = B, x = B, E = B.redirectUrl;
            const ie = await ra({
              serverUrl: r,
              redirectUrl: B.redirectUrl,
              fetchImpl: a,
              ipv4Hosts: e.loopbackIpv4Hosts
            });
            x === B && (E = ie);
          }).finally(() => {
            U = void 0;
          });
        }
        await U;
      }
    },
    ur = async w => {
      if (await Mn(), !x) throw new nm(E);
      const $ = w.searchParams.get("state");
      $ !== null && x.setExpectedState?.($), w.searchParams.set("redirect_uri", xn());
    },
    be = () => Cf(r),
    we = () => i5({
      processRegistryKey: e.processRegistryKey ?? e.activeIdentifier,
      activeIdentifier: e.activeIdentifier,
      resolvedConfigHash: e.resolvedConfigHash
    }),
    pa = () => {
      const w = H?.client_id ?? e.attemptClientInformation?.client_id ?? e.staticClientInformation?.client_id;
      return w ? {
        refreshingClientId: w
      } : {};
    },
    H2 = w => {
      D = w, N = {
        ...Va(w)
      };
    },
    gh = async () => he || (q || (q = g8(e.getDynamicConfigValue).then(w => (he = w, w))), q),
    B2 = () => he?.classifyBeforeWipe === !0,
    z2 = () => Ba({
      ...we(),
      precededByRefreshError: !!N,
      ...N,
      lastContentionOutcome: W
    }),
    Ur = async (w, $) => {
      W = w, ye({
        identifier: t,
        event: "mcp_oauth_sibling_refresh_detected",
        fields: {
          outcome: w,
          ...we(),
          ...be(),
          ...$
        }
      });
    },
    _h = () => (F ??= `${e.attemptIdPrefix ?? ""}${e.randomId?.() ?? O4()}`, F),
    ga = async w => {
      const $ = _h(),
        B = await zd(n, $),
        ie = w.clientInformation ?? B?.clientInformation ?? e.attemptClientInformation ?? e.staticClientInformation,
        Te = ie && "client_secret" in ie ? ie.client_secret : void 0;
      typeof Te == "string" && (await n.setSecret(Wa($), Te)), w.codeVerifier !== void 0 && (await n.setSecret(Wr($), w.codeVerifier));
      const Ne = {
        attemptId: $,
        identifier: t,
        owner: {
          workspaceId: e.callbackOwnerWorkspaceId
        },
        createdAtMs: B?.createdAtMs ?? Date.now(),
        serverUrl: r,
        transportServerUrl: o,
        clientInformation: VP(ie),
        authorizationServerUrl: w.authorizationServerUrl ?? B?.authorizationServerUrl,
        activeIdentifier: e.activeIdentifier ?? B?.activeIdentifier
      };
      await n.writeAttempt($, Ne);
    },
    mh = async w => {
      const $ = w ?? F;
      $ && (await n.deleteSecret(Wr($)), await n.deleteSecret(Wa($)), await n.deleteAttempt($), F === $ && (F = void 0));
    },
    W2 = async () => {
      const w = await n.getGlobalState(v);
      if (w === void 0) return;
      const $ = GP(w);
      if (!$) {
        await n.updateGlobalState(v, void 0);
        return;
      }
      return $;
    },
    Dn = async () => {
      await n.updateGlobalState(v, void 0);
    },
    ri = async () => (H = Fd(await M4({
      storage: n,
      primaryKey: d,
      canonicalKey: g,
      migrationCompleteKey: y,
      serverUrlKey: m,
      serverUrl: r,
      normalizedServerUrl: b
    })) ?? e.staticClientInformation, H),
    Nn = async () => M4({
      storage: n,
      primaryKey: u,
      canonicalKey: p,
      migrationCompleteKey: A,
      serverUrlKey: m,
      serverUrl: r,
      normalizedServerUrl: b
    }),
    vh = async () => Fd(await Nn()),
    yh = async w => {
      const $ = C;
      if ($) {
        C = void 0, R = void 0;
        try {
          await n.diskKVDelete?.(M, $), ye({
            identifier: t,
            event: "mcp_oauth_refresh_lease_released",
            fields: {
              reason: w,
              ...we(),
              ...be()
            }
          });
        } catch {}
      }
    },
    _a = () => {
      T !== void 0 && (clearInterval(T), T = void 0);
    },
    Sh = async w => {
      _a();
      const $ = C;
      if (C = void 0, R = void 0, ye({
        identifier: t,
        level: "warn",
        event: "mcp_oauth_refresh_lease_heartbeat_lost",
        fields: {
          ...we(),
          ...w,
          ...be()
        }
      }), $) try {
        await n.diskKVDelete?.(M, $);
      } catch {}
    },
    G2 = async () => {
      const w = R !== void 0 ? Date.now() - R : void 0;
      await Sh({
        reason: "max_hold_exceeded",
        ...(w !== void 0 ? {
          heldMs: w
        } : {}),
        maxHoldMs: P
      });
    },
    K2 = async () => {
      const w = n.diskKVReplaceIfEquals,
        $ = C;
      if (!(!$ || !w)) {
        if (R !== void 0 && Date.now() - R >= P) {
          await G2();
          return;
        }
        if (!O) {
          O = !0;
          try {
            const B = WP($);
            if (!(await w(M, $, B))) {
              await Sh({
                reason: "renew_replace_if_equals_failed"
              });
              return;
            }
            C = B;
          } finally {
            O = !1;
          }
        }
      }
    },
    q2 = () => {
      _a(), T = setInterval(() => {
        K2();
      }, L);
    },
    Un = async w => {
      _a(), z = !1, Q = void 0, await yh(w);
    },
    ni = async w => {
      if (!w) return !1;
      const $ = await vh();
      return !!($?.refresh_token && $.refresh_token !== w);
    },
    j2 = async w => (await ni(Z)) ? (C = w.lockValue, await yh("stale_evict_sibling_rotated"), await Ur("skipped_stale_lock_sibling_rotated", {
      staleLockAgeMs: w.staleLockAgeMs
    }), !1) : (C = w.lockValue, R = Date.now(), ye({
      identifier: t,
      event: "mcp_oauth_refresh_lease_acquired",
      fields: {
        ...we(),
        staleLockAgeMs: w.staleLockAgeMs,
        refreshLockScope: S,
        holdsDiskLock: !0,
        ...pa(),
        ...be()
      }
    }), !0),
    V2 = async () => {
      const w = n.diskKVSetIfAbsent;
      if (!w) return !0;
      const $ = L4(),
        B = n.diskKVGet,
        ie = n.diskKVDelete,
        Te = Date.now(),
        Ne = await w(M, $);
      if (!Ne && B && ie) {
        const hr = await B(M);
        if (hr) {
          const $n = C4(hr);
          if (Date.now() - $n > I) {
            const va = Date.now() - $n;
            if (await ie(M, hr), await w(M, $)) return j2({
              lockValue: $,
              staleLockAgeMs: va
            });
          }
        }
      }
      if (Ne) return C = $, R = Date.now(), ye({
        identifier: t,
        event: "mcp_oauth_refresh_lease_acquired",
        fields: {
          ...we(),
          refreshLockScope: S,
          holdsDiskLock: !0,
          ...pa(),
          ...be()
        }
      }), !0;
      ye({
        identifier: t,
        event: "mcp_oauth_refresh_lease_waiting",
        fields: {
          ...we(),
          refreshLockScope: S,
          ...be()
        }
      });
      const ft = Date.now() + I + 2e3;
      let Ze = !1,
        zt;
      for (; Date.now() < ft;) {
        await new Promise(va => setTimeout(va, 200));
        const hr = await B?.(M);
        if (!hr) break;
        const $n = C4(hr);
        if (Date.now() - $n > I) {
          Ze = !0, zt = Date.now() - $n, await ie?.(M, hr);
          break;
        }
      }
      const dr = Date.now() - Te;
      return (await ni(Z)) ? (ye({
        identifier: t,
        event: "mcp_oauth_refresh_lease_wait_complete",
        fields: {
          ...we(),
          refreshLockScope: S,
          siblingTokensRotated: !0,
          waitDurationMs: dr,
          ...(Ze ? {
            staleLockEvictedDuringWait: Ze,
            staleLockAgeMs: zt
          } : {}),
          ...be()
        }
      }), await Ur("skipped_sibling_rotated", {
        refreshLockScope: S,
        waitDurationMs: dr,
        ...(Ze ? {
          staleLockEvictedDuringWait: Ze,
          staleLockAgeMs: zt
        } : {})
      }), !1) : (await w(M, $)) ? (C = $, R = Date.now(), ye({
        identifier: t,
        event: "mcp_oauth_refresh_lease_acquired",
        fields: {
          ...we(),
          refreshLockScope: S,
          holdsDiskLock: !0,
          acquiredAfterWaitTakeover: !0,
          waitDurationMs: dr,
          ...(Ze ? {
            staleLockEvictedDuringWait: Ze,
            staleLockAgeMs: zt
          } : {}),
          ...pa(),
          ...be()
        }
      }), !0) : (ye({
        identifier: t,
        event: "mcp_oauth_refresh_lease_wait_complete",
        fields: {
          ...we(),
          refreshLockScope: S,
          waitDurationMs: dr,
          ...(Ze ? {
            staleLockEvictedDuringWait: Ze,
            staleLockAgeMs: zt
          } : {}),
          ...be()
        }
      }), !1);
    },
    ma = async w => {
      await Un("clear_identifier_scoped_state"), await mh(), await n.deleteSecret(d), await n.deleteSecret(u), await n.deleteSecret(_), await n.updateGlobalState(_, void 0), await n.updateGlobalState(m, void 0), await n.updateGlobalState(f, void 0), w.clearRetention && (await Dn()), Gr({
        identifier: t,
        reason: w.reason,
        clearScope: "all"
      });
    },
    bh = async () => {
      if (e.skipRetentionStateReconciliation) return !0;
      const w = await W2();
      return w ? Date.now() > w.expiresAtMs ? (w.expiredTombstone !== !0 && (await n.updateGlobalState(v, {
        ...w,
        expiredTombstone: !0
      })), await ma({
        clearRetention: !1,
        reason: "retention_expired"
      }), !1) : XP(w, {
        serverUrl: r,
        clientId: e.staticClientInformation?.client_id,
        authHash: e.authHash
      }) ? (await Dn(), !0) : (await ma({
        clearRetention: !1,
        reason: "retention_incompatible"
      }), !1) : !0;
    };
  return {
    get redirectUrl() {
      return xn();
    },
    prepareForClientRegistration: async () => {
      K && !x && (E = await ra({
        serverUrl: r,
        fetchImpl: a,
        ipv4Hosts: e.loopbackIpv4Hosts
      }));
    },
    ...(s !== void 0 ? {
      getOAuthHttpFetch: () => s
    } : {}),
    validateResourceURL: c,
    ...(l !== void 0 ? {
      addClientAuthentication: l
    } : {}),
    clientMetadata: {
      redirect_uris: [...(e.redirectUris ?? [e.redirectUrl])],
      token_endpoint_auth_method: "none",
      grant_types: ["authorization_code", "refresh_token"],
      response_types: ["code"],
      client_name: e.clientName ?? "Cursor",
      ...(e.logoUri ? {
        logo_uri: e.logoUri
      } : {})
    },
    state: async () => {
      K && (E = await ra({
        serverUrl: r,
        fetchImpl: a,
        ipv4Hosts: e.loopbackIpv4Hosts
      }));
      const w = NP(t, {
        workspaceId: e.callbackOwnerWorkspaceId
      }, _h(), {
        surface: e.oauthHttpClientSurface === "mcp_process" ? "mcp_process" : "exthost"
      });
      return ht ? ES(w, zn) : w;
    },
    clientInformation: async () => {
      if (!(await bh())) return;
      const w = e.attemptClientInformation;
      return w ? (H = w, w) : ri();
    },
    prepareForRefresh: async () => {
      await UP(M, async () => {
        if (D = void 0, N = void 0, W = void 0, await gh(), !(await V2())) throw W || (await Ur("skipped_disk_lock_not_acquired")), new an(t);
        Q = Z, z = !0, q2(), ye({
          identifier: t,
          event: "mcp_oauth_refresh_prepare",
          fields: {
            ...we(),
            refreshLockScope: S,
            holdsDiskLock: !0,
            ...be()
          }
        });
      });
    },
    releaseRefreshLeaseOnError: async w => {
      H2(w), ye({
        identifier: t,
        level: "warn",
        event: "mcp_oauth_refresh_error",
        error: w,
        fields: {
          ...we(),
          ...N,
          ...be()
        }
      }), await Un("refresh_error_uncaught");
    },
    logRefreshCatchBranch: w => {
      const $ = Va(w.underlyingError ?? (w.errorMessage ? new Error(w.errorMessage) : void 0)),
        {
          underlyingError: B,
          ...ie
        } = w;
      ye({
        identifier: t,
        event: "mcp_oauth_sdk_refresh_catch_branch",
        fields: {
          ...we(),
          ...ie,
          ...$,
          errorMessage: $.errorMessage ?? w.errorMessage,
          ...be()
        }
      });
    },
    getOAuthRefreshDiagnosticsForLog: () => Ba({
      precededByRefreshError: !!N,
      refreshRetryClassificationEnabled: B2(),
      siblingRefreshRace: !!W,
      ...we(),
      ...N,
      lastContentionOutcome: W
    }),
    isRetryableOAuthRefreshError: w => zl(w),
    saveClientInformation: async w => {
      await Dn(), H = w, await n.setSecret(d, JSON.stringify(w)), await n.updateGlobalState(y, !0), await n.updateGlobalState(f, Date.now()), await n.updateGlobalState(m, r), await ga({
        clientInformation: w
      });
    },
    tokens: async () => {
      if (!(await bh())) return;
      const w = await vh();
      if (!w) return;
      const B = (await ri())?.client_id;
      return me && B && me !== B && ye({
        identifier: t,
        level: "warn",
        event: "mcp_oauth_token_client_binding_mismatch",
        fields: {
          ...we(),
          tokenBoundClientIdHash: Gn(me),
          currentClientIdHash: Gn(B),
          refreshTokenPresent: !!w.refresh_token,
          ...be()
        }
      }), Z = w.refresh_token, B && (me = B), w;
    },
    saveTokens: async w => {
      await Dn();
      const $ = await Nn(),
        B = !!$,
        ie = $ ? await Fd($) : void 0;
      let Te = w;
      B && ie?.refresh_token && !w.refresh_token && (Te = {
        ...w,
        refresh_token: ie.refresh_token
      });
      const Ne = z,
        ft = Q;
      z = !1, Q = void 0;
      const Ze = H ?? (await ri()),
        zt = Ze?.client_id,
        dr = Lf(Te, {
          expiresInIsFresh: !0
        });
      if (Ne && (await ni(ft))) throw await Ur("skipped_save_rotation", {
        scope: "saveTokens"
      }), await Un("save_skipped_sibling_rotated"), new an(t);
      if (await n.setSecret(u, JSON.stringify(Te)), await n.updateGlobalState(A, !0), await n.updateGlobalState(f, Date.now()), await n.updateGlobalState(m, r), Z = Te.refresh_token, ye({
        identifier: t,
        event: "mcp_oauth_token_save",
        fields: {
          ...we(),
          hadExistingTokens: B,
          isRefresh: Ne,
          tokenOwnerClientId: zt,
          mergedPriorRefreshToken: !!(B && ie?.refresh_token && !w.refresh_token),
          ...dr,
          ...be()
        }
      }), Ne && ye({
        identifier: t,
        event: "mcp_oauth_refresh_result",
        fields: {
          ...we(),
          outcome: "success",
          tokenOwnerClientId: zt,
          ...dr,
          ...be()
        }
      }), Ze?.client_id && (me = Ze.client_id), await Un("save_success"), x) {
        const wh = x;
        x = void 0, E = se, wh.dispose();
      }
      e.onTokensSaved?.();
    },
    redirectToAuthorization: async w => {
      ue && (await ur(w)), dP(w, e.scopes);
      const $ = await Gs(r, a);
      for (const [ie, Te] of Object.entries($?.authorizationParams ?? {})) w.searchParams.set(ie, Te);
      ($?.omitConsentPrompt === !0 || SS(w)) && bS(w);
      const B = H ?? (await ri());
      await ga({
        clientInformation: B,
        authorizationServerUrl: w.origin
      }), ye({
        identifier: t,
        event: "mcp_oauth_redirect",
        fields: {
          ...s5(w.href),
          ...z2(),
          ...be()
        }
      }), e.onNeedsAuth(w.href);
    },
    saveCodeVerifier: async w => {
      await ga({
        codeVerifier: w
      }), await n.setSecret(_, w), await n.updateGlobalState(_, void 0), await n.updateGlobalState(m, r);
    },
    codeVerifier: async () => {
      if (F !== void 0) {
        const B = await n.getSecret(Wr(F));
        if (B !== void 0) return B;
        const ie = await zd(n, F);
        return ie?.codeVerifier ? (await n.setSecret(Wr(F), ie.codeVerifier), ie.codeVerifier) : "";
      }
      const w = await n.getSecret(_);
      if (w !== void 0) return w;
      const $ = await n.getGlobalState(_);
      return typeof $ == "string" && $.length > 0 ? (await n.setSecret(_, $), await n.updateGlobalState(_, void 0), $) : "";
    },
    invalidateCredentials: async w => {
      const $ = Q ?? Z;
      let B = !1,
        ie = !1;
      if (w === "all" || w === "tokens") {
        const Te = await Nn();
        if (Te) try {
          const Ne = JSON.parse(Te);
          B = !!Ne.refresh_token, w === "tokens" && Z && Ne.refresh_token && Ne.refresh_token !== Z && (ie = !0);
        } catch {
          B = !1;
        }
      }
      if (w === "verifier" ? (z = !1, Q = void 0) : await Un(`invalidate_credentials_${w}`), (w === "all" || w === "client" || w === "tokens") && (await Dn()), w === "all" || w === "tokens") {
        if ((await ni($)) && (ie = !0), ye({
          identifier: t,
          level: "warn",
          event: "mcp_oauth_invalidate_credentials",
          fields: {
            ...we(),
            scope: w,
            hadRefreshToken: B,
            siblingAlreadyRefreshed: ie,
            ...be()
          }
        }), ie) throw await Ur("skipped_sibling_rotated", {
          scope: w
        }), new an(t);
        if (w === "tokens") {
          const Ne = await gh();
          if (Ne.classifyBeforeWipe && _8(D)) {
            ye({
              identifier: t,
              event: "mcp_oauth_invalidate_credentials_skipped",
              fields: {
                ...we(),
                scope: w,
                hadRefreshToken: B,
                ...N,
                ...be()
              }
            });
            const ft = D;
            throw D = void 0, m8(ft, "Network refresh failure");
          }
          if (Ne.classifyBeforeWipe) {
            const ft = rp(D, {
              allowInvalidGrantGeneric: !0
            });
            ye({
              identifier: t,
              level: "warn",
              event: "mcp_oauth_refresh_result",
              fields: {
                ...we(),
                outcome: "failure_tokens_wiped",
                scope: w,
                hadRefreshToken: B,
                permanentReason: ft?.reason ?? "not_network_timeout",
                ...N,
                ...be()
              }
            });
          } else ye({
            identifier: t,
            level: "warn",
            event: "mcp_oauth_refresh_result",
            fields: {
              ...we(),
              outcome: "failure_tokens_wiped",
              scope: w,
              hadRefreshToken: B,
              ...N,
              ...be()
            }
          });
          D = void 0;
        }
        const Te = await Nn();
        if (Te && n.deleteSecretIfEquals) {
          if (!(await n.deleteSecretIfEquals(u, Te))) {
            const ft = await Nn();
            if (ft && ft !== Te) throw await Ur("skipped_invalidate_rotation", {
              scope: w
            }), new an(t);
          }
        } else await n.deleteSecret(u);
        await n.updateGlobalState(A, !0);
      }
      (w === "all" || w === "client") && (await n.deleteSecret(d), await n.updateGlobalState(y, !0)), (w === "all" || w === "verifier") && (F !== void 0 && (await n.deleteSecret(Wr(F))), await n.deleteSecret(_), await n.updateGlobalState(_, void 0));
    },
    clearOAuthAttemptState: mh,
    clearIdentifierScopedState: async () => {
      await ma({
        clearRetention: !0,
        reason: "clear_identifier_scoped_state"
      });
    },
    softClear: async w => {
      const $ = w.serverUrl ?? r,
        B = x4($),
        ie = Date.now(),
        Te = {
          clearedAtMs: ie,
          expiresAtMs: ie + w.expiresInMs,
          ...(B ? {
            normalizedServerUrl: B.normalizedServerUrl,
            serverOrigin: B.serverOrigin
          } : {}),
          ...(w.clientId !== void 0 ? {
            clientId: w.clientId
          } : {}),
          ...(w.authHash !== void 0 ? {
            authHash: w.authHash
          } : {})
        };
      await n.updateGlobalState(v, Te), await n.deleteSecret(_), await n.updateGlobalState(_, void 0), await n.updateGlobalState(m, void 0);
    }
  };
}
async function eO(e, t) {
  try {
    const r = await t(e, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      }
    });
    if (r.status === 401) {
      const {
          extractWWWAuthenticateParams: n
        } = await import("@modelcontextprotocol/sdk/client/auth.js"),
        {
          resourceMetadataUrl: s
        } = n(r);
      return s;
    }
    await r.body?.cancel();
  } catch {}
}
async function tO(e) {
  const {
      discoverAuthorizationServerMetadata: t,
      discoverOAuthProtectedResourceMetadata: r,
      exchangeAuthorization: n,
      selectResourceURL: s
    } = await import("@modelcontextprotocol/sdk/client/auth.js"),
    i = e.fetch ?? e.provider.getOAuthHttpFetch?.() ?? globalThis.fetch;
  await LP(e.transportServerUrl, i);
  let o, a;
  const c = i ? await eO(e.transportServerUrl, i) : void 0;
  try {
    o = await r(e.transportServerUrl, {
      resourceMetadataUrl: c
    }, i), o.authorization_servers && o.authorization_servers.length > 0 && (a = o.authorization_servers[0]);
  } catch {}
  const l = a ?? e.persistedAuthorizationServerUrl ?? e.transportServerUrl,
    u = await s(e.transportServerUrl, e.provider, o),
    d = await t(l, {
      fetchFn: i
    }),
    f = await e.provider.clientInformation();
  if (!f) throw new Error("Existing OAuth client information is required when exchanging an authorization code");
  const p = await e.provider.codeVerifier(),
    g = await n(l, {
      metadata: d,
      clientInformation: f,
      authorizationCode: e.authorizationCode,
      codeVerifier: p,
      redirectUri: e.provider.redirectUrl,
      resource: u,
      fetchFn: i
    });
  await e.provider.saveTokens(g);
}
function rO(e, t) {
  const n = new URLSearchParams(e).get("code") ?? void 0,
    s = A4({
      query: e,
      key: "code"
    });
  return t === "decode-percent-encoded" ? R4(s) ?? n : s ?? n;
}
Be();
function D4(e) {
  const t = e.redirectUrl ?? `${ta.urlProtocol ?? "cursor"}://anysphere.cursor-mcp/oauth/callback`,
    r = xd(e),
    n = {
      getGlobalState: o => e.store.getGlobalState(o),
      updateGlobalState: (o, a) => e.store.updateGlobalState(o, a),
      getSecret: o => e.store.getSecret(o),
      setSecret: (o, a) => e.store.setSecret(o, a),
      deleteSecret: o => e.store.deleteSecret(o),
      deleteSecretIfEquals: (o, a) => e.store.deleteSecretIfEquals(o, a),
      diskKVSetIfAbsent: (o, a) => e.store.diskKVSetIfAbsent(o, a),
      diskKVReplaceIfEquals: (o, a, c) => e.store.diskKVReplaceIfEquals(o, a, c),
      diskKVGet: o => e.store.diskKVGet(o),
      diskKVDelete: (o, a) => e.store.diskKVDelete(o, a),
      readAttempt: o => e.store.readAttempt(o),
      writeAttempt: (o, a) => e.store.writeAttempt(o, a),
      deleteAttempt: o => e.store.deleteAttempt(o)
    },
    s = v4(e.authConfig?.CLIENT_ID),
    i = s ? {
      client_id: s,
      ...(e.authConfig?.CLIENT_SECRET ? {
        client_secret: e.authConfig.CLIENT_SECRET
      } : {})
    } : void 0;
  return QP({
    identifier: e.identifier,
    serverUrl: e.serverUrl,
    storage: n,
    callbackOwnerWorkspaceId: e.callbackOwnerWorkspaceId,
    redirectUrl: t,
    redirectUris: kS(e.createRedirectHandle !== void 0 ? st : t),
    createRedirectHandle: e.createRedirectHandle,
    armLoopbackOnRedirect: e.armLoopbackOnRedirect,
    loopbackIpv4Hosts: e.loopbackIpv4Hosts,
    hostedCallback: e.hostedCallback,
    scopeKey: o => Cd({
      key: o,
      profileId: e.profileId,
      isDefaultProfile: e.isDefaultProfile
    }),
    attemptIdPrefix: r,
    oauthAttemptId: e.oauthAttemptId,
    attemptClientInformation: e.attemptClientInformation,
    activeIdentifier: e.activeIdentifier,
    processRegistryKey: e.processRegistryKey,
    resolvedConfigHash: e.resolvedConfigHash,
    skipRetentionStateReconciliation: e.skipRetentionStateReconciliation,
    staticClientInformation: i,
    authHash: e.authConfig ? KP({
      ...e.authConfig
    }) : void 0,
    scopes: e.authConfig?.scopes,
    logoUri: Vh,
    onNeedsAuth: e.onNeedsAuth,
    onTokensSaved: e.onTokensSaved,
    refreshLockScope: "identifier",
    refreshLockTtlMs: e.refreshLockTtlMs,
    refreshLockMaxHoldMs: e.refreshLockMaxHoldMs,
    getDynamicConfigValue: e.getDynamicConfigValue,
    oauthHttpFetchBase: e.oauthHttpFetchBase,
    oauthHttpClientSurface: e.oauthHttpClientSurface ?? "mcp_process"
  });
}
h(), Be(), h(), Be();
import { createServer as nO } from "node:http";
h();
var sO = "Cursor Agent - Turn your ideas into code",
  iO = "Return to Cursor",
  oO = ["html,body{margin:0;min-height:100%;}", 'body{font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:#0c0c0d;color:#f4f4f5;}', ".page{display:flex;min-height:100vh;flex:1;align-items:center;justify-content:center;}", ".content{text-align:center;}", ".message{font-size:1.125rem;line-height:1.75rem;margin:0;font-weight:400;}", ".hint{margin:0.5rem 0 0;font-size:1rem;line-height:1.5rem;color:#a1a1aa;}", ".return-link{display:inline-block;margin-top:1rem;font-size:1rem;line-height:1.5rem;color:#f4f4f5;text-decoration:underline;text-underline-offset:4px;}"].join("");
function qs(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function aO(e) {
  return JSON.stringify(e).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}
function Wd(e) {
  const t = e.returnUrl;
  return ["<!doctype html>", '<html lang="en">', "<head>", '<meta charset="utf-8">', '<meta name="viewport" content="width=device-width, initial-scale=1">', `<title>${qs(e.title ?? sO)}</title>`, "<style>", oO, "</style>", "</head>", "<body>", '<main class="page">', '<div class="content">', `<p class="message">${qs(e.message)}</p>`, `<p class="hint">${qs(e.hint)}</p>`, t !== void 0 ? `<a class="return-link" href="${qs(t)}">${qs(e.returnLabel ?? iO)}</a>` : "", "</div>", "</main>", e.autoRedirect === !0 && t !== void 0 ? `<script>setTimeout(function(){ window.location.href = ${aO(t)}; }, 500);</script>` : "", "</body>", "</html>"].join("");
}
function cO() {
  return Wd({
    message: "Authorization received.",
    hint: "Go back to the app that asked you to sign in. You can close this tab."
  });
}
function Gd(e) {
  return Wd({
    message: "Authorization complete!",
    hint: "You can close this tab and return to Cursor.",
    returnUrl: e,
    autoRedirect: e !== void 0
  });
}
function Kd(e) {
  return Wd({
    message: "OAuth callback failed.",
    hint: "Return to Cursor and try connecting again.",
    returnUrl: e
  });
}
var qd = 120 * 1e3,
  N4 = "/cancel",
  U4 = "cancelled",
  jd = "/claim",
  $4 = "unclaimed",
  lO = 200,
  uO = 32,
  dO = 4096,
  hO = 16384,
  On = "OAuth login superseded by a newer attempt",
  F4 = 500,
  H4 = 10,
  fO = 50,
  B4 = "text/html; charset=utf-8";
function pO(e, t) {
  const r = MP(t.search);
  return {
    method: e,
    url: t,
    query: r,
    param: n => Ks({
      query: r,
      key: n
    })
  };
}
var Vd = {
  info: () => {},
  warn: () => {}
};
function Yd(e) {
  return e instanceof Error ? e.message : String(e);
}
function gO(e) {
  return e instanceof Error ? e : new Error(String(e));
}
function Xd(e) {
  return e.code === "EADDRINUSE" || e.message.includes("EADDRINUSE") || e.message.includes("already in use");
}
function z4(e, t) {
  const r = e.includes(":") ? `[${e}]` : e;
  return new URL(`http://${r}:${t}${N4}`);
}
async function W4(e) {
  try {
    const t = await fetch(z4(e.host, e.port), {
      method: "POST",
      signal: AbortSignal.timeout(F4)
    });
    return t.ok && (await t.text()) === U4;
  } catch {
    return !1;
  }
}
function _O(e) {
  return e === void 0 ? jd : `${jd}?${new URLSearchParams({
    state: e
  }).toString()}`;
}
var oa = async ({
  host: e,
  port: t,
  state: r
}) => {
  try {
    const n = await fetch(new URL(_O(r), z4(e, t)), {
      signal: AbortSignal.timeout(F4)
    });
    return {
      ok: n.ok,
      body: await n.text()
    };
  } catch {
    return;
  }
};
async function mO(e) {
  const t = e.claim ?? oa;
  for (const r of e.hosts) if ((await t({
    host: r,
    port: e.port
  }))?.body === $4) return !0;
  return !1;
}
function G4(e, t) {
  const r = Ks({
    query: e,
    key: "state"
  });
  if (r !== t) return;
  const n = Ks({
    query: e,
    key: "error"
  });
  if (n !== void 0) return {
    ok: !1,
    error: n,
    errorDescription: Ks({
      query: e,
      key: "error_description"
    }),
    state: r,
    query: e
  };
  const s = Ks({
    query: e,
    key: "code"
  });
  return s !== void 0 && s.length > 0 ? {
    ok: !0,
    code: s,
    state: r,
    query: e
  } : void 0;
}
async function vO(e) {
  const t = e.claim ?? oa;
  for (const r of e.hosts) {
    const n = await t({
        host: r,
        port: e.port,
        state: e.state
      }),
      s = n?.ok === !0 ? G4(n.body, e.state) : void 0;
    if (s !== void 0) return s;
  }
}
async function yO(e) {
  await new Promise(t => {
    setTimeout(t, e).unref?.();
  });
}
async function SO(e) {
  await new Promise(t => setTimeout(t, e));
}
var bO = new URL(st).hostname,
  js = "127.0.0.1";
function wO(e) {
  return e === bO || e === js || e === "[::1]" || e === "::1";
}
function K4(e) {
  return e === js ? [js] : e.includes(":") ? [e.replace(/^\[|\]$/g, "")] : [js, "::1"];
}
function Vs(e) {
  if (e.protocol !== "http:" || !wO(e.hostname)) throw new Error("MCP OAuth redirect_uri must be a loopback HTTP URL.");
  const t = Number.parseInt(e.port, 10);
  if (!Number.isInteger(t) || t <= 0) throw new Error("MCP OAuth redirect_uri must include a port.");
  return {
    port: t
  };
}
var EO = {
  hosts: e => K4(e.hostname),
  cancel: W4,
  claim: oa,
  bind: async ({
    redirectUrl: e,
    host: t,
    onRequest: r
  }) => {
    const {
        port: n
      } = Vs(e),
      s = nO({
        maxHeaderSize: 64 * 1024
      }, (i, o) => {
        let a;
        try {
          a = new URL(i.url ?? "/", e.origin);
        } catch {
          o.writeHead(400, {
            "Content-Type": B4
          }).end("Bad request.");
          return;
        }
        r(pO(i.method ?? "GET", a)).then(c => {
          const l = Buffer.from(c.body, "utf8");
          let u = !1;
          const d = () => {
            u || (u = !0, setImmediate(() => c.onFlushed?.()));
          };
          if (o.destroyed) {
            d();
            return;
          }
          o.once("finish", d), o.once("close", d), o.writeHead(c.statusCode, {
            "Content-Type": B4,
            "Content-Length": String(l.byteLength),
            Connection: "close"
          }), o.end(l);
        });
      });
    try {
      await new Promise((i, o) => {
        const a = c => o(c);
        s.once("error", a), s.listen(n, t, () => {
          s.off("error", a), i();
        });
      });
    } catch (i) {
      throw s.close(), i;
    }
    return s.unref(), {
      close: () => new Promise(i => {
        s.close(() => i()), s.closeAllConnections?.();
      }),
      destroy: () => new Promise(i => {
        s.close(() => i()), s.closeAllConnections?.();
      })
    };
  }
};
function AO(e, t) {
  if (t.method !== "GET" || t.url.pathname !== e.pathname || t.query.length > hO || t.param("code") === void 0 && t.param("error") === void 0) return;
  const r = t.param("state");
  return r !== void 0 && r.length > 0 && r.length <= dO ? r : void 0;
}