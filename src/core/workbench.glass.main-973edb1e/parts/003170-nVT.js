function nVT(t, e) {
  const n = WHs(11);
  let i;
  n[0] !== e || n[1] !== t ? (i = () => {
    if (t === void 0 || e === "") return [];
    const d = t.agents.value;
    return e.split(`
`).flatMap(h => {
      const p = d.find(f => f.id === h) ?? t.getAgentHeader(h);
      return p === void 0 ? [] : [p];
    });
  }, n[0] = e, n[1] = t, n[2] = i) : i = n[2];
  const r = i;
  let s;
  n[3] !== e || n[4] !== r || n[5] !== t ? (s = d => {
    if (t === void 0 || e === "") return sVT;
    const h = new Pt(),
      p = () => {
        h.clear();
        for (const g of r()) g.sharedProjectRootId !== void 0 && h.add(g.sharedProjectRootId.onChange(d)), g.nameLocked !== void 0 && h.add(g.nameLocked.onChange(d));
      };
    p();
    const f = t.agents.onChange(() => {
      p(), d();
    });
    return () => x1(f, h);
  }, n[3] = e, n[4] = r, n[5] = t, n[6] = s) : s = n[6];
  const o = s;
  let a;
  n[7] !== r ? (a = () => {
    const d = r(),
      h = d.map(rVT).join(`
`),
      p = d.filter(ijs).map(iVT).join(`
`);
    return `${h}\0${p}`;
  }, n[7] = r, n[8] = a) : a = n[8];
  const l = a,
    c = gY_(o, l, l);
  let u;
  if (n[9] !== c) {
    const d = c.slice(c.indexOf("\0") + 1);
    u = new Set(d === "" ? [] : d.split(`
`)), n[9] = c, n[10] = u;
  } else u = n[10];
  return u;
}
function iVT(t) {
  return t.id;
}
function rVT(t) {
  return t.id;
}
function sVT() {}
var zin = L({
  "use-agent-name-locked.react.js"() {
    "use strict";

    E(), Ve(), d1e(), kd();
  }
});
function _Y_(t, e, n) {
  const i = t.indexOf(n);
  if (i === -1) return;
  const r = s => !e.has(s);
  return t.slice(i + 1).find(r) ?? rAe(t, r, i - 1);
}
var $Wi,
  bY_,
  j3c = L({
    "glass-sidebar-agent-order-service.js"() {
      "use strict";

      E(), p4(), Un(), kt(), $Wi = gl("glassSidebarAgentOrderService"), bY_ = class {
        constructor() {
          this.visibleAgentIds = [];
        }
        setVisibleAgentIds(t) {
          this.visibleAgentIds = t;
        }
        getVisibleAgentIds() {
          return this.visibleAgentIds;
        }
      }, Cn($Wi, bY_, 1, 1);
    }
  });
