function ecx() {
  const t = Vqb(17),
    e = Qe(i0),
    n = Qe($C),
    {
      openModal: i
    } = wee();
  let r;
  t[0] !== i ? (r = () => i("diagnostics"), t[0] = i, t[1] = r) : r = t[1];
  const s = r;
  let o;
  t[2] !== e ? (o = () => Yqb(e), t[2] = e, t[3] = o) : o = t[3];
  const [a, l] = Qlx(o);
  let c;
  t[4] !== e ? (c = () => {
    const b = Yqb(e);
    l(y => y.live === b.live && y.retained === b.retained ? y : b);
  }, t[4] = e, t[5] = c) : c = t[5];
  const u = c;
  let d, h;
  t[6] !== u || t[7] !== e ? (d = b => {
    b.add(e.onDidChangeDiagnostics(u));
  }, h = [u, e], t[6] = u, t[7] = e, t[8] = d, t[9] = h) : (d = t[8], h = t[9]), cx(d, h);
  let p;
  t[10] !== n || t[11] !== u ? (p = {
    hostService: n,
    tick: u,
    intervalMs: Zlx
  }, t[10] = n, t[11] = u, t[12] = p) : p = t[12], CJt(p);
  const f = `${a.live}/${a.retained}`,
    g = a.retained > 0 ? "red" : "primary";
  let _;
  return t[13] !== s || t[14] !== f || t[15] !== g ? (_ = Kqb(UHn, {
    label: "WB",
    value: f,
    valueColor: g,
    width: "5ch",
    onClick: s,
    tooltip: "Workbenches: live / retained after close. Click to open Workspace Diagnostics."
  }), t[13] = s, t[14] = f, t[15] = g, t[16] = _) : _ = t[16], _;
}
E();
import { createElement as tcx } from "./react-runtime/react/esm-index-production.js";
var Xqb = null;
function Qqb() {
  return Xqb !== null;
}
function ncx(t) {
  const e = Xqb;
  return e ? tcx(e, t) : null;
}
E();
import { c as icx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { startTransition as rcx, useEffect as scx, useState as ocx } from "./react-runtime/react/esm-index-production.js";
function acx(t, e) {
  const n = icx(4),
    i = e === void 0 ? !0 : e,
    [r, s] = ocx(yQ.getSnapshot);
  let o, a;
  return n[0] !== t || n[1] !== i ? (o = () => {
    if (!i) return;
    const l = yQ.subscribe(() => {
      rcx(() => {
        s(yQ.getSnapshot());
      });
    });
    return yQ.setAppVersion(t), yQ.acquire(), () => {
      l(), yQ.release();
    };
  }, a = [t, i], n[0] = t, n[1] = i, n[2] = o, n[3] = a) : (o = n[2], a = n[3]), scx(o, a), r;
}
import { jsx as Iq, jsxs as cou } from "./react-runtime/react/esm-jsx-runtime-production.js";
function lcx() {
  const t = Qe(gDt),
    e = Qe(iu),
    n = Qe(Sb),
    i = Qe(jC),
    r = Qe(Pr),
    s = i.enableSmokeTestDriver === !0,
    o = acx(t.version, !s);
  Gax(() => (zqb(!s), () => {
    zqb(!1);
  }), [s]);
  const [a, l] = eou(!1),
    [c, u] = eou(!1),
    [d, h] = eou(!1),
    p = qax(null),
    f = Op(rWl),
    g = Pme(Bct),
    _ = Pme(Uct),
    b = (z1s() && Fct(_) ? _ : void 0) ?? (Fct(g) ? g : "stable"),
    y = sR0(b, !i.isBuilt),
    S = OHn(() => {
      e.executeCommand(inv);
    }, [e]),
    k = OHn(() => {
      e.executeCommand(rWl);
    }, [e]),
    w = _l("cursor_new_colors"),
    T = w ? "Disable newColors palette" : "Enable newColors palette",
    I = OHn(O => r.setFeatureFlagOverride("cursor_new_colors", O), [r]),
    A = OHn(O => n.writeText(O), [n]),
    P = Qqb(),
    M = OHn(() => {
      Qqb() && (h(!0), u(O => !O));
    }, []),
    N = OHn(O => {
      if (O.uri) try {
        const U = st.parse(O.uri),
          j = O.line ?? 1,
          $ = O.column ?? 1,
          H = {
            selection: {
              startLineNumber: j,
              startColumn: $,
              endLineNumber: j,
              endColumn: $
            }
          };
        e.executeCommand("_workbench.open", U, [void 0, H]);
      } catch {}
    }, [e]);
  return s ? null : cou("footer", {
    "data-component": "glass-dev-performance-toolbar",
    className: "glass-12h1iku glass-1n2onr6 glass-68pp3s glass-78zum5 glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-6s0dn4 glass-1oot3zn glass-h8yej3 glass-1fgtraw glass-exx8yu glass-1jkygx glass-18d9i69 glass-1o7kk3e glass-178xt8z glass-13fuv20 glass-1aeic0j glass-f1vpex glass-lvsv26",
    children: [Iq(xlx, {
      appNameShort: t.nameShort,
      appVersion: t.version,
      cdpPort: i.cdpPort,
      devLabel: i.devLabel,
      releaseChannel: y,
      copyText: A
    }), cou("div", {
      "data-component": "glass-dev-performance-toolbar-metrics",
      className: "glass-3nfvp2 glass-6s0dn4 glass-1jlwbde glass-euugli glass-8x9d4c glass-b3r6kr",
      children: [Iq(Alx, {
        metrics: o
      }), Iq(klx, {
        metrics: o
      }), Iq(Blx, {
        interactionLatency: o.interactionLatency
      }), Iq(Rlx, {
        metrics: o
      }), Iq(Plx, {
        metrics: o,
        onClick: P ? M : void 0
      }), Iq(Mlx, {}), Iq(Jlx, {})]
    }), cou("div", {
      "data-component": "glass-dev-performance-toolbar-trailing",
      className: "glass-1n2onr6 glass-78zum5 glass-kh2ocl glass-6s0dn4 glass-11twubx",
      children: [a ? Iq(zlx, {
        triggerRef: p,
        onRequestClose: () => l(!1)
      }) : null, Iq(Cs, {
        content: Iq(to, {
          title: T,
          subtitle: "Local override of cursor_new_colors"
        }),
        children: Iq(D_e, {
          "aria-label": T,
          icon: "paint-roller",
          size: "sm",
          frame: "container",
          pressed: w,
          onPressedChange: I
        })
      }), Iq(co, {
        ref: p,
        icon: "question-circle",
        size: "sm",
        variant: "ghost",
        frame: "container",
        "aria-label": "What do these metrics mean?",
        "aria-expanded": a,
        onClick: () => l(O => !O)
      }), Iq(Cs, {
        content: Iq(to, {
          title: "Application storage"
        }),
        children: Iq(co, {
          "aria-label": "Application storage",
          icon: "database",
          onClick: S,
          size: "sm",
          variant: "ghost",
          frame: "container"
        })
      }), Iq(Cs, {
        content: Iq(to, {
          shortcut: f,
          title: "Hide Performance Bar"
        }),
        children: Iq(co, {
          "aria-label": "Hide Performance Bar",
          icon: "chevron-down",
          onClick: k,
          size: "sm",
          variant: "ghost",
          frame: "container"
        })
      })]
    }), d ? Iq(Wax, {
      fallback: null,
      children: Iq(ncx, {
        open: c,
        onClose: () => u(!1),
        onOpenLocation: N,
        copyText: A
      })
    }) : null]
  });
}
E(), _a(), gu(), bi(), Ve(), QHi(), OM(), ul(), Eie(), $ze(), zd(), pu(), Yn(), Dp(), bPc(), xc(), dy(), dx(), DX(), mm(), WO();
import { c as ccx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Zqb, useRef as ucx, useState as dcx } from "./react-runtime/react/esm-index-production.js";
function hcx(t, e, n, i) {
  const r = n !== void 0 ? tMT(n) : uPc(i ?? (t !== void 0 && LNn(t) ? "host" : "pod"));
  return iMT({
    agentName: t?.name.value,
    headline: r,
    otherAgents: e
  });
}
var Jqb = [];
function uou(t, e, n) {
  const i = t.get(n);
  i !== void 0 && (t.delete(n), i.handle.close(), e(r => r.filter(s => s !== i)));
}
function ezb(t, e, n, i) {
  return dlt(t, e, async r => i(await AG(r.workspaceFactory, n, tme)));
}
function pcx(t, e, n) {
  return e !== void 0 && L9e(e, i => n.getAgentHeader(i), {
    activeAgentId: t
  }) === t;
}
function mcx(t, e, n) {
  return ezb(n, t, Oc.Commands | Oc.Editor, async i => {
    let r = pcx(t, e, n) ? e : void 0;
    r === void 0 && (await t9(i, iu).executeCommand("glass.openAgentById", t), r = t), t9(i, dh).openMachineTab({
      bcId: r,
      ownerAgentId: r
    });
  });
}
function fcx(t) {
  const e = ccx(11),
    n = _l(U1r),
    i = Qe(u7n),
    r = Qe(oa);
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = new Map(), e[0] = s) : s = e[0];
  const o = ucx(s),
    [a, l] = dcx(Jqb);
  let c, u;
  e[1] !== r || e[2] !== n || e[3] !== i ? (c = () => {
    if (!n) return;
    const p = o.current;
    let f = !1;
    const g = i.watchLiveAgents(),
      _ = new Pt(),
      b = (w, T, I, A) => {
        const [P] = T,
          M = P === void 0 ? "" : P,
          N = I.current.pressure === "high" ? I : void 0,
          O = t9(A, el).notify({
            id: `${oGg}${w}`,
            severity: ii.Warning,
            priority: $S.URGENT,
            sticky: !0,
            closeNotificationOnToastDismiss: !0,
            message: hcx(r.getAgentHeader(M), T.length - 1, N, i.getKnownScope(M)),
            toastDescription: N === void 0 ? void 0 : rMT(N)
          }),
          U = {
            machine: w,
            primary: M,
            handle: O
          };
        p.set(w, U), l($ => [...$, U]);
        const j = _.add(O.onDidClose(() => {
          _.delete(j), p.get(w) === U && (p.delete(w), l($ => $.filter(H => H !== U)));
        }));
      },
      y = w => !f && i.getMachinePressure(w) === "high" && !p.has(w),
      S = w => {
        const {
          machine: T,
          bcIds: I
        } = w;
        if (w.pressure === "none") {
          uou(p, l, T);
          return;
        }
        if (w.pressure === void 0) {
          w.replacedBy !== void 0 && uou(p, l, T);
          return;
        }
        const [A] = I;
        if (w.usage === void 0 || A === void 0 || p.has(T)) return;
        const P = w.usage;
        ezb(r, A, Oc.Composer, M => {
          y(T) && b(T, I, P, M);
        }).catch(Sr);
      },
      k = i.onDidChangePressure(S);
    for (const w of i.currentMachinePressures()) S(w);
    return () => {
      f = !0, k.dispose(), g.dispose(), _.dispose();
      for (const w of p.values()) w.handle.close();
      p.clear(), l(Jqb);
    };
  }, u = [r, n, i], e[1] = r, e[2] = n, e[3] = i, e[4] = c, e[5] = u) : (c = e[4], u = e[5]), Zqb(c, u);
  let d, h;
  e[6] !== r || e[7] !== a || e[8] !== t ? (d = () => {
    for (const p of a) p.handle.updateActions({
      primary: [Cf({
        id: "cursor.cloudAgent.machinePressure.viewMachineInfo",
        label: nU_,
        run: async () => {
          uou(o.current, l, p.machine), await mcx(p.primary, t, r);
        }
      })]
    });
  }, h = [r, a, t], e[6] = r, e[7] = a, e[8] = t, e[9] = d, e[10] = h) : (d = e[9], h = e[10]), Zqb(d, h);
}
E(), Rt(), xCs(), bEs(), P5n();
import { c as gcx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as dou } from "./react-runtime/react/esm-jsx-runtime-production.js";
var tzb = t => dou(vcx, {
  ...t
});
function vcx(t) {
  const e = gcx(4),
    {
      projectId: n,
      taskId: i
    } = t;
  let r;
  e[0] !== n ? (r = {
    agentId: n,
    isDraftAgent: !1,
    isProjectStore: !0
  }, e[0] = n, e[1] = r) : r = e[1];
  const s = qeC(r, i);
  let o;
  return e[2] !== s ? (o = s === void 0 ? dou(y$g, {}) : dou($t, {
    "aria-hidden": !0,
    name: _Es(s),
    style: zW
  }), e[2] = s, e[3] = o) : o = e[3], o;
}
P5n(), E(), Rs(), Yn(), t5n(), pHs();
import { c as _cx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as bcx } from "./react-runtime/react/esm-index-production.js";
function ycx() {
  const t = _cx(3),
    e = Qe(ts);
  let n, i;
  return t[0] !== e ? (n = () => {
    const r = Scx;
    e.addLoginChangedListener(r);
    const s = e.onDidChangeTeamIds(r),
      o = e.onDidChangeActiveTeamId(r);
    return () => {
      e.removeLoginChangedListener(r), s.dispose(), o.dispose();
    };
  }, i = [e], t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]), bcx(n, i), null;
}
function Scx() {
  pGw(), $HT();
}
E(), Rt(), Yn(), ree();
import { c as kcx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as wcx } from "./react-runtime/react/esm-index-production.js";
function nzb(t) {
  const e = kcx(6),
    {
      vscodeWindowId: n
    } = t,
    {
      alert: i,
      dismissAll: r
    } = XGe(),
    s = Qe(zX);
  let o, a;
  return e[0] !== i || e[1] !== r || e[2] !== s || e[3] !== n ? (o = () => {
    const l = s.registerWindowDelegate(n, {
      alert: i,
      dismissAll: r
    });
    return () => l.dispose();
  }, a = [s, i, r, n], e[0] = i, e[1] = r, e[2] = s, e[3] = n, e[4] = o, e[5] = a) : (o = e[4], a = e[5]), wcx(o, a), null;
}
E(), nee(), nen(), qn(), Mqg(), QOi();
import { c as Ccx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Tcx, useRef as hou, useState as Ecx } from "./react-runtime/react/esm-index-production.js";
E(), nee();
function Icx({
  rect: t,
  itemIndex: e,
  activeIndex: n,
  pointerY: i
}) {
  return e < n ? t.top : e > n ? t.bottom : Math.abs(i - t.top) < Math.abs(i - t.bottom) ? t.top : t.bottom;
}
function xcx(t, e) {
  if (!t.pointerCoordinates) return JAt(t);
  const n = e.get(t.active.id);
  if (n === void 0) return JAt(t);
  const i = t.pointerCoordinates.y;
  let r;
  for (const s of t.droppableContainers) {
    const o = e.get(s.id),
      a = t.droppableRects.get(s.id);
    if (o !== void 0 && a) {
      const l = Icx({
          rect: a,
          itemIndex: o,
          activeIndex: n,
          pointerY: i
        }),
        c = Math.abs(i - l);
      (r === void 0 || c < r.data.value) && (r = {
        id: s.id,
        data: {
          droppableContainer: s,
          value: c
        }
      });
    }
  }
  return r ? [r] : JAt(t);
}
B$v(), E();
function Acx(t, e) {
  if (t.length <= 1) return [...t];
  let n = t[0],
    i = e(n.id) ?? Number.POSITIVE_INFINITY;
  for (let r = 1; r < t.length; r++) {
    const s = e(t[r].id) ?? Number.POSITIVE_INFINITY;
    s < i && (n = t[r], i = s);
  }
  return [n];
}
Xye();
import { jsx as sto, jsxs as Rcx } from "./react-runtime/react/esm-jsx-runtime-production.js";
function oto(t, e, n) {
  return t({
    ...e,
    droppableContainers: e.droppableContainers.filter(i => k5(i.data.current)?.kind === n)
  });
}
var Pcx = t => {
  const e = k5(t.active.data.current);
  if (e?.kind === "sidebar-section") {
    const o = t.droppableContainers.filter(l => k5(l.data.current)?.kind === "sidebar-section"),
      a = new Map(o.flatMap(l => k5(l.data.current)?.kind === "sidebar-section" && Z3w(l) ? [[l.id, l.data.current.sortable.index]] : []));
    return xcx({
      ...t,
      droppableContainers: o
    }, a);
  }
  if (e?.kind === "task") return IZt({
    ...t,
    droppableContainers: t.droppableContainers.filter(o => {
      const a = k5(o.data.current);
      return a?.kind === "task-status" && a.scope === e.scope;
    })
  });
  if (e?.kind === "task-status-section") {
    const o = {
        ...t,
        droppableContainers: t.droppableContainers.filter(l => {
          const c = k5(l.data.current);
          return c?.kind === "task-status-section" && c.scope === e.scope;
        })
      },
      a = IZt(o);
    return a.length > 0 ? a : JAt(o);
  }
  if (!y5n(e)) return [];
  const n = Acx(oto(IZt, t, "agent-panel"), o => {
    const a = t.droppableRects.get(o);
    return a === void 0 ? void 0 : a.width * a.height;
  });
  if (n.length > 0) return n;
  if (e.kind !== "sidebar-agent") return [];
  const i = oto(IZt, t, "project-agent");
  if (i.length > 0) return i;
  const r = oto(IZt, t, "pinned-container");
  if (r.length > 0) return r;
  const s = oto(IZt, t, "sidebar-background");
  if (s.length > 0 && e.dropSectionId) {
    const o = JAt({
      ...t,
      droppableContainers: t.droppableContainers.filter(a => {
        const l = k5(a.data.current);
        return l?.kind === "sidebar-agent-section" && l.sectionId === e.dropSectionId;
      })
    });
    if (o.length > 0) return o;
  }
  return s;
};
function Mcx(t) {
  const e = Ccx(20),
    {
      children: n
    } = t,
    i = hou(null),
    {
      engage: r,
      release: s
    } = F$v(i, "grabbing");
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    activationConstraint: {
      distance: 8
    }
  }, e[0] = o) : o = e[0];
  const a = L7l(N7l(rLn, o)),
    l = hou(void 0),
    c = hou(void 0);
  let u;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (u = () => {
    c.current?.dispose(), c.current = void 0, l.current = void 0;
  }, e[1] = u) : u = e[1];
  const d = u;
  let h, p;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (h = () => d, p = [d], e[2] = h, e[3] = p) : (h = e[2], p = e[3]), Tcx(h, p);
  let f;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (f = () => l.current, e[4] = f) : f = e[4];
  const g = f,
    [_] = Ecx(Dcx);
  let b;
  e[5] !== r ? (b = P => {
    const M = k5(P.active.data.current);
    (M?.kind === "sidebar-section" || M?.kind === "task" || M?.kind === "task-status-section" || y5n(M)) && r();
    const N = P.activatorEvent;
    y5n(M) && BXd(N) && (d(), l.current = {
      x: N.clientX,
      y: N.clientY
    }, c.current = si(Qr(N), Mr.POINTER_MOVE, O => {
      l.current = {
        x: O.clientX,
        y: O.clientY
      };
    }, !0));
  }, e[5] = r, e[6] = b) : b = e[6];
  const y = b;
  let S;
  e[7] !== s ? (S = () => {
    s(), d();
  }, e[7] = s, e[8] = S) : S = e[8];
  const k = S;
  let w;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (w = sto("span", {
    "aria-hidden": !0,
    hidden: !0,
    ref: i
  }), e[9] = w) : w = e[9];
  let T;
  e[10] !== n ? (T = sto(mHb.Provider, {
    value: g,
    children: n
  }), e[10] = n, e[11] = T) : T = e[11];
  let I;
  e[12] !== _ || e[13] !== T ? (I = sto(e8l.Provider, {
    value: !0,
    children: sto(UTs.Provider, {
      value: _,
      children: T
    })
  }), e[12] = _, e[13] = T, e[14] = I) : I = e[14];
  let A;
  return e[15] !== k || e[16] !== y || e[17] !== a || e[18] !== I ? (A = Rcx(OTs, {
    collisionDetection: Pcx,
    onDragCancel: k,
    onDragEnd: k,
    onDragStart: y,
    sensors: a,
    children: [w, I]
  }), e[15] = k, e[16] = y, e[17] = a, e[18] = I, e[19] = A) : A = e[19], A;
}
function Dcx() {
  return new Lqg();
}
Jbe(), E(), ux();
import { c as Ncx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Lcx, useRef as izb } from "./react-runtime/react/esm-index-production.js";
E(), kt(), E();
function rzb(t) {
  const e = new Map();
  for (const n of t) e.set(n.pid, n.role);
  return e;
}
var rJi = Qn("cursorProclistService"),
  szb = "cursorProclist";
