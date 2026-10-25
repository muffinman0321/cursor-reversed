async function es(e, u, h, f) {
      jr = e, Gr = u, void 0 !== f?.whenProviderRegistered && (en = f.whenProviderRegistered), Hr = e.globalState, e.subscriptions.push(H.commands.registerCommand(t, e => void 0 === e ? Promise.resolve({
        mounted: !1,
        reason: "invalid-mount"
      }) : Wn(u, e)), H.commands.registerCommand(r, e => function (e) {
        if (void 0 === Cr) return [];
        const t = new Set([...rn.values()].map(e => e.alias)),
          r = [],
          n = new Set();
        for (const s of e?.storeIds ?? []) {
          const e = s.trim();
          if (!(0, lt.Y6)(e) && !(0, lt.v8)(e) || n.has(e)) continue;
          n.add(e);
          const o = rn.get(e),
            i = o?.alias ?? Gn((0, pt.defaultAgentStoreMountAlias)("peer", e), t),
            a = o?.filesDir ?? (0, lt.f$)((0, lt.WX)(Cr, e));
          r.push({
            kind: "mine",
            storeId: e,
            alias: i,
            filesDir: a
          });
        }
        const s = new Set();
        for (const n of e?.shareIds ?? []) {
          const e = n.trim();
          if (!(0, lt.A8)(e) || s.has(e)) continue;
          s.add(e);
          const o = rn.get(e),
            i = o?.alias ?? Gn((0, pt.defaultAgentStoreMountAlias)("share", e), t),
            a = o?.filesDir ?? (0, lt.f$)((0, lt.WX)(Cr, e));
          r.push({
            kind: "shared",
            shareId: e,
            alias: i,
            filesDir: a
          });
        }
        return r;
      }(e)), H.commands.registerCommand(a, () => ln.get()), H.commands.registerCommand(c, () => ln.targetDirs()), H.commands.registerCommand(l, () => ln.refreshGate()), H.commands.registerCommand(n, async e => {
        En("touch");
        const t = await Yn(e);
        if ("peer" === e?.mount) {
          const r = t?.scopes.find(e => "agent" === e.scope)?.path;
          void 0 === r ? nn.delete(e.agentId) : nn.set(e.agentId, r);
        }
        return t;
      }), H.commands.registerCommand(s, e => Qn(e)), H.commands.registerCommand(o, e => Xn(e)), H.commands.registerCommand(i, e => void 0 === e || 0 === e.conversationId.trim().length ? {
        stores: []
      } : function (e, t) {
        if (!Cr) return {
          stores: []
        };
        const r = e.trim();
        try {
          (0, lt._b)(r);
        } catch {
          return {
            stores: []
          };
        }
        const n = (e, t) => {
          try {
            return (0, lt.rs)(e), !0;
          } catch (e) {
            return $r?.appendLine(`[cursor-agent-exec] omitting ${t} from prompt inventory: ${Yt(e)}`), !1;
          }
        };
        let s = us(r, "prompt_inventory", !0 === t?.resume);
        void 0 === s || n(s, `self mount ${r}`) || (s = void 0);
        const o = dr(yn.get(r)?.values() ?? [], e => n(e.filesDir, `inherited mount alias ${e.alias}`));
        return {
          stores: pr({
            conversationId: r,
            selfFilesDir: s,
            registry: dr(rn.values(), e => n(e.filesDir, `mount alias ${e.alias}`)),
            inherited: o
          })
        };
      }(e.conversationId, {
        resume: !0 === e.resume
      })), H.commands.registerCommand(d, e => $n(u, e)), H.commands.registerCommand(p, e => jn(u, e)), H.commands.registerCommand(m, e => async function (e, t) {
        if (!(await Ln(e)) || !vn()) return;
        const r = new Set();
        for (const n of t.agentIds) {
          const t = n.trim();
          if (0 === t.length || r.has(t) || !(0, lt.v8)(t)) continue;
          r.add(t);
          const s = await Pr?.forceSyncMountedIfPresent(t);
          if ("synced" !== s?.kind) "mounted-no-summary" !== s?.kind ? e.appendLine(`[cursor-agent-exec] subagent-pre-cloud-sync skipped unmounted store ${t}`) : e.appendLine(`[cursor-agent-exec] subagent-pre-cloud-sync mounted failed without summary for ${t}`);else {
            const {
              summary: t
            } = s;
            e.appendLine(`[cursor-agent-exec] subagent-pre-cloud-sync mounted done: pushed=${t.filesPushed} pulled=${t.filesPulled} skipped=${t.filesSkipped} refusals=${t.refusals} errors=${t.errors.length} (${t.durationMs}ms)`);
            for (const r of t.errors) e.appendLine(`[cursor-agent-exec]   error ${r.code} on ${r.relPath ?? "<unknown>"}: ${Yt(r.message)}`);
          }
        }
      }(u, e)));
      const g = {
        applySubagentStoreMounts: async e => {
          try {
            await $n(u, {
              parentConversationId: e.parentStoreId,
              childConversationId: e.childStoreId
            });
          } catch (e) {
            u.appendLine(`[cursor-agent-exec] local subagent store mount apply failed: ${Yt(e)}`);
          }
        },
        clearSubagentStoreMounts: async e => {
          try {
            jn(u, {
              childConversationId: e.childStoreId
            });
          } catch (e) {
            u.appendLine(`[cursor-agent-exec] local subagent store mount clear failed: ${Yt(e)}`);
          }
        }
      };
      var y;
      y = g, dt().add(y), h.push(async () => {
        !function (e) {
          dt().delete(e);
        }(g), await is(u, {
          reason: "extension_deactivate"
        }), Sn(), jr = void 0, Gr = void 0;
      }), "down" === Jr.kind && "extension_deactivate" === Jr.reason || (e.subscriptions.push(H.cursor.onDidChangeGates(t => {
        var r;
        (void 0 === (r = t.changedGates) || r.includes(ir)) && ss(e, u), function (e) {
          return void 0 === e || e.includes(ar);
        }(t.changedGates) && ts(u);
      })), await ts(u), await ss(e, u));
    }
    async function ts(e) {
      try {
        Vr = await H.cursor.checkFeatureGate(ar);
      } catch (t) {
        Vr = !1, e.appendLine(`[cursor-agent-exec] Agent store citation index tier gate check failed, defaulting to disabled: ${String(t)}`);
      }
    }
    const rs = {
      enabled: "Agent store harness enabled by agent_store_sync_client",
      disabled: "Agent store harness disabled by agent_store_sync_client",
      unknown: "Agent store sync gate unknown; leaving the harness as it is"
    };
    function ns(e, t) {
      Lr !== t && (Lr = t, e.appendLine(`[cursor-agent-exec] ${rs[t]}`));
    }
    async function ss(e, t, r = "gate_change") {
      if ("starting" === Jr.kind && void 0 !== qr) {
        if (await qr, !(0, pt.shouldReconcileAfterParkedHarnessStart)({
          coreReady: vn(),
          phase: Jr
        })) return;
        return ss(e, t, r);
      }
      if ("stopping" === Jr.kind && void 0 !== Ur) return await Ur, ss(e, t, r);
      if ("starting" === Jr.kind || "stopping" === Jr.kind) return;
      let n;
      Yr++;
      try {
        n = await zn(t);
      } finally {
        Yr--;
      }
      const s = Lr;
      if (ns(t, n), "disabled" === n && "down" === Jr.kind && void 0 !== Nr && (_n(), Or += 1), void 0 !== qr && (await qr, !(0, pt.shouldReconcileAfterParkedHarnessStart)({
        coreReady: vn(),
        phase: Jr,
        gateState: n
      }))) return;
      Zr = (0, pt.harnessRecoveryConfigFromClient)(await An(t));
      switch ((0, pt.planHarnessAction)({
        phase: Jr,
        gateState: n,
        trigger: r,
        now: Date.now(),
        config: Zr,
        previousGateState: s
      })) {
        case "start":
          return void (await async function (e, t, r = "gate_change", n) {
            if (void 0 !== qr) {
              if (await qr, !(0, pt.shouldReconcileAfterParkedHarnessStart)({
                coreReady: vn(),
                phase: Jr
              })) return;
              return ss(e, t, r);
            }
            if (vn() || Cn()) return;
            const s = async function (e, t, r, n) {
              const s = Jr,
                o = Or;
              "down" === s.kind && "gate_change" !== r && t.appendLine(`[cursor-agent-exec] agent store harness probe attempt=${s.attempts + 1} (${r})`);
              const i = "gate_change" === r ? (0, pt.harnessRecoveryStartDelayMs)({
                fromPhase: s,
                jitterMs: Zr.startJitterMs
              }) : 0;
              if (i > 0) {
                if (await function (e) {
                  return new Promise(t => {
                    Fr = t, Nr = setTimeout(() => {
                      Nr = void 0, Fr = void 0, t();
                    }, e);
                  });
                }(i), vn() || Cn()) return;
                if (Or !== o) return void queueMicrotask(() => {
                  void 0 !== jr && ("down" !== Jr.kind || "server_disabled" !== Jr.reason || is(t, {
                    reason: "gate_off"
                  }));
                });
                Zr = (0, pt.harnessRecoveryConfigFromClient)(await An(t));
                const e = Date.now(),
                  a = (0, pt.settleHarnessTriggerAfterJitter)({
                    trigger: r,
                    phase: Jr,
                    now: e,
                    config: Zr
                  }),
                  c = await zn(t);
                ns(t, c);
                const l = (0, pt.planHarnessAction)({
                  phase: Jr,
                  gateState: c,
                  trigger: a,
                  now: e,
                  config: Zr,
                  previousGateState: n
                });
                if (!(0, pt.shouldContinueHarnessStartAfterJitter)({
                  action: l,
                  gateState: c,
                  trigger: a,
                  policy: Zr.policy,
                  phase: Jr,
                  fromPhase: s
                })) return void queueMicrotask(() => {
                  void 0 !== jr && ("stand-down" !== l ? ss(jr, t, a) : is(t, {
                    reason: "gate_off"
                  }));
                });
              }
              if (Cn() || Or !== o) return;
              Or += 1;
              const a = Or;
              bn(t, {
                kind: "starting"
              }, (0, pt.harnessStartTransitionReason)(s)), mn = !0, fn = 0, hn += 1;
              try {
                const r = Promise.all([Promise.resolve(H.cursor.getAuthId()).catch(() => {}), Promise.resolve(H.cursor.getActiveTeamId()).catch(() => {})]).then(([e, t]) => ({
                    authId: e,
                    teamId: t
                  })),
                  n = (0, lt.v5)({
                    urlProtocol: H.env.uriScheme
                  });
                if (await async function ({
                  base: e,
                  tmpDirName: t
                }) {
                  const r = v.join(e, t);
                  await Kt.promises.mkdir(r, {
                    recursive: !0,
                    mode: 448
                  });
                  try {
                    await Kt.promises.chmod(r, 448);
                  } catch {}
                }({
                  base: n.base,
                  tmpDirName: n.tmpDirName
                }), Tn(a)) return;
                const o = await async function (e) {
                  return (0, pt.createAgentStoreSyncMetrics)({
                    sink: {
                      increment(e, t, r) {
                        H.cursor.metricsIncrement({
                          stat: e,
                          value: t,
                          tags: {
                            ...r
                          }
                        });
                      },
                      distribution(e, t, r) {
                        H.cursor.metricsDistribution({
                          stat: e,
                          value: t,
                          tags: {
                            ...r
                          }
                        });
                      },
                      gauge(e, t, r) {
                        H.cursor.metricsGauge({
                          stat: e,
                          value: t,
                          tags: {
                            ...r
                          }
                        });
                      }
                    },
                    surface: "ide",
                    extraTags: {
                      os: process.platform
                    },
                    pathHashSalt: await nr(e),
                    service: await Xt(),
                    breadcrumbs: {
                      addBreadcrumb(e) {
                        H.tracing.addBreadcrumb({
                          category: e.category,
                          level: e.level,
                          message: e.message,
                          data: e.data
                        });
                      }
                    }
                  });
                }(e);
                if (Tn(a)) return;
                const i = await An(t);
                if (Tn(a)) return;
                const c = await r;
                if (Tn(a)) return;
                const l = `${process.pid}-${(0, Ht.randomUUID)()}`,
                  u = new tr(n, l, t, ({
                    mountKey: e,
                    mountKind: r
                  }) => {
                    if (rn.delete(e), "principal" !== r) return;
                    const n = ln.deleteMountKeyByValue(e);
                    t.appendLine(`[cursor-agent-exec] principal mount invalidated alias=${n ?? "<unknown>"}`), Nn(t);
                  }, o, i, (e, r) => {
                    Pr === u && is(t, {
                      reason: `server_disabled:${e}`,
                      retryAfterMs: r?.retryAfterMs
                    });
                  });
                if (Tn(a)) return void u.dispose();
                if (Hn = l, Cr = n, $r = t, Pr = u, function () {
                  os();
                  const e = new pt.AgentStoreConversationActivityTracker({
                    idleQuiesceMs: () => Pr?.idleQuiesceMs() ?? 0,
                    setActivity: (e, t) => {
                      Pr?.setConversationActivity(e, t);
                    },
                    quiesceSelfSessions: () => {
                      Pr?.quiesceIdleSelfSessions();
                    },
                    schedule: (e, t) => {
                      const r = setTimeout(e, t);
                      return {
                        dispose() {
                          clearTimeout(r);
                        }
                      };
                    }
                  });
                  Ar = e, Pr?.setIdleQuiesceEnabledListener(() => {
                    const t = !1 !== H.window.state?.focused;
                    t && Pr?.releaseNewSelfSessionHold(), e.noteWindowFocused(t);
                  }), Rr = (0, pt.setAgentStoreConversationTurnListener)((t, r) => {
                    e.noteTurn(t, r);
                  }), Mr = H.window.onDidChangeWindowState(t => {
                    t.focused && Pr?.releaseNewSelfSessionHold(), e.noteWindowFocused(t.focused);
                  }), !1 === H.window.state?.focused && e.noteWindowFocused(!1);
                }(), t.appendLine(`[cursor-agent-exec] Agent store sync ready at ${v.join(n.base, n.tmpDirName)} (source=${n.source}, ephemeral=${n.ephemeralOnLogout}, uriScheme=${H.env.uriScheme})`), (0, pt.isNonDefaultAgentStoreSyncClientConfig)(i) && t.appendLine(`[cursor-agent-exec] Agent store sync client config (non-default): ${JSON.stringify(i)}`), Tn(a)) return;
                if (Kr = c, Bn(c), Br.push(H.cursor.onDidChangeCursorAuthToken(e => {
                  const r = function (e) {
                    const t = e?.split(".")[1];
                    if (void 0 !== t) try {
                      const e = JSON.parse(Buffer.from(t, "base64url").toString("utf8")),
                        r = "object" == typeof e && null !== e ? e.sub : void 0;
                      return "string" == typeof r && r.length > 0 ? r : void 0;
                    } catch {
                      return;
                    }
                  }(e);
                  void 0 === r && void 0 === Kr?.authId || On(t, {
                    authId: r,
                    teamId: Kr?.teamId ?? H.cursor.getTeamId()
                  });
                }), H.cursor.onDidChangeActiveTeamId(e => {
                  On(t, {
                    authId: Kr?.authId,
                    teamId: e
                  });
                }), H.cursor.onDidChangeGates(e => {
                  var r;
                  (void 0 === (r = e.changedGates) || r.includes(sr) || r.includes(or)) && tn(() => {
                    Fn(t);
                  });
                })), Tn(a)) return;
                bn(t, {
                  kind: "up"
                }, "down" === s.kind ? (0, pt.harnessStartTransitionReason)(s) : "started"), tn(() => {
                  "up" === Jr.kind && Or === a && (ln.refreshGate(), Fn(t), async function (e, t) {
                    const r = Qr;
                    if (0 === r.length) return void (Or === t && (Xr = !0));
                    e.appendLine(`[cursor-agent-exec] agent store harness replaying ${r.length} remembered mount(s)`);
                    const n = (0, pt.rememberedMountsOldestFirst)(r);
                    let s = !0;
                    for (let e = 0; e < n.length; e++) {
                      const r = n[e];
                      if (void 0 === r) continue;
                      if ("up" !== Jr.kind || void 0 === Pr || Or !== t) return;
                      const o = (0, pt.rememberedMountReplay)(r);
                      if (void 0 === o) continue;
                      const i = (0, pt.harnessRecoveryStartDelayMs)({
                        fromPhase: (0, pt.createDownPhase)({
                          reason: "gate_off",
                          since: 0
                        }),
                        jitterMs: Zr.startJitterMs
                      });
                      if (i > 0 && (await new Promise(e => setTimeout(e, i))), "up" !== Jr.kind || void 0 === Pr || Or !== t) return;
                      const a = "self" === o.kind ? await Pr.ensureMountedSelfAwaited(o.agentId) : "peer" === o.kind ? await Pr.ensureMountedPeer({
                        peerAgentId: o.agentId,
                        ...(void 0 !== o.alias ? {
                          alias: o.alias
                        } : {}),
                        ...(!0 === o.isProjectStore ? {
                          isProjectStore: !0
                        } : {})
                      }) : await Pr.ensureMountedShare({
                        shareId: o.shareId,
                        ...(void 0 !== o.alias ? {
                          alias: o.alias
                        } : {})
                      });
                      if ("mounted" === a.outcome || "already-present" === a.outcome) {
                        if ("up" !== Jr.kind || void 0 === Pr || Or !== t) return;
                      } else s = !1;
                    }
                    Or === t && s && (Qr = [], Xr = !0);
                  }(t, a));
                });
              } catch (e) {
                if (t.appendLine(`[cursor-agent-exec] Failed to resolve agent store base: ${String(e)}`), "starting" === Jr.kind && Or === a) {
                  const e = Pr;
                  Pr = void 0, Cr = void 0, $r = void 0, In(), void 0 !== e && e.dispose(), bn(t, (0, pt.startFailedHarnessPhase)({
                    previous: s,
                    now: Date.now(),
                    config: Zr
                  }), "start_failed");
                }
              }
            }(e, t, r, n);
            qr = s;
            try {
              await s;
            } finally {
              qr = void 0;
            }
          }(e, t, r, s));
        case "stand-down":
          return void (await is(t, {
            reason: "gate_off"
          }));
        case "none":
          return (0, pt.shouldPromoteDueNoneToProbe)({
            trigger: r,
            phase: Jr,
            now: Date.now(),
            config: Zr
          }) ? void queueMicrotask(() => {
            xn(t);
          }) : void kn(t);
      }
    }
    function os() {
      Pr?.setIdleQuiesceEnabledListener(void 0), Mr?.dispose(), Mr = void 0, Rr?.(), Rr = void 0, Ar?.dispose(), Ar = void 0;
    }
    async function is(e, t) {
      const r = (0, pt.classifyHarnessDownReason)(t.reason),
        n = "extension_deactivate" !== r;
      if (void 0 !== Ur && (await Ur), n && (0, pt.isHarnessLatchedDown)(Jr) && void 0 === Pr && void 0 === Cr) {
        const n = (0, pt.remintAlreadyDownPhase)({
          phase: Jr,
          downReason: r,
          now: Date.now(),
          config: Zr,
          retryAfterMs: t.retryAfterMs,
          previousDownAttempts: zr
        });
        return _n(), Or += 1, void 0 !== n && (_n(), Or += 1, bn(e, n, t.reason)), void (await vr(Vn));
      }
      if (void 0 !== Ur) return;
      const s = async function (e, t, r, n) {
        try {
          Or += 1, bn(e, {
            kind: "stopping",
            next: r
          }, t), In(), pn = !1, void 0 !== dn && (clearTimeout(dn), dn = void 0), await un?.catch(() => {}), await gn, Zr = (0, pt.harnessRecoveryConfigFromClient)(await An(e)), os();
          const s = Pr;
          "extension_deactivate" === r || "latch" === Zr.policy ? (Qr = [], Xr = !0) : Qr = (0, pt.snapshotRememberedHarnessMounts)({
            live: s?.listMounts() ?? [],
            pending: Qr,
            replayComplete: Xr,
            max: Zr.rememberedMountsMax
          }), Pr = void 0, Cr = void 0, $r = void 0, nn.clear(), yn.clear(), function () {
            for (const e of [...Dr.keys()]) cs(e);
          }(), ln.forgetResolution(), ln.clearMountKeys();
          for (const [e, t] of rn) "principal" === t.kind && rn.delete(e);
          if (e.appendLine(`[cursor-agent-exec] Agent store harness stood down (${t})`), void 0 !== s) try {
            await s.dispose();
          } catch (t) {
            e.appendLine(`[cursor-agent-exec] controller dispose failed: ${String(t)}`);
          }
          bn(e, (0, pt.createDownPhase)({
            reason: r,
            since: Date.now(),
            attempts: (0, pt.nextDownAttempts)({
              reason: r,
              previousDownAttempts: zr
            }),
            retryAfterMs: n,
            config: Zr
          }), t);
        } finally {
          await vr(Vn);
        }
      }(e, t.reason, r, t.retryAfterMs);
      Ur = s;
      try {
        await s;
      } finally {
        Ur = void 0;
      }
    }
    function as() {
      return {
        ensureFilesDir: e => wr(Vn, e),
        requestMount: (e, t) => {
          const r = () => {
            !0 !== Pr?.hasSelfMount(e) && !0 !== Pr?.hasNonSelfMount(e) || cs(e);
          };
          let n;
          "write_detected" === t ? n = Pr?.requestDeferredSelfMount(e, t) : "resume" === t ? n = Pr?.openAdmittedLazySelf(e, t) : (Pr?.recordMountRequested(e, t), Pr?.ensureMounted(e)), r(), void 0 !== n && n.then(r, r);
        }
      };
    }
    function cs(e) {
      const t = Dr.get(e);
      if (void 0 !== t) {
        Dr.delete(e);
        try {
          t.close();
        } catch {}
      }
    }
    function ls(e, t) {
      if (Dr.has(e) || !0 === Pr?.hasSelfMount(e) || !0 === Pr?.hasNonSelfMount(e)) return;
      const r = function (e, t, r = Kt.watch) {
        try {
          return r(e, {
            recursive: !0
          }, t);
        } catch {
          try {
            return r(e, t);
          } catch {
            return;
          }
        }
      }(t, () => {
        !function (e, t) {
          En("touch"), hr(as(), e, t);
        }(e, "write_detected");
      });
      void 0 !== r && (Dr.set(e, r), r.on("error", () => {
        cs(e);
      }));
    }
    function us(e, t, r) {
      if (void 0 === Pr) return ds(e);
      const n = (0, pt.admitLocalAgentStore)({
        agentId: e,
        policy: Pr.mountPolicy(),
        reason: t,
        indexPopulated: Pr.localStoreIndexIsPopulated(e),
        resumeRequested: r
      });
      if ("mount" === n.action) {
        "resume" !== n.reason && cs(e);
        const t = function (e, t) {
          return En("touch"), function (e, t, r) {
            const n = mr(e, t);
            if (void 0 !== n) return hr(e, t, r), n;
          }(as(), e, t);
        }(e, n.reason);
        return "resume" === n.reason && void 0 !== t && !0 !== Pr.hasSelfMount(e) && !0 !== Pr.hasNonSelfMount(e) && ls(e, t), t;
      }
      const s = ds(e);
      return void 0 !== s ? (Pr?.noteDeferredLocalStore(e, t), ls(e, s), s) : void 0;
    }
    function ds(e) {
      return En("touch"), mr(as(), e);
    }
    function ps(e = () => !0, t) {
      return {
        listJournalRefs: () => {
          if (!e()) return [];
          const r = "function" == typeof t ? t() : t,
            n = r?.trim();
          return void 0 === n || 0 === n.length ? [] : Pr?.listConflictJournalRefs(n) ?? [];
        }
      };
    }
    function ms(e = () => !0, t) {
      return async r => {
        const n = Pr;
        if (void 0 === n || !e()) return "not_store_path";
        const s = t?.(),
          o = n.resolveConflictNoticeMountKeyForPath({
            absPath: r,
            basePaths: s
          });
        if (void 0 === o) return "not_store_path";
        const i = await n.forceSyncPathForConflictNotices({
          mountKey: o,
          absPath: r,
          basePaths: s
        });
        return "synced-path" === i ? "synced_path" : i;
      };
    }
    function hs() {
      return () => Pr?.writeBarrierTimeoutMs() ?? pt.AGENT_STORE_SYNC_CLIENT_CONFIG_DEFAULTS.writeBarrierTimeoutMs;
    }
    function fs() {
      return e => {
        Pr?.recordWriteBarrier(e);
      };
    }
    function gs(e = () => !0, t) {
      return {
        listMounts: t => e() ? Pr?.listConflictNoticeMounts(t) ?? [] : [],
        resolveMountKeyForPath: e => Pr?.resolveConflictNoticeMountKeyForPath({
          absPath: e,
          basePaths: t?.()
        }),
        resolveWrittenPathAbs: e => Pr?.resolveConflictNoticeWrittenPath({
          absPath: e,
          basePaths: t?.()
        }),
        isMountDirty: e => Pr?.isConflictNoticeMountDirty(e) ?? !1,
        forceSyncMount: async e => (await Pr?.forceSyncForConflictNotices(e)) ?? "absent",
        forceSyncMountPath: async ({
          mountKey: e,
          absPath: r,
          timeoutMs: n
        }) => (await Pr?.forceSyncPathForConflictNotices({
          mountKey: e,
          absPath: r,
          basePaths: t?.(),
          timeoutMs: n
        })) ?? "absent"
      };
    }
    function ys(e) {
      const t = new Map();
      return r => {
        if (!Cr) return {};
        const n = r.get(te),
          s = n?.conversationId,
          o = s ?? e.sessionId;
        try {
          (0, lt._b)(o);
        } catch {
          return {};
        }
        let i = t.get(o);
        if (void 0 === i || !Kn.has(o)) {
          t.delete(o);
          const e = void 0 !== Pr;
          if (i = us(o, "env_provider", !0 === n?.resumeAgentStore), void 0 === i) return {};
          e && t.set(o, i);
        }
        const a = {
            [wt.jO]: i
          },
          c = yn.has(o);
        return (rn.size > 0 || c) && void 0 !== $r && (a[wt.eX] = function (e, t) {
          const r = Object.create(null),
            n = void 0 !== t ? yn.get(t) : void 0;
          if (void 0 !== n) for (const t of n.values()) {
            try {
              (0, lt.rs)(t.filesDir);
            } catch (r) {
              e.appendLine(`[cursor-agent-exec] omitting inherited mount alias ${t.alias} from env: ${Yt(r)}`);
              continue;
            }
            r[t.alias] = {
              path: t.filesDir,
              readOnly: t.readOnly
            };
          }
          for (const [t, n] of rn) if (void 0 === r[n.alias]) {
            try {
              (0, lt.rs)(n.filesDir);
            } catch (r) {
              e.appendLine(`[cursor-agent-exec] omitting mount alias ${n.alias} (${t}) from env: ${Yt(r)}`);
              continue;
            }
            r[n.alias] = {
              path: n.filesDir,
              readOnly: "share" === n.kind
            };
          }
          return JSON.stringify(r);
        }($r, o)), a;
      };
    }
    var ws = __webpack_require__(65716);
    class vs extends Error {
      constructor(e, t) {
        super(`Refusing to move "${e}": it is not a skill folder under "${t}"`), this.skillDir = e, this.expectedRoot = t, this.name = "StoreSkillGuardViolationError";
      }
    }
    function _s(e) {
      const t = e?.code;
      return "string" == typeof t ? t : e instanceof Error ? e.name : "unknown";
    }
    function bs(e, t) {
      if (!(0, v.isAbsolute)(t) || !(0, v.isAbsolute)(e)) return;
      const r = (0, v.relative)((0, v.resolve)(t), (0, v.resolve)(e));
      return "" === r || (0, v.isAbsolute)(r) || ".." === r.split(v.sep)[0] ? void 0 : function (e) {
        return e.replace(/\\/g, "/");
      }(r);
    }
    function Ss(e) {
      return (0, v.join)(e, ".cursor", "skills");
    }
    async function ks(e) {
      try {
        return await (0, W.stat)(e), !0;
      } catch {
        return !1;
      }
    }
    async function xs(e) {
      const t = [];
      let r;
      try {
        r = await (0, W.readdir)(e, {
          withFileTypes: !0
        });
      } catch {
        return t;
      }
      for (const n of r) {
        const r = (0, v.join)(e, n.name);
        n.isDirectory() ? t.push(...(await xs(r))) : n.isFile() && t.push(r);
      }
      return t;
    }
    async function Es(e) {
      let t = 0;
      for (const r of await xs(e)) try {
        t = Math.max(t, (await (0, W.stat)(r)).mtimeMs);
      } catch {}
      return t;
    }
    function Is(e) {
      return {
        confirmed: !1,
        deleted: !1,
        reason: e
      };
    }
    async function Ts(e, t, r) {
      if (!(await ks(r.sourceSkillFilePath))) return {
        confirmed: !1,
        reason: t.sourceMissingReason
      };
      await e.saveDirtyDocumentsUnder(t.sourceDir);
      const n = void 0 === r.clearExistingDestination ? void 0 : {
        clear: r.clearExistingDestination,
        stagingDir: (s = t.destinationDir, (0, v.join)((0, v.dirname)(s), `.${(0, v.basename)(s)}.copy-${(0, Ht.randomUUID)().slice(0, 8)}`))
      };
      var s;
      const o = void 0 !== n;
      if (void 0 === n && (await async function (e) {
        try {
          return await (0, W.lstat)(e), !0;
        } catch {
          return !1;
        }
      }(t.destinationDir))) return {
        confirmed: !1,
        reason: "destination-exists"
      };
      const i = n?.stagingDir ?? t.destinationDir;
      try {
        await (0, W.mkdir)((0, v.dirname)(i), {
          recursive: !0
        }), await (0, W.cp)(t.sourceDir, i, {
          recursive: !0,
          dereference: !0,
          force: !1,
          errorOnExist: !0
        });
      } catch (r) {
        return function (e) {
          const t = e?.code;
          return "ERR_FS_CP_EEXIST" === t || "ERR_FS_CP_DIR_TO_NON_DIR" === t;
        }(r) ? {
          confirmed: !1,
          reason: "destination-exists"
        } : (e.logWarning(`${t.label}: copy failed`, {
          code: _s(r)
        }), await Rs({
          deps: e,
          copyTarget: i,
          label: t.label
        }), {
          confirmed: !1,
          reason: "copy-failed"
        });
      }
      if (!(await ks((0, v.join)(i, "SKILL.md")))) return await Rs({
        deps: e,
        copyTarget: i,
        label: t.label
      }), {
        confirmed: !1,
        reason: "destination-missing"
      };
      if (void 0 !== n) {
        const r = await n.clear();
        if (void 0 !== r) return await Rs({
          deps: e,
          copyTarget: n.stagingDir,
          label: t.label
        }), {
          confirmed: !1,
          reason: r
        };
        try {
          await (0, W.rename)(n.stagingDir, t.destinationDir);
        } catch (r) {
          return e.logWarning(`${t.label}: could not move the staged copy in`, {
            code: _s(r)
          }), {
            confirmed: !1,
            reason: "copy-failed"
          };
        }
      }
      const a = await xs(t.destinationDir);
      if (0 === a.length) return await Rs({
        deps: e,
        copyTarget: t.destinationDir,
        label: t.label
      }), {
        confirmed: !1,
        reason: "destination-missing"
      };
      let c;
      try {
        c = await t.confirmDurable(a);
      } catch (r) {
        e.logWarning(`${t.label}: durability check failed`, {
          code: _s(r)
        }), c = "not-synced";
      }
      if (void 0 !== c) return e.logWarning(`${t.label}: destination not durable, keeping source`, {
        code: c
      }), o || (await Rs({
        deps: e,
        copyTarget: t.destinationDir,
        label: t.label
      })), {
        confirmed: !1,
        reason: c
      };
      for (const r of a) if (!(await ks(r))) return e.logWarning(`${t.label}: destination vanished during the round`, {
        code: "destination-missing"
      }), {
        confirmed: !1,
        reason: "destination-missing"
      };
      return {
        confirmed: !0,
        copiedFiles: a
      };
    }
    async function Cs(e, t, r) {
      if (!(await ks(r))) return {
        confirmed: !0,
        deleted: !1,
        reason: t.sourceMissingReason
      };
      try {
        await e.deleteDirectoryToTrash(t.sourceDir);
      } catch (r) {
        return e.logWarning(`${t.label}: confirmed but failed to trash the source`, {
          code: _s(r)
        }), {
          confirmed: !0,
          deleted: !1,
          reason: "delete-failed"
        };
      }
      return {
        confirmed: !0,
        deleted: !0,
        filesMove: {
          previousDir: t.sourceDir,
          nextDir: t.destinationDir
        }
      };
    }
    async function Ps(e, t, r) {
      if (!(await ks(r.skillFilePath))) return Is(t.sourceMissingReason);
      const n = await ks(t.destinationDir);
      if (n && !0 !== r.overwriteAlreadyApproved) {
        const r = await async function (e) {
          const [t, r] = await Promise.all([Es(e.destinationDir), Es(e.sourceDir)]);
          return {
            relativePath: e.relativePath,
            destinationModifiedMs: t,
            sourceModifiedMs: r,
            newerCopy: t === r ? "same" : t > r ? "destination" : "source"
          };
        }({
          relativePath: t.relativePath,
          destinationDir: t.destinationDir,
          sourceDir: t.sourceDir
        });
        if (!(await e.confirmStoreOverwrite(r))) return Is("destination-declined");
      }
      const s = await Ts(e, t, {
        sourceSkillFilePath: r.skillFilePath,
        clearExistingDestination: n ? As({
          deps: e,
          destinationDir: t.destinationDir,
          label: t.label
        }) : void 0
      });
      return s.confirmed ? await Cs(e, t, r.skillFilePath) : Is(s.reason);
    }
    function As(e) {
      return async () => {
        try {
          return void (await e.deps.deleteDirectoryToTrash(e.destinationDir));
        } catch (t) {
          return e.deps.logWarning(`${e.label}: failed to trash the copy being replaced`, {
            code: _s(t)
          }), "delete-failed";
        }
      };
    }
    async function Rs(e) {
      const t = await (0, W.lstat)(e.copyTarget).catch(() => {});
      if (void 0 !== t && t.isDirectory()) try {
        await (0, W.rm)(e.copyTarget, {
          recursive: !0,
          force: !0
        });
      } catch (t) {
        e.deps.logWarning(`${e.label}: failed to clean up a partial copy`, {
          code: _s(t)
        });
      }
    }
    async function Ms(e, t) {
      const r = (0, v.dirname)(t.skillFilePath),
        n = function (e) {
          if ((0, v.isAbsolute)(e.userHomeDirectory)) return bs(e.skillDir, Ss(e.userHomeDirectory));
        }({
          skillDir: r,
          userHomeDirectory: e.userHomeDirectory
        });
      if (void 0 === n) throw new vs(r, Ss(e.userHomeDirectory));
      if (!(0, v.isAbsolute)(e.agentStoreSkillsDir)) throw new vs(r, e.agentStoreSkillsDir);
      return await Ps(e, {
        sourceDir: r,
        destinationDir: (0, v.join)(e.agentStoreSkillsDir, ...n.split("/")),
        relativePath: n,
        sourceMissingReason: "source-missing",
        confirmDurable: async t => function (e) {
          return "synced-path" === e;
        }(await e.requestScopedSync(t)) ? void 0 : "not-synced",
        label: "Move skill to store"
      }, t);
    }