function oVT(t) {
  return t.getSelectedAgentId() !== t.archivedAgentId ? () => {} : (t.selectAgent(t.nextAgentId), () => {
    const e = t.getSelectedAgentId();
    e !== t.archivedAgentId && e !== t.nextAgentId || t.selectAgent(t.archivedAgentId);
  });
}
var aVT = L({
  "optimistic-archive-selection.js"() {
    "use strict";

    E();
  }
});
function lVT() {
  return {
    title: D("glassArchiveRunningSubagentsTitle", "Archive Agent with Running Subagents?"),
    detail: D("glassArchiveRunningSubagentsDetail", "Subagents are still running and will keep working after this agent is archived"),
    confirmLabel: D("glassArchiveRunningSubagentsConfirm", "Archive")
  };
}
function cVT() {
  return {
    title: D("glassArchiveRunningWithRunningSubagentsTitle", "Archive Active Agent with Running Subagents?"),
    detail: D("glassArchiveRunningWithRunningSubagentsDetail", "Archiving will stop this agent's active task. Running subagents will keep working."),
    confirmLabel: D("glassArchiveRunningWithRunningSubagentsConfirm", "Archive")
  };
}
function uVT(t) {
  return {
    title: D("glassLeaveProjectTitle", "Leave this Project?"),
    detail: t ? D("glassLeaveProjectRunningDetail", "This chat is still working. Leaving stops it, archives it, and ends your access to the Project. You can join again from an invite or the Project's link.") : D("glassLeaveProjectDetail", "Your chat is archived and your access to the Project ends. You can join again from an invite or the Project's link."),
    confirmLabel: D("glassLeaveProjectConfirm", "Leave Project")
  };
}
function dVT() {
  return {
    title: D("glassArchiveRunningProcessesTitle", "Archive Agent with Running Processes?"),
    detail: D("glassArchiveRunningProcessesDetail", "This agent started background processes that are still running."),
    confirmLabel: D("glassArchiveRunningProcessesConfirm", "Archive")
  };
}
function hVT(t) {
  const e = t.title.replace(/\s+/g, " ").trim() || t.id;
  return e.length > $3c ? `${e.slice(0, $3c - 1)}\u2026` : e;
}
function yY_(t) {
  const e = t.slice(0, qHs).map(n => `\u2022 ${hVT(n)}`);
  return t.length > qHs && e.push(D("glassArchiveStopsMoreBackgroundProcesses", "+{0} more", t.length - qHs)), e;
}
function pVT(t, e) {
  let n;
  return t === 1 ? n = e.length === 1 ? D("glassArchiveChatStopsBackgroundProcess", "Archiving this chat also stops 1 background process:") : D("glassArchiveChatStopsBackgroundProcesses", "Archiving this chat also stops {0} background processes:", e.length) : n = e.length === 1 ? D("glassArchiveChatsStopsBackgroundProcess", "Archiving these {0} chats also stops 1 background process:", t) : D("glassArchiveChatsStopsBackgroundProcesses", "Archiving these {0} chats also stops {1} background processes:", t, e.length), [n, ...yY_(e)].join(`
`);
}
function mVT(t) {
  return [t.length === 1 ? D("glassArchiveStopsBackgroundProcess", "Archiving also stops this background process:") : D("glassArchiveStopsBackgroundProcesses", "Archiving also stops these {0} background processes:", t.length), ...yY_(t)].join(`
`);
}
function fVT(t, e) {
  const n = e?.trim();
  return n && n.length > 0 ? t === 1 ? D("glassAgentsArchivedOneInLabel", 'Archived 1 chat in "{0}"', n) : D("glassAgentsArchivedManyInLabel", 'Archived {0} chats in "{1}"', t, n) : t === 1 ? D("glassAgentsArchivedOne", "Archived 1 chat") : D("glassAgentsArchivedMany", "Archived {0} chats", t);
}
var qHs,
  $3c,
  $7n,
  zHs,
  VHs = L({
    "glass-archive-agent-undo-service.js"() {
      "use strict";

      E(), gu(), bi(), Ve(), Lt(), Un(), kt(), fdt(), rle(), MO(), ul(), d1e(), Dw(), ree(), B6s(), j3c(), xc(), aVT(), qHs = 5, $3c = 120, $7n = gl("glassArchiveAgentUndoService"), zHs = class extends at {
        constructor(t, e, n, i, r, s, o) {
          super(), this.agentRepositoryService = t, this.notificationService = e, this.alertDialogService = n, this.backgroundWorkService = i, this.desiredSelectionService = r, this.sidebarAgentOrderService = s, this.commandBridgeService = o, this.activeBatchToasts = new Set();
        }
        beginOptimisticArchiveSelection(t) {
          const e = this.desiredSelectionService.desiredId;
          return e === void 0 || !t.has(e) ? () => {} : oVT({
            getSelectedAgentId: () => this.desiredSelectionService.desiredId,
            archivedAgentId: e,
            nextAgentId: _Y_([...this.sidebarAgentOrderService.getVisibleAgentIds()], t, e),
            selectAgent: n => {
              this.commandBridgeService.emit({
                type: "selectAgentRequested",
                payload: {
                  agentId: n,
                  preserveSidebarAction: !0
                }
              });
            }
          });
        }
        async archiveAgentWithUndoToast(t) {
          const {
              agentId: e,
              archiveOptions: n
            } = t,
            i = this.agentRepositoryService.getAgentHeader(e),
            r = this.backgroundWorkService.getComposerBackgroundWork(e),
            s = r.some(u => this.isLiveSubagentWork(u)),
            o = r.filter(u => u.kind === "shell"),
            a = i?.status.value === "in_progress",
            l = i !== void 0 && IIT(i);
          if (a || s || l || o.length > 0) {
            let u = J6v();
            l ? u = uVT(a) : s ? u = a ? cVT() : lVT() : a || (u = dVT());
            const {
                title: d,
                detail: h,
                confirmLabel: p
              } = u,
              f = o.length > 0 ? `${h}

${mVT(o)}` : h;
            if (!(await this.alertDialogService.confirm({
              title: d,
              description: f,
              primaryLabel: p,
              regretLabel: D("glassArchiveRunningAgentCancel", "Cancel"),
              destructive: !0
            }))) return "cancelled";
          }
          const c = this.beginOptimisticArchiveSelection(new Set([e]));
          try {
            await t.onDidConfirmArchive?.(), await this.agentRepositoryService.archiveAgent(e, n);
          } catch (u) {
            throw c(), u;
          }
          return "archived";
        }
        async archiveAgentsWithUndoToast(t) {
          const {
              agents: e,
              label: n,
              archiveOptions: i,
              archiveMore: r,
              onDidUndoError: s,
              onUndoSuccess: o
            } = t,
            a = e.flatMap(({
              agentId: T
            }) => this.backgroundWorkService.getComposerBackgroundWork(T).filter(I => I.kind === "shell"));
          if (a.length > 0 && !(await this.alertDialogService.confirm({
            title: e.length === 1 ? D("glassArchiveChatRunningProcessesTitle", "Archive Chat with Running Processes?") : D("glassArchiveChatsRunningProcessesTitle", "Archive Chats with Running Processes?"),
            description: pVT(e.length, a),
            primaryLabel: D("glassArchiveRunningProcessesConfirm", "Archive"),
            regretLabel: D("glassArchiveRunningAgentCancel", "Cancel"),
            destructive: !0
          }))) return [];
          await t.onDidConfirmArchive?.();
          const l = e.filter(T => T.source !== "draft"),
            c = e.map(T => T.agentId),
            u = new Set(c),
            d = this.desiredSelectionService.desiredId,
            h = this.beginOptimisticArchiveSelection(u),
            p = await Promise.allSettled(c.map(T => this.agentRepositoryService.archiveAgent(T, i))),
            f = new Set();
          for (let T = 0; T < c.length; T++) p[T]?.status === "fulfilled" && f.add(c[T]);
          const g = c.filter(T => f.has(T));
          d !== void 0 && !f.has(d) && h();
          const _ = l.map(T => T.agentId).filter(T => f.has(T));
          if (_.length === 0) return g;
          if (r !== void 0) try {
            _.push(...(await r()));
          } catch {
            this.notificationService.notify({
              severity: ii.Error,
              message: D("glassArchiveMoreFailed", "Some chats in this group could not be archived. They may still appear.")
            });
          }
          const b = fVT(_.length, n),
            y = _.length > 1 ? D("glassArchiveUndoMany", "Undo all") : D("glassArchiveUndo", "Undo");
          let S;
          const k = new rl(`glass.agentArchive.undoBatch.${_.join(",")}`, y, "", !0, async () => {
              if (S.disposed) return;
              this.disposeBatchToast(S, {
                closeHandle: !0
              });
              let T = [];
              try {
                T = await this.agentRepositoryService.unarchiveAgents(_);
              } catch (P) {
                (s ?? Sr)(P);
                return;
              }
              T.length > 0 && o?.(T);
              const I = new Set(T),
                A = _.filter(P => !I.has(P));
              A.length > 0 && (s ?? Sr)(new Error(`Failed to unarchive ${A.length} of ${_.length} agents`));
            }),
            w = this.notificationService.notify({
              severity: ii.Info,
              message: b,
              actions: {
                primary: [k]
              }
            });
          return S = {
            handle: w,
            undoAction: k,
            closeListener: void 0,
            disposed: !1
          }, this.activeBatchToasts.add(S), S.closeListener = w.onDidClose(() => {
            this.disposeBatchToast(S);
          }), g;
        }
        isLiveSubagentWork(t) {
          if (t.kind !== "subagent") return !1;
          const e = t.subagentComposerId ?? t.id;
          return $Vt({
            subagentId: e,
            status: this.agentRepositoryService.getAgentHeader(e)?.status.value,
            hasLiveActivity: !0
          });
        }
        disposeBatchToast(t, e) {
          t.disposed || (t.disposed = !0, t.closeListener?.dispose(), t.closeListener = void 0, t.undoAction.dispose(), this.activeBatchToasts.delete(t), e?.closeHandle === !0 && t.handle.close());
        }
        dispose() {
          for (const t of Array.from(this.activeBatchToasts)) this.disposeBatchToast(t, {
            closeHandle: !0
          });
          super.dispose();
        }
      }, zHs = Ae([F(0, oa), F(1, el), F(2, zX), F(3, WD), F(4, kFn), F(5, $Wi), F(6, ll)], zHs), Cn($7n, zHs, 1, 1);
    }
  });