function Ocx(t, e) {
  const n = rzb(e);
  for (const i of t) {
    const r = n.get(i.pid);
    r !== void 0 && (i.rendererRole = r);
  }
}
function Fcx(t) {
  const e = t ?? {},
    n = (i, r, s, o) => {
      const a = typeof i == "number" && Number.isFinite(i) ? i : r;
      return Math.max(s, Math.min(o, a));
    };
  return {
    monitorEnabled: e.monitor_enabled === !0,
    lowMemorySustainedSec: n(e.low_memory_sustained_sec, 30, 1, 3600),
    minAgentProcessAgeSec: n(e.min_agent_process_age_sec, 0, 0, 3600),
    lowMemoryAvailablePct: n(e.low_memory_available_pct, 10, 0, 100),
    lowMemoryAvailableAbsGb: n(e.low_memory_available_abs_gb, 3, 0, 64),
    cpuHighPct: n(e.cpu_high_pct, 90, 0, 100),
    cpuHighSustainedSec: n(e.cpu_high_sustained_sec, 30, 1, 3600),
    minReportedCpuPct: n(e.min_reported_cpu_pct, 5, 0, 100)
  };
}
function Bcx(t, e) {
  return t === e ? !0 : !t || !e ? !1 : t.monitorEnabled === e.monitorEnabled && t.lowMemorySustainedSec === e.lowMemorySustainedSec && t.minAgentProcessAgeSec === e.minAgentProcessAgeSec && t.lowMemoryAvailablePct === e.lowMemoryAvailablePct && t.lowMemoryAvailableAbsGb === e.lowMemoryAvailableAbsGb && t.cpuHighPct === e.cpuHighPct && t.cpuHighSustainedSec === e.cpuHighSustainedSec && t.minReportedCpuPct === e.minReportedCpuPct;
}
Ss(), Yn(), xc(), fu(), fK(), E(), gu(), xc(), dy();
function ozb(t, e) {
  const n = [Cf({
    id: "cursor.agentSystemPressure.manageProcesses",
    label: "Manage Processes",
    run: t
  })];
  return e && n.push(Cf({
    id: "cursor.agentSystemPressure.dontShowAgain",
    label: "Don't show again",
    run: e
  })), {
    id: lm.agentHeavyLoad,
    severity: ii.Warning,
    priority: $S.URGENT,
    sticky: !0,
    closeNotificationOnToastDismiss: !0,
    message: "Agent starting expensive processes",
    toastDescription: "Manage the processes started by your agent to keep your computer responsive.",
    actions: {
      primary: n
    }
  };
}
var azb = "cursor.agentMemoryPressure.dontShowAgain";
function Ucx() {
  const t = Ncx(10),
    e = Qe(rJi),
    n = Qe(Vu),
    i = Qe($C),
    r = Qe(el),
    s = Qe(Zr),
    {
      openModal: o,
      updateModalProps: a,
      isOpen: l
    } = wee(),
    c = izb(!1),
    u = izb(null);
  let d, h;
  return t[0] !== s || t[1] !== i || t[2] !== l || t[3] !== r || t[4] !== o || t[5] !== e || t[6] !== n || t[7] !== a ? (d = () => {
    const p = y => ({
        processes: y.processes,
        onKill: (S, k) => Promise.resolve(e.killAgentProcessTree(S, k))
      }),
      f = () => n.getBoolean(azb, qo.APPLICATION, !1),
      g = y => {
        r.notify(ozb(() => {
          const k = u.current;
          k && o("heavy-load", p(k));
        }, () => n.store(azb, !0, qo.APPLICATION, qg.MACHINE)));
        const S = u.current;
        s.trackEvent("glass.agent_system_pressure.toast_shown", {
          processCount: S?.processes.length ?? 0,
          topProcessCpuPct: Math.round(S?.processes[0]?.cpuUtilPct ?? 0),
          deferredUntilFocus: y
        });
      },
      _ = e.onAgentMemoryPressureReport(y => {
        if (y.processes.length !== 0) {
          if (u.current = y, l("heavy-load")) {
            a("heavy-load", p(y));
            return;
          }
          c.current || !y.isEpisodeStart || f() || (i.hasFocus ? g(!1) : c.current = !0);
        }
      }),
      b = i.onDidChangeFocus(y => {
        y && c.current && (c.current = !1, f() || g(!0));
      });
    return () => {
      _.dispose(), b.dispose();
    };
  }, h = [e, n, i, r, s, o, a, l], t[0] = s, t[1] = i, t[2] = l, t[3] = r, t[4] = o, t[5] = e, t[6] = n, t[7] = a, t[8] = d, t[9] = h) : (d = t[8], h = t[9]), Lcx(d, h), null;
}
SR_(), fK(), E(), Rt(), ba(), fQt(), AQt(), HEc();
import { c as jcx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as $cx, useState as Hcx } from "./react-runtime/react/esm-index-production.js";
E();
var lzb = "glass.parallelAgentsCloudNudge",
  Wcx = 15e3;
