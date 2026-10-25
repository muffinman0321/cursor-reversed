function Wkx(t) {
  const e = Lau(59),
    {
      agentFieldsTick: n,
      allAgentHeaders: i,
      projectAgentHeaders: r,
      activeAgentId: s,
      canReconcileDisclosureState: o,
      projectSubagentRowHandlers: a,
      onCloseProjectSubagent: l,
      onSelectProjectSubagent: c
    } = t,
    u = Qe(Zr);
  let d;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (d = D("glass.sidebar.expandProject", "Expand Project"), e[0] = d) : d = e[0];
  const h = d;
  let p;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (p = D("glass.sidebar.collapseProject", "Collapse Project"), e[1] = p) : p = e[1];
  const f = p,
    g = Qe(vee),
    b = s !== void 0 && r.some(_e => _e.id === s) ? s : void 0,
    y = tq(b),
    S = y.kind === "ready" ? y.agentReference : void 0,
    k = Ipc(b, S),
    w = KYv(b);
  let T;
  e[2] !== r ? (T = r.map(Gkx), e[2] = r, e[3] = T) : T = e[3];
  const I = T;
  let A;
  e[4] !== I ? (A = new Set(I), e[4] = I, e[5] = A) : A = e[5];
  const P = A,
    M = jkx(r),
    N = vWb(M, i, n),
    O = Nkx(P);
  let U;
  e[6] !== o || e[7] !== I ? (U = {
    canReconcile: o,
    projectAgentIds: I
  }, e[6] = o, e[7] = I, e[8] = U) : U = e[8];
  const {
    isProjectAgentExpanded: j,
    toggleProjectAgentDisclosure: $,
    expandProjectAgentDisclosure: H
  } = Pkx(U);
  let W;
  e[9] !== H ? (W = _e => H(_e.projectAgentId), e[9] = H, e[10] = W) : W = e[10], l5v("expandProjectAgentRequested", W);
  let K;
  e[11] !== u || e[12] !== j || e[13] !== g || e[14] !== $ ? (K = _e => {
    u.trackEvent("glass.projects.disclosure_toggled", {
      expanded: !j(_e.id),
      promotedChildCount: g.getOpenSubagentIds(_e.id).length
    }), $(_e.id);
  }, e[11] = u, e[12] = j, e[13] = g, e[14] = $, e[15] = K) : K = e[15];
  const G = K;
  let Y;
  e[16] !== b || e[17] !== w || e[18] !== j || e[19] !== k ? (Y = (_e, Ee, ye) => !Ee || _e.id !== b ? Ee : lH0({
    isExpanded: j(_e.id) && ye.sectionExpanded,
    viewedSubagentId: k,
    durableSubagentIds: w
  }) === "project-row", e[16] = b, e[17] = w, e[18] = j, e[19] = k, e[20] = Y) : Y = e[20];
  const Q = Y;
  let X;
  e[21] !== G ? (X = _e => ({
    hoverStatusAction: {
      ariaLabel: _e ? f : h,
      isExpanded: _e,
      onClick: G
    },
    selectIntent: _e ? "open-coordinator" : "restore-last-active"
  }), e[21] = G, e[22] = X) : X = e[22];
  const ee = X;
  let te;
  e[23] !== ee ? (te = ee(!0), e[23] = ee, e[24] = te) : te = e[24];
  const ie = te;
  let re;
  e[25] !== ee ? (re = ee(!1), e[25] = ee, e[26] = re) : re = e[26];
  const se = re;
  let oe;
  e[27] !== ie ? (oe = {
    ...ie,
    hoverStatusAction: void 0
  }, e[27] = ie, e[28] = oe) : oe = e[28];
  let le;
  e[29] !== se ? (le = {
    ...se,
    hoverStatusAction: void 0
  }, e[29] = se, e[30] = le) : le = e[30];
  let ce;
  e[31] !== se || e[32] !== ie || e[33] !== oe || e[34] !== le ? (ce = {
    expanded: ie,
    collapsed: se,
    expandedInFoldedSection: oe,
    collapsedInFoldedSection: le
  }, e[31] = se, e[32] = ie, e[33] = oe, e[34] = le, e[35] = ce) : ce = e[35];
  const ae = ce;
  let de;
  if (e[36] !== j || e[37] !== ae || e[38] !== r || e[39] !== O) {
    let _e;
    e[41] !== j || e[42] !== ae || e[43] !== O ? (_e = Ee => O.has(Ee.id) ? [Ee.id, j(Ee.id) ? ae.expanded : ae.collapsed] : [Ee.id, Hkx], e[41] = j, e[42] = ae, e[43] = O, e[44] = _e) : _e = e[44], de = new Map(r.map(_e)), e[36] = j, e[37] = ae, e[38] = r, e[39] = O, e[40] = de;
  } else de = e[40];
  const ue = Zou(de);
  let pe;
  e[45] !== ae || e[46] !== ue ? (pe = (_e, Ee) => {
    const ye = ue.get(_e.id);
    return Ee?.sectionExpanded === !1 && ye?.hoverStatusAction !== void 0 ? ye === ae.expanded ? ae.expandedInFoldedSection : ae.collapsedInFoldedSection : ye;
  }, e[45] = ae, e[46] = ue, e[47] = pe) : pe = e[47];
  const me = pe;
  let fe;
  e[48] !== j || e[49] !== l || e[50] !== c || e[51] !== O || e[52] !== a ? (fe = (_e, Ee) => O.has(_e.id) ? LJi(ykx, {
    isExpanded: j(_e.id) && Ee.sectionExpanded,
    isParentActive: Ee.isActive,
    isParentCurrent: Ee.isCurrent ?? Ee.isActive,
    onCloseSubagent: l,
    onSelectSubagent: c,
    parentHeader: _e,
    rowHandlers: a
  }) : null, e[48] = j, e[49] = l, e[50] = c, e[51] = O, e[52] = a, e[53] = fe) : fe = e[53];
  const be = fe;
  let ge;
  return e[54] !== me || e[55] !== Q || e[56] !== N || e[57] !== be ? (ge = {
    projectIdsWithRunningSubagents: N,
    getAgentRowIsActive: Q,
    getAgentPresentation: me,
    renderAgentRowChildren: be
  }, e[54] = me, e[55] = Q, e[56] = N, e[57] = be, e[58] = ge) : ge = e[58], ge;
}
function Gkx(t) {
  return t.id;
}
E(), Rt(), qn(), Ve(), Yn(), Ice();
import { c as qkx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as zkx, useEffectEvent as Vkx, useState as Kkx } from "./react-runtime/react/esm-index-production.js";
var Oau = "data-sidebar-file-drop-agent-id",
  $Yb = "data-sidebar-file-drop-parent-agent-id",
  HYb = "data-sidebar-file-drop-target";
