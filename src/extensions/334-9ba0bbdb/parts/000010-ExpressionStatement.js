i.d(t, {
      iH: () => Pt,
      dw: () => Ce,
      getPeerAgentStoreFilesDirs: () => _e,
      getUserAgentStoreFilesDirsReady: () => Ie,
      V0: () => Bt,
      uR: () => Dt,
      dk: () => $t,
      H_: () => Nt,
      kE: () => Ot,
      te: () => Ft,
      mt: () => Lt,
      C: () => Xe
    });
    var s = i(83737),
      n = i(23152);
    var r = i(19875);
    const o = "agentStore.skillRoots.v1";
    let a = Promise.resolve();
    function d(e) {
      return Array.isArray(e) && 2 === e.length && ("user" === e[0] || "team" === e[0]) && "string" == typeof e[1] && e[1].length > 0;
    }
    function l(e, t, i = Date.now()) {
      if (void 0 === t.authId) return;
      const s = e.get(o);
      return !function (e) {
        if ("object" != typeof e || null === e) return !1;
        const t = e;
        return "string" == typeof t.authId && ("number" == typeof t.teamId || null === t.teamId) && "boolean" == typeof t.enabled && Array.isArray(t.mountKeys) && t.mountKeys.every(d) && "number" == typeof t.writtenAt && Number.isFinite(t.writtenAt);
      }(s) || s.authId !== t.authId || s.teamId !== (t.teamId ?? null) || Math.abs(i - s.writtenAt) > 6048e5 ? void 0 : {
        enabled: s.enabled,
        mountKeys: s.mountKeys
      };
    }
    var c = i(94289),
      h = i(61933),
      u = i(72795),
      m = i(59844),
      f = i(13920),
      p = i(77598),
      g = i(73024),
      y = i(76760),
      v = i(91398);
    const M = /https?:\/\/[^\s'")]+/g;
    function S(e) {
      return (e instanceof Error ? e.message : String(e)).replace(M, e => {
        try {
          const t = new URL(e);
          return `${t.protocol}//${t.host}${t.pathname}`;
        } catch {
          return "<unparseable-presigned-url>";
        }
      });
    }
    let w;
    function P() {
      return w ??= (async () => {
        try {
          return (0, r.agentStoreRpcServiceFromDedicatedGate)(await v.cursor.checkFeatureGate(h.QT, {
            disableExposureLog: !0
          }));
        } catch {
          return r.DEFAULT_AGENT_STORE_RPC_SERVICE;
        }
      })(), w;
    }
    const b = [y.join(__dirname, "node_modules", "better-sqlite3", "build", "Release", "better_sqlite3.node"), y.join(__dirname, "..", "..", "cursor-agent-exec", "dist", "node_modules", "better-sqlite3", "build", "Release", "better_sqlite3.node"), y.join(__dirname, "..", "..", "..", "..", "cursor-agent-exec", "dist", "node_modules", "better-sqlite3", "build", "Release", "better_sqlite3.node")].find(e => g.existsSync(e));
    const R = {
      getConnectTransport: () => v.cursor.connectTransport,
      getCursorCreds: () => v.cursor.getCursorCreds(),
      getDynamicConfigValue: e => v.cursor.getDynamicConfigValue(e),
      showWarningMessage: e => v.window.showWarningMessage(e),
      loadSqlite: async function () {
        return function (e) {
          if (void 0 === b) return e;
          const t = function (t, i) {
            return new e(t, {
              ...i,
              nativeBinding: i?.nativeBinding ?? b
            });
          };
          return Object.setPrototypeOf(t, e), t.prototype = e.prototype, t;
        }((await Promise.resolve().then(i.t.bind(i, 60677, 23))).default);
      },
      sanitizeLogMessage: S,
      loadSyncModule: async () => await Promise.resolve().then(i.bind(i, 19875)),
      getAgentStoreRpcService: () => P(),
      isTeamProjectsEnabled: () => v.cursor.checkFeatureGate("cloud_team_projects", {
        disableExposureLog: !0
      })
    };
    class k extends r.AgentStoreSyncRuntimeController {
      constructor(e, t, i, s, n, o = r.AGENT_STORE_SYNC_CLIENT_CONFIG_DEFAULTS, a) {
        super(e, t, i, R, s, n, o, a);
      }
    }
    const I = "agentStoreSync.pathHashSalt";
    async function _(e) {
      const t = e.globalState.get(I);
      if ("string" == typeof t && t.length > 0) return t;
      const i = (0, p.randomUUID)();
      await e.globalState.update(I, i);
      const s = e.globalState.get(I);
      return "string" == typeof s && s.length > 0 ? s : i;
    }
    var E = i(77273);
    const C = "agent_store_principal_local_mounts",
      x = "agent_store_local_user_mount",
      A = "agent_store_sync_client",
      T = "agent_store_citation_index_tier";
    function D(e) {
      if (void 0 === e.storeBase) return [];
      const t = e.principalMountKeys.get("user");
      if (void 0 === t) return [];
      try {
        return [(0, s.yA)((0, s.WX)(e.storeBase, t))];
      } catch (t) {
        return e.onError(t), [];
      }
    }
    const F = [5e3, 15e3, 3e4, 6e4];
    function N(e, t) {
      return e.length === t.length && e.every((e, i) => e === t[i]);
    }
    function L(e, t) {
      const i = [];
      for (const s of e) t(s) && i.push(s);
      return i;
    }
    function O(e) {
      if (0 === e.conversationId.trim().length) return [];
      const t = [],
        i = new Set();
      if (void 0 !== e.selfFilesDir && e.selfFilesDir.length > 0 && t.push({
        path: e.selfFilesDir,
        kind: "self"
      }), void 0 !== e.inherited) for (const s of e.inherited) i.has(s.alias) || (i.add(s.alias), t.push({
        path: s.filesDir,
        kind: "peer",
        alias: s.alias,
        readOnly: s.readOnly
      }));
      for (const s of e.registry) {
        if (i.has(s.alias)) continue;
        let e;
        switch (i.add(s.alias), s.kind) {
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
            return s.kind;
        }
        t.push({
          path: s.filesDir,
          kind: e,
          alias: s.alias,
          readOnly: "share" === s.kind
        });
      }
      return t;
    }
    function B(e, t) {
      return e.ensureFilesDir(t);
    }
    function $(e, t, i) {
      e.requestMount(t, i);
    }
    function U(e, t, i) {
      return {
        scope: e,
        path: t,
        rootLinkPolicy: i
      };
    }
    const W = ["team", "user", "agent"];
    function z(e, t) {
      const i = function (e, t) {
        const i = e.getHarness();
        if (void 0 !== i) try {
          (0, s._b)(t);
          const e = (0, s.f$)((0, s.WX)(i, t));
          return (0, s.rs)(e), e;
        } catch {
          return;
        }
      }(e, t);
      if (void 0 === i) return {
        kind: "unavailable"
      };
      const n = function (e, t) {
        const i = e.handoutPins,
          s = e.windowId;
        if (void 0 === i || void 0 === s) return "skipped";
        if (i.has(t)) return "reused";
        const n = e.getHarness();
        if (void 0 === n) return "skipped";
        const o = (0, r.acquireStorePinSync)({
          store: n,
          mountKey: t,
          windowId: s,
          purpose: "foreground"
        });
        if ("evicting" === o.kind) return "evicting";
        if (!o.handle.acquired) {
          const i = void 0 !== o.handle.error ? `: ${String(o.handle.error)}` : "";
          e.warn?.(`agent store pin not acquired for ${t}${i}`);
        }
        return i.set(t, o.handle), "new";
      }(e, t);
      if ("evicting" === n) return {
        kind: "evicting"
      };
      try {
        g.mkdirSync(i, {
          recursive: !0,
          mode: 448
        });
        try {
          g.chmodSync(i, 448);
        } catch {}
        return {
          kind: "ready",
          filesDir: i
        };
      } catch {
        if ("new" === n) {
          const i = e.handoutPins?.get(t);
          e.handoutPins?.delete(t), i?.release();
        }
        return {
          kind: "unavailable"
        };
      }
    }
    function q(e, t) {
      const i = z(e, t);
      return "ready" === i.kind ? i.filesDir : void 0;
    }
    async function K(e) {
      const t = e.handoutPins;
      if (void 0 === t) return;
      const i = [...t.values()];
      t.clear(), await Promise.all(i.map(e => e.release()));
    }
    function j(e, t) {
      const i = {
        scope: "agent",
        reason: t
      };
      return {
        scopes: e.scopes.filter(e => "agent" !== e.scope),
        unavailableScopes: [...(e.unavailableScopes ?? []), i]
      };
    }
    function H(e, t) {
      return async i => {
        let n;
        if (void 0 !== i?.syncAgentPath) try {
          n = (0, r.normalizeRelPath)(i.syncAgentPath);
        } catch {
          return;
        }
        if (void 0 === i || "string" != typeof i.agentId || void 0 !== i.mount && "self" !== i.mount && "peer" !== i.mount || void 0 !== i.syncAgentPath && "string" != typeof i.syncAgentPath || void 0 !== n && "peer" !== i.mount) return;
        const o = i.mount ?? "self";
        let a = e.getHarness();
        if (void 0 === a && "peer" === o && void 0 === n && !1 !== i.awaitInitialRound && !0 === e.isHarnessSettling?.() && void 0 !== e.whenHarnessSettled && (await e.whenHarnessSettled(), a = e.getHarness()), void 0 === a) return d = !0 === e.isHarnessSettling?.() ? "sync-starting" : "sync-unavailable", {
          scopes: [],
          unavailableScopes: W.map(e => ({
            scope: e,
            reason: d
          }))
        };
        var d;
        const l = e.getPrincipalMountKeys(),
          c = e.getController(),
          u = function (e, t, i) {
            return {
              ...e,
              scopes: e.scopes.map(e => {
                const s = "agent" === e.scope ? void 0 : t.get(e.scope);
                return void 0 === s ? e : {
                  ...e,
                  syncState: i?.getMountSyncState(s) ?? "opening"
                };
              })
            };
          }(function (e) {
            const t = e.agentId.trim(),
              {
                localStoreBase: i,
                localStoreTmpDirName: n
              } = e,
              r = e => (0, s.f$)({
                base: i,
                agentId: e,
                tmpDirName: n
              }),
              o = e.localPrincipalSourceIds?.user,
              a = e.localPrincipalSourceIds?.team;
            return {
              scopes: [...(void 0 === a ? [] : [U("team", r(a), "reject")]), ...(void 0 === o ? [] : [U("user", r(o), "reject")]), ...((0, h.v8)(t) ? [U("agent", r(t), "reject")] : [])]
            };
          }({
            agentId: i.agentId,
            localStoreBase: a.base,
            localStoreTmpDirName: a.tmpDirName,
            localPrincipalSourceIds: {
              user: l.get("user"),
              team: l.get("team")
            }
          }), l, c);
        if (void 0 === u.scopes.find(e => "agent" === e.scope)) return u;
        const m = z(e, i.agentId);
        if ("evicting" === m.kind) return j(u, "sync-starting");
        if ("ready" !== m.kind) return j(u, "mount-failed");
        let f;
        if ("peer" === o) {
          if (void 0 === c) return j(u, "sync-unavailable");
          const r = void 0 !== n && !0 === i.syncAgentPathOnlyIfMissing && function (e, t) {
            const i = y.join(e, t);
            try {
              return (0, s.rs)(i), g.statSync(i).isFile();
            } catch {
              return !1;
            }
          }(m.filesDir, n);
          if (void 0 === n || r) {
            const e = void 0 === n && !1 !== i.awaitInitialRound,
              t = await c.ensureMountedPeer({
                peerAgentId: i.agentId,
                isProjectStore: !0 === i.isProjectStore,
                awaitInitialRound: e,
                ...(e && !0 === i.awaitMountRetry ? {
                  awaitMountRetry: !0
                } : {})
              }).catch(() => {}),
              s = void 0 !== t && ("mounted" === t.outcome || "already-present" === t.outcome);
            if (!s && !r) return j(u, "mount-failed");
            f = s ? t.syncState : void 0;
          } else if ("served" !== (await c.resolveCitedPath({
            mountKey: i.agentId,
            relPath: n,
            indexTierEnabled: e.isCitationIndexTierEnabled(),
            isProjectStore: !0 === i.isProjectStore,
            ...(void 0 !== t?.citedFileWait ? {
              waitBudget: t.citedFileWait
            } : {}),
            ...(!0 === i.syncAgentPathJoinsRound ? {
              lane: "path-yield"
            } : {})
          }))) return j(u, "mount-failed");
        } else if (void 0 !== c && "lazy" === c.mountPolicy()) {
          if (c.hasSelfMount(i.agentId)) e.releaseLazySelfWatch?.(i.agentId);else {
            const t = (0, r.admitLocalAgentStore)({
              agentId: i.agentId,
              policy: "lazy",
              reason: "prompt_inventory",
              indexPopulated: c.localStoreIndexIsPopulated(i.agentId),
              resumeRequested: !0 === i.resume || c.hasAdmittedResume(i.agentId)
            });
            if ("mount" === t.action) {
              const s = () => {
                c.hasSelfMount(i.agentId) || c.hasNonSelfMount(i.agentId) ? e.releaseLazySelfWatch?.(i.agentId) : e.noteLazySelfStore?.(i.agentId, m.filesDir);
              };
              Promise.resolve(c.openAdmittedLazySelf(i.agentId, t.reason)).then(s, s);
            } else e.noteLazySelfStore?.(i.agentId, m.filesDir);
          }
        } else c?.ensureMounted(i.agentId);
        return {
          ...u,
          scopes: u.scopes.map(e => "agent" === e.scope ? {
            ...e,
            path: m.filesDir,
            ...(void 0 === f ? {} : {
              syncState: f
            })
          } : e)
        };
      };
    }
    const G = {
      outcome: "unavailable",
      pushed: 0,
      pulled: 0
    };
    const V = "user",
      J = "team";
    let Q,
      X,
      Y,
      Z,
      ee,
      te = r.NEVER_STARTED_HARNESS_PHASE,
      ie = 0,
      se = [];
    const ne = new Map();
    let re,
      oe,
      ae,
      de,
      le,
      ce,
      he,
      ue,
      me,
      fe,
      pe,
      ge,
      ye = 0,
      ve = [],
      Me = !0,
      Se = r.DEFAULT_HARNESS_RECOVERY_CONFIG,
      we = Promise.resolve();
    function Pe(e) {
      Promise.resolve(we).then(() => {
        (0, r.isHarnessInactive)(te) || e();
      });
    }
    const be = new Map(),
      Re = new Map();
    const ke = new class {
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
      if (void 0 === Q) return [];
      const e = Ce.mountKeys.get("user");
      if (void 0 === e) return [];
      try {
        const t = (0, s.f$)((0, s.WX)(Q, e));
        return (0, s.rs)(t), [t];
      } catch {
        return [];
      }
    }));
    function Ie() {
      return ke.ready();
    }
    function _e() {
      return [...new Set([...[...be.values()].filter(e => "peer" === e.kind).map(e => e.filesDir), ...Re.values()])];
    }
    function Ee(e) {
      ce?.appendLine(`[cursor-agent-host] ${e}`);
    }
    const Ce = new class {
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
            this.deps.log(`Agent store skills root unavailable: ${S(e)}`);
          }
        }).enabled ? D(e) : [];
        var e;
      }
      targetDirs() {
        return D({
          storeBase: this.deps.getStoreBase(),
          principalMountKeys: this.mountKeysByAlias,
          onError: e => {
            this.deps.log(`Agent store skills target unavailable: ${S(e)}`);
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
        for (const [t, i] of this.mountKeysByAlias) if (i === e) return this.deleteMountKey(t), t;
      }
      restore(e) {
        this.enabled = e.enabled, this.enabledResolved = !1, this.mountKeysByAlias.clear();
        for (const [t, i] of e.mountKeys) this.mountKeysByAlias.set(t, i);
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
          t = void 0, this.deps.log(`skills sync setting resolve failed: ${S(e)}`);
        }
        e === this.refreshGeneration && (void 0 !== t ? (this.retryAttempts = 0, this.enabled = t, this.enabledResolved = !0, this.publishIfChanged()) : this.scheduleIndeterminateRetry());
      }
      scheduleIndeterminateRetry() {
        if (this.retryPending) return;
        if (void 0 === this.deps.getStoreBase()) return void (this.retryAttempts = 0);
        const e = F[Math.min(this.retryAttempts, F.length - 1)];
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
        if (!N(e, this.publishedTargetDirs)) {
          this.publishedTargetDirs = e;
          for (const e of this.targetDirsListeners) try {
            e();
          } catch (e) {
            this.deps.log(`Agent store skills target listener failed: ${S(e)}`);
          }
        }
      }
      publishRootsIfChanged() {
        const e = this.get();
        if (!N(e, this.published)) {
          this.published = e;
          for (const t of e) this.ensureSkillsDirExists(t);
          this.deps.log(`Agent store skills roots: count=${e.length} enabled=${this.enabled ? "on" : "off"} user=${this.mountKeysByAlias.get("user") ?? "<none>"}`);
          for (const e of this.listeners) try {
            e();
          } catch (e) {
            this.deps.log(`Agent store skills root listener failed: ${S(e)}`);
          }
        }
      }
      ensureSkillsDirExists(e) {
        try {
          this.deps.ensureDirectory(e);
        } catch (e) {
          this.deps.log(`Agent store skills dir could not be created: ${S(e)}`);
        }
      }
    }({
      resolveEnabled: function () {
        return async function (e) {
          try {
            return "object" == typeof (t = await e.getEffectiveSettings()) && null !== t && !0 === t.enabled;
          } catch (t) {
            return void e.log(`skills sync setting read failed: ${S(t)}`);
          }
          var t;
        }({
          getEffectiveSettings: () => (0, m.UU)(u.I, v.cursor.connectTransport).getEffectiveUserAgentStoreSkillsSettings({}),
          log: Ee
        });
      },
      getStoreBase: () => Q,
      ensureDirectory: s.Ew,
      scheduleRetry: function (e, t) {
        setTimeout(() => {
          e();
        }, t).unref();
      },
      log: Ee,
      persist: e => {
        void 0 !== pe && void 0 !== ge && function (e, t, i, s = Date.now()) {
          if (void 0 === t.authId) return Promise.resolve();
          const n = {
            authId: t.authId,
            teamId: t.teamId ?? null,
            enabled: i.enabled,
            mountKeys: i.mountKeys,
            writtenAt: s
          };
          return a = a.catch(() => {}).then(() => e.update(o, n)), a;
        }(pe, ge, e).then(void 0, e => {
          Ee(`Agent store skills roots cache write failed: ${S(e)}`);
        });
      }
    });
    let xe,
      Ae,
      Te = !1,
      De = !0,
      Fe = 0,
      Ne = 0,
      Le = Promise.resolve();
    const Oe = new Map();
    function Be(e, t, i) {
      be.set(t, i), "user" === i.alias && ke.settle(i.filesDir), e.appendLine(`[cursor-agent-host] mount alias add kind=${i.kind} mountKey=${t} alias=${i.alias}`);
    }
    function $e() {
      return void 0 !== Q && void 0 !== X;
    }
    function Ue() {
      void 0 !== oe && (clearTimeout(oe), oe = void 0);
      const e = ae;
      ae = void 0, e?.();
    }
    function We(e, t, i) {
      const s = te;
      "stopping" === t.kind && Ue(), "starting" === t.kind ? (Me = !1, "down" === s.kind && "server_disabled" === s.reason && (me = s.attempts)) : "up" === t.kind ? Me = 0 === ve.length : "down" === t.kind && "server_disabled" !== t.reason && (me = void 0), te = t, e.appendLine(`[cursor-agent-host] agent store harness ${(0, r.formatHarnessTransition)({
        from: s,
        to: t,
        reason: i
      })}`), qe(e);
    }
    function ze() {
      void 0 !== fe && (clearTimeout(fe), fe = void 0);
    }
    function qe(e) {
      ze();
      const t = (0, r.harnessProbeDelayMs)({
        phase: te,
        now: Date.now(),
        config: Se
      });
      if (void 0 === t || t <= 0 || void 0 === he) return;
      fe = setTimeout(() => {
        fe = void 0, Ke(e);
      }, Math.min(t, 2147483647));
    }
    async function Ke(e) {
      "down" === te.kind && (Date.now() < te.nextProbeAtMs ? qe(e) : void 0 !== he && (await kt(he, e, "probe_timer")));
    }
    function je(e) {
      "down" === te.kind && ("touch" === e && (0, r.harnessTouchIsCoolingDown)({
        phase: te,
        now: Date.now(),
        config: Se
      }) || void 0 !== he && void 0 !== ue && kt(he, ue, e));
    }
    function He() {
      const e = se;
      se = [];
      for (const t of e) t.dispose();
    }
    function Ge(e) {
      return "starting" !== te.kind || ie !== e;
    }
    function Ve() {
      return "stopping" === te.kind || "down" === te.kind && "extension_deactivate" === te.reason;
    }
    function Je() {
      v.window.showInformationMessage("Agent store sync is currently disabled; it resumes automatically when re-enabled.");
    }
    async function Qe(e) {
      try {
        const e = await v.cursor.getDynamicConfigValue(r.AGENT_STORE_SYNC_CLIENT_CONFIG_NAME);
        return (0, r.resolveAgentStoreSyncClientConfig)(e ?? void 0, "ide");
      } catch (t) {
        return e.appendLine(`[cursor-agent-host] Agent store sync config read failed, using defaults: ${S(t)}`), (0, r.agentStoreSyncClientCodeDefaults)("ide");
      }
    }
    async function Xe(e) {
      const t = X,
        i = Ce.mountKeys.get("user");
      return void 0 === t || void 0 === i ? "absent" : await t.forceSyncPathsForConflictNotices({
        mountKey: i,
        absPaths: e
      });
    }
    function Ye(e) {
      const t = X,
        i = [...Ce.mountKeys];
      Ce.clearMountKeys();
      for (const [, e] of i) be.delete(e);
      const s = Le.then(async () => {
        await Promise.allSettled(i.map(async ([i, s]) => {
          void 0 !== t && (await t.unmountPrincipal(s)), e.appendLine(`[cursor-agent-host] principal mount removed alias=${i}`);
        }));
      });
      return Le = s.catch(() => {}), s;
    }
    function Ze(e) {
      Fe += 1, De = !0, function () {
        for (const e of Ce.mountKeys.values()) be.delete(e);
      }(), void 0 !== Ae && (clearTimeout(Ae), Ae = void 0), Ne = 0;
      const t = Ye(e);
      Pe(() => {
        t.finally(() => {
          rt(e);
        });
      });
    }
    function et(e, t) {
      var i, s;
      (i = t, s = ge, i?.authId !== s?.authId || i?.teamId !== s?.teamId) && (ge = t, Ce.forgetResolution(), Ze(e), tt(t), Pe(() => {
        Ce.refreshGate();
      }));
    }
    function tt(e) {
      if (void 0 === pe || void 0 === Q) return;
      const t = l(pe, e);
      void 0 !== t && function (e, t) {
        const i = new Map(t.mountKeys).get("user");
        if (void 0 === i) return !0;
        try {
          return !0 === g.statSync((0, s.yA)((0, s.WX)(e, i)), {
            throwIfNoEntry: !1
          })?.isDirectory();
        } catch {
          return !1;
        }
      }(Q, t) && Ce.restore(t);
    }
    function it(e, t) {
      const i = new Set([V, J]);
      for (const [s, n] of be) if (s !== t) if (n.alias !== e) i.add(n.alias);else {
        const t = ct(`${e}_mounted`, i);
        be.set(s, {
          ...n,
          alias: t
        });
      }
    }
    async function st(e) {
      const t = Fe;
      if (!$e() || void 0 === Q || void 0 === X) return !1;
      if (await Le, t !== Fe) return !1;
      const i = await async function (e) {
        try {
          return (await v.cursor.checkFeatureGate(C)) ? ["user", "team"] : (await v.cursor.checkFeatureGate(x)) ? ["user"] : [];
        } catch (t) {
          return e.appendLine(`[cursor-agent-host] Principal agent-store mount gate check failed, defaulting to disabled: ${String(t)}`), [];
        }
      }(e);
      if (0 === i.length) return t !== Fe || (await Ye(e)), !1;
      const n = await v.cursor.getUserId();
      if (t !== Fe) return !1;
      if (void 0 === n) return void 0 === v.cursor.getCursorAuthToken() || De ? await Ye(e) : e.appendLine("[cursor-agent-host] principal mount refresh kept existing mounts because user lookup was unavailable"), void 0 !== v.cursor.getCursorAuthToken();
      const r = ge?.teamId ?? v.cursor.getTeamId(),
        o = new Map(function (e) {
          const t = [];
          return e.mountAliases.includes("user") && t.push({
            alias: "user",
            sourceId: (0, h._N)({
              userId: e.userId,
              teamId: e.teamId
            })
          }), void 0 !== e.teamId && e.mountAliases.includes("team") && t.push({
            alias: "team",
            sourceId: (0, h.Ko)(e.teamId)
          }), t;
        }({
          userId: n,
          teamId: r,
          mountAliases: i
        }).map(e => [e.alias, e.sourceId])),
        a = [...Ce.mountKeys].filter(([e, t]) => o.get(e) !== t);
      for (const [e, t] of a) Ce.deleteMountKey(e), be.delete(t);
      if (await Promise.allSettled(a.map(async ([, e]) => {
        await X?.unmountPrincipal(e);
      })), t !== Fe) return !1;
      De = !1;
      let d = !1;
      for (const [i, n] of o) {
        const {
          outcome: r,
          reason: o
        } = await X.ensureMountedPrincipal({
          sourceId: n,
          alias: i
        });
        if (t !== Fe) return await X.unmountPrincipal(n), !1;
        "mounted" === r || "already-present" === r ? (it(i, n), Ce.setMountKey(i, n), Be(e, n, {
          alias: i,
          filesDir: (0, s.f$)((0, s.WX)(Q, n)),
          kind: "principal"
        })) : (e.appendLine(`[cursor-agent-host] principal mount skipped alias=${i} outcome=${r} reason=${o}`), d = !0);
      }
      return d;
    }
    function nt(e) {
      if (void 0 !== Ae || (0, r.isHarnessInactive)(te)) return;
      Ne += 1;
      const t = Math.min(6e4, 5e3 * 2 ** Math.min(Ne - 1, 4));
      Ae = setTimeout(() => {
        Ae = void 0, rt(e);
      }, t);
    }
    function rt(e) {
      (0, r.isHarnessInactive)(te) || (Te = !0, void 0 === xe && (xe = (async () => {
        for (; Te;) {
          Te = !1;
          let t = !1;
          try {
            t = await st(e);
          } catch (i) {
            e.appendLine(`[cursor-agent-host] principal mount refresh failed: ${S(i)}`), De && (await Ye(e)), t = !0;
          }
          t ? nt(e) : (Ne = 0, void 0 !== Ae && (clearTimeout(Ae), Ae = void 0));
        }
      })().finally(() => {
        xe = void 0, Te && rt(e);
      })));
    }
    async function ot(e) {
      return async function (e) {
        const t = await ht(e);
        return "enabled" === t;
      }(e);
    }
    async function at(e) {
      try {
        return await v.cursor.checkFeatureGate(A);
      } catch (t) {
        return e.appendLine(`[cursor-agent-host] Agent store subagent inherit gate check failed, defaulting to disabled: ${String(t)}`), !1;
      }
    }
    async function dt(e, t) {
      if (je("touch"), !(await at(e)) || !$e() || void 0 === Q) return {
        applied: !1,
        inheritedSourceIds: []
      };
      const i = t.parentConversationId.trim(),
        n = t.childConversationId.trim();
      if (0 === i.length || 0 === n.length || !(0, s.v8)(i)) return {
        applied: !1,
        inheritedSourceIds: []
      };
      const r = new Map();
      X?.ensureMounted(i);
      const o = (0, s.f$)((0, s.WX)(Q, i));
      try {
        (0, s.rs)(o), r.set("parent", {
          alias: "parent",
          filesDir: o,
          readOnly: !1
        });
      } catch (t) {
        e.appendLine(`[cursor-agent-host] subagent inherit skip parent store: ${S(t)}`);
      }
      if (0 === r.size) return {
        applied: !1,
        inheritedSourceIds: []
      };
      const a = !1 !== t.registerLocalShellMounts;
      return a && Oe.set(n, r), X?.noteInheritedConflictNoticeMounts(n, [i]), e.appendLine(`[cursor-agent-host] subagent inherit applied child=${n} parent=${i} mounts=${r.size} registerLocalShellMounts=${a}`), {
        applied: !0,
        inheritedSourceIds: [i]
      };
    }
    function lt(e, t) {
      const i = t.childConversationId.trim();
      if (0 === i.length) return;
      const s = Oe.delete(i);
      X?.clearInheritedConflictNoticeMounts(i), s && e.appendLine(`[cursor-agent-host] subagent inherit cleared child=${i}`);
    }
    function ct(e, t) {
      return (0, r.allocateUniqueAgentStoreMountAlias)({
        preferred: e,
        usedAliases: t
      });
    }
    async function ht(e) {
      try {
        return (await v.cursor.checkFeatureGate(A)) ? "enabled" : void 0 === (await v.cursor.getAuthId()) ? "unknown" : "disabled";
      } catch (t) {
        return e.appendLine(`[cursor-agent-host] Agent store sync gate check failed: ${String(t)}`), "unknown";
      }
    }
    let ut = !1;
    async function mt(e) {
      try {
        ut = await v.cursor.checkFeatureGate(T);
      } catch (t) {
        ut = !1, e.appendLine(`[cursor-agent-host] Agent store citation index tier gate check failed, defaulting to disabled: ${String(t)}`);
      }
    }
    async function ft(e, t) {
      if (!(await ot(e)) || !$e()) return t.silent || Je(), {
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
      const i = (0, s.j6)(t);
      if (void 0 === i) return {
        mounted: !1,
        reason: "invalid-mount"
      };
      const n = "share" === i.kind ? i.shareId : i.agentId,
        o = be.get(n);
      if (void 0 !== o) return {
        mounted: !0,
        kind: o.kind,
        mountKey: n,
        storeId: "peer" === i.kind ? i.agentId : void 0,
        shareId: "share" === i.kind ? i.shareId : void 0,
        alias: o.alias,
        filesDir: o.filesDir,
        reason: "already-mounted"
      };
      const a = t.alias?.trim(),
        d = (l = a && (0, r.isValidAgentStoreMountAlias)(a) ? a : (0, r.defaultAgentStoreMountAlias)(i.kind, n), (0, r.allocateUniqueAgentStoreMountAlias)({
          preferred: l,
          usedAliases: new Set([V, J, ...[...be.values()].map(e => e.alias)])
        }));
      var l;
      if (void 0 === X || void 0 === Q) return t.silent || Je(), {
        mounted: !1,
        kind: i.kind,
        mountKey: n,
        alias: d,
        reason: "disabled"
      };
      const {
        outcome: c
      } = "share" === i.kind ? await X.ensureMountedShare({
        shareId: i.shareId,
        alias: d
      }) : await X.ensureMountedPeer({
        peerAgentId: i.agentId,
        alias: d
      });
      if ("mounted" !== c && "already-present" !== c) return {
        mounted: !1,
        kind: i.kind,
        mountKey: n,
        storeId: "peer" === i.kind ? i.agentId : void 0,
        shareId: "share" === i.kind ? i.shareId : void 0,
        alias: d,
        reason: "mount-not-started"
      };
      const h = (0, s.f$)((0, s.WX)(Q, n));
      return Be(e, n, {
        alias: d,
        filesDir: h,
        kind: i.kind
      }), t.silent || v.window.showInformationMessage(`Mounted ${i.kind} ${n} as ${d}`), {
        mounted: !0,
        kind: i.kind,
        mountKey: n,
        storeId: "peer" === i.kind ? i.agentId : void 0,
        shareId: "share" === i.kind ? i.shareId : void 0,
        alias: d,
        filesDir: h
      };
    }
    let pt = `${process.pid}-${(0, p.randomUUID)()}`;