X$(), kDe(), Ny_(), Yn(), Oy_(), E(), fQt(), AQt();
var czb = new WeakMap(),
  Gcx = 0;
function uzb(t) {
  return typeof t == "string" ? t : t.message || String(t);
}
function qcx(t) {
  return IQt(t) ? t.message.linkedText : new cNi([uzb(t.message)]);
}
function dzb(t) {
  if (t) return typeof t == "string" ? t : t.label;
}
function zcx(t, e) {
  if (typeof e.id == "string" && e.id.length > 0) return `${t}:${e.id}`;
  const n = uzb(e.message),
    i = dzb(e.source) ?? "",
    r = e.actions?.primary?.map(o => `${o.id}:${o.label}`).join("|") ?? "",
    s = e.actions?.secondary?.map(o => `${o.id}:${o.label}`).join("|") ?? "";
  return `${t}:${e.severity}:${n}:${i}:${r}:${s}`;
}
function Vcx(t) {
  if (typeof t.id == "string" && t.id.length > 0) return t.id;
  let e = czb.get(t);
  return e || (e = `generated-toast-${Gcx++}`, czb.set(t, e)), e;
}
function hzb(t, e) {
  return IQt(e) ? Vcx(e) : zcx(t, e);
}
E(), qt(), Ve(), Un(), kt();
var pou = gl("glassNotificationRouterService"),
  Kcx = class extends at {
    constructor() {
      super(...arguments), this._onDidRouteNotification = this._register(new Ze()), this.onDidRouteNotification = this._onDidRouteNotification.event;
    }
    routeNotification(t, e, n) {
      this._onDidRouteNotification.fire({
        workspaceId: t,
        kind: e,
        notification: n,
        toastKey: hzb(t, n)
      });
    }
  };