function WYb(t) {
  return t !== null && t.types.includes("Files") && Q3.getInstance().getValidatedData([nG, Cwe]) === null;
}
function GYb(t, e) {
  if (!Vc(e) && !Oyt(e)) return null;
  const n = e.closest(`[${$Yb}]`)?.getAttribute($Yb);
  return n ? t.querySelector(`[${Oau}="${CSS.escape(n)}"]`) : e.closest(`[${Oau}]`);
}
function Ykx(t) {
  return Array.from(t.items ?? [], e => ({
    kind: e.kind,
    type: e.type,
    file: e.kind === "file" ? e.getAsFile() : null,
    entry: e.kind === "file" ? e.webkitGetAsEntry?.() ?? null : null
  }));
}
function Xkx(t) {
  const e = qkx(11),
    {
      enabled: n,
      headers: i,
      onSelectAgent: r
    } = t,
    s = Qe(Ece),
    [o, a] = Kkx(null);
  let l;
  e[0] !== i || e[1] !== r || e[2] !== s ? (l = (h, p) => {
    const f = i.find(g => g.id === h);
    f !== void 0 && (s.setPendingFileDrop({
      agentId: h,
      files: Array.from(p.files),
      items: Ykx(p)
    }), r(f));
  }, e[0] = i, e[1] = r, e[2] = s, e[3] = l) : l = e[3];
  const c = Vkx(l);
  let u;
  e[4] !== n || e[5] !== c || e[6] !== o ? (u = () => {
    if (!n || o === null) return;
    const h = new Pt();
    let p = null;
    const f = g => {
      p?.removeAttribute(HYb), p = g, g?.setAttribute(HYb, "true");
    };
    return h.add(On(() => f(null))), h.add(si(o, Mr.DRAG_OVER, g => {
      if (!WYb(g.dataTransfer)) return;
      const _ = GYb(o, g.target);
      f(_), _ !== null && (g.preventDefault(), g.dataTransfer.dropEffect = "copy");
    })), h.add(si(o, Mr.DRAG_LEAVE, g => {
      (!Vc(g.relatedTarget) && !Oyt(g.relatedTarget) || !o.contains(g.relatedTarget)) && f(null);
    })), h.add(si(o, Mr.DROP, g => {
      f(null);
      const _ = GYb(o, g.target)?.getAttribute(Oau);
      !WYb(g.dataTransfer) || !_ || (g.preventDefault(), g.stopPropagation(), c(_, g.dataTransfer));
    })), () => h.dispose();
  }, e[4] = n, e[5] = c, e[6] = o, e[7] = u) : u = e[7];
  let d;
  return e[8] !== n || e[9] !== o ? (d = [n, o], e[8] = n, e[9] = o, e[10] = d) : d = e[10], zkx(u, d), a;
}
E(), bi(), Hl(), R2(), OM(), OYt(), vT(), eme(), gv(), s_(), Bh(), Yn(), S1(), Dp(), Dw(), C1e(), xce();
import { useCallback as KM } from "./react-runtime/react/esm-index-production.js";
j3c(), Cu(), VHs(), bdt(), Mee(), d1e(), RR(), E(), Mee();
async function qYb({
  header: t,
  source: e,
  agentRepositoryService: n,
  analyticsService: i,
  glassChatPopoutService: r,
  logService: s
}) {
  i?.trackEvent("agent_layout.open_agent_in_new_window_clicked", {
    source: e
  }), vin({
    header: t,
    agentRepositoryService: n,
    logService: s
  });
  try {
    return await r.openChatPopout(t.id), !0;
  } catch (o) {
    return s.error("[GlassChatPopout] Failed to open agent pop-out:", o), !1;
  }
}
yoc(), Fb(), G7n(), E(), zo(), Hu(), vb(), zat(), fV(), i1(), HX(), eee(), mm(), zO();
var Qkx = 25,
  Zkx = new Set(jul()),
  Jkx = Object.values(Ll).filter(t => typeof t == "number" && t !== Ll.UNSPECIFIED && !Zkx.has(t) && uKe.includes(N$g(t)));
