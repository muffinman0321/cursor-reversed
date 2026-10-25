const gt = new Map(),
      yt = {
        getHarness: () => Q,
        getController: () => X,
        getPrincipalMountKeys: () => Ce.mountKeys,
        isCitationIndexTierEnabled: () => ut,
        isHarnessSettling: function () {
          return !Ve() && (void 0 !== re || !(0, r.isHarnessInactive)(te) && ye > 0);
        },
        whenHarnessSettled: async () => {
          await re?.catch(() => {});
        },
        get windowId() {
          return pt;
        },
        handoutPins: gt,
        warn: e => Ee(e),
        noteLazySelfStore: (e, t) => {
          X?.noteDeferredLocalStore(e, "prompt_inventory"), xt(e, t);
        },
        releaseLazySelfWatch: e => {
          Ct(e);
        }
      },
      vt = H(yt),
      Mt = function (e) {
        const t = H(e);
        return async i => {
          if (void 0 === i || "string" != typeof i.agentId || "string" != typeof i.relPath) return {
            outcome: "invalid"
          };
          let s;
          try {
            s = (0, r.normalizeRelPath)(i.relPath);
          } catch {
            return {
              outcome: "invalid"
            };
          }
          const n = await t({
              agentId: i.agentId,
              mount: "self"
            }),
            o = n?.scopes.find(e => "agent" === e.scope)?.path,
            a = e.getController();
          if (void 0 === o || void 0 === a) return {
            outcome: "absent"
          };
          if ("lazy" === a.mountPolicy?.()) {
            if ("absent" === (await a.prepareExplicitSelfSync(i.agentId, "explicit_sync", {
              openEmpty: !0
            }))) return {
              outcome: "absent"
            };
          } else {
            const {
              outcome: e
            } = await a.ensureMountedSelfAwaited(i.agentId);
            if ("mounted" !== e && "already-present" !== e) return {
              outcome: "absent"
            };
          }
          return {
            outcome: await a.forceSyncPathForConflictNotices({
              mountKey: i.agentId,
              absPath: y.join(o, s)
            })
          };
        };
      }(yt),
      St = (wt = yt, async e => {
        if (void 0 === e || "string" != typeof e.agentId || !0 !== e.isProjectStore || !Array.isArray(e.relPaths) || 0 === e.relPaths.length || e.relPaths.length > 8) return {
          outcome: "invalid",
          pushed: 0,
          pulled: 0
        };
        const t = [];
        for (const i of e.relPaths) {
          if ("string" != typeof i) return {
            outcome: "invalid",
            pushed: 0,
            pulled: 0
          };
          try {
            t.push((0, r.normalizeRelPath)(i));
          } catch {
            return {
              outcome: "invalid",
              pushed: 0,
              pulled: 0
            };
          }
        }
        if (void 0 === wt.getHarness()) return G;
        if (void 0 === q(wt, e.agentId)) return G;
        const i = wt.getController();
        if (void 0 === i) return G;
        let s;
        try {
          s = await i.refreshPeerPaths({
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
        switch (s.kind) {
          case "ran":
            return {
              outcome: s.errors > 0 ? "error" : "refreshed",
              pushed: s.pushed,
              pulled: s.pulled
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
            return G;
          case "failed":
            return {
              outcome: "error",
              pushed: 0,
              pulled: 0
            };
        }
      });
    var wt;
    async function Pt(e, t, i, o) {
      he = e, ue = t, void 0 !== o?.whenProviderRegistered && (we = o.whenProviderRegistered), pe = e.globalState, e.subscriptions.push(v.commands.registerCommand(c._4, e => void 0 === e ? Promise.resolve({
        mounted: !1,
        reason: "invalid-mount"
      }) : ft(t, e)), v.commands.registerCommand(c.kJ, e => function (e) {
        if (void 0 === Q) return [];
        const t = new Set([...be.values()].map(e => e.alias)),
          i = [],
          n = new Set();
        for (const o of e?.storeIds ?? []) {
          const e = o.trim();
          if (!(0, s.Y6)(e) && !(0, s.v8)(e) || n.has(e)) continue;
          n.add(e);
          const a = be.get(e),
            d = a?.alias ?? ct((0, r.defaultAgentStoreMountAlias)("peer", e), t),
            l = a?.filesDir ?? (0, s.f$)((0, s.WX)(Q, e));
          i.push({
            kind: "mine",
            storeId: e,
            alias: d,
            filesDir: l
          });
        }
        const o = new Set();
        for (const n of e?.shareIds ?? []) {
          const e = n.trim();
          if (!(0, s.A8)(e) || o.has(e)) continue;
          o.add(e);
          const a = be.get(e),
            d = a?.alias ?? ct((0, r.defaultAgentStoreMountAlias)("share", e), t),
            l = a?.filesDir ?? (0, s.f$)((0, s.WX)(Q, e));
          i.push({
            kind: "shared",
            shareId: e,
            alias: d,
            filesDir: l
          });
        }
        return i;
      }(e)), v.commands.registerCommand(c.$P, () => Ce.get()), v.commands.registerCommand(c.Ak, () => Ce.targetDirs()), v.commands.registerCommand(c.cX, () => Ce.refreshGate()), v.commands.registerCommand(c.P9, async e => {
        je("touch");
        const t = await vt(e);
        if ("peer" === e?.mount) {
          const i = t?.scopes.find(e => "agent" === e.scope)?.path;
          void 0 === i ? Re.delete(e.agentId) : Re.set(e.agentId, i);
        }
        return t;
      }), v.commands.registerCommand(c.OT, e => Mt(e)), v.commands.registerCommand(c.Ml, e => St(e)), v.commands.registerCommand(c.H8, e => void 0 === e || 0 === e.conversationId.trim().length ? {
        stores: []
      } : function (e, t) {
        if (!Q) return {
          stores: []
        };
        const i = e.trim();
        try {
          (0, s._b)(i);
        } catch {
          return {
            stores: []
          };
        }
        const n = (e, t) => {
          try {
            return (0, s.rs)(e), !0;
          } catch (e) {
            return ce?.appendLine(`[cursor-agent-host] omitting ${t} from prompt inventory: ${S(e)}`), !1;
          }
        };
        let r = At(i, "prompt_inventory", !0 === t?.resume);
        void 0 === r || n(r, `self mount ${i}`) || (r = void 0);
        const o = L(Oe.get(i)?.values() ?? [], e => n(e.filesDir, `inherited mount alias ${e.alias}`));
        return {
          stores: O({
            conversationId: i,
            selfFilesDir: r,
            registry: L(be.values(), e => n(e.filesDir, `mount alias ${e.alias}`)),
            inherited: o
          })
        };
      }(e.conversationId, {
        resume: !0 === e.resume
      })), v.commands.registerCommand(c.oP, e => dt(t, e)), v.commands.registerCommand(c.Bi, e => lt(t, e)), v.commands.registerCommand(c.rs, e => async function (e, t) {
        if (!(await at(e)) || !$e()) return;
        const i = new Set();
        for (const n of t.agentIds) {
          const t = n.trim();
          if (0 === t.length || i.has(t) || !(0, s.v8)(t)) continue;
          i.add(t);
          const r = await X?.forceSyncMountedIfPresent(t);
          if ("synced" !== r?.kind) "mounted-no-summary" !== r?.kind ? e.appendLine(`[cursor-agent-host] subagent-pre-cloud-sync skipped unmounted store ${t}`) : e.appendLine(`[cursor-agent-host] subagent-pre-cloud-sync mounted failed without summary for ${t}`);else {
            const {
              summary: t
            } = r;
            e.appendLine(`[cursor-agent-host] subagent-pre-cloud-sync mounted done: pushed=${t.filesPushed} pulled=${t.filesPulled} skipped=${t.filesSkipped} refusals=${t.refusals} errors=${t.errors.length} (${t.durationMs}ms)`);
            for (const i of t.errors) e.appendLine(`[cursor-agent-host]   error ${i.code} on ${i.relPath ?? "<unknown>"}: ${S(i.message)}`);
          }
        }
      }(t, e)));
      const a = {
        applySubagentStoreMounts: async e => {
          try {
            await dt(t, {
              parentConversationId: e.parentStoreId,
              childConversationId: e.childStoreId
            });
          } catch (e) {
            t.appendLine(`[cursor-agent-host] local subagent store mount apply failed: ${S(e)}`);
          }
        },
        clearSubagentStoreMounts: async e => {
          try {
            lt(t, {
              childConversationId: e.childStoreId
            });
          } catch (e) {
            t.appendLine(`[cursor-agent-host] local subagent store mount clear failed: ${S(e)}`);
          }
        }
      };
      !function (e, t) {
        const i = [],
          s = new Set();
        for (;;) {
          const n = t.getActive();
          if (void 0 === n || n === e) break;
          if (s.has(n)) break;
          s.add(n), t.unregister(n), i.push(n);
        }
        t.register(e);
        for (const e of i) t.register(e);
      }(a, {
        getActive: n.ux,
        register: n.R6,
        unregister: n.gR
      }), i.push(async () => {
        (0, n.gR)(a), await _t(t, {
          reason: "extension_deactivate"
        }), ze(), he = void 0, ue = void 0;
      }), "down" === te.kind && "extension_deactivate" === te.reason || (e.subscriptions.push(v.cursor.onDidChangeGates(i => {
        var s;
        (void 0 === (s = i.changedGates) || s.includes(A)) && kt(e, t), function (e) {
          return void 0 === e || e.includes(T);
        }(i.changedGates) && mt(t);
      })), await mt(t), await kt(e, t));
    }
    const bt = {
      enabled: "Agent store harness enabled by agent_store_sync_client",
      disabled: "Agent store harness disabled by agent_store_sync_client",
      unknown: "Agent store sync gate unknown; leaving the harness as it is"
    };
    function Rt(e, t) {
      le !== t && (le = t, e.appendLine(`[cursor-agent-host] ${bt[t]}`));
    }
    async function kt(e, t, i = "gate_change") {
      if ("starting" === te.kind && void 0 !== re) {
        if (await re, !(0, r.shouldReconcileAfterParkedHarnessStart)({
          coreReady: $e(),
          phase: te
        })) return;
        return kt(e, t, i);
      }
      if ("stopping" === te.kind && void 0 !== de) return await de, kt(e, t, i);
      if ("starting" === te.kind || "stopping" === te.kind) return;
      let n;
      ye++;
      try {
        n = await ht(t);
      } finally {
        ye--;
      }
      const o = le;
      if (Rt(t, n), "disabled" === n && "down" === te.kind && void 0 !== oe && (Ue(), ie += 1), void 0 !== re && (await re, !(0, r.shouldReconcileAfterParkedHarnessStart)({
        coreReady: $e(),
        phase: te,
        gateState: n
      }))) return;
      Se = (0, r.harnessRecoveryConfigFromClient)(await Qe(t));
      switch ((0, r.planHarnessAction)({
        phase: te,
        gateState: n,
        trigger: i,
        now: Date.now(),
        config: Se,
        previousGateState: o
      })) {
        case "start":
          return void (await async function (e, t, i = "gate_change", n) {
            if (void 0 !== re) {
              if (await re, !(0, r.shouldReconcileAfterParkedHarnessStart)({
                coreReady: $e(),
                phase: te
              })) return;
              return kt(e, t, i);
            }
            if ($e() || Ve()) return;
            const o = async function (e, t, i, n) {
              const o = te,
                a = ie;
              "down" === o.kind && "gate_change" !== i && t.appendLine(`[cursor-agent-host] agent store harness probe attempt=${o.attempts + 1} (${i})`);
              const d = "gate_change" === i ? (0, r.harnessRecoveryStartDelayMs)({
                fromPhase: o,
                jitterMs: Se.startJitterMs
              }) : 0;
              if (d > 0) {
                if (await function (e) {
                  return new Promise(t => {
                    ae = t, oe = setTimeout(() => {
                      oe = void 0, ae = void 0, t();
                    }, e);
                  });
                }(d), $e() || Ve()) return;
                if (ie !== a) return void queueMicrotask(() => {
                  void 0 !== he && ("down" !== te.kind || "server_disabled" !== te.reason || _t(t, {
                    reason: "gate_off"
                  }));
                });
                Se = (0, r.harnessRecoveryConfigFromClient)(await Qe(t));
                const e = Date.now(),
                  s = (0, r.settleHarnessTriggerAfterJitter)({
                    trigger: i,
                    phase: te,
                    now: e,
                    config: Se
                  }),
                  l = await ht(t);
                Rt(t, l);
                const c = (0, r.planHarnessAction)({
                  phase: te,
                  gateState: l,
                  trigger: s,
                  now: e,
                  config: Se,
                  previousGateState: n
                });
                if (!(0, r.shouldContinueHarnessStartAfterJitter)({
                  action: c,
                  gateState: l,
                  trigger: s,
                  policy: Se.policy,
                  phase: te,
                  fromPhase: o
                })) return void queueMicrotask(() => {
                  void 0 !== he && ("stand-down" !== c ? kt(he, t, s) : _t(t, {
                    reason: "gate_off"
                  }));
                });
              }
              if (Ve() || ie !== a) return;
              ie += 1;
              const l = ie;
              We(t, {
                kind: "starting"
              }, (0, r.harnessStartTransitionReason)(o)), De = !0, Ne = 0, Fe += 1;
              try {
                const i = Promise.all([Promise.resolve(v.cursor.getAuthId()).catch(() => {}), Promise.resolve(v.cursor.getActiveTeamId()).catch(() => {})]).then(([e, t]) => ({
                    authId: e,
                    teamId: t
                  })),
                  n = (0, s.v5)({
                    urlProtocol: v.env.uriScheme
                  });
                if (await async function ({
                  base: e,
                  tmpDirName: t
                }) {
                  const i = y.join(e, t);
                  await g.promises.mkdir(i, {
                    recursive: !0,
                    mode: 448
                  });
                  try {
                    await g.promises.chmod(i, 448);
                  } catch {}
                }({
                  base: n.base,
                  tmpDirName: n.tmpDirName
                }), Ge(l)) return;
                const a = await async function (e) {
                  return (0, r.createAgentStoreSyncMetrics)({
                    sink: {
                      increment(e, t, i) {
                        v.cursor.metricsIncrement({
                          stat: e,
                          value: t,
                          tags: {
                            ...i
                          }
                        });
                      },
                      distribution(e, t, i) {
                        v.cursor.metricsDistribution({
                          stat: e,
                          value: t,
                          tags: {
                            ...i
                          }
                        });
                      },
                      gauge(e, t, i) {
                        v.cursor.metricsGauge({
                          stat: e,
                          value: t,
                          tags: {
                            ...i
                          }
                        });
                      }
                    },
                    surface: "ide",
                    extraTags: {
                      os: process.platform
                    },
                    pathHashSalt: await _(e),
                    service: await P(),
                    breadcrumbs: {
                      addBreadcrumb(e) {
                        v.tracing.addBreadcrumb({
                          category: e.category,
                          level: e.level,
                          message: e.message,
                          data: e.data
                        });
                      }
                    }
                  });
                }(e);
                if (Ge(l)) return;
                const d = await Qe(t);
                if (Ge(l)) return;
                const c = await i;
                if (Ge(l)) return;
                const h = `${process.pid}-${(0, p.randomUUID)()}`,
                  u = new k(n, h, t, ({
                    mountKey: e,
                    mountKind: i
                  }) => {
                    if (be.delete(e), "principal" !== i) return;
                    const s = Ce.deleteMountKeyByValue(e);
                    t.appendLine(`[cursor-agent-host] principal mount invalidated alias=${s ?? "<unknown>"}`), nt(t);
                  }, a, d, (e, i) => {
                    X === u && _t(t, {
                      reason: `server_disabled:${e}`,
                      retryAfterMs: i?.retryAfterMs
                    });
                  });
                if (Ge(l)) return void u.dispose();
                if (pt = h, Q = n, ce = t, X = u, function () {
                  It();
                  const e = new r.AgentStoreConversationActivityTracker({
                    idleQuiesceMs: () => X?.idleQuiesceMs() ?? 0,
                    setActivity: (e, t) => {
                      X?.setConversationActivity(e, t);
                    },
                    quiesceSelfSessions: () => {
                      X?.quiesceIdleSelfSessions();
                    },
                    schedule: (e, t) => {
                      const i = setTimeout(e, t);
                      return {
                        dispose() {
                          clearTimeout(i);
                        }
                      };
                    }
                  });
                  Y = e, X?.setIdleQuiesceEnabledListener(() => {
                    const t = !1 !== v.window.state?.focused;
                    t && X?.releaseNewSelfSessionHold(), e.noteWindowFocused(t);
                  }), Z = (0, r.setAgentStoreConversationTurnListener)((t, i) => {
                    e.noteTurn(t, i);
                  }), ee = v.window.onDidChangeWindowState(t => {
                    t.focused && X?.releaseNewSelfSessionHold(), e.noteWindowFocused(t.focused);
                  }), !1 === v.window.state?.focused && e.noteWindowFocused(!1);
                }(), t.appendLine(`[cursor-agent-host] Agent store sync ready at ${y.join(n.base, n.tmpDirName)} (source=${n.source}, ephemeral=${n.ephemeralOnLogout}, uriScheme=${v.env.uriScheme})`), (0, r.isNonDefaultAgentStoreSyncClientConfig)(d) && t.appendLine(`[cursor-agent-host] Agent store sync client config (non-default): ${JSON.stringify(d)}`), Ge(l)) return;
                if (ge = c, tt(c), se.push(v.cursor.onDidChangeCursorAuthToken(e => {
                  const i = function (e) {
                    const t = e?.split(".")[1];
                    if (void 0 !== t) try {
                      const e = JSON.parse(Buffer.from(t, "base64url").toString("utf8")),
                        i = "object" == typeof e && null !== e ? e.sub : void 0;
                      return "string" == typeof i && i.length > 0 ? i : void 0;
                    } catch {
                      return;
                    }
                  }(e);
                  void 0 === i && void 0 === ge?.authId || et(t, {
                    authId: i,
                    teamId: ge?.teamId ?? v.cursor.getTeamId()
                  });
                }), v.cursor.onDidChangeActiveTeamId(e => {
                  et(t, {
                    authId: ge?.authId,
                    teamId: e
                  });
                }), v.cursor.onDidChangeGates(e => {
                  var i;
                  (void 0 === (i = e.changedGates) || i.includes(C) || i.includes(x)) && Pe(() => {
                    rt(t);
                  });
                })), Ge(l)) return;
                We(t, {
                  kind: "up"
                }, "down" === o.kind ? (0, r.harnessStartTransitionReason)(o) : "started"), Pe(() => {
                  "up" === te.kind && ie === l && (Ce.refreshGate(), rt(t), async function (e, t) {
                    const i = ve;
                    if (0 === i.length) return void (ie === t && (Me = !0));
                    e.appendLine(`[cursor-agent-host] agent store harness replaying ${i.length} remembered mount(s)`);
                    const s = (0, r.rememberedMountsOldestFirst)(i);
                    let n = !0;
                    for (let e = 0; e < s.length; e++) {
                      const i = s[e];
                      if (void 0 === i) continue;
                      if ("up" !== te.kind || void 0 === X || ie !== t) return;
                      const o = (0, r.rememberedMountReplay)(i);
                      if (void 0 === o) continue;
                      const a = (0, r.harnessRecoveryStartDelayMs)({
                        fromPhase: (0, r.createDownPhase)({
                          reason: "gate_off",
                          since: 0
                        }),
                        jitterMs: Se.startJitterMs
                      });
                      if (a > 0 && (await new Promise(e => setTimeout(e, a))), "up" !== te.kind || void 0 === X || ie !== t) return;
                      const d = "self" === o.kind ? await X.ensureMountedSelfAwaited(o.agentId) : "peer" === o.kind ? await X.ensureMountedPeer({
                        peerAgentId: o.agentId,
                        ...(void 0 !== o.alias ? {
                          alias: o.alias
                        } : {}),
                        ...(!0 === o.isProjectStore ? {
                          isProjectStore: !0
                        } : {})
                      }) : await X.ensureMountedShare({
                        shareId: o.shareId,
                        ...(void 0 !== o.alias ? {
                          alias: o.alias
                        } : {})
                      });
                      if ("mounted" === d.outcome || "already-present" === d.outcome) {
                        if ("up" !== te.kind || void 0 === X || ie !== t) return;
                      } else n = !1;
                    }
                    ie === t && n && (ve = [], Me = !0);
                  }(t, l));
                });
              } catch (e) {
                if (t.appendLine(`[cursor-agent-host] Failed to resolve agent store base: ${String(e)}`), "starting" === te.kind && ie === l) {
                  const e = X;
                  X = void 0, Q = void 0, ce = void 0, He(), void 0 !== e && e.dispose(), We(t, (0, r.startFailedHarnessPhase)({
                    previous: o,
                    now: Date.now(),
                    config: Se
                  }), "start_failed");
                }
              }
            }(e, t, i, n);
            re = o;
            try {
              await o;
            } finally {
              re = void 0;
            }
          }(e, t, i, o));
        case "stand-down":
          return void (await _t(t, {
            reason: "gate_off"
          }));
        case "none":
          return (0, r.shouldPromoteDueNoneToProbe)({
            trigger: i,
            phase: te,
            now: Date.now(),
            config: Se
          }) ? void queueMicrotask(() => {
            Ke(t);
          }) : void qe(t);
      }
    }
    function It() {
      X?.setIdleQuiesceEnabledListener(void 0), ee?.dispose(), ee = void 0, Z?.(), Z = void 0, Y?.dispose(), Y = void 0;
    }
    async function _t(e, t) {
      const i = (0, r.classifyHarnessDownReason)(t.reason),
        s = "extension_deactivate" !== i;
      if (void 0 !== de && (await de), s && (0, r.isHarnessLatchedDown)(te) && void 0 === X && void 0 === Q) {
        const s = (0, r.remintAlreadyDownPhase)({
          phase: te,
          downReason: i,
          now: Date.now(),
          config: Se,
          retryAfterMs: t.retryAfterMs,
          previousDownAttempts: me
        });
        return Ue(), ie += 1, void 0 !== s && (Ue(), ie += 1, We(e, s, t.reason)), void (await K(yt));
      }
      if (void 0 !== de) return;
      const n = async function (e, t, i, s) {
        try {
          ie += 1, We(e, {
            kind: "stopping",
            next: i
          }, t), He(), Te = !1, void 0 !== Ae && (clearTimeout(Ae), Ae = void 0), await xe?.catch(() => {}), await Le, Se = (0, r.harnessRecoveryConfigFromClient)(await Qe(e)), It();
          const n = X;
          "extension_deactivate" === i || "latch" === Se.policy ? (ve = [], Me = !0) : ve = (0, r.snapshotRememberedHarnessMounts)({
            live: n?.listMounts() ?? [],
            pending: ve,
            replayComplete: Me,
            max: Se.rememberedMountsMax
          }), X = void 0, Q = void 0, ce = void 0, Re.clear(), Oe.clear(), function () {
            for (const e of [...ne.keys()]) Ct(e);
          }(), Ce.forgetResolution(), Ce.clearMountKeys();
          for (const [e, t] of be) "principal" === t.kind && be.delete(e);
          if (e.appendLine(`[cursor-agent-host] Agent store harness stood down (${t})`), void 0 !== n) try {
            await n.dispose();
          } catch (t) {
            e.appendLine(`[cursor-agent-host] controller dispose failed: ${String(t)}`);
          }
          We(e, (0, r.createDownPhase)({
            reason: i,
            since: Date.now(),
            attempts: (0, r.nextDownAttempts)({
              reason: i,
              previousDownAttempts: me
            }),
            retryAfterMs: s,
            config: Se
          }), t);
        } finally {
          await K(yt);
        }
      }(e, t.reason, i, t.retryAfterMs);
      de = n;
      try {
        await n;
      } finally {
        de = void 0;
      }
    }
    function Et() {
      return {
        ensureFilesDir: e => q(yt, e),
        requestMount: (e, t) => {
          const i = () => {
            !0 !== X?.hasSelfMount(e) && !0 !== X?.hasNonSelfMount(e) || Ct(e);
          };
          let s;
          "write_detected" === t ? s = X?.requestDeferredSelfMount(e, t) : "resume" === t ? s = X?.openAdmittedLazySelf(e, t) : (X?.recordMountRequested(e, t), X?.ensureMounted(e)), i(), void 0 !== s && s.then(i, i);
        }
      };
    }
    function Ct(e) {
      const t = ne.get(e);
      if (void 0 !== t) {
        ne.delete(e);
        try {
          t.close();
        } catch {}
      }
    }
    function xt(e, t) {
      if (ne.has(e) || !0 === X?.hasSelfMount(e) || !0 === X?.hasNonSelfMount(e)) return;
      const i = function (e, t, i = g.watch) {
        try {
          return i(e, {
            recursive: !0
          }, t);
        } catch {
          try {
            return i(e, t);
          } catch {
            return;
          }
        }
      }(t, () => {
        !function (e, t) {
          je("touch"), $(Et(), e, t);
        }(e, "write_detected");
      });
      void 0 !== i && (ne.set(e, i), i.on("error", () => {
        Ct(e);
      }));
    }
    function At(e, t, i) {
      if (void 0 === X) return Tt(e);
      const s = (0, r.admitLocalAgentStore)({
        agentId: e,
        policy: X.mountPolicy(),
        reason: t,
        indexPopulated: X.localStoreIndexIsPopulated(e),
        resumeRequested: i
      });
      if ("mount" === s.action) {
        "resume" !== s.reason && Ct(e);
        const t = function (e, t) {
          return je("touch"), function (e, t, i) {
            const s = B(e, t);
            if (void 0 !== s) return $(e, t, i), s;
          }(Et(), e, t);
        }(e, s.reason);
        return "resume" === s.reason && void 0 !== t && !0 !== X.hasSelfMount(e) && !0 !== X.hasNonSelfMount(e) && xt(e, t), t;
      }
      const n = Tt(e);
      return void 0 !== n ? (X?.noteDeferredLocalStore(e, t), xt(e, n), n) : void 0;
    }
    function Tt(e) {
      return je("touch"), B(Et(), e);
    }
    function Dt(e = () => !0, t) {
      return {
        listJournalRefs: () => {
          if (!e()) return [];
          const i = "function" == typeof t ? t() : t,
            s = i?.trim();
          return void 0 === s || 0 === s.length ? [] : X?.listConflictJournalRefs(s) ?? [];
        }
      };
    }
    function Ft(e = () => !0, t) {
      return {
        wakeForWrittenPath: i => {
          e() && X?.wakeForWrittenPath({
            writtenPath: i,
            basePaths: t?.()
          });
        },
        wakeExposedMounts: () => {
          e() && X?.wakeAllRunningSessions();
        }
      };
    }
    function Nt(e = () => !0, t) {
      return async i => {
        const s = X;
        if (void 0 === s || !e()) return "not_store_path";
        const n = t?.(),
          r = s.resolveConflictNoticeMountKeyForPath({
            absPath: i,
            basePaths: n
          });
        if (void 0 === r) return "not_store_path";
        const o = await s.forceSyncPathForConflictNotices({
          mountKey: r,
          absPath: i,
          basePaths: n
        });
        return "synced-path" === o ? "synced_path" : o;
      };
    }
    function Lt() {
      return () => X?.writeBarrierTimeoutMs() ?? r.AGENT_STORE_SYNC_CLIENT_CONFIG_DEFAULTS.writeBarrierTimeoutMs;
    }
    function Ot() {
      return e => {
        X?.recordWriteBarrier(e);
      };
    }
    function Bt(e = () => !0, t) {
      return {
        listMounts: t => e() ? X?.listConflictNoticeMounts(t) ?? [] : [],
        resolveMountKeyForPath: e => X?.resolveConflictNoticeMountKeyForPath({
          absPath: e,
          basePaths: t?.()
        }),
        resolveWrittenPathAbs: e => X?.resolveConflictNoticeWrittenPath({
          absPath: e,
          basePaths: t?.()
        }),
        isMountDirty: e => X?.isConflictNoticeMountDirty(e) ?? !1,
        forceSyncMount: async e => (await X?.forceSyncForConflictNotices(e)) ?? "absent",
        forceSyncMountPath: async ({
          mountKey: e,
          absPath: i,
          timeoutMs: s
        }) => (await X?.forceSyncPathForConflictNotices({
          mountKey: e,
          absPath: i,
          basePaths: t?.(),
          timeoutMs: s
        })) ?? "absent"
      };
    }
    function $t(e) {
      const t = new Map();
      return i => {
        if (!Q) return {};
        const n = i.get(f.zN),
          r = (0, E.L)(i, n?.conversationId),
          o = r ?? e.sessionId;
        try {
          (0, s._b)(o);
        } catch {
          return {};
        }
        let a = t.get(o);
        if (void 0 === a || !gt.has(o)) {
          t.delete(o);
          const e = void 0 !== X;
          if (a = At(o, "env_provider", !0 === n?.resumeAgentStore), void 0 === a) return {};
          e && t.set(o, a);
        }
        const d = {
            [h.jO]: a
          },
          l = void 0 !== r && Oe.has(r);
        return (be.size > 0 || l) && void 0 !== ce && (d[h.eX] = function (e, t) {
          const i = Object.create(null),
            n = void 0 !== t ? Oe.get(t) : void 0;
          if (void 0 !== n) for (const t of n.values()) {
            try {
              (0, s.rs)(t.filesDir);
            } catch (i) {
              e.appendLine(`[cursor-agent-host] omitting inherited mount alias ${t.alias} from env: ${S(i)}`);
              continue;
            }
            i[t.alias] = {
              path: t.filesDir,
              readOnly: t.readOnly
            };
          }
          for (const [t, n] of be) if (void 0 === i[n.alias]) {
            try {
              (0, s.rs)(n.filesDir);
            } catch (i) {
              e.appendLine(`[cursor-agent-host] omitting mount alias ${n.alias} (${t}) from env: ${S(i)}`);
              continue;
            }
            i[n.alias] = {
              path: n.filesDir,
              readOnly: "share" === n.kind
            };
          }
          return JSON.stringify(i);
        }(ce, r)), d;
      };
    }