Cn(pou, Kcx, 0, 1), xc(), By_(), E(), Rt();
import { c as Ycx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as pzb, jsxs as Xcx } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Qcx = {
  code: {
    kMv6JI: "glass-mpsg8l",
    khDVqt: "glass-uxw1ft",
    $$css: !0
  }
};
function Zcx(t) {
  const e = Ycx(7),
    {
      description: n,
      code: i
    } = t;
  let r;
  e[0] !== n ? (r = n !== void 0 && n !== "" && pzb(Jt, {
    size: "md",
    color: "secondary",
    children: n
  }), e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = pzb(Jt, {
    size: "lg",
    weight: "medium",
    color: "primary",
    rootStyle: Qcx.code,
    children: i
  }), e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = Xcx("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-euugli",
    children: [r, s]
  }), e[4] = r, e[5] = s, e[6] = o) : o = e[6], o;
}
import { jsx as ran } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Jcx(t) {
  const e = t?.primary ?? [],
    n = t?.secondary ?? [],
    i = e.at(0);
  let r = e.at(1),
    s = !0;
  return r || (r = n.at(0), s = !1), {
    primaryAction: i ? {
      action: i,
      closeOnRun: !0
    } : void 0,
    secondaryAction: r ? {
      action: r,
      closeOnRun: s
    } : void 0
  };
}
function eux(t, e, n) {
  if (typeof t == "number") {
    const i = Math.round(t * 100);
    return typeof e == "number" && typeof n == "number" ? `${i}% Complete (${n}/${e})` : `${i}% Complete`;
  }
  return typeof n == "number" ? `${n} Complete` : "In Progress";
}
function mzb(t) {
  if (t.done) return;
  if (t.infinite) return {
    value: void 0,
    label: "In Progress",
    indeterminate: !0,
    shouldShowLabel: !1
  };
  const e = typeof t.total == "number" ? t.total : void 0,
    n = typeof t.worked == "number" ? t.worked : void 0;
  if (typeof e == "number" || typeof n == "number") {
    const i = typeof n == "number" ? Math.max(n, 0) : 0,
      r = typeof e == "number" && e > 0 ? e : void 0,
      s = r !== void 0 ? Math.min(i / r, 1) : void 0;
    return {
      value: s,
      label: eux(s, r, typeof r == "number" ? Math.min(i, r) : n),
      indeterminate: r === void 0,
      shouldShowLabel: !0
    };
  }
}
function fzb(t) {
  if (IQt(t)) return t.hasProgress ? mzb(t.progress.state) : void 0;
  if (t.progress) return mzb({
    infinite: t.progress.infinite,
    total: t.progress.total,
    worked: t.progress.worked
  });
}
function tux(t) {
  if (t) return t.indeterminate ? ran(Ig, {
    "aria-label": t.label,
    indeterminate: !0,
    size: "sm",
    variant: "ring"
  }) : ran(Ig, {
    "aria-label": t.label,
    size: "sm",
    value: t.value,
    variant: "ring"
  });
}
function nux(t) {
  const e = tux(t.progress);
  if (e) return e;
  if (t.notificationId === jEc) return ran($t, {
    "aria-hidden": !0,
    color: "primary",
    name: "github",
    size: "lg",
    title: "GitHub"
  });
  if (t.notificationId === lzb) return ran($t, {
    "aria-hidden": !0,
    color: "primary",
    name: "cloud",
    size: "lg",
    title: "Cloud"
  });
}
function iux(t) {
  if (!(!t || !t.shouldShowLabel)) return t.label;
}
function rux(t) {
  const e = t.toastDescription ?? iux(t.progress);
  return t.toastCode === void 0 || t.toastCode === "" ? e : ran(Zcx, {
    code: t.toastCode,
    description: e
  });
}
function sux(t) {
  return t.toastTitle === void 0 ? t.messageLinkedText : new cNi([t.toastTitle]);
}
function oux(t, e, n) {
  const i = IQt(t) ? {
    notificationId: t.id,
    toastDurationMs: t.toastDurationMs,
    toastTitle: t.toastTitle,
    toastDescription: t.toastDescription,
    toastCode: t.toastCode,
    severity: t.severity,
    priority: t.priority,
    message: t.message.original,
    source: typeof t.sourceId == "string" && typeof t.source == "string" ? {
      id: t.sourceId,
      label: t.source
    } : t.source,
    sourceId: t.sourceId,
    actions: t.actions,
    progress: fzb(t),
    sticky: t.sticky,
    close: () => t.close(),
    closeNotificationOnToastDismiss: t.closeNotificationOnToastDismiss
  } : {
    notificationId: t.id,
    toastDurationMs: t.toastDurationMs,
    toastTitle: t.toastTitle,
    toastDescription: t.toastDescription,
    toastCode: t.toastCode,
    severity: t.severity,
    priority: t.priority ?? $S.DEFAULT,
    message: t.message,
    source: t.source,
    sourceId: typeof t.source == "object" ? t.source.id : void 0,
    actions: t.actions,
    progress: fzb(t),
    sticky: t.sticky ?? !1,
    close: void 0,
    closeNotificationOnToastDismiss: t.closeNotificationOnToastDismiss
  };
  return {
    key: e,
    workspaceId: n,
    notificationId: i.notificationId,
    toastDurationMs: i.toastDurationMs,
    toastTitle: i.toastTitle,
    toastDescription: i.toastDescription,
    toastCode: i.toastCode,
    severity: i.severity,
    priority: i.priority,
    message: i.message,
    messageLinkedText: qcx(t),
    source: i.source,
    sourceId: i.sourceId,
    actions: i.actions,
    progress: i.progress,
    sticky: i.sticky ?? !1,
    close: i.close,
    closeNotificationOnToastDismiss: i.closeNotificationOnToastDismiss
  };
}
function aux(t, e, n) {
  const i = dzb(t.source),
    r = rux(t),
    s = sux(t),
    o = ran(Fy_, {
      linkedText: s,
      onOpenLink: p => e(t.workspaceId, p),
      presentation: "toast-title"
    }),
    {
      primaryAction: a,
      secondaryAction: l
    } = Jcx(t.actions),
    c = a ? {
      label: a.action.label,
      onClick: () => n(a, t.close)
    } : void 0,
    u = l ? {
      label: l.action.label,
      onClick: () => n(l, t.close)
    } : void 0,
    d = t.sticky ? Number.POSITIVE_INFINITY : t.toastDurationMs,
    h = {
      id: t.key,
      title: o,
      description: r,
      source: i,
      icon: nux(t),
      action: c,
      secondaryAction: u,
      duration: d,
      onDismiss: t.closeNotificationOnToastDismiss === !0 ? t.close : void 0
    };
  switch (t.severity) {
    case ii.Error:
      iCt.error(h);
      return;
    case ii.Warning:
      iCt.warning(h);
      return;
    case ii.Info:
      iCt.info(h);
      return;
    case ii.Success:
      iCt.success(h);
      return;
    case ii.AI:
    case ii.Ignore:
      iCt(h);
      return;
    default:
      {
        const p = t.severity;
      }
  }
}
var lux = class {
  constructor() {
    this.sonnerIdByToastKey = new Map(), this.nextInstance = 0;
  }
  acquire(t) {
    let e = this.sonnerIdByToastKey.get(t);
    return e === void 0 && (e = `${t}#${this.nextInstance++}`, this.sonnerIdByToastKey.set(t, e)), e;
  }
  release(t) {
    const e = this.sonnerIdByToastKey.get(t);
    return this.sonnerIdByToastKey.delete(t), e;
  }
};
function cux(t, e) {
  return t.priority === $S.SILENT ? !1 : t.priority === $S.URGENT ? !0 : t.severity !== ii.Warning || e;
}
var gzb = 16,
  uux = 30;