function e0x(t, e) {
  const n = EHg(t.targetEnvironment);
  return n !== void 0 && llf(n) === void 0 && !clf(n) && !IHg(n, e);
}
function zYb(t) {
  return new JJr({
    selector: {
      case: t,
      value: !0
    }
  });
}
function t0x(t, e) {
  if (e !== "workspace" && e !== "repository") return;
  const n = t.headers.filter(c => _b(fKe(c)));
  if (n.length === 0 || n.some(qNn)) return;
  const i = new Map();
  for (const c of n) for (const u of Fk(c.trackedGitRepos.value)) {
    const d = tf(u);
    i.has(d) || i.set(d, u);
  }
  const r = Array.from(i.values());
  if (r.length === 0 || r.length > Qkx) return;
  const s = kWg(n);
  if (n.some(c => s(c) === void 0 && e0x(c, r))) return;
  const o = r.length === 1,
    a = n.some(c => yZt(c) !== void 0),
    l = n0x({
      groupBy: e,
      cloudHeaders: n,
      resolveEnvironmentKey: s,
      hasNamedEnvironment: a,
      isSingleRepo: o
    });
  return l === void 0 ? void 0 : {
    repoUrls: r,
    environmentScope: l,
    includeSources: Jkx
  };
}
function n0x({
  groupBy: t,
  cloudHeaders: e,
  resolveEnvironmentKey: n,
  hasNamedEnvironment: i,
  isSingleRepo: r
}) {
  if (t === "repository" && !i && r) return zYb("unnamedOrNone");
  const s = new Set(e.map(n));
  if (s.size !== 1) return;
  const [o] = s;
  if (o === void 0) return r ? zYb("none") : void 0;
  if (MBl(o)) return;
  const a = llf(o);
  return a === void 0 ? void 0 : new JJr({
    selector: {
      case: "environmentPublicId",
      value: a
    }
  });
}
E(), Sn(), O_(), Bh(), Ale(), HX(), yoc(), eee(), mm();
var VYb = new Map();
function Jto(t) {
  if ("folderUri" in t) return t.folderUri.path;
  if ("workspaceUri" in t) return t.workspaceUri.path;
}
function KYb(t, e) {
  if (t) {
    const n = t.indexOf("wsl+");
    if (n >= 0) {
      const i = t.substring(n + 4);
      return i.length > 0 ? `WSL: ${i}` : "WSL";
    }
  }
  return e;
}
function i0x(t) {
  const e = new Map();
  for (const n of t) {
    const i = lTs(n),
      r = e.get(i);
    if (r) {
      r.push(n);
      continue;
    }
    e.set(i, [n]);
  }
  return e;
}
function r0x(t, e, n, i, r = VYb) {
  const s = new Map(),
    o = new Map(),
    a = (c, u) => {
      const d = u?.remoteAuthority ?? N0(i, c),
        h = c_(d),
        p = b4v(c, n, i),
        f = u?.header;
      switch (h.type) {
        case "local":
          {
            const g = oIi(c) ?? n.userHome({
              preferLocal: !0
            }).fsPath;
            let _ = g;
            if (oTs(c, f?.location?.value)) {
              const y = r.get(g),
                S = f?.location?.value?.type === "worktree" ? f.location.value.sourceRepoRootPath : void 0;
              _ = y ?? S ?? _;
            }
            const b = KWf(st.file(_));
            s.has(b) || s.set(b, {
              id: `local:${_}`,
              label: _,
              targetType: "local",
              openable: _ === g ? p.openable : {
                folderUri: st.file(_)
              },
              remoteAuthority: void 0
            });
            break;
          }
        case "remote-ssh":
          {
            const g = Jto(p.openable),
              _ = KYb(p.remoteAuthority, h.host),
              b = `${_}|${g ?? ""}`;
            o.has(b) || o.set(b, {
              id: `ssh:${b}`,
              label: _,
              description: g,
              targetType: "ssh",
              openable: p.openable,
              remoteAuthority: p.remoteAuthority
            });
            break;
          }
        case "remote-wsl":
          {
            const g = Jto(p.openable),
              _ = KYb(p.remoteAuthority, h.host),
              b = `${_}|${g ?? ""}`;
            o.has(b) || o.set(b, {
              id: `wsl:${b}`,
              label: _,
              description: g,
              targetType: "wsl",
              openable: p.openable,
              remoteAuthority: p.remoteAuthority
            });
            break;
          }
        case "dev-container":
          {
            const g = Jto(p.openable),
              _ = `${h.name}|${g ?? ""}`;
            o.has(_) || o.set(_, {
              id: `dev-container:${_}`,
              label: h.name,
              description: g,
              targetType: "dev-container",
              openable: p.openable,
              remoteAuthority: p.remoteAuthority
            });
            break;
          }
        case "background-agent":
          {
            const g = Jto(p.openable),
              _ = `${h.bcId}|${g ?? ""}`;
            o.has(_) || o.set(_, {
              id: `background-agent:${_}`,
              label: "Cloud",
              description: g,
              targetType: "background-agent",
              openable: p.openable,
              remoteAuthority: p.remoteAuthority
            });
            break;
          }
        default:
          {
            const g = h;
          }
      }
    };
  for (const c of t.projects) lS(c) && a(c.workspaceIdentifier, {
    remoteAuthority: c.remoteAuthority
  });
  const l = e && e.length > 0 ? e : t.headers;
  for (const c of l) a(c.environment.value, {
    header: c
  });
  return [...s.values(), ...o.values()];
}
function YYb(t, e, n, i, r = VYb) {
  const s = i0x(e);
  return new Map(t.map(o => [o.id, r0x(o, s.get(o.id), n, i, r)]));
}
function s0x() {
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
var Fau = {
  surface: "sidebar"
};
async function o0x({
  commandBridgeService: t,
  header: e,
  onSelectAgent: n,
  selectedAgentId: i
}) {
  return !jf(e) || i !== e.id && !(await n(e.id, {
    markAgentReadOnOpen: !0,
    resetSelectedSubagent: !0,
    origin: Fau
  })) ? !1 : (t.emit({
    type: "newProjectSubagentRequested",
    payload: {
      source: "sidebar_context",
      ownerAgentId: e.id
    }
  }), !0);
}
async function a0x({
  agentRepositoryService: t,
  logService: e,
  onSelectAgent: n,
  parentAgentId: i,
  setLastFocusedComposerId: r,
  subagentId: s
}) {
  return (await n(i, {
    selectedSubComposerId: s,
    origin: Fau
  })) ? (t.markAgentRead(s).catch(a => {
    e.error("[GlassSidebar] Failed to mark agent as read:", a);
  }), r(s), !0) : !1;
}
function XYb(t, e, n) {
  return !n || e.length === 0 ? () => {} : (t(i => {
    const r = new Set(i);
    for (const s of e) r.add(s);
    return r;
  }), () => {
    t(i => {
      const r = new Set(i);
      for (const s of e) r.delete(s);
      return r;
    });
  });
}
function l0x(t) {
  const {
      onSelectAgent: e,
      onNewAgent: n,
      onNewAgentInNewWindowProp: i,
      onNewAgentInWorkspaceProp: r,
      onNewAgentInWorkspaceInNewWindowProp: s,
      groupBy: o,
      hasActiveSidebarFilter: a,
      workspaceCollectionService: l,
      agentRepositoryService: c,
      setHiddenAgentIds: u,
      removeArchivedPinnedAgentIds: d,
      showingArchivedAgents: h,
      archivedOnlyFilter: p,
      itemMoveAnimationActive: f,
      hostService: g,
      pathService: _,
      analyticsService: b,
      fileDialogService: y,
      fileService: S,
      notificationService: k,
      glassChatPopoutService: w,
      openAgentInWindowEnabled: T,
      holdUnreadPlacementOnOpen: I
    } = t,
    A = Qe(Jp),
    P = Qe($Wi),
    M = Qe(tg),
    N = Qe(Kce),
    O = Qe(Lc),
    U = Qe(iu),
    j = Qe(ll),
    $ = Qe(no),
    H = Qe(Sb),
    W = Qe(Fv),
    z = Qe(tsu),
    K = Qe($7n),
    G = Qe(vee),
    Y = Qe(BC),
    {
      handleRenameAgent: Q
    } = Vin(),
    X = KM(Oe => YYb([Oe], c.agents.value, _, M).get(Oe.id) ?? [], [c, _, M]),
    ee = KM(Oe => N.getMigrationTargetsForAgent(Oe), [N]),
    te = KM(() => {
      if (b?.trackEvent("agent_layout.new_agent_clicked", {
        source: "sidebar"
      }), n) {
        n();
        return;
      }
      e(void 0);
    }, [n, e, b]),
    ie = KM(Oe => {
      b?.trackEvent("unified_sidebar.agent_clicked"), I(Oe);
    }, [b, I]),
    re = KM((Oe, Je) => {
      if (ie(Oe), jf(Oe)) {
        const it = G.getOpenSubagentIds(Oe.id).length;
        if (b?.trackEvent("glass.projects.parent_selected", {
          hadOpenThreads: it > 0,
          openThreadCount: it,
          alreadySelected: A.getActiveAgentId() === Oe.id
        }), ABb(Oe.id, Je?.selectIntent)) {
          vin({
            header: Oe,
            agentRepositoryService: c,
            logService: O
          });
          return;
        }
      }
      i7n({
        header: Oe,
        onSelectAgent: e,
        promoteEmptyStateDraft: Je?.promoteEmptyStateDraft,
        selectionInputTimeStampMs: Je?.inputTimeStampMs,
        origin: Fau
      });
    }, [c, b, ie, A, O, e, G]),
    se = KM(async Oe => {
      await o0x({
        commandBridgeService: j,
        header: Oe,
        onSelectAgent: e,
        selectedAgentId: A.getActiveAgentId()
      });
    }, [j, A, e]),
    oe = KM(async (Oe, Je, it) => {
      b?.trackEvent("unified_sidebar.agent_clicked");
      const rt = !G.getOpenSubagentIds(Oe).includes(Je),
        Ke = await a0x({
          agentRepositoryService: c,
          logService: O,
          onSelectAgent: e,
          parentAgentId: Oe,
          setLastFocusedComposerId: nt => $.setLastFocusedComposerId(nt),
          subagentId: Je
        });
      if (Ke) {
        Z$n({
          projectAgentId: Oe,
          agentId: Je,
          forceSplit: it,
          queueIfDetached: !0
        });
        const nt = c.getAgentHeader(Je);
        b?.trackEvent("glass.projects.thread_opened", {
          projectId: Oe,
          threadId: Je,
          source: "sidebar_row",
          threadKind: nt !== void 0 && y1(nt) ? "fork" : "plain",
          childEnvironment: _dt({
            agentId: Je,
            header: nt
          }),
          surface: "sidebar",
          forcedSplit: it,
          firstOpen: rt
        });
      }
      return Ke;
    }, [c, b, $, O, e, G]),
    le = KM((Oe, Je) => {
      const it = c.getAgentHeader(Je),
        rt = it?.conversationState.value?.turns.length;
      G.close({
        parentAgentId: Oe,
        subagentId: Je
      }), c.discardSubagentIfEmpty(Je).then(Ke => {
        b?.trackEvent("glass.projects.thread_closed", {
          projectId: Oe,
          threadId: Je,
          ...(rt !== void 0 ? {
            turnCountAtClose: rt
          } : {}),
          surface: "sidebar",
          threadKind: it !== void 0 && y1(it) ? "fork" : "plain",
          outcome: Ke ? "discarded_empty" : "hidden",
          batchSize: 1,
          source: "sidebar_row"
        });
      }).catch(Sr);
    }, [c, b, G]),
    ce = KM(async Oe => {
      T && (b?.trackEvent("unified_sidebar.agent_clicked"), await qYb({
        header: Oe,
        source: "sidebar",
        agentRepositoryService: c,
        analyticsService: b,
        glassChatPopoutService: w,
        logService: O
      }));
    }, [c, b, w, O, T]),
    ae = KM(async Oe => {
      b?.trackEvent("glass.ide_window.opened", {
        source: "sidebar_workspace_menu"
      });
      try {
        await Dqw(g, Oe);
      } catch (Je) {
        O.error("[GlassSidebar] Failed to open workspace:", Je);
      }
    }, [b, g, O]),
    de = KM(Oe => {
      r?.(Oe);
    }, [r]),
    ue = KM(async Oe => {
      if (T) {
        b?.trackEvent("agent_layout.open_agent_in_new_window_clicked", {
          source: "sidebar"
        });
        try {
          await Oe();
        } catch (Je) {
          O.error("[GlassSidebar] Failed to open new agent pop-out:", Je);
        }
      }
    }, [b, O, T]),
    pe = KM(async () => {
      i && (await ue(i));
    }, [i, ue]),
    me = KM(async Oe => {
      s && (await ue(() => s(Oe)));
    }, [s, ue]),
    fe = KM(async (Oe, Je = "hover") => {
      const it = Oe.id;
      let rt;
      try {
        if ((await K.archiveAgentWithUndoToast({
          agentId: it,
          agentName: Oe.name.value,
          source: Oe.source,
          archiveOptions: {
            closePullRequest: !1,
            cleanupWorktrees: !0
          },
          onDidConfirmArchive: () => {
            rt = XYb(u, [it], !h);
          },
          onDidUndoError: Sr
        })) !== "archived") return;
        jf(Oe) && b?.trackEvent("glass.projects.archive_toggled", {
          action: "archived",
          source: Je,
          openThreadCount: G.getOpenSubagentIds(Oe.id).length
        }), d([it]);
      } catch (Ke) {
        Sr(Ke);
      } finally {
        rt?.();
      }
    }, [b, K, u, d, h, G]),
    be = KM(async (Oe, Je) => {
      if (Oe.length === 0) return;
      const it = !a && Je?.section !== void 0 ? t0x(Je.section, o) : void 0,
        rt = Oe.map(ze => ze.id);
      let Ke, nt;
      try {
        const ze = await K.archiveAgentsWithUndoToast({
          agents: Oe.map(ct => ({
            agentId: ct.id,
            source: ct.source
          })),
          label: Je?.label,
          archiveOptions: {
            closePullRequest: !1,
            cleanupWorktrees: !0
          },
          archiveMore: it === void 0 ? void 0 : () => Y.archiveCloudAgentsInScope(it),
          onDidConfirmArchive: async () => {
            Ke = gYb(h ? [] : rt, f), await Ke.done, nt = XYb(u, rt, !h);
          },
          onDidUndoError: Sr
        });
        ze.length > 0 && d(ze);
      } catch (ze) {
        Ke?.abort(), Sr(ze);
      } finally {
        nt?.();
      }
    }, [Y, K, o, a, f, d, u, h]),
    ge = KM(async (Oe, Je = "hover") => {
      const it = Oe.id,
        rt = p;
      let Ke;
      rt && (Ke = _Y_(P.getVisibleAgentIds(), new Set([it]), it));
      const nt = gYb(rt ? [it] : [], f);
      await nt.done;
      let ze = !1;
      try {
        await c.unarchiveAgent(it), ze = !0, jf(Oe) && b?.trackEvent("glass.projects.archive_toggled", {
          action: "unarchived",
          source: Je,
          openThreadCount: G.getOpenSubagentIds(Oe.id).length
        });
      } catch (ct) {
        nt.abort(), O.error("[GlassSidebar] Failed to unarchive agent:", ct);
      } finally {
        ze && rt && A.getActiveAgentId() === it && e(Ke);
      }
    }, [c, b, p, A, f, O, e, G, P]),
    _e = KM(async Oe => {
      if (e7n(Oe)) try {
        try {
          var Je = s0x();
          const it = Je.u(await c.duplicateAgent(Oe.id));
          e(it.header.id);
        } catch (it) {
          Je.e = it;
        } finally {
          Je.d();
        }
      } catch (it) {
        const rt = Bkl(it);
        if (rt !== void 0) {
          e(rt);
          return;
        }
        if (Ra(it)) return;
        O.error("[GlassSidebar] Failed to duplicate agent:", it), k.error("Failed to fork agent. Please try again.");
      }
    }, [c, k, e, O]),
    Ee = KM(async (Oe, Je, it) => {
      await Q(Oe, Je), it !== void 0 && jf(Oe) && b?.trackEvent("glass.projects.renamed", {
        phase: "post_create",
        source: it
      });
    }, [b, Q]),
    ye = KM(async Oe => {
      try {
        await dlt(c, Oe.id, async Je => {
          await jjb(Je, H, k);
        });
      } catch (Je) {
        O.error("[GlassSidebar] Failed to copy agent messages:", Je);
      }
    }, [c, H, O, k]),
    Te = KM(async ({
      text: Oe,
      description: Je
    }) => {
      try {
        await H.writeText(Oe);
      } catch (it) {
        O.error(`[GlassSidebar] Failed to copy agent ${Je}:`, it);
      }
    }, [H, O]),
    Ce = KM(async Oe => {
      const Je = SRi(Oe.trackedGitRepos.value);
      Je && (await Te({
        text: Je,
        description: "branch"
      }));
    }, [Te]),
    De = KM(Oe => z.copyPreferredLink(Oe), [z]),
    Re = KM(async Oe => {
      Oe.source === "cloud" && (await Te({
        text: OEt(Oe.id, W.getWebsiteUrl()),
        description: "web link"
      }));
    }, [Te, W]),
    Me = KM(async Oe => {
      Oe.source === "cloud" && (await Te({
        text: pgl(Oe.id),
        description: "deeplink"
      }));
    }, [Te]),
    Fe = KM(async Oe => {
      await Te({
        text: Oe.id,
        description: "ID"
      });
    }, [Te]),
    we = KM(async Oe => {
      if (Oe.source === "local") try {
        await dlt(c, Oe.id, Je => Ujb(Je, U));
      } catch (Je) {
        O.error("[GlassSidebar] Failed to share agent:", Je);
      }
    }, [c, U, O]),
    $e = KM(async Oe => {
      if (!kru(Oe.source)) {
        Oe.source !== "draft" && k.error(wru(Oe.source));
        return;
      }
      try {
        await Cru(Je => c.writeAgentExport(Oe.id, Je, S), Iat(Oe.name.value), {
          fileDialogService: y,
          notificationService: k,
          pathService: _
        });
      } catch (Je) {
        O.error("[GlassSidebar] Failed to export agent:", Je);
      }
    }, [c, _, y, S, k, O]),
    Le = KM((Oe, Je) => {
      Oe.source !== "draft" && N.migrateAgent({
        sourceAgentId: Oe.id,
        targetEnvironment: Je.environment,
        targetLabel: Je.label,
        entrypoint: "sidebar_move_to_menu"
      });
    }, [N]),
    qe = KM(async Oe => {
      try {
        await c.markAgentRead(Oe.id);
      } catch (Je) {
        O.error("[GlassSidebar] Failed to mark agent as read:", Je);
      }
    }, [c, O]),
    Ue = KM(async Oe => {
      try {
        await c.markAgentUnread(Oe.id);
      } catch (Je) {
        O.error("[GlassSidebar] Failed to mark agent as unread:", Je);
      }
    }, [c, O]),
    Pe = KM(async () => {
      b?.trackEvent("unified_sidebar.mark_all_read_clicked");
      try {
        await c.markAllAgentsRead();
      } catch (Oe) {
        O.error("[GlassSidebar] Failed to mark all agents as read:", Oe);
      }
    }, [c, b, O]);
  return {
    handleNewAgentClick: te,
    handleNewAgentInNewWindow: pe,
    beginSidebarAgentOpen: ie,
    handleSelectAgent: re,
    handleSelectProjectSubagent: oe,
    handleCloseProjectSubagent: le,
    handleOpenAgentInNewWindow: ce,
    getOpenWorkspaceTargets: X,
    getMigrationTargetsForAgent: ee,
    handleOpenWorkspaceInNewWindow: ae,
    handleNewAgentInWorkspace: de,
    handleNewAgentInWorkspaceInNewWindow: me,
    handleArchiveAgent: fe,
    handleArchiveAgents: be,
    handleUnarchiveAgent: ge,
    handleDuplicateAgent: _e,
    handleNewProjectThread: se,
    handleCopyAgentMessages: ye,
    handleCopyAgentBranch: Ce,
    handleCopyAgentPullRequestLink: De,
    handleCopyAgentWebLink: Re,
    handleCopyAgentDeeplink: Me,
    handleCopyAgentId: Fe,
    handleShareAgent: we,
    handleExportAgent: $e,
    handleMigrateAgent: Le,
    handleRenameAgent: Ee,
    handleMarkAgentRead: qe,
    handleMarkAgentUnread: Ue,
    handleMarkAllAgentsRead: Pe
  };
}
E(), MP(), QDe();
import { useMemo as c0x } from "./react-runtime/react/esm-index-production.js";
function u0x(t, e) {
  const n = cN(),
    i = t.settings.groupBy === "time" ? n : 0;
  return c0x(() => MYe(JGb({
    ...t,
    now: i
  }), e), [t.headers, t.sidebarProjects, t.removedProjects, t.settings, t.policy, t.transientState, t.draftPolicy, t.draftMembership, t.workspaceMetadataService, t.locationGroupingInfo, t.mirrorSourceForgeByRepoKey, t.catalogMirrorPairs, t.agentPrPeeker, e, i]);
}
E();
import { c as d0x } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as QYb } from "./react-runtime/react/esm-index-production.js";
CEe(), E(), MP();
import { c as h0x } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as p0x } from "./react-runtime/react/esm-index-production.js";
var m0x = 10080 * 60 * 1e3,
  f0x = new Set();
