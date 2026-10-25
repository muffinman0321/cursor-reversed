var Wt = __webpack_require__(61667),
      Ht = __webpack_require__(77598),
      Kt = __webpack_require__(73024);
    const Vt = /https?:\/\/[^\s'")]+/g;
    function Yt(e) {
      return (e instanceof Error ? e.message : String(e)).replace(Vt, e => {
        try {
          const t = new URL(e);
          return `${t.protocol}//${t.host}${t.pathname}`;
        } catch {
          return "<unparseable-presigned-url>";
        }
      });
    }
    let Qt;
    function Xt() {
      return Qt ??= (async () => {
        try {
          return (0, pt.agentStoreRpcServiceFromDedicatedGate)(await H.cursor.checkFeatureGate(wt.QT, {
            disableExposureLog: !0
          }));
        } catch {
          return pt.DEFAULT_AGENT_STORE_RPC_SERVICE;
        }
      })(), Qt;
    }
    const Zt = v.join(__dirname, "node_modules", "better-sqlite3", "build", "Release", "better_sqlite3.node");
    const er = {
      getConnectTransport: () => H.cursor.connectTransport,
      getCursorCreds: () => H.cursor.getCursorCreds(),
      getDynamicConfigValue: e => H.cursor.getDynamicConfigValue(e),
      showWarningMessage: e => H.window.showWarningMessage(e),
      loadSqlite: async function () {
        return function (e) {
          if (!Kt.existsSync(Zt)) return e;
          const t = function (t, r) {
            return new e(t, {
              ...r,
              nativeBinding: r?.nativeBinding ?? Zt
            });
          };
          return Object.setPrototypeOf(t, e), t.prototype = e.prototype, t;
        }((await Promise.resolve().then(__webpack_require__.t.bind(__webpack_require__, 87550, 23))).default);
      },
      sanitizeLogMessage: Yt,
      loadSyncModule: async () => await Promise.resolve().then(__webpack_require__.bind(__webpack_require__, 56241)),
      getAgentStoreRpcService: () => Xt(),
      isTeamProjectsEnabled: () => H.cursor.checkFeatureGate("cloud_team_projects", {
        disableExposureLog: !0
      })
    };
    class tr extends pt.AgentStoreSyncRuntimeController {
      constructor(e, t, r, n, s, o = pt.AGENT_STORE_SYNC_CLIENT_CONFIG_DEFAULTS, i) {
        super(e, t, r, er, n, s, o, i);
      }
    }
    const rr = "agentStoreSync.pathHashSalt";
    async function nr(e) {
      const t = e.globalState.get(rr);
      if ("string" == typeof t && t.length > 0) return t;
      const r = (0, Ht.randomUUID)();
      await e.globalState.update(rr, r);
      const n = e.globalState.get(rr);
      return "string" == typeof n && n.length > 0 ? n : r;
    }
    const sr = "agent_store_principal_local_mounts",
      or = "agent_store_local_user_mount",
      ir = "agent_store_sync_client",
      ar = "agent_store_citation_index_tier";
    function cr(e) {
      if (void 0 === e.storeBase) return [];
      const t = e.principalMountKeys.get("user");
      if (void 0 === t) return [];
      try {
        return [(0, lt.yA)((0, lt.WX)(e.storeBase, t))];
      } catch (t) {
        return e.onError(t), [];
      }
    }
    const lr = [5e3, 15e3, 3e4, 6e4];
    function ur(e, t) {
      return e.length === t.length && e.every((e, r) => e === t[r]);
    }
    function dr(e, t) {
      const r = [];
      for (const n of e) t(n) && r.push(n);
      return r;
    }
    function pr(e) {
      if (0 === e.conversationId.trim().length) return [];
      const t = [],
        r = new Set();
      if (void 0 !== e.selfFilesDir && e.selfFilesDir.length > 0 && t.push({
        path: e.selfFilesDir,
        kind: "self"
      }), void 0 !== e.inherited) for (const n of e.inherited) r.has(n.alias) || (r.add(n.alias), t.push({
        path: n.filesDir,
        kind: "peer",
        alias: n.alias,
        readOnly: n.readOnly
      }));
      for (const n of e.registry) {
        if (r.has(n.alias)) continue;
        let e;
        switch (r.add(n.alias), n.kind) {
          case "peer":
            e = "peer";
            break;
          case "share":
            e = "share";
            break;
          case "principal":
            e = "principal";
            break;
          default:
            return n.kind;
        }
        t.push({
          path: n.filesDir,
          kind: e,
          alias: n.alias,
          readOnly: "share" === n.kind
        });
      }
      return t;
    }
    function mr(e, t) {
      return e.ensureFilesDir(t);
    }
    function hr(e, t, r) {
      e.requestMount(t, r);
    }
    function fr(e, t, r) {
      return {
        scope: e,
        path: t,
        rootLinkPolicy: r
      };
    }
    const gr = ["team", "user", "agent"];
    function yr(e, t) {
      const r = function (e, t) {
        const r = e.getHarness();
        if (void 0 !== r) try {
          (0, lt._b)(t);
          const e = (0, lt.f$)((0, lt.WX)(r, t));
          return (0, lt.rs)(e), e;
        } catch {
          return;
        }
      }(e, t);
      if (void 0 === r) return {
        kind: "unavailable"
      };
      const n = function (e, t) {
        const r = e.handoutPins,
          n = e.windowId;
        if (void 0 === r || void 0 === n) return "skipped";
        if (r.has(t)) return "reused";
        const s = e.getHarness();
        if (void 0 === s) return "skipped";
        const o = (0, pt.acquireStorePinSync)({
          store: s,
          mountKey: t,
          windowId: n,
          purpose: "foreground"
        });
        if ("evicting" === o.kind) return "evicting";
        if (!o.handle.acquired) {
          const r = void 0 !== o.handle.error ? `: ${String(o.handle.error)}` : "";
          e.warn?.(`agent store pin not acquired for ${t}${r}`);
        }
        return r.set(t, o.handle), "new";
      }(e, t);
      if ("evicting" === n) return {
        kind: "evicting"
      };
      try {
        Kt.mkdirSync(r, {
          recursive: !0,
          mode: 448
        });
        try {
          Kt.chmodSync(r, 448);
        } catch {}
        return {
          kind: "ready",
          filesDir: r
        };
      } catch {
        if ("new" === n) {
          const r = e.handoutPins?.get(t);
          e.handoutPins?.delete(t), r?.release();
        }
        return {
          kind: "unavailable"
        };
      }
    }
    function wr(e, t) {
      const r = yr(e, t);
      return "ready" === r.kind ? r.filesDir : void 0;
    }
    async function vr(e) {
      const t = e.handoutPins;
      if (void 0 === t) return;
      const r = [...t.values()];
      t.clear(), await Promise.all(r.map(e => e.release()));
    }
    function _r(e, t) {
      const r = {
        scope: "agent",
        reason: t
      };
      return {
        scopes: e.scopes.filter(e => "agent" !== e.scope),
        unavailableScopes: [...(e.unavailableScopes ?? []), r]
      };
    }
    function br(e, t) {
      return async r => {
        let n;
        if (void 0 !== r?.syncAgentPath) try {
          n = (0, pt.normalizeRelPath)(r.syncAgentPath);
        } catch {
          return;
        }
        if (void 0 === r || "string" != typeof r.agentId || void 0 !== r.mount && "self" !== r.mount && "peer" !== r.mount || void 0 !== r.syncAgentPath && "string" != typeof r.syncAgentPath || void 0 !== n && "peer" !== r.mount) return;
        const s = r.mount ?? "self";
        let o = e.getHarness();
        if (void 0 === o && "peer" === s && void 0 === n && !1 !== r.awaitInitialRound && !0 === e.isHarnessSettling?.() && void 0 !== e.whenHarnessSettled && (await e.whenHarnessSettled(), o = e.getHarness()), void 0 === o) return i = !0 === e.isHarnessSettling?.() ? "sync-starting" : "sync-unavailable", {
          scopes: [],
          unavailableScopes: gr.map(e => ({
            scope: e,
            reason: i
          }))
        };
        var i;
        const a = e.getPrincipalMountKeys(),
          c = e.getController(),
          l = function (e, t, r) {
            return {
              ...e,
              scopes: e.scopes.map(e => {
                const n = "agent" === e.scope ? void 0 : t.get(e.scope);
                return void 0 === n ? e : {
                  ...e,
                  syncState: r?.getMountSyncState(n) ?? "opening"
                };
              })
            };
          }(function (e) {
            const t = e.agentId.trim(),
              {
                localStoreBase: r,
                localStoreTmpDirName: n
              } = e,
              s = e => (0, lt.f$)({
                base: r,
                agentId: e,
                tmpDirName: n
              }),
              o = e.localPrincipalSourceIds?.user,
              i = e.localPrincipalSourceIds?.team;
            return {
              scopes: [...(void 0 === i ? [] : [fr("team", s(i), "reject")]), ...(void 0 === o ? [] : [fr("user", s(o), "reject")]), ...((0, wt.v8)(t) ? [fr("agent", s(t), "reject")] : [])]
            };
          }({
            agentId: r.agentId,
            localStoreBase: o.base,
            localStoreTmpDirName: o.tmpDirName,
            localPrincipalSourceIds: {
              user: a.get("user"),
              team: a.get("team")
            }
          }), a, c);
        if (void 0 === l.scopes.find(e => "agent" === e.scope)) return l;
        const u = yr(e, r.agentId);
        if ("evicting" === u.kind) return _r(l, "sync-starting");
        if ("ready" !== u.kind) return _r(l, "mount-failed");
        let d;
        if ("peer" === s) {
          if (void 0 === c) return _r(l, "sync-unavailable");
          const s = void 0 !== n && !0 === r.syncAgentPathOnlyIfMissing && function (e, t) {
            const r = v.join(e, t);
            try {
              return (0, lt.rs)(r), Kt.statSync(r).isFile();
            } catch {
              return !1;
            }
          }(u.filesDir, n);
          if (void 0 === n || s) {
            const e = void 0 === n && !1 !== r.awaitInitialRound,
              t = await c.ensureMountedPeer({
                peerAgentId: r.agentId,
                isProjectStore: !0 === r.isProjectStore,
                awaitInitialRound: e,
                ...(e && !0 === r.awaitMountRetry ? {
                  awaitMountRetry: !0
                } : {})
              }).catch(() => {}),
              o = void 0 !== t && ("mounted" === t.outcome || "already-present" === t.outcome);
            if (!o && !s) return _r(l, "mount-failed");
            d = o ? t.syncState : void 0;
          } else if ("served" !== (await c.resolveCitedPath({
            mountKey: r.agentId,
            relPath: n,
            indexTierEnabled: e.isCitationIndexTierEnabled(),
            isProjectStore: !0 === r.isProjectStore,
            ...(void 0 !== t?.citedFileWait ? {
              waitBudget: t.citedFileWait
            } : {}),
            ...(!0 === r.syncAgentPathJoinsRound ? {
              lane: "path-yield"
            } : {})
          }))) return _r(l, "mount-failed");
        } else if (void 0 !== c && "lazy" === c.mountPolicy()) {
          if (c.hasSelfMount(r.agentId)) e.releaseLazySelfWatch?.(r.agentId);else {
            const t = (0, pt.admitLocalAgentStore)({
              agentId: r.agentId,
              policy: "lazy",
              reason: "prompt_inventory",
              indexPopulated: c.localStoreIndexIsPopulated(r.agentId),
              resumeRequested: !0 === r.resume || c.hasAdmittedResume(r.agentId)
            });
            if ("mount" === t.action) {
              const n = () => {
                c.hasSelfMount(r.agentId) || c.hasNonSelfMount(r.agentId) ? e.releaseLazySelfWatch?.(r.agentId) : e.noteLazySelfStore?.(r.agentId, u.filesDir);
              };
              Promise.resolve(c.openAdmittedLazySelf(r.agentId, t.reason)).then(n, n);
            } else e.noteLazySelfStore?.(r.agentId, u.filesDir);
          }
        } else c?.ensureMounted(r.agentId);
        return {
          ...l,
          scopes: l.scopes.map(e => "agent" === e.scope ? {
            ...e,
            path: u.filesDir,
            ...(void 0 === d ? {} : {
              syncState: d
            })
          } : e)
        };
      };
    }
    const Sr = {
      outcome: "unavailable",
      pushed: 0,
      pulled: 0
    };
    const kr = "user",
      xr = "team",
      Er = 5e3,
      Ir = 6e4,
      Tr = "Agent store sync is currently disabled; it resumes automatically when re-enabled.";
    let Cr,
      Pr,
      Ar,
      Rr,
      Mr,
      Jr = pt.NEVER_STARTED_HARNESS_PHASE,
      Or = 0,
      Br = [];
    const Dr = new Map();
    let qr,
      Nr,
      Fr,
      Ur,
      Lr,
      $r,
      jr,
      Gr,
      zr,
      Wr,
      Hr,
      Kr,
      Vr = !1,
      Yr = 0,
      Qr = [],
      Xr = !0,
      Zr = pt.DEFAULT_HARNESS_RECOVERY_CONFIG,
      en = Promise.resolve();
    function tn(e) {
      Promise.resolve(en).then(() => {
        (0, pt.isHarnessInactive)(Jr) || e();
      });
    }
    const rn = new Map(),
      nn = new Map();
    const sn = new class {
      constructor(e) {
        this.current = e;
      }
      ready() {
        const e = this.current();
        if (e.length > 0) return Promise.resolve(e);
        if (void 0 === this.pending) {
          let e;
          const t = new Promise(t => {
            e = t;
          });
          this.pending = {
            promise: t,
            resolve: e
          };
        }
        return this.pending.promise;
      }
      settle(e) {
        const t = this.pending;
        this.pending = void 0, t?.resolve([e]);
      }
    }((function () {
      if (void 0 === Cr) return [];
      const e = ln.mountKeys.get("user");
      if (void 0 === e) return [];
      try {
        const t = (0, lt.f$)((0, lt.WX)(Cr, e));
        return (0, lt.rs)(t), [t];
      } catch {
        return [];
      }
    }));
    function on() {
      return sn.ready();
    }
    function an() {
      return [...new Set([...[...rn.values()].filter(e => "peer" === e.kind).map(e => e.filesDir), ...nn.values()])];
    }
    function cn(e) {
      $r?.appendLine(`[cursor-agent-exec] ${e}`);
    }
    const ln = new class {
      constructor(e) {
        this.deps = e, this.mountKeysByAlias = new Map(), this.listeners = new Set(), this.targetDirsListeners = new Set(), this.enabled = !1, this.enabledResolved = !1, this.refreshGeneration = 0, this.retryPending = !1, this.retryAttempts = 0, this.published = [], this.publishedTargetDirs = [];
      }
      get mountKeys() {
        return this.mountKeysByAlias;
      }
      get() {
        return (e = {
          enabled: this.enabled,
          storeBase: this.deps.getStoreBase(),
          principalMountKeys: this.mountKeysByAlias,
          onError: e => {
            this.deps.log(`Agent store skills root unavailable: ${Yt(e)}`);
          }
        }).enabled ? cr(e) : [];
        var e;
      }
      targetDirs() {
        return cr({
          storeBase: this.deps.getStoreBase(),
          principalMountKeys: this.mountKeysByAlias,
          onError: e => {
            this.deps.log(`Agent store skills target unavailable: ${Yt(e)}`);
          }
        });
      }
      onDidChange(e) {
        return this.listeners.add(e), () => {
          this.listeners.delete(e);
        };
      }
      onDidChangeTargetDirs(e) {
        return this.targetDirsListeners.add(e), () => {
          this.targetDirsListeners.delete(e);
        };
      }
      setMountKey(e, t) {
        this.mountKeysByAlias.set(e, t), this.publishIfChanged();
      }
      deleteMountKey(e) {
        this.mountKeysByAlias.delete(e), this.publishIfChanged();
      }
      clearMountKeys() {
        this.mountKeysByAlias.clear(), this.publishIfChanged();
      }
      deleteMountKeyByValue(e) {
        for (const [t, r] of this.mountKeysByAlias) if (r === e) return this.deleteMountKey(t), t;
      }
      restore(e) {
        this.enabled = e.enabled, this.enabledResolved = !1, this.mountKeysByAlias.clear();
        for (const [t, r] of e.mountKeys) this.mountKeysByAlias.set(t, r);
        this.publishTargetDirsIfChanged(), this.publishRootsIfChanged();
      }
      forgetResolution() {
        this.refreshGeneration += 1, this.enabledResolved = !1, this.enabled = !1, this.publishRootsIfChanged();
      }
      async refreshGate() {
        const e = ++this.refreshGeneration;
        let t;
        try {
          t = await this.deps.resolveEnabled();
        } catch (e) {
          t = void 0, this.deps.log(`skills sync setting resolve failed: ${Yt(e)}`);
        }
        e === this.refreshGeneration && (void 0 !== t ? (this.retryAttempts = 0, this.enabled = t, this.enabledResolved = !0, this.publishIfChanged()) : this.scheduleIndeterminateRetry());
      }
      scheduleIndeterminateRetry() {
        if (this.retryPending) return;
        if (void 0 === this.deps.getStoreBase()) return void (this.retryAttempts = 0);
        const e = lr[Math.min(this.retryAttempts, lr.length - 1)];
        this.retryAttempts += 1, this.retryPending = !0, this.deps.scheduleRetry(() => (this.retryPending = !1, this.refreshGate()), e);
      }
      publishIfChanged() {
        this.publishTargetDirsIfChanged(), this.publishRootsIfChanged(), this.enabledResolved && this.deps.persist?.({
          enabled: this.enabled,
          mountKeys: [...this.mountKeysByAlias]
        });
      }
      publishTargetDirsIfChanged() {
        const e = this.targetDirs();
        if (!ur(e, this.publishedTargetDirs)) {
          this.publishedTargetDirs = e;
          for (const e of this.targetDirsListeners) try {
            e();
          } catch (e) {
            this.deps.log(`Agent store skills target listener failed: ${Yt(e)}`);
          }
        }
      }
      publishRootsIfChanged() {
        const e = this.get();
        if (!ur(e, this.published)) {
          this.published = e;
          for (const t of e) this.ensureSkillsDirExists(t);
          this.deps.log(`Agent store skills roots: count=${e.length} enabled=${this.enabled ? "on" : "off"} user=${this.mountKeysByAlias.get("user") ?? "<none>"}`);
          for (const e of this.listeners) try {
            e();
          } catch (e) {
            this.deps.log(`Agent store skills root listener failed: ${Yt(e)}`);
          }
        }
      }
      ensureSkillsDirExists(e) {
        try {
          this.deps.ensureDirectory(e);
        } catch (e) {
          this.deps.log(`Agent store skills dir could not be created: ${Yt(e)}`);
        }
      }
    }({
      resolveEnabled: function () {
        return async function (e) {
          try {
            return "object" == typeof (t = await e.getEffectiveSettings()) && null !== t && !0 === t.enabled;
          } catch (t) {
            return void e.log(`skills sync setting read failed: ${Yt(t)}`);
          }
          var t;
        }({
          getEffectiveSettings: () => (0, Wt.UU)(zt, H.cursor.connectTransport).getEffectiveUserAgentStoreSkillsSettings({}),
          log: cn
        });
      },
      getStoreBase: () => Cr,
      ensureDirectory: lt.Ew,
      scheduleRetry: function (e, t) {
        setTimeout(() => {
          e();
        }, t).unref();
      },
      log: cn,
      persist: e => {
        void 0 !== Hr && void 0 !== Kr && function (e, t, r, n = Date.now()) {
          if (void 0 === t.authId) return Promise.resolve();
          const s = {
            authId: t.authId,
            teamId: t.teamId ?? null,
            enabled: r.enabled,
            mountKeys: r.mountKeys,
            writtenAt: n
          };
          return ft = ft.catch(() => {}).then(() => e.update(mt, s)), ft;
        }(Hr, Kr, e).then(void 0, e => {
          cn(`Agent store skills roots cache write failed: ${Yt(e)}`);
        });
      }
    });
    let un,
      dn,
      pn = !1,
      mn = !0,
      hn = 0,
      fn = 0,
      gn = Promise.resolve();
    const yn = new Map();
    function wn(e, t, r) {
      rn.set(t, r), "user" === r.alias && sn.settle(r.filesDir), e.appendLine(`[cursor-agent-exec] mount alias add kind=${r.kind} mountKey=${t} alias=${r.alias}`);
    }
    function vn() {
      return void 0 !== Cr && void 0 !== Pr;
    }
    function _n() {
      void 0 !== Nr && (clearTimeout(Nr), Nr = void 0);
      const e = Fr;
      Fr = void 0, e?.();
    }
    function bn(e, t, r) {
      const n = Jr;
      "stopping" === t.kind && _n(), "starting" === t.kind ? (Xr = !1, "down" === n.kind && "server_disabled" === n.reason && (zr = n.attempts)) : "up" === t.kind ? Xr = 0 === Qr.length : "down" === t.kind && "server_disabled" !== t.reason && (zr = void 0), Jr = t, e.appendLine(`[cursor-agent-exec] agent store harness ${(0, pt.formatHarnessTransition)({
        from: n,
        to: t,
        reason: r
      })}`), kn(e);
    }
    function Sn() {
      void 0 !== Wr && (clearTimeout(Wr), Wr = void 0);
    }
    function kn(e) {
      Sn();
      const t = (0, pt.harnessProbeDelayMs)({
        phase: Jr,
        now: Date.now(),
        config: Zr
      });
      if (void 0 === t || t <= 0 || void 0 === jr) return;
      Wr = setTimeout(() => {
        Wr = void 0, xn(e);
      }, Math.min(t, 2147483647));
    }
    async function xn(e) {
      "down" === Jr.kind && (Date.now() < Jr.nextProbeAtMs ? kn(e) : void 0 !== jr && (await ss(jr, e, "probe_timer")));
    }
    function En(e) {
      "down" === Jr.kind && ("touch" === e && (0, pt.harnessTouchIsCoolingDown)({
        phase: Jr,
        now: Date.now(),
        config: Zr
      }) || void 0 !== jr && void 0 !== Gr && ss(jr, Gr, e));
    }
    function In() {
      const e = Br;
      Br = [];
      for (const t of e) t.dispose();
    }
    function Tn(e) {
      return "starting" !== Jr.kind || Or !== e;
    }
    function Cn() {
      return "stopping" === Jr.kind || "down" === Jr.kind && "extension_deactivate" === Jr.reason;
    }
    function Pn() {
      H.window.showInformationMessage(Tr);
    }
    async function An(e) {
      try {
        const e = await H.cursor.getDynamicConfigValue(pt.AGENT_STORE_SYNC_CLIENT_CONFIG_NAME);
        return (0, pt.resolveAgentStoreSyncClientConfig)(e ?? void 0, "ide");
      } catch (t) {
        return e.appendLine(`[cursor-agent-exec] Agent store sync config read failed, using defaults: ${Yt(t)}`), (0, pt.agentStoreSyncClientCodeDefaults)("ide");
      }
    }
    async function Rn(e) {
      const t = Pr,
        r = ln.mountKeys.get("user");
      return void 0 === t || void 0 === r ? "absent" : await t.forceSyncPathsForConflictNotices({
        mountKey: r,
        absPaths: e
      });
    }
    function Mn(e) {
      const t = Pr,
        r = [...ln.mountKeys];
      ln.clearMountKeys();
      for (const [, e] of r) rn.delete(e);
      const n = gn.then(async () => {
        await Promise.allSettled(r.map(async ([r, n]) => {
          void 0 !== t && (await t.unmountPrincipal(n)), e.appendLine(`[cursor-agent-exec] principal mount removed alias=${r}`);
        }));
      });
      return gn = n.catch(() => {}), n;
    }
    function Jn(e) {
      hn += 1, mn = !0, function () {
        for (const e of ln.mountKeys.values()) rn.delete(e);
      }(), void 0 !== dn && (clearTimeout(dn), dn = void 0), fn = 0;
      const t = Mn(e);
      tn(() => {
        t.finally(() => {
          Fn(e);
        });
      });
    }
    function On(e, t) {
      var r, n;
      (r = t, n = Kr, r?.authId !== n?.authId || r?.teamId !== n?.teamId) && (Kr = t, ln.forgetResolution(), Jn(e), Bn(t), tn(() => {
        ln.refreshGate();
      }));
    }
    function Bn(e) {
      if (void 0 === Hr || void 0 === Cr) return;
      const t = yt(Hr, e);
      void 0 !== t && function (e, t) {
        const r = new Map(t.mountKeys).get("user");
        if (void 0 === r) return !0;
        try {
          return !0 === Kt.statSync((0, lt.yA)((0, lt.WX)(e, r)), {
            throwIfNoEntry: !1
          })?.isDirectory();
        } catch {
          return !1;
        }
      }(Cr, t) && ln.restore(t);
    }
    function Dn(e, t) {
      const r = new Set([kr, xr]);
      for (const [n, s] of rn) if (n !== t) if (s.alias !== e) r.add(s.alias);else {
        const t = Gn(`${e}_mounted`, r);
        rn.set(n, {
          ...s,
          alias: t
        });
      }
    }
    async function qn(e) {
      const t = hn;
      if (!vn() || void 0 === Cr || void 0 === Pr) return !1;
      if (await gn, t !== hn) return !1;
      const r = await async function (e) {
        try {
          return (await H.cursor.checkFeatureGate(sr)) ? ["user", "team"] : (await H.cursor.checkFeatureGate(or)) ? ["user"] : [];
        } catch (t) {
          return e.appendLine(`[cursor-agent-exec] Principal agent-store mount gate check failed, defaulting to disabled: ${String(t)}`), [];
        }
      }(e);
      if (0 === r.length) return t !== hn || (await Mn(e)), !1;
      const n = await H.cursor.getUserId();
      if (t !== hn) return !1;
      if (void 0 === n) return void 0 === H.cursor.getCursorAuthToken() || mn ? await Mn(e) : e.appendLine("[cursor-agent-exec] principal mount refresh kept existing mounts because user lookup was unavailable"), void 0 !== H.cursor.getCursorAuthToken();
      const s = Kr?.teamId ?? H.cursor.getTeamId(),
        o = new Map(function (e) {
          const t = [];
          return e.mountAliases.includes("user") && t.push({
            alias: "user",
            sourceId: (0, wt._N)({
              userId: e.userId,
              teamId: e.teamId
            })
          }), void 0 !== e.teamId && e.mountAliases.includes("team") && t.push({
            alias: "team",
            sourceId: (0, wt.Ko)(e.teamId)
          }), t;
        }({
          userId: n,
          teamId: s,
          mountAliases: r
        }).map(e => [e.alias, e.sourceId])),
        i = [...ln.mountKeys].filter(([e, t]) => o.get(e) !== t);
      for (const [e, t] of i) ln.deleteMountKey(e), rn.delete(t);
      if (await Promise.allSettled(i.map(async ([, e]) => {
        await Pr?.unmountPrincipal(e);
      })), t !== hn) return !1;
      mn = !1;
      let a = !1;
      for (const [r, n] of o) {
        const {
          outcome: s,
          reason: o
        } = await Pr.ensureMountedPrincipal({
          sourceId: n,
          alias: r
        });
        if (t !== hn) return await Pr.unmountPrincipal(n), !1;
        "mounted" === s || "already-present" === s ? (Dn(r, n), ln.setMountKey(r, n), wn(e, n, {
          alias: r,
          filesDir: (0, lt.f$)((0, lt.WX)(Cr, n)),
          kind: "principal"
        })) : (e.appendLine(`[cursor-agent-exec] principal mount skipped alias=${r} outcome=${s} reason=${o}`), a = !0);
      }
      return a;
    }
    function Nn(e) {
      if (void 0 !== dn || (0, pt.isHarnessInactive)(Jr)) return;
      fn += 1;
      const t = Math.min(Ir, Er * 2 ** Math.min(fn - 1, 4));
      dn = setTimeout(() => {
        dn = void 0, Fn(e);
      }, t);
    }
    function Fn(e) {
      (0, pt.isHarnessInactive)(Jr) || (pn = !0, void 0 === un && (un = (async () => {
        for (; pn;) {
          pn = !1;
          let t = !1;
          try {
            t = await qn(e);
          } catch (r) {
            e.appendLine(`[cursor-agent-exec] principal mount refresh failed: ${Yt(r)}`), mn && (await Mn(e)), t = !0;
          }
          t ? Nn(e) : (fn = 0, void 0 !== dn && (clearTimeout(dn), dn = void 0));
        }
      })().finally(() => {
        un = void 0, pn && Fn(e);
      })));
    }
    async function Un(e) {
      return async function (e) {
        const t = await zn(e);
        return "enabled" === t;
      }(e);
    }
    async function Ln(e) {
      try {
        return await H.cursor.checkFeatureGate(ir);
      } catch (t) {
        return e.appendLine(`[cursor-agent-exec] Agent store subagent inherit gate check failed, defaulting to disabled: ${String(t)}`), !1;
      }
    }
    async function $n(e, t) {
      if (En("touch"), !(await Ln(e)) || !vn() || void 0 === Cr) return {
        applied: !1,
        inheritedSourceIds: []
      };
      const r = t.parentConversationId.trim(),
        n = t.childConversationId.trim();
      if (0 === r.length || 0 === n.length || !(0, lt.v8)(r)) return {
        applied: !1,
        inheritedSourceIds: []
      };
      const s = new Map();
      Pr?.ensureMounted(r);
      const o = (0, lt.f$)((0, lt.WX)(Cr, r));
      try {
        (0, lt.rs)(o), s.set("parent", {
          alias: "parent",
          filesDir: o,
          readOnly: !1
        });
      } catch (t) {
        e.appendLine(`[cursor-agent-exec] subagent inherit skip parent store: ${Yt(t)}`);
      }
      if (0 === s.size) return {
        applied: !1,
        inheritedSourceIds: []
      };
      const i = !1 !== t.registerLocalShellMounts;
      return i && yn.set(n, s), Pr?.noteInheritedConflictNoticeMounts(n, [r]), e.appendLine(`[cursor-agent-exec] subagent inherit applied child=${n} parent=${r} mounts=${s.size} registerLocalShellMounts=${i}`), {
        applied: !0,
        inheritedSourceIds: [r]
      };
    }
    function jn(e, t) {
      const r = t.childConversationId.trim();
      if (0 === r.length) return;
      const n = yn.delete(r);
      Pr?.clearInheritedConflictNoticeMounts(r), n && e.appendLine(`[cursor-agent-exec] subagent inherit cleared child=${r}`);
    }
    function Gn(e, t) {
      return (0, pt.allocateUniqueAgentStoreMountAlias)({
        preferred: e,
        usedAliases: t
      });
    }
    async function zn(e) {
      try {
        return (await H.cursor.checkFeatureGate(ir)) ? "enabled" : void 0 === (await H.cursor.getAuthId()) ? "unknown" : "disabled";
      } catch (t) {
        return e.appendLine(`[cursor-agent-exec] Agent store sync gate check failed: ${String(t)}`), "unknown";
      }
    }
    async function Wn(e, t) {
      if (!(await Un(e)) || !vn()) return t.silent || Pn(), {
        mounted: !1,
        reason: "disabled"
      };
      if (!function (e) {
        if ("object" != typeof e || null === e || Array.isArray(e)) return !1;
        const t = e;
        return !(void 0 !== t.input && "string" != typeof t.input || void 0 !== t.storeId && "string" != typeof t.storeId || void 0 !== t.shareId && "string" != typeof t.shareId || void 0 !== t.alias && "string" != typeof t.alias || void 0 !== t.silent && "boolean" != typeof t.silent);
      }(t)) return {
        mounted: !1,
        reason: "invalid-mount"
      };
      const r = (0, lt.j6)(t);
      if (void 0 === r) return {
        mounted: !1,
        reason: "invalid-mount"
      };
      const n = "share" === r.kind ? r.shareId : r.agentId,
        s = rn.get(n);
      if (void 0 !== s) return {
        mounted: !0,
        kind: s.kind,
        mountKey: n,
        storeId: "peer" === r.kind ? r.agentId : void 0,
        shareId: "share" === r.kind ? r.shareId : void 0,
        alias: s.alias,
        filesDir: s.filesDir,
        reason: "already-mounted"
      };
      const o = t.alias?.trim(),
        i = (a = o && (0, pt.isValidAgentStoreMountAlias)(o) ? o : (0, pt.defaultAgentStoreMountAlias)(r.kind, n), (0, pt.allocateUniqueAgentStoreMountAlias)({
          preferred: a,
          usedAliases: new Set([kr, xr, ...[...rn.values()].map(e => e.alias)])
        }));
      var a;
      if (void 0 === Pr || void 0 === Cr) return t.silent || Pn(), {
        mounted: !1,
        kind: r.kind,
        mountKey: n,
        alias: i,
        reason: "disabled"
      };
      const {
        outcome: c
      } = "share" === r.kind ? await Pr.ensureMountedShare({
        shareId: r.shareId,
        alias: i
      }) : await Pr.ensureMountedPeer({
        peerAgentId: r.agentId,
        alias: i
      });
      if ("mounted" !== c && "already-present" !== c) return {
        mounted: !1,
        kind: r.kind,
        mountKey: n,
        storeId: "peer" === r.kind ? r.agentId : void 0,
        shareId: "share" === r.kind ? r.shareId : void 0,
        alias: i,
        reason: "mount-not-started"
      };
      const l = (0, lt.f$)((0, lt.WX)(Cr, n));
      return wn(e, n, {
        alias: i,
        filesDir: l,
        kind: r.kind
      }), t.silent || H.window.showInformationMessage(`Mounted ${r.kind} ${n} as ${i}`), {
        mounted: !0,
        kind: r.kind,
        mountKey: n,
        storeId: "peer" === r.kind ? r.agentId : void 0,
        shareId: "share" === r.kind ? r.shareId : void 0,
        alias: i,
        filesDir: l
      };
    }
    let Hn = `${process.pid}-${(0, Ht.randomUUID)()}`;
    const Kn = new Map(),
      Vn = {
        getHarness: () => Cr,
        getController: () => Pr,
        getPrincipalMountKeys: () => ln.mountKeys,
        isCitationIndexTierEnabled: () => Vr,
        isHarnessSettling: function () {
          return !Cn() && (void 0 !== qr || !(0, pt.isHarnessInactive)(Jr) && Yr > 0);
        },
        whenHarnessSettled: async () => {
          await qr?.catch(() => {});
        },
        get windowId() {
          return Hn;
        },
        handoutPins: Kn,
        warn: e => cn(e),
        noteLazySelfStore: (e, t) => {
          Pr?.noteDeferredLocalStore(e, "prompt_inventory"), ls(e, t);
        },
        releaseLazySelfWatch: e => {
          cs(e);
        }
      },
      Yn = br(Vn),
      Qn = function (e) {
        const t = br(e);
        return async r => {
          if (void 0 === r || "string" != typeof r.agentId || "string" != typeof r.relPath) return {
            outcome: "invalid"
          };
          let n;
          try {
            n = (0, pt.normalizeRelPath)(r.relPath);
          } catch {
            return {
              outcome: "invalid"
            };
          }
          const s = await t({
              agentId: r.agentId,
              mount: "self"
            }),
            o = s?.scopes.find(e => "agent" === e.scope)?.path,
            i = e.getController();
          if (void 0 === o || void 0 === i) return {
            outcome: "absent"
          };
          if ("lazy" === i.mountPolicy?.()) {
            if ("absent" === (await i.prepareExplicitSelfSync(r.agentId, "explicit_sync", {
              openEmpty: !0
            }))) return {
              outcome: "absent"
            };
          } else {
            const {
              outcome: e
            } = await i.ensureMountedSelfAwaited(r.agentId);
            if ("mounted" !== e && "already-present" !== e) return {
              outcome: "absent"
            };
          }
          return {
            outcome: await i.forceSyncPathForConflictNotices({
              mountKey: r.agentId,
              absPath: v.join(o, n)
            })
          };
        };
      }(Vn),
      Xn = (Zn = Vn, async e => {
        if (void 0 === e || "string" != typeof e.agentId || !0 !== e.isProjectStore || !Array.isArray(e.relPaths) || 0 === e.relPaths.length || e.relPaths.length > 8) return {
          outcome: "invalid",
          pushed: 0,
          pulled: 0
        };
        const t = [];
        for (const r of e.relPaths) {
          if ("string" != typeof r) return {
            outcome: "invalid",
            pushed: 0,
            pulled: 0
          };
          try {
            t.push((0, pt.normalizeRelPath)(r));
          } catch {
            return {
              outcome: "invalid",
              pushed: 0,
              pulled: 0
            };
          }
        }
        if (void 0 === Zn.getHarness()) return Sr;
        if (void 0 === wr(Zn, e.agentId)) return Sr;
        const r = Zn.getController();
        if (void 0 === r) return Sr;
        let n;
        try {
          n = await r.refreshPeerPaths({
            peerAgentId: e.agentId,
            relPaths: t,
            isProjectStore: !0
          });
        } catch {
          return {
            outcome: "error",
            pushed: 0,
            pulled: 0
          };
        }
        switch (n.kind) {
          case "ran":
            return {
              outcome: n.errors > 0 ? "error" : "refreshed",
              pushed: n.pushed,
              pulled: n.pulled
            };
          case "holder-owns-fetch":
            return {
              outcome: "passive",
              pushed: 0,
              pulled: 0
            };
          case "throttled":
            return {
              outcome: "throttled",
              pushed: 0,
              pulled: 0
            };
          case "unavailable":
            return Sr;
          case "failed":
            return {
              outcome: "error",
              pushed: 0,
              pulled: 0
            };
        }
      });
    var Zn;