function dux(t) {
  const e = jcx(12),
    {
      workspace: n
    } = t,
    i = ure(),
    r = Xlx(),
    s = Dy_(),
    o = Qe(pou),
    a = ji(n, el),
    l = Pme(A0r),
    [c] = Hcx(hux);
  let u;
  e[0] !== a ? (u = (_, b) => {
    Ly_(_, b, a);
  }, e[0] = a, e[1] = u) : u = e[1];
  const d = u;
  let h, p;
  e[2] !== d || e[3] !== o || e[4] !== s || e[5] !== l || e[6] !== c ? (h = () => {
    const _ = y => {
        const S = c.release(y);
        S !== void 0 && iCt.dismiss(S);
      },
      b = o.onDidRouteNotification(y => {
        const {
            kind: S,
            notification: k,
            toastKey: w,
            workspaceId: T
          } = y,
          I = cux(k, l);
        switch (S) {
          case 0:
          case 1:
            {
              if (!I) {
                _(w);
                return;
              }
              aux(oux(k, c.acquire(w), T), s, d);
              return;
            }
          case 3:
            {
              _(w);
              return;
            }
          case 2:
            return;
          default:
            return S;
        }
      });
    return () => b.dispose();
  }, p = [d, o, s, l, c], e[2] = d, e[3] = o, e[4] = s, e[5] = l, e[6] = c, e[7] = h, e[8] = p) : (h = e[7], p = e[8]), $cx(h, p);
  const f = r ? gzb + uux : gzb;
  let g;
  return e[9] !== i || e[10] !== f ? (g = ran(vYp, {
    position: "bottom-right",
    theme: i,
    offset: f
  }), e[9] = i, e[10] = f, e[11] = g) : g = e[11], g;
}
function hux() {
  return new lux();
}
E();
import { c as vzb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as pux } from "./react-runtime/react/esm-index-production.js";
E(), fo(), qt(), Ve(), Un(), kt();