function g0x(t, e) {
  const n = e - m0x,
    i = new Set();
  for (const r of t) r.headers.length > 0 && r.headers.every(s => s.lastUpdatedAt.value < n) && i.add(r.id);
  return i;
}
function v0x(t, e) {
  const n = h0x(4),
    i = cN(),
    [r] = p0x(i);
  let s;
  return n[0] !== e || n[1] !== r || n[2] !== t ? (s = e ? g0x(t, r) : f0x, n[0] = e, n[1] = r, n[2] = t, n[3] = s) : s = n[3], Pau(s);
}
var _0x = new Set();
function b0x(t) {
  const e = d0x(23),
    {
      effectiveGroupBy: n,
      sidebarSettings: i,
      onSettingsChange: r,
      filterEmptyCollapse: s,
      isLocalAgentScanComplete: o,
      displayOrderedUnpinnedGroupedContent: a
    } = t;
  let l;
  e[0] !== n || e[1] !== i.collapsedSectionIdsByGroupBy ? (l = new Set(jvc(i.collapsedSectionIdsByGroupBy[n] ?? [])), e[0] = n, e[1] = i.collapsedSectionIdsByGroupBy, e[2] = l) : l = e[2];
  const c = l,
    u = v0x(a, o),
    d = n === "repository" || n === "workspace" ? u : _0x,
    [h, p] = QYb(k0x);
  let f;
  e[3] !== a ? (f = new Map(a.filter(S0x).map(y0x)), e[3] = a, e[4] = f) : f = e[4];
  const g = Zou(f);
  let _;
  e[5] !== g ? (_ = N => g.get(N) ?? N, e[5] = g, e[6] = _) : _ = e[6];
  const b = _,
    [y, S] = QYb(!1),
    k = s.handleCollapse,
    w = s.resolveCollapsed;
  let T;
  e[7] !== n || e[8] !== k || e[9] !== r || e[10] !== b ? (T = (N, O) => {
    if (N === QZi) {
      S(O);
      return;
    }
    if (k(N, O)) return;
    const U = b(N);
    p(j => {
      const $ = new Map(j);
      return $.set(U, O), $;
    }), r(j => _PC(j, n, U, O));
  }, e[7] = n, e[8] = k, e[9] = r, e[10] = b, e[11] = T) : T = e[11];
  const I = T;
  let A;
  e[12] !== c || e[13] !== w || e[14] !== h || e[15] !== d ? (A = N => ayx({
    filterEmptyValue: w(N),
    transientValue: h.get(Wto(N)),
    isPersisted: c.has(Wto(N)),
    isStale: d.has(N.id)
  }), e[12] = c, e[13] = w, e[14] = h, e[15] = d, e[16] = A) : A = e[16];
  const P = A;
  let M;
  return e[17] !== I || e[18] !== c || e[19] !== y || e[20] !== P || e[21] !== h ? (M = {
    sectionCollapsedState: h,
    persistedCollapsedSectionIdSet: c,
    isPinnedCollapsed: y,
    resolveSectionCollapsed: P,
    onSectionCollapsedChange: I
  }, e[17] = I, e[18] = c, e[19] = y, e[20] = P, e[21] = h, e[22] = M) : M = e[22], M;
}
function y0x(t) {
  return [t.id, Wto(t)];
}
function S0x(t) {
  return t.persistenceId !== void 0;
}
function k0x() {
  return new Map();
}
E(), CEe(), IFs();
import { c as w0x } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as C0x } from "./react-runtime/react/esm-index-production.js";
function T0x(t) {
  const e = w0x(23),
    {
      effectiveGroupBy: n,
      sectionOrder: i,
      isWorkspaceSectionReorderEnabled: r,
      canPersistSectionOrder: s,
      sidebarSettingsRef: o,
      onSettingsChange: a
    } = t,
    {
      allSectionIds: l,
      effectiveSortGroupsBy: c,
      orderedSectionIds: u,
      persistedSectionOrder: d
    } = i;
  let h;
  e[0] !== n || e[1] !== r || e[2] !== a || e[3] !== o ? (h = w => {
    if (!r) return;
    const I = o.current.sectionOrderByGroupBy[n] ?? [],
      A = tl_(w, I);
    Ftn(I, A) || a(P => pl_(P, n, A));
  }, e[0] = n, e[1] = r, e[2] = a, e[3] = o, e[4] = h) : h = e[4];
  const p = h;
  let f, g;
  e[5] !== l || e[6] !== s || e[7] !== c || e[8] !== p ? (f = () => {
    !s || c !== "manual" || p(l);
  }, g = [l, s, c, p], e[5] = l, e[6] = s, e[7] = c, e[8] = p, e[9] = f, e[10] = g) : (f = e[9], g = e[10]), C0x(f, g);
  let _;
  e[11] !== n || e[12] !== a || e[13] !== d ? (_ = w => {
    const T = nPC(d, w);
    a(I => {
      const A = pl_(I, n, T);
      return vl_(A, "manual");
    });
  }, e[11] = n, e[12] = a, e[13] = d, e[14] = _) : _ = e[14];
  const b = _;
  let y;
  e[15] !== b || e[16] !== a || e[17] !== u ? (y = w => {
    if (w === "manual") {
      b(u);
      return;
    }
    a(T => vl_(T, w));
  }, e[15] = b, e[16] = a, e[17] = u, e[18] = y) : y = e[18];
  const S = y;
  let k;
  return e[19] !== b || e[20] !== u || e[21] !== S ? (k = {
    orderedSectionIds: u,
    reorderVisibleGroups: b,
    setGroupOrderMode: S
  }, e[19] = b, e[20] = u, e[21] = S, e[22] = k) : k = e[22], k;
}
E();
import { c as E0x } from "./react-runtime/react/esm-compiler-runtime-production.js";
E();
import { c as I0x } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as x0x } from "./react-runtime/react/esm-index-production.js";
function Bau(t, e) {
  if (t === e) return !0;
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function A0x(t, e) {
  return t.id === e.id && t.displayName === e.displayName && t.subtitle === e.subtitle && t.isOpen === e.isOpen && t.kind === e.kind && t.sectionIcon === e.sectionIcon && !!t.isFilterEmpty == !!e.isFilterEmpty && t.removalSource === e.removalSource && t.newAgentTargetSource === e.newAgentTargetSource && Bau(t.headers, e.headers) && Bau(t.projects, e.projects);
}
var R0x = {
  byId: new Map(),
  list: []
};
function ZYb(t, e) {
  const n = new Map(),
    i = t.map(r => {
      const s = e.byId.get(r.id),
        a = s !== void 0 && A0x(s, r) ? s : r;
      return n.set(r.id, a), a;
    });
  return {
    byId: n,
    list: Bau(e.list, i) ? e.list : i
  };
}
function P0x(t) {
  const e = I0x(5),
    {
      sections: n
    } = t;
  let i;
  e[0] !== n ? (i = () => {
    const o = ZYb(n, R0x);
    return {
      byId: o.byId,
      list: o.list,
      input: n
    };
  }, e[0] = n, e[1] = i) : i = e[1];
  const [r, s] = x0x(i);
  if (n !== r.input) {
    let o;
    e[2] !== n || e[3] !== r ? (o = ZYb(n, r), e[2] = n, e[3] = r, e[4] = o) : o = e[4];
    const a = o;
    return s({
      byId: a.byId,
      list: a.list,
      input: n
    }), a.list;
  }
  return r.list;
}
var JYb = new Map(),
  eXb = new Set();