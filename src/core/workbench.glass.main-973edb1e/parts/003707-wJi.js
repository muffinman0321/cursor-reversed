function wJi(t) {
  const e = Rto(7),
    {
      children: n,
      tone: i,
      busy: r
    } = t,
    s = i === void 0 ? "default" : i,
    o = r === void 0 ? !1 : r;
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    0: {
      className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-1wm8ruf glass-o5v014 glass-19aaqeu glass-dt55o3 glass-uxw1ft"
    },
    2: {
      className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-1wm8ruf glass-o5v014 glass-dt55o3 glass-uxw1ft glass-1izesbo"
    },
    1: {
      className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-1wm8ruf glass-o5v014 glass-dt55o3 glass-uxw1ft glass-4b2ntj"
    },
    3: {
      className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx glass-1wm8ruf glass-o5v014 glass-dt55o3 glass-uxw1ft glass-4b2ntj"
    }
  }, e[0] = a) : a = e[0];
  const l = a[(s === "disconnected") << 1 | (s === "offline") << 0];
  let c;
  e[1] !== o ? (c = o ? D5("span", {
    "aria-hidden": !0,
    className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-14ju556",
    children: D5(Ig, {
      "aria-hidden": !0,
      indeterminate: !0,
      size: "xs",
      variant: "ring"
    })
  }) : null, e[1] = o, e[2] = c) : c = e[2];
  let u;
  return e[3] !== n || e[4] !== l || e[5] !== c ? (u = cKb("div", {
    "aria-live": "polite",
    ...l,
    children: [c, n]
  }), e[3] = n, e[4] = l, e[5] = c, e[6] = u) : u = e[6], u;
}
function CJi(t) {
  const e = Rto(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = D5("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-o5v014",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function ggx(t) {
  const e = Rto(10),
    {
      label: n,
      detail: i,
      onViewDetails: r
    } = t;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = D5(CB, {
    indeterminate: !0,
    size: "sm"
  }), e[0] = s) : s = e[0];
  const o = s,
    a = i ?? (r ? "Click to view details" : void 0);
  let l;
  e[1] !== n || e[2] !== a ? (l = D5(to, {
    subtitle: a,
    title: n
  }), e[1] = n, e[2] = a, e[3] = l) : l = e[3];
  let c;
  e[4] !== n || e[5] !== r ? (c = r ? D5("button", {
    "aria-label": n,
    onClick: r,
    type: "button",
    className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-vy4d1p glass-xk0z11 glass-1ghz6dp glass-1717udv glass-c342km glass-ng3xce glass-1bl94mz glass-jbqb8w glass-14ju556 glass-1ypdohk glass-19aaqeu glass-7gh5u8 glass-4xl6zf glass-9v5kkp glass-1725o6r",
    children: o
  }) : D5("span", {
    "aria-label": n,
    role: "status",
    className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-vy4d1p glass-xk0z11 glass-1ghz6dp glass-1717udv glass-c342km glass-ng3xce glass-1bl94mz glass-jbqb8w glass-19aaqeu glass-14ju556",
    children: o
  }), e[4] = n, e[5] = r, e[6] = c) : c = e[6];
  let u;
  return e[7] !== l || e[8] !== c ? (u = D5(Cs, {
    content: l,
    placement: "bottom",
    sameAxisOnly: !0,
    children: c
  }), e[7] = l, e[8] = c, e[9] = u) : u = e[9], u;
}
function vgx(t) {
  const e = Rto(15),
    {
      kind: n,
      failureMessage: i,
      onReconnect: r
    } = t;
  switch (n) {
    case "preparing":
      {
        let s;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = D5(to, {
          title: "The agent's machine is being prepared. This can take a few minutes."
        }), e[0] = s) : s = e[0];
        let o;
        return e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = D5(Cs, {
          content: s,
          placement: "bottom",
          children: D5(wJi, {
            busy: !0,
            children: D5(CJi, {
              children: "Preparing workspace"
            })
          })
        }), e[1] = o) : o = e[1], o;
      }
    case "machine-offline":
      {
        let s;
        e[2] === Symbol.for("react.memo_cache_sentinel") ? (s = D5(to, {
          title: "The agent's machine may not be running. Send a message to restart."
        }), e[2] = s) : s = e[2];
        let o;
        return e[3] === Symbol.for("react.memo_cache_sentinel") ? (o = D5(Cs, {
          content: s,
          placement: "bottom",
          children: D5(wJi, {
            tone: "offline",
            children: D5(CJi, {
              children: "Disconnected"
            })
          })
        }), e[3] = o) : o = e[3], o;
      }
    case "checking":
      {
        let s;
        return e[4] === Symbol.for("react.memo_cache_sentinel") ? (s = D5(wJi, {
          children: D5(CJi, {
            children: "Disconnected"
          })
        }), e[4] = s) : s = e[4], s;
      }
    case "no-access":
      {
        let s;
        e[5] === Symbol.for("react.memo_cache_sentinel") ? (s = D5(to, {
          title: "You don't have access to this agent's machine. The conversation and pull request are still available."
        }), e[5] = s) : s = e[5];
        let o;
        return e[6] === Symbol.for("react.memo_cache_sentinel") ? (o = D5(Cs, {
          content: s,
          placement: "bottom",
          children: D5(wJi, {
            tone: "offline",
            children: D5(CJi, {
              children: "No workspace access"
            })
          })
        }), e[6] = o) : o = e[6], o;
      }
    case "reconnect":
      {
        let s;
        e[7] === Symbol.for("react.memo_cache_sentinel") ? (s = D5(wJi, {
          tone: "disconnected",
          children: D5(CJi, {
            children: "Disconnected"
          })
        }), e[7] = s) : s = e[7];
        const o = i ?? "Workspace connection lost";
        let a;
        e[8] !== o ? (a = D5(to, {
          title: o
        }), e[8] = o, e[9] = a) : a = e[9];
        let l;
        e[10] !== r ? (l = D5(Fn, {
          onClick: r,
          size: "md",
          variant: "outline",
          children: "Reconnect"
        }), e[10] = r, e[11] = l) : l = e[11];
        let c;
        return e[12] !== a || e[13] !== l ? (c = cKb(fgx, {
          children: [s, D5(Cs, {
            content: a,
            placement: "bottom",
            children: l
          })]
        }), e[12] = a, e[13] = l, e[14] = c) : c = e[14], c;
      }
  }
}
zd(), S1(), Dp();
import { jsx as d3, jsxs as TJi, Fragment as Vou } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Kou = {
  tabSystemRoot: {
    "--tab-system-height": "glass-7bndi",
    $$css: !0
  },
  container: {
    kVAEAm: "glass-1n2onr6",
    k1xSpc: "glass-78zum5",
    kZKoxP: "glass-5yr21d",
    kVAM5u: "glass-qz0629",
    kWkggS: "glass-1krxdfg",
    "--tab-system-bar-background": "glass-1usi4gr",
    kjBf7l: "glass-9trju8",
    kInvED: "glass-12iqurn",
    k3XXqK: "glass-1t137rt glass-815t2r",
    kMeerF: "glass-1jrff4x",
    $$css: !0
  },
  containerFullscreen: {
    kzQI83: "glass-1iyjqo2",
    kmuXW: "glass-s83m0k",
    kCS8Yb: "glass-1t1x2f9",
    k7Eaqz: "glass-euugli",
    $$css: !0
  }
};
function _gx(t) {
  if (t === Ot.Diff) return "local_diff_tab";
  if (t === Ot.Pr) return "pr_tab";
  if (t === Ot.AgentChanges) return "agent_changes_tab";
}
function bgx(t) {
  const e = dJi(7),
    {
      activeReviewSurface: n,
      analyticsService: i,
      agentId: r,
      agentSource: s,
      conversationId: o
    } = t,
    a = mto(void 0);
  let l, c;
  e[0] !== n || e[1] !== r || e[2] !== s || e[3] !== i || e[4] !== o ? (l = () => {
    const u = a.current,
      d = u?.agentId === r,
      h = d ? u.activeSurface : void 0,
      p = d ? u.lastReviewSurface : void 0;
    n !== void 0 && h !== n && i.trackEvent("glass.scm.review_surface_focused", {
      surface: n,
      focusReason: p === void 0 ? "opened" : "focused",
      isCloudAgent: s === "cloud",
      conversationId: o
    }), a.current = {
      activeSurface: n,
      lastReviewSurface: n ?? p,
      agentId: r
    };
  }, c = [n, r, s, i, o], e[0] = n, e[1] = r, e[2] = s, e[3] = i, e[4] = o, e[5] = l, e[6] = c) : (l = e[5], c = e[6]), Vmt(l, c);
}
var ygx = hto(function (e) {
    const n = dJi(23),
      {
        children: i,
        dynamicIslandActive: r,
        width: s,
        isResizing: o,
        panelRef: a,
        onFocusChange: l,
        onResizeHandleMouseDown: c,
        onResizeHandleDoubleClick: u,
        isFullscreen: d,
        suppressAnimations: h
      } = e;
    pVb(a, l);
    let p;
    n[0] !== d ? (p = pi(n9n, {
      0: {
        className: "glass-1n2onr6 glass-78zum5 glass-5yr21d glass-qz0629 glass-1krxdfg glass-1usi4gr glass-9trju8 glass-12iqurn glass-1t137rt glass-815t2r glass-1jrff4x"
      },
      1: {
        className: "glass-1n2onr6 glass-78zum5 glass-5yr21d glass-qz0629 glass-1krxdfg glass-1usi4gr glass-9trju8 glass-12iqurn glass-1t137rt glass-815t2r glass-1jrff4x glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli"
      }
    }[!!d << 0].className), n[0] = d, n[1] = p) : p = n[1];
    const f = d && r ? !0 : void 0,
      g = h || void 0,
      _ = d || void 0;
    let b;
    n[2] !== d ? (b = d ? void 0 : nBn("editor"), n[2] = d, n[3] = b) : b = n[3];
    let y;
    n[4] !== d || n[5] !== s ? (y = d ? void 0 : {
      width: s,
      minWidth: Rme.minPx
    }, n[4] = d, n[5] = s, n[6] = y) : y = n[6];
    let S;
    n[7] !== d || n[8] !== o || n[9] !== u || n[10] !== c || n[11] !== s ? (S = d ? null : d3(mYe, {
      isResizing: o,
      onDoubleClick: u,
      onMouseDown: c,
      position: "left",
      width: s
    }), n[7] = d, n[8] = o, n[9] = u, n[10] = c, n[11] = s, n[12] = S) : S = n[12];
    let k;
    return n[13] !== i || n[14] !== a || n[15] !== p || n[16] !== f || n[17] !== g || n[18] !== _ || n[19] !== b || n[20] !== y || n[21] !== S ? (k = TJi("div", {
      className: p,
      "data-dynamic-island-active": f,
      "data-suppress-motion": g,
      "data-fullscreen-layout": _,
      ...b,
      ref: a,
      style: y,
      tabIndex: -1,
      children: [S, i]
    }), n[13] = i, n[14] = a, n[15] = p, n[16] = f, n[17] = g, n[18] = _, n[19] = b, n[20] = y, n[21] = S, n[22] = k) : k = n[22], k;
  }),
  uKb = {
    container: Kou.container,
    containerFullscreen: Kou.containerFullscreen
  },
  dKb = hto(function (e) {
    const n = dJi(26),
      {
        dynamicIslandActive: i,
        resolvedAgentReference: r,
        focusedRef: s,
        fullscreenPromptDismissRef: o,
        isResizing: a,
        onDynamicIslandActiveChange: l,
        scopeHeld: c,
        sidebarEditorPanelType: u,
        windowWorkspace: d
      } = e,
      h = u === "main-bot";
    let p;
    n[0] !== h || n[1] !== r.workspaceIdentifier ? (p = h || !_b(r.workspaceIdentifier), n[0] = h, n[1] = r.workspaceIdentifier, n[2] = p) : p = n[2];
    const f = p,
      g = s6(h ? void 0 : r, Oc.Editor),
      _ = h ? d : g;
    Np(_, CVb);
    const b = r.header.source === "cloud",
      y = zu(r.header.status);
    let S;
    n[3] !== r.workspaceFactory ? (S = () => {
      r.workspaceFactory.load(Oc.Editor).catch(wgx);
    }, n[3] = r.workspaceFactory, n[4] = S) : S = n[4];
    const k = S,
      w = _ !== void 0,
      T = y === "in_progress";
    let I;
    n[5] !== k || n[6] !== b || n[7] !== r || n[8] !== w || n[9] !== T ? (I = {
      resolved: w,
      enabled: b,
      onRetry: k,
      progressing: T,
      resetKey: r
    }, n[5] = k, n[6] = b, n[7] = r, n[8] = w, n[9] = T, n[10] = I) : I = n[10];
    const A = Rfx(I);
    if (!_) {
      if (A.timedOut) {
        let O;
        return n[11] !== A.retry ? (O = d3(Efx, {
          message: "Couldn't connect to the cloud environment",
          onRetry: A.retry
        }), n[11] = A.retry, n[12] = O) : O = n[12], O;
      }
      const M = b ? "Setting up cloud environment" : void 0;
      let N;
      return n[13] !== M ? (N = d3(YVb, {
        message: M
      }), n[13] = M, n[14] = N) : N = n[14], N;
    }
    let P;
    return n[15] !== i || n[16] !== s || n[17] !== o || n[18] !== f || n[19] !== a || n[20] !== l || n[21] !== r || n[22] !== c || n[23] !== u || n[24] !== _ ? (P = d3(kgx, {
      dynamicIslandActive: i,
      focusedRef: s,
      fullscreenPromptDismissRef: o,
      isLocal: f,
      isResizing: a,
      onDynamicIslandActiveChange: l,
      resolvedAgentReference: r,
      scopeHeld: c,
      sidebarEditorPanelType: u,
      workspace: _
    }), n[15] = i, n[16] = s, n[17] = o, n[18] = f, n[19] = a, n[20] = l, n[21] = r, n[22] = c, n[23] = u, n[24] = _, n[25] = P) : P = n[25], P;
  });
dKb.displayName = "EditorPanelContent";