function KHs(t, e) {
  return t.includes(e) ? "already-pinned" : t.length >= sEn ? "limit-reached" : "add";
}
var H3c = L({
  "pinned-agent-order.js"() {
    "use strict";

    E(), TFe();
  }
});
import { c as gVT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as SY_ } from "./react-runtime/react/esm-index-production.js";
function HWi() {
  const t = gVT(14),
    e = Qe(BC),
    n = zu(e.pinnedAgentIds);
  let i;
  t[0] !== n ? (i = new Set(n), t[0] = n, t[1] = i) : i = t[1];
  const r = i;
  let s;
  t[2] !== e ? (s = h => {
    e.pinAgent(h);
  }, t[2] = e, t[3] = s) : s = t[3];
  const o = s;
  let a;
  t[4] !== e ? (a = h => {
    e.unpinAgent(h);
  }, t[4] = e, t[5] = a) : a = t[5];
  const l = a;
  let c;
  t[6] !== e ? (c = h => {
    e.removeArchivedPinnedAgentIds(h);
  }, t[6] = e, t[7] = c) : c = t[7];
  const u = c;
  let d;
  return t[8] !== o || t[9] !== r || t[10] !== n || t[11] !== u || t[12] !== l ? (d = {
    list: n,
    pinAgent: o,
    removeArchivedPinnedAgentIds: u,
    set: r,
    unpinAgent: l
  }, t[8] = o, t[9] = r, t[10] = n, t[11] = u, t[12] = l, t[13] = d) : d = t[13], d;
}
function kY_(t) {
  const e = Qe(el),
    n = Qe(Lc),
    i = jo(t.list),
    r = SY_(o => {
      const a = i.current,
        l = KHs(a, o.id);
      if (l === "add") {
        t.pinAgent(o.id);
        return;
      }
      l === "limit-reached" && y7l(e, n, {
        pinnedAgentCount: a.length,
        source: "sidebar",
        targetAgentId: o.id
      });
    }, [n, e, t.pinAgent]),
    s = SY_(o => {
      t.unpinAgent(o.id);
    }, [t.unpinAgent]);
  return {
    handlePinAgent: r,
    handleUnpinAgent: s
  };
}
var WWi = L({
  "use-pinned-agents.react.js"() {
    "use strict";

    E(), Rt(), vT(), kd(), Yn(), Cu(), xc(), dy(), H3c();
  }
});
function spt(t, e) {
  return H7n.get(t) === e;
}
function YHs(t, e) {
  t.source === "local" && t.name.set(e);
}
var H7n,
  GWi,
  W7n,
  vVT = L({
    "agent-rename-persistence.js"() {
      "use strict";

      E(), H7n = new Map(), GWi = new Map(), W7n = new Map();
    }
  });
function _VT(t) {
  const e = Ts.from(t).rawMessage.trim();
  return e === "" || e === "Error" ? "Couldn't rename this chat. Please try again." : `Couldn't rename this chat. ${e}`;
}
var bVT = L({
  "agent-rename-refusal.js"() {
    "use strict";

    E(), Gd();
  }
});
import { c as yVT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as wY_, useState as SVT } from "./react-runtime/react/esm-index-production.js";
function CY_() {
  var t = typeof SuppressedError == "function" ? SuppressedError : function (r, s) {
      var o = Error();
      return o.name = "SuppressedError", o.error = r, o.suppressed = s, o;
    },
    e = {},
    n = [];
  function i(r, s) {
    if (s != null) {
      if (Object(s) !== s) throw new TypeError("using declarations can only be used with objects, functions, null, or undefined.");
      if (r) var o = s[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
      if (o === void 0 && (o = s[Symbol.dispose || Symbol.for("Symbol.dispose")], r)) var a = o;
      if (typeof o != "function") throw new TypeError("Object is not disposable.");
      a && (o = function () {
        try {
          a.call(s);
        } catch (l) {
          return Promise.reject(l);
        }
      }), n.push({
        v: s,
        d: o,
        a: r
      });
    } else r && n.push({
      d: s,
      a: r
    });
    return s;
  }
  return {
    e,
    u: i.bind(null, !1),
    a: i.bind(null, !0),
    d: function () {
      var r,
        s = this.e,
        o = 0;
      function a() {
        for (; r = n.pop();) try {
          if (!r.a && o === 1) return o = 0, n.push(r), Promise.resolve().then(a);
          if (r.d) {
            var c = r.d.call(r.v);
            if (r.a) return o |= 2, Promise.resolve(c).then(a, l);
          } else o |= 1;
        } catch (u) {
          return l(u);
        }
        if (o === 1) return s !== e ? Promise.reject(s) : Promise.resolve();
        if (s !== e) throw s;
      }
      function l(c) {
        return s = s !== e ? new t(c, s) : c, a();
      }
      return a();
    }
  };
}
function Vin() {
  const t = Qe(i0),
    e = Qe(BC),
    n = Qe(oa),
    i = Qe(Lc),
    r = _l("cloud_team_projects"),
    s = Qe(Vu),
    o = Qe(no),
    a = jh(Sie),
    l = HWi(),
    {
      handlePinAgent: c,
      handleUnpinAgent: u
    } = kY_(l),
    d = wY_(async (p, f) => {
      if (p.source === "cloud") try {
        return (await e.renameCloudAgent({
          agentId: p.id,
          newName: f,
          onRefused: r ? T => {
            const I = _VT(T),
              A = P => i.error(`[AgentPanel] Rename refused, toast not shown: ${I}`, P);
            t.createWorkspaceReference(p.environment.value, Oc.Composer).then(P => {
              try {
                const M = b1s(P.object, el);
                if (M === void 0) {
                  A();
                  return;
                }
                M.notify({
                  id: lm.agentRenameRefused,
                  message: I,
                  severity: ii.Error
                });
              } finally {
                P.dispose();
              }
            }).catch(A);
          } : void 0
        })) ? {
          kind: "persisted"
        } : {
          kind: "failed"
        };
      } catch (w) {
        return i.error("[AgentPanel] Failed to rename cloud agent:", w), {
          kind: "failed"
        };
      }
      if (p.source !== "local") return {
        kind: "failed"
      };
      const g = p.name.value,
        _ = (H7n.get(p.id) ?? 0) + 1;
      H7n.has(p.id) || W7n.set(p.id, g), H7n.set(p.id, _), YHs(p, f);
      try {
        var b = CY_();
        const w = b.u(n.getAgent(p.id));
        w && YHs(w.header, f), w?.composerDataHandle.setData("name", f);
      } catch (w) {
        b.e = w;
      } finally {
        b.d();
      }
      const S = (GWi.get(p.id) ?? Promise.resolve()).catch(() => {}).then(async () => {
          if (!spt(p.id, _)) return {
            kind: "superseded"
          };
          let w, T, I;
          try {
            if (w = await t.createWorkspaceReference(p.environment.value, Oc.Composer), !spt(p.id, _)) return {
              kind: "superseded"
            };
            const P = w.object,
              M = {
                composerService: t9(P, ep),
                storageService: t9(P, Vu),
                agentHostProviderService: b1s(P, AV)
              };
            if (I = M.storageService, T = await o.getComposerHandleById(p.id), T === void 0) throw new Error(`[composer] No composer data handle found for rename operation: ${p.id}`);
            if (!spt(p.id, _)) return {
              kind: "superseded"
            };
            if (o.setAllComposersData("allComposers", N => N.composerId === p.id, {
              name: f
            }), !spt(p.id, _)) return {
              kind: "superseded"
            };
            if (a?.isCursorAgentHostEnabled() === !0 && M.agentHostProviderService !== void 0 ? await M.agentHostProviderService.setSessionTitle({
              sessionId: p.id,
              title: f
            }) : await M.composerService.renameComposer(p.id, f, {
              throwOnFailure: !0
            }), !spt(p.id, _)) return {
              kind: "superseded"
            };
            if (a?.isCursorAgentHostEnabled() === !0 && M.agentHostProviderService !== void 0) return W7n.set(p.id, f), {
              kind: "persisted"
            };
            if (await o.manuallyPersistComposerOrThrow(p.id), !spt(p.id, _)) return {
              kind: "superseded"
            };
            if (await o.saveComposers(), W7n.set(p.id, f), !spt(p.id, _)) return {
              kind: "superseded"
            };
            try {
              await I.flush();
            } catch (N) {
              i.error("[AgentPanel] Failed to flush completed agent rename:", N);
            }
            return {
              kind: "persisted"
            };
          } catch (P) {
            if (spt(p.id, _)) {
              const M = W7n.get(p.id) ?? g;
              YHs(p, M);
              try {
                var A = CY_();
                const N = A.u(n.getAgent(p.id));
                N && YHs(N.header, M), N?.composerDataHandle.setData("name", M);
              } catch (N) {
                A.e = N;
              } finally {
                A.d();
              }
              try {
                I !== void 0 && (T?.setData("name", M), o.setAllComposersData("allComposers", N => N.composerId === p.id, {
                  name: M
                }), await o.manuallyPersistComposerOrThrow(p.id), await o.saveComposers(), await I.flush());
              } catch (N) {
                i.error("[AgentPanel] Failed to roll back agent rename:", N);
              }
              return i.error("[AgentPanel] Failed to rename agent:", P), {
                kind: "failed"
              };
            }
            return i.error("[AgentPanel] Failed to rename agent:", P), {
              kind: "superseded"
            };
          } finally {
            w?.dispose();
          }
        }),
        k = S.then(() => {}, () => {});
      GWi.set(p.id, k);
      try {
        return await S;
      } finally {
        const w = GWi.get(p.id) === k;
        w && GWi.delete(p.id), w && spt(p.id, _) && (H7n.delete(p.id), W7n.delete(p.id));
      }
    }, [n, e, o, a, i, r, t]),
    h = wY_(async (p, f) => {
      await d(p, f);
    }, [d]);
  return {
    pinnedAgentIds: l.set,
    handlePinAgent: c,
    handleUnpinAgent: u,
    handleRenameAgent: h,
    tryRenameAgent: d
  };
}
function kVT(t) {
  const e = yVT(28),
    {
      onSelectAgent: n
    } = t,
    i = Qe(oa),
    r = Qe($7n),
    s = Qe(Kce),
    o = Qe(Zr),
    a = Qe(vee),
    l = Qe(Lc),
    {
      handlePinAgent: c,
      handleUnpinAgent: u,
      tryRenameAgent: d
    } = Vin();
  let h;
  e[0] !== n ? (h = $ => {
    n($.id, {
      resetSelectedSubagent: !0
    });
  }, e[0] = n, e[1] = h) : h = e[1];
  const p = h;
  let f;
  e[2] !== i || e[3] !== l ? (f = $ => {
    i.markAgentRead($.id).catch(H => {
      l.error("[AgentPanel] Failed to mark agent as read:", H);
    });
  }, e[2] = i, e[3] = l, e[4] = f) : f = e[4];
  const g = f;
  let _;
  e[5] !== i || e[6] !== l ? (_ = $ => {
    i.markAgentUnread($.id).catch(H => {
      l.error("[AgentPanel] Failed to mark agent as unread:", H);
    });
  }, e[5] = i, e[6] = l, e[7] = _) : _ = e[7];
  const b = _;
  let y;
  e[8] !== s ? (y = ($, H) => {
    $.source !== "draft" && s.migrateAgent({
      sourceAgentId: $.id,
      targetEnvironment: H.environment,
      targetLabel: H.label,
      entrypoint: "panel_header_move_to_menu"
    });
  }, e[8] = s, e[9] = y) : y = e[9];
  const S = y,
    [k, w] = SVT();
  let T;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (T = $ => {
    w($);
  }, e[10] = T) : T = e[10];
  const I = T;
  let A;
  e[11] !== k ? (A = $ => k === $, e[11] = k, e[12] = A) : A = e[12];
  const P = A;
  let M;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (M = $ => {
    w(H => H === $ ? void 0 : H);
  }, e[13] = M) : M = e[13];
  const N = M;
  let O;
  e[14] !== o || e[15] !== r || e[16] !== a ? (O = $ => {
    r.archiveAgentWithUndoToast({
      agentId: $.id,
      agentName: $.name.value,
      source: $.source,
      archiveOptions: {
        closePullRequest: !1,
        cleanupWorktrees: !0
      },
      onDidUndoError: Sr
    }).then(H => {
      H === "archived" && jf($) && o.trackEvent("glass.projects.archive_toggled", {
        action: "archived",
        source: "top_bar",
        openThreadCount: a.getOpenSubagentIds($.id).length
      });
    }).catch(Sr);
  }, e[14] = o, e[15] = r, e[16] = a, e[17] = O) : O = e[17];
  const U = O;
  let j;
  return e[18] !== U || e[19] !== g || e[20] !== b || e[21] !== S || e[22] !== c || e[23] !== p || e[24] !== u || e[25] !== P || e[26] !== d ? (j = {
    handlePreviewSelectAgent: p,
    handleMarkAgentRead: g,
    handleMarkAgentUnread: b,
    handleMigrateAgent: S,
    handlePinAgent: c,
    handleUnpinAgent: u,
    tryRenameAgent: d,
    requestTopBarRename: I,
    isTopBarRenameRequested: P,
    clearTopBarRenameRequest: N,
    handleArchiveAgent: U
  }, e[18] = U, e[19] = g, e[20] = b, e[21] = S, e[22] = c, e[23] = p, e[24] = u, e[25] = P, e[26] = d, e[27] = j) : j = e[27], j;
}
var G7n = L({
  "use-agent-panel-header-actions.react.js"() {
    "use strict";

    E(), bi(), g1(), Hl(), Iie(), ul(), vT(), Ss(), Ype(), zd(), pu(), Yn(), C1e(), xce(), Cu(), VHs(), xc(), dy(), fu(), Fb(), WWi(), vVT(), bVT();
  }
});
import { c as TY_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as wVT } from "./react-runtime/react/esm-index-production.js";
import { jsx as IDt, jsxs as EY_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function CVT(t) {
  const e = TY_(2),
    {
      agentReference: n
    } = t;
  let i;
  return e[0] !== n ? (i = IDt(TVT, {
    agentReference: n
  }, n.header.id), e[0] = n, e[1] = i) : i = e[1], i;
}
function TVT(t) {
  const e = TY_(57),
    {
      agentReference: n
    } = t,
    {
      analyticsService: i,
      commandService: r,
      fileService: s,
      workspaceContextService: o
    } = g$v(),
    a = n.header.id;
  let l;
  e[0] !== n.header ? (l = mls({
    header: n.header,
    parentHeader: void 0
  }), e[0] = n.header, e[1] = l) : l = e[1];
  let c;
  e[2] !== n.header.id || e[3] !== r || e[4] !== s || e[5] !== l || e[6] !== o ? (c = {
    agentId: a,
    commandService: r,
    enabled: !0,
    fileService: s,
    isProjectStore: l,
    workspaceContextService: o
  }, e[2] = n.header.id, e[3] = r, e[4] = s, e[5] = l, e[6] = o, e[7] = c) : c = e[7];
  const u = YzT(c);
  let d;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (d = D("glass.agentPanel.projectHeaderFallbackTitle", "New Project"), e[8] = d) : d = e[8];
  const h = d,
    p = s6(n, Oc.Editor),
    f = $y(p, dh),
    g = JS(),
    _ = jDc(p),
    b = zu(n.header.name),
    y = zl(n.composerDataHandle, xVT),
    S = zl(n.composerDataHandle, IVT),
    w = Gm(n.header.projectAppearance) ?? S;
  let T;
  e[9] !== y || e[10] !== w ? (T = LCe({
    appearance: w,
    generatedIcon: y
  }), e[9] = y, e[10] = w, e[11] = T) : T = e[11];
  const I = T,
    [A, P] = wVT();
  let M;
  e[12] !== A || e[13] !== b ? (M = (A ?? b).trim() || h, e[12] = A, e[13] = b, e[14] = M) : M = e[14];
  const N = M;
  let O;
  e[15] !== u.brief || e[16] !== u.kind ? (O = u.kind === "resolved" ? fKw(u.brief) : void 0, e[15] = u.brief, e[16] = u.kind, e[17] = O) : O = e[17];
  const U = O,
    {
      tryRenameAgent: j
    } = Vin(),
    $ = GHs(n.header),
    H = vY_(n.header),
    W = U3c();
  let z;
  e[18] !== n.header || e[19] !== i || e[20] !== W ? (z = me => {
    i.trackEvent("glass.projects.appearance_changed", {
      phase: "post_create",
      source: "header",
      icon: me.icon,
      colorId: me.colorId
    }), W(n.header, me);
  }, e[18] = n.header, e[19] = i, e[20] = W, e[21] = z) : z = e[21];
  const K = z;
  let G;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (G = me => {
    P(me.currentTarget.value);
  }, e[22] = G) : G = e[22];
  const Y = G;
  let Q;
  e[23] !== n.header || e[24] !== i || e[25] !== b || e[26] !== j ? (Q = me => {
    const fe = me.currentTarget.value.trim();
    P(void 0), fe && fe !== b.trim() && (i.trackEvent("glass.projects.renamed", {
      phase: "post_create",
      source: "header"
    }), j(n.header, fe));
  }, e[23] = n.header, e[24] = i, e[25] = b, e[26] = j, e[27] = Q) : Q = e[27];
  const X = Q,
    ee = EVT;
  let te;
  e[28] !== g || e[29] !== f || e[30] !== _ ? (te = me => {
    me.preventDefault(), f && (g.setEditorPanelVisibility({
      source: "local-user-intent",
      visible: !0
    }), f.activateApp("project", {
      activation: "user",
      placement: "first",
      projectSection: "notes"
    }), _({
      source: "transcript_intro",
      target: {
        kind: "section",
        requested: "notes"
      }
    }));
  }, e[28] = g, e[29] = f, e[30] = _, e[31] = te) : te = e[31];
  const ie = te;
  let re;
  e[32] === Symbol.for("react.memo_cache_sentinel") ? (re = D("glass.agentPanel.projectHeaderEditIcon", "Edit project icon"), e[32] = re) : re = e[32];
  let se;
  e[33] !== I || e[34] !== K || e[35] !== H ? (se = IDt(xjr, {
    "aria-label": re,
    disabled: H,
    onChange: K,
    triggerSize: "xlarge",
    value: I
  }), e[33] = I, e[34] = K, e[35] = H, e[36] = se) : se = e[36];
  let oe;
  e[37] !== A || e[38] !== X || e[39] !== $ || e[40] !== b ? (oe = $ ? IDt(Cs, {
    content: D("glass.agentPanel.projectHeaderNamedByOwner", "Named by the Project owner"),
    children: IDt(Ski, {
      "aria-label": D("glass.agentPanel.projectHeaderName", "Project name"),
      color: "primary",
      placeholder: h,
      readOnly: !0,
      rootStyle: XHs.projectTitleInput,
      size: "xl",
      style: W3c,
      value: b
    })
  }) : IDt(Ski, {
    "aria-label": D("glass.agentPanel.projectHeaderRename", "Rename project"),
    color: "primary",
    onBlur: X,
    onChange: Y,
    onKeyDown: ee,
    placeholder: h,
    rootStyle: XHs.projectTitleInput,
    size: "xl",
    style: W3c,
    value: A ?? b
  }), e[37] = A, e[38] = X, e[39] = $, e[40] = b, e[41] = oe) : oe = e[41];
  let le;
  e[42] !== N || e[43] !== U ? (le = U ?? D("glass.agentPanel.projectTranscriptIntroDescription", "Tracks the decisions, agent work, and follow-through needed to move {0} forward.", N), e[42] = N, e[43] = U, e[44] = le) : le = e[44];
  let ce;
  e[45] !== le ? (ce = IDt(Jt, {
    color: "tertiary",
    rootStyle: XHs.subtitle,
    size: "lg",
    children: le
  }), e[45] = le, e[46] = ce) : ce = e[46];
  let ae;
  e[47] === Symbol.for("react.memo_cache_sentinel") ? (ae = IDt(Jt, {
    size: "lg",
    children: D("glass.agentPanel.projectTranscriptIntroLink", "View Project Page")
  }), e[47] = ae) : ae = e[47];
  let de;
  e[48] !== ie ? (de = IDt("button", {
    onClick: ie,
    type: "button",
    className: "glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-1e66mq1 glass-1yf7rl7 glass-at24cr glass-j3b58b glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-2u8bby glass-jbqb8w glass-l1v4ol glass-549hx6 glass-jb2p0i glass-o1l8bm glass-krqix3 glass-1ypdohk glass-1uczgqu glass-1725o6r glass-1hl8ikr glass-aatb59 glass-1k57tk5 glass-4xl6zf",
    children: ae
  }), e[48] = ie, e[49] = de) : de = e[49];
  let ue;
  e[50] !== oe || e[51] !== ce || e[52] !== de ? (ue = EY_("div", {
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-ehausa glass-c0i79g glass-2b8uid",
    children: [oe, ce, de]
  }), e[50] = oe, e[51] = ce, e[52] = de, e[53] = ue) : ue = e[53];
  let pe;
  return e[54] !== se || e[55] !== ue ? (pe = EY_("div", {
    className: "glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-9f619 glass-h8yej3 glass-1jlwbde glass-t9g0qb glass-193t4r6 glass-10cfkro glass-5ddcdi",
    "data-component": "project-agent-header",
    children: [se, ue]
  }), e[54] = se, e[55] = ue, e[56] = pe) : pe = e[56], pe;
}
function EVT(t) {
  t.key === "Enter" && (t.preventDefault(), t.currentTarget.blur());
}
function IVT(t) {
  return t?.data.projectAppearance;
}
function xVT(t) {
  return t?.data.projectIcon;
}
var XHs,
  W3c,
  AVT = L({
    "project-agent-header.react.js"() {
      "use strict";

      E(), lp(), Rt(), Lt(), gBi(), QzT(), ZB(), zd(), fY_(), zin(), o6(), F0(), kd(), Yn(), zf(), $Dc(), a3(), KNs(), G7n(), XHs = {
        subtitle: {
          ks0D6T: "glass-xs3jl0",
          k9WMMc: "glass-2b8uid",
          kCnWlW: "glass-uwxh4j",
          k1xSpc: "glass-104kibb",
          kgKLqz: "glass-1ua5tub",
          kJFfOR: "glass-1gzmk7r",
          kVQacm: "glass-b3r6kr",
          $$css: !0
        },
        projectTitleInput: {
          k8Qsv1: "glass-ltfok3",
          kH8XJS: "glass-1afjhxw",
          $$css: !0
        }
      }, W3c = {
        fontSize: 17,
        lineHeight: "21px",
        textAlign: "center"
      };
    }
  });
import { c as IY_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as G3c, useRef as qWi, useState as QHs } from "./react-runtime/react/esm-index-production.js";
import { jsx as cQ, jsxs as q7n, Fragment as RVT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function PVT(t) {
  const e = Ts.from(t).rawMessage.trim();
  return e === "" || e === "Error" ? "Couldn't join this Project. Please try again." : `Couldn't join this Project. ${e}`;
}
function MVT(t) {
  const e = IY_(49),
    {
      sessionBcId: n,
      agentWorkspace: i,
      containerRef: r,
      containerStyle: s,
      onLayoutChange: o
    } = t,
    a = $y(i, XS),
    l = $y(i, iu),
    c = qWi(null),
    d = C5n(a, n).data;
  let h, p, f, g, _, b, y, S, k, w, T, I, A, P, M;
  if (e[0] !== r || e[1] !== s || e[2] !== o || e[3] !== n || e[4] !== d) {
    const W = d?.sessions.find(K => K.sessionBcId === n)?.displayName;
    let z;
    e[20] !== d ? (z = d === void 0 ? void 0 : CUv(d), e[20] = d, e[21] = z) : z = e[21], f = z, M = YHi, _ = "project-session-read-only-card", b = r, y = s, p = d6s, T = DVT, I = !1, A = o, P = c, w = c, k = "glass-dt5ytf glass-9f619 glass-1n6jgo6 glass-1vnbkiq glass-1m7fhj7 glass-1va4qhv glass-78zum5 glass-6s0dn4 glass-1qughib glass-1oot3zn", h = Jt, g = "secondary", S = gZw(W), e[0] = r, e[1] = s, e[2] = o, e[3] = n, e[4] = d, e[5] = h, e[6] = p, e[7] = f, e[8] = g, e[9] = _, e[10] = b, e[11] = y, e[12] = S, e[13] = k, e[14] = w, e[15] = T, e[16] = I, e[17] = A, e[18] = P, e[19] = M;
  } else h = e[5], p = e[6], f = e[7], g = e[8], _ = e[9], b = e[10], y = e[11], S = e[12], k = e[13], w = e[14], T = e[15], I = e[16], A = e[17], P = e[18], M = e[19];
  let N;
  e[22] !== h || e[23] !== g || e[24] !== S ? (N = cQ(h, {
    color: g,
    children: S
  }), e[22] = h, e[23] = g, e[24] = S, e[25] = N) : N = e[25];
  let O;
  e[26] !== f || e[27] !== l ? (O = f !== void 0 && cQ(Fn, {
    onClick: () => void l?.executeCommand("glass.openCloudAgentById", f),
    variant: "primary",
    children: "Open your chat"
  }), e[26] = f, e[27] = l, e[28] = O) : O = e[28];
  let U;
  e[29] !== N || e[30] !== O || e[31] !== k ? (U = q7n("div", {
    className: k,
    children: [N, O]
  }), e[29] = N, e[30] = O, e[31] = k, e[32] = U) : U = e[32];
  let j;
  e[33] !== U || e[34] !== w ? (j = cQ("div", {
    ref: w,
    children: U
  }), e[33] = U, e[34] = w, e[35] = j) : j = e[35];
  let $;
  e[36] !== p || e[37] !== j || e[38] !== T || e[39] !== I || e[40] !== A || e[41] !== P ? ($ = cQ(p, {
    getHeaderElement: T,
    hasHeaderContent: I,
    onMeasurement: A,
    rootRef: P,
    children: j
  }), e[36] = p, e[37] = j, e[38] = T, e[39] = I, e[40] = A, e[41] = P, e[42] = $) : $ = e[42];
  let H;
  return e[43] !== _ || e[44] !== b || e[45] !== y || e[46] !== $ || e[47] !== M ? (H = cQ("div", {
    className: M,
    "data-component": _,
    ref: b,
    style: y,
    children: $
  }), e[43] = _, e[44] = b, e[45] = y, e[46] = $, e[47] = M, e[48] = H) : H = e[48], H;
}
function DVT() {
  return null;
}