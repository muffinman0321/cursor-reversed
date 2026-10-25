function G2T(t) {
  const e = j2T(32),
    {
      agentId: n,
      initialPrompt: i,
      initialPromptTaskToolCallId: r,
      remountKeyWorkspace: s,
      composerMaxWidthPx: o,
      displaced: a
    } = t,
    l = tq(n),
    c = Qe(no),
    u = Qe(Fy),
    [d] = H2T(z2T),
    h = zu(d),
    p = $2T(null);
  let f;
  e[0] !== a ? (f = {
    displaced: a,
    enabled: !0
  }, e[0] = a, e[1] = f) : f = e[1], T8_(d, p, f);
  let g, _;
  e[2] !== n ? (g = (T, I) => {
    const A = n;
    I.add(On(() => {
      A.length > 0 && T.findController.hide();
    }));
  }, _ = [n], e[2] = n, e[3] = g, e[4] = _) : (g = e[3], _ = e[4]), c2c(d, g, _);
  let b;
  e[5] !== n || e[6] !== u || e[7] !== c || e[8] !== i || e[9] !== r || e[10] !== l.agentReference || e[11] !== l.kind ? (b = (T, I) => {
    if (l.kind !== "ready") return;
    e7_({
      handle: l.agentReference.composerDataHandle,
      initialPrompt: i,
      initialPromptTaskToolCallId: r
    });
    const A = (() => {
      const P = l.agentReference.composerDataHandle,
        M = c.getHandleIfLoadedReactive(n),
        N = [P, M].filter(q2T);
      for (const O of N) {
        const U = dIt(O, {
          composerDataService: c,
          aiServerConfigService: u
        });
        if (U !== void 0) return U.bubbleId;
      }
    })();
    if (A !== void 0) {
      l.agentReference.composerDataHandle.setData("selectedBubbleId", A);
      return;
    }
    queueMicrotask(() => {
      I.isDisposed || T.scrollToBottom();
    });
  }, e[5] = n, e[6] = u, e[7] = c, e[8] = i, e[9] = r, e[10] = l.agentReference, e[11] = l.kind, e[12] = b) : b = e[12];
  let y;
  if (e[13] !== n || e[14] !== u || e[15] !== c || e[16] !== i || e[17] !== r || e[18] !== l ? (y = [u, c, n, i, r, l], e[13] = n, e[14] = u, e[15] = c, e[16] = i, e[17] = r, e[18] = l, e[19] = y) : y = e[19], l2c(d, b, y), l.kind === "loading") {
    let T;
    return e[20] === Symbol.for("react.memo_cache_sentinel") ? (T = bin("div", {
      "data-component": "subagent-preview-tray-body",
      className: "glass-6s0dn4 glass-78zum5 glass-1t1x2f9 glass-1iyjqo2 glass-s83m0k glass-l56j7k glass-i3av73 glass-193t4r6 glass-10cfkro",
      children: bin(iJ, {
        label: "Loading chat"
      })
    }), e[20] = T) : T = e[20], T;
  }
  if (l.kind === "error") {
    let T;
    return e[21] === Symbol.for("react.memo_cache_sentinel") ? (T = bin("div", {
      "data-component": "subagent-preview-tray-body",
      className: "glass-6s0dn4 glass-78zum5 glass-1t1x2f9 glass-1iyjqo2 glass-s83m0k glass-l56j7k glass-i3av73 glass-193t4r6 glass-10cfkro",
      children: bin(yp, {
        body: "This chat could not be loaded"
      })
    }), e[21] = T) : T = e[21], T;
  }
  let S;
  e[22] !== h ? (S = h ? bin(FNs, {
    findController: h.findController
  }) : null, e[22] = h, e[23] = S) : S = e[23];
  let k;
  e[24] !== d || e[25] !== o || e[26] !== l.agentReference || e[27] !== s ? (k = bin("div", {
    className: "glass-3lyyut glass-1vzwnr4 glass-78zum5 glass-1r8uery glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-2lwn1j glass-euugli glass-6ikm8r glass-10wlt62",
    children: bin(Y2c, {
      agentReference: l.agentReference,
      composerChrome: "preview",
      composerMaxWidthPx: o,
      contentPaddingPx: dsc,
      composerHandleReactive: d,
      overlayHeight: 0,
      remountKeyWorkspace: s
    })
  }), e[24] = d, e[25] = o, e[26] = l.agentReference, e[27] = s, e[28] = k) : k = e[28];
  let w;
  return e[29] !== S || e[30] !== k ? (w = W2T("div", {
    "data-component": "subagent-preview-tray-body",
    ref: p,
    className: "glass-78zum5 glass-1r8uery glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-2lwn1j glass-euugli glass-1n2onr6",
    children: [S, k]
  }), e[29] = S, e[30] = k, e[31] = w) : w = e[31], w;
}
function q2T(t) {
  return t !== void 0;
}
function z2T() {
  return new aa(void 0);
}
var V2T = L({
  "subagent-preview-tray-body.react.js"() {
    "use strict";

    E(), Rt(), Ve(), Lk(), Hl(), TYt(), Ug(), kd(), NHi(), Yn(), mee(), v2t(), X2c(), BNs(), Q2c(), t7_();
  }
});
import { c as K2T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Djs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function E8_(t) {
  const e = K2T(6),
    {
      ariaLabel: n,
      onAddToChat: i
    } = t;
  let r;
  e[0] !== i ? (r = l => {
    l.preventDefault(), l.stopPropagation(), i();
  }, e[0] = i, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (o = Djs(to, {
    title: D("glass.project.addToChat", "Add to Chat")
  }), e[2] = o) : o = e[2];
  let a;
  return e[3] !== n || e[4] !== s ? (a = Djs("span", {
    className: "glass-3nfvp2 glass-2lah0s glass-6s0dn4",
    "data-component": "project-item-add-to-chat-action",
    "data-no-drag": !0,
    children: Djs(Cs, {
      content: o,
      placement: "top",
      children: Djs(co, {
        "aria-label": n,
        tone: "tertiary",
        icon: "plus",
        onClick: s,
        size: "sm",
        tabIndex: -1
      })
    })
  }), e[3] = n, e[4] = s, e[5] = a) : a = e[5], a;
}
var I8_ = L({
  "project-item-add-to-chat.react.js"() {
    "use strict";

    E(), Rt(), Lt();
  }
});
import { c as Y2T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as X2T } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Q2T(t) {
  const e = Y2T(2),
    {
      presentation: n
    } = t;
  let i;
  return e[0] !== n.environmentIcon ? (i = X2T(TB.EnvironmentIndicator, {
    envIcon: n.environmentIcon,
    variant: "inline"
  }), e[0] = n.environmentIcon, e[1] = i) : i = e[1], i;
}
var Z2T = L({
  "canonical-agent-environment-indicator.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as l7n } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Children as J2T, createContext as x8_, useContext as A8_, useState as ePT } from "./react-runtime/react/esm-index-production.js";
import { jsx as KF, jsxs as Ght, Fragment as tPT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function R8_(t) {
  return J2T.toArray(t).length > 0;
}
function Njs(t) {
  (t.key === "Enter" || t.key === " ") && t.stopPropagation();
}
function nPT(t) {
  return yKl({
    allowPendingToolApproval: t.allowPendingToolApproval,
    hasCreatePlanToolCall: t.hasCreatePlanToolCall,
    pendingApprovalActionLabel: t.pendingApprovalActionLabel
  });
}
function iPT({
  group: t,
  stopRows: e
}) {
  return [{
    label: "Stop",
    "aria-label": `Stop ${t.topLevel.name}`,
    onClick: () => {
      e(h7_(t));
    },
    variant: "text"
  }];
}
function rPT(t) {
  const e = l7n(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = KF(gi.Rows, {
    navigable: !0,
    rootStyle: Ljs.detailedRowList,
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function P8_(t) {
  const e = l7n(31),
    {
      row: n,
      descriptionColor: i,
      group: r,
      canDismiss: s,
      inlineActions: o,
      onClick: a
    } = t,
    {
      dismissRow: l,
      stopRows: c,
      trayWorkspace: u
    } = RXe(),
    d = Np(u, iu),
    h = A8_(J2c);
  let p, f, g;
  e[0] !== d || e[1] !== h || e[2] !== n ? (f = S7_(n, {
    omitCloudEnvironmentIcon: h
  }), p = n.state === "completed" && n.environment === "cloud", g = d === void 0 ? void 0 : KF(E8_, {
    ariaLabel: D("glass.project.agentsTray.addAgentToChat", "Add {0} to chat", f.name),
    onAddToChat: () => {
      d.executeCommand(VHl, {
        kind: "subagent",
        agentId: n.id,
        name: f.name
      });
    }
  }), e[0] = d, e[1] = h, e[2] = n, e[3] = p, e[4] = f, e[5] = g) : (p = e[3], f = e[4], g = e[5]);
  const _ = g;
  let b, y;
  if (e[6] !== _ || e[7] !== s || e[8] !== l || e[9] !== r || e[10] !== o || e[11] !== f.name || e[12] !== n.id || e[13] !== c) {
    const T = r !== void 0 && A2c(r) ? iPT({
      group: r,
      stopRows: c
    }) : s ? [{
      icon: "x",
      "aria-label": `Close ${f.name}`,
      onClick: () => l(n.id),
      tooltip: "Close"
    }] : void 0;
    let I;
    e[16] !== o ? (I = R8_(o), e[16] = o, e[17] = I) : I = e[17], b = I, y = _ !== void 0 && !b ? [{
      key: "add-to-chat",
      render: _
    }, ...(T ?? [])] : T, e[6] = _, e[7] = s, e[8] = l, e[9] = r, e[10] = o, e[11] = f.name, e[12] = n.id, e[13] = c, e[14] = b, e[15] = y;
  } else b = e[14], y = e[15];
  const S = y;
  let k;
  e[18] !== _ || e[19] !== i || e[20] !== b || e[21] !== S || e[22] !== o || e[23] !== p || e[24] !== a || e[25] !== f || e[26] !== n.id ? (k = T => KF(gi.Row, {
    animateDescription: f.descriptionShimmer,
    "aria-label": f.ariaLabel,
    contentLayout: "inline-description",
    "data-completed-cloud": p ? !0 : void 0,
    description: f.description,
    descriptionColor: i,
    descriptionShimmer: f.descriptionShimmer,
    hoverActions: S,
    label: f.name,
    labelSuffix: f.showEnvironmentIcon ? KF(Q2T, {
      presentation: f
    }) : void 0,
    leading: KF(a_c, {
      activityState: f.activityState,
      syncAnimationInstanceKey: n.id
    }),
    mainStyle: Ljs.detailedRowMain,
    meta: b ? Ght("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx",
      children: [_ !== void 0 ? KF("span", {
        className: "glass-3nfvp2 glass-7la9bn glass-sjqby glass-19991ni glass-7pq1vu glass-6ekqhr",
        children: _
      }) : null, o]
    }) : void 0,
    onClick: a,
    ref: T?.setNodeRef,
    stylexStyles: b ? Ljs.hoverRevealRow : void 0,
    ...T?.listeners,
    ...T?.sourceProps
  }), e[18] = _, e[19] = i, e[20] = b, e[21] = S, e[22] = o, e[23] = p, e[24] = a, e[25] = f, e[26] = n.id, e[27] = k) : k = e[27];
  let w;
  return e[28] !== n.id || e[29] !== k ? (w = KF(n8l, {
    agentId: n.id,
    children: k
  }), e[28] = n.id, e[29] = k, e[30] = w) : w = e[30], w;
}
function M8_(t) {
  const e = l7n(37),
    {
      row: n,
      group: i,
      canDismiss: r,
      children: s
    } = t,
    o = A8_(Z2c),
    {
      expandedTrayVisible: a,
      openOrPreviewRow: l
    } = RXe();
  let c, u, d, h, p;
  if (e[0] !== r || e[1] !== a || e[2] !== i || e[3] !== n) {
    c = nPT(n), u = a && n.state === "completed" && n.environment === "cloud";
    let I;
    e[9] !== r || e[10] !== i ? (I = r === !0 && i !== void 0 && _7_(i), e[9] = r, e[10] = i, e[11] = I) : I = e[11], p = I, d = c.actions.length > 0 || u;
    let A;
    if (e[12] !== n ? (A = P => KF(oPT, {
      action: P,
      row: n
    }, P.kind), e[12] = n, e[13] = A) : A = e[13], h = c.actions.map(A), u) {
      let P;
      e[14] !== n || e[15] !== p ? (P = KF(aPT, {
        canDismiss: p,
        row: n
      }, "completed-cloud"), e[14] = n, e[15] = p, e[16] = P) : P = e[16], h.push(P);
    }
    e[0] = r, e[1] = a, e[2] = i, e[3] = n, e[4] = c, e[5] = u, e[6] = d, e[7] = h, e[8] = p;
  } else c = e[4], u = e[5], d = e[6], h = e[7], p = e[8];
  let f;
  e[17] !== l || e[18] !== n ? (f = I => {
    l(n, {
      forceSplit: yJt({
        altKey: I.altKey,
        metaKey: I.metaKey,
        ctrlKey: I.ctrlKey,
        button: I.button
      })
    });
  }, e[17] = l, e[18] = n, e[19] = f) : f = e[19];
  const g = f;
  if (o) {
    const I = d ? h : null;
    let A;
    return e[20] !== c.descriptionColor || e[21] !== g || e[22] !== n || e[23] !== I ? (A = KF(sPT, {
      descriptionColor: c.descriptionColor,
      inlineActions: I,
      onOpen: g,
      row: n
    }), e[20] = c.descriptionColor, e[21] = g, e[22] = n, e[23] = I, e[24] = A) : A = e[24], A;
  }
  const _ = R8_(s),
    b = p && !u,
    y = d ? h : null;
  let S;
  e[25] !== c.descriptionColor || e[26] !== i || e[27] !== g || e[28] !== n || e[29] !== b || e[30] !== y ? (S = KF(P8_, {
    canDismiss: b,
    descriptionColor: c.descriptionColor,
    group: i,
    inlineActions: y,
    onClick: g,
    row: n
  }), e[25] = c.descriptionColor, e[26] = i, e[27] = g, e[28] = n, e[29] = b, e[30] = y, e[31] = S) : S = e[31];
  const k = S;
  if (!_) return k;
  let w;
  e[32] !== s ? (w = KF("div", {
    className: "glass-78zum5 glass-dt5ytf glass-5cdhqx glass-193t4r6",
    children: KF(Z2c.Provider, {
      value: !0,
      children: s
    })
  }), e[32] = s, e[33] = w) : w = e[33];
  let T;
  return e[34] !== k || e[35] !== w ? (T = Ght("div", {
    className: "glass-gysv4p glass-81tj9u glass-wmcnuq glass-78zum5 glass-dt5ytf glass-137clkk glass-h8yej3 glass-euugli glass-f6zju3 glass-cnij5n",
    children: [k, w]
  }), e[34] = k, e[35] = w, e[36] = T) : T = e[36], T;
}
function sPT(t) {
  const e = l7n(8),
    {
      row: n,
      descriptionColor: i,
      inlineActions: r,
      onOpen: s
    } = t;
  let o;
  e[0] !== i || e[1] !== r || e[2] !== s || e[3] !== n ? (o = KF(P8_, {
    canDismiss: !1,
    descriptionColor: i,
    inlineActions: r,
    onClick: s,
    row: n
  }), e[0] = i, e[1] = r, e[2] = s, e[3] = n, e[4] = o) : o = e[4];
  let a;
  return e[5] !== n.state || e[6] !== o ? (a = KF("div", {
    "data-state": n.state,
    className: "glass-9f619 glass-h8yej3 glass-euugli",
    children: o
  }), e[5] = n.state, e[6] = o, e[7] = a) : a = e[7], a;
}
function oPT(t) {
  const e = l7n(13),
    {
      action: n,
      row: i
    } = t,
    {
      allowRow: r,
      answerRow: s,
      viewPlan: o
    } = RXe();
  let a;
  e[0] !== n.kind || e[1] !== r || e[2] !== s || e[3] !== i || e[4] !== o ? (a = () => {
    switch (n.kind) {
      case "allow":
        {
          r(i.id);
          return;
        }
      case "answer":
        {
          s(i);
          return;
        }
      case "view-plan":
        {
          o(i.id);
          return;
        }
      default:
        return n.kind;
    }
  }, e[0] = n.kind, e[1] = r, e[2] = s, e[3] = i, e[4] = o, e[5] = a) : a = e[5];
  const l = a;
  let c;
  e[6] !== l ? (c = d => {
    d.stopPropagation(), l();
  }, e[6] = l, e[7] = c) : c = e[7];
  let u;
  return e[8] !== n.label || e[9] !== n.tone || e[10] !== n.variant || e[11] !== c ? (u = KF(Fn, {
    tone: n.tone,
    onClick: c,
    onKeyDown: Njs,
    size: "sm",
    variant: n.variant,
    children: n.label
  }), e[8] = n.label, e[9] = n.tone, e[10] = n.variant, e[11] = c, e[12] = u) : u = e[12], u;
}
function aPT(t) {
  const e = l7n(43),
    {
      canDismiss: n,
      row: i
    } = t,
    {
      dismissRow: r,
      getUnparentRowAvailability: s,
      model: o,
      openAgent: a,
      openCompletedCloudChanges: l,
      openCompletedCloudDesktop: c,
      unparentRow: u
    } = RXe();
  let d;
  e[0] !== o.completedCloudReviewById || e[1] !== i.id ? (d = o.completedCloudReviewById.get(i.id), e[0] = o.completedCloudReviewById, e[1] = i.id, e[2] = d) : d = e[2];
  const h = d,
    p = h?.status === "reviewable",
    f = h?.status === "reviewable" ? h.reviewDiffLineStats : void 0,
    g = `Actions for ${i.name}`,
    [_, b] = ePT(!1);
  let y;
  e[3] !== s || e[4] !== i ? (y = s(i), e[3] = s, e[4] = i, e[5] = y) : y = e[5];
  const S = y,
    k = _ || void 0;
  let w;
  e[6] !== g ? (w = KF(mn.Trigger, {
    children: KF(co, {
      "aria-label": g,
      icon: "ellipsis",
      onKeyDown: Njs,
      onMouseDown: lPT,
      size: "sm",
      variant: "ghost"
    })
  }), e[6] = g, e[7] = w) : w = e[7];
  let T;
  e[8] !== a || e[9] !== i ? (T = KF(mn.Item, {
    onSelect: () => a(i),
    children: "Open Agent"
  }), e[8] = a, e[9] = i, e[10] = T) : T = e[10];
  let I;
  e[11] !== c || e[12] !== i ? (I = KF(mn.Item, {
    onSelect: () => c(i),
    children: "Desktop"
  }), e[11] = c, e[12] = i, e[13] = I) : I = e[13];
  let A;
  e[14] !== i || e[15] !== S.kind || e[16] !== u ? (A = S.kind === "hidden" ? null : KF(mn.Item, {
    disabled: S.kind === "unavailable",
    onSelect: () => u(i),
    tooltip: S.kind === "unavailable" ? D("glass.subagentTray.unparentUnavailable", "This agent can't be removed") : void 0,
    children: D("glass.subagentTray.unparentAgent", "Remove from Project")
  }), e[14] = i, e[15] = S.kind, e[16] = u, e[17] = A) : A = e[17];
  let P;
  e[18] !== g || e[19] !== T || e[20] !== I || e[21] !== A ? (P = Ght(mn.Content, {
    "aria-label": g,
    children: [T, I, A]
  }), e[18] = g, e[19] = T, e[20] = I, e[21] = A, e[22] = P) : P = e[22];
  let M;
  e[23] !== w || e[24] !== P ? (M = Ght(mn, {
    onOpenChange: b,
    children: [w, P]
  }), e[23] = w, e[24] = P, e[25] = M) : M = e[25];
  let N;
  e[26] !== k || e[27] !== M ? (N = KF("span", {
    className: "glass-3nfvp2 glass-7la9bn glass-sjqby glass-19991ni glass-7pq1vu glass-6ekqhr",
    "data-subagent-secondary-action": !0,
    "data-open": k,
    children: M
  }), e[26] = k, e[27] = M, e[28] = N) : N = e[28];
  let O;
  e[29] !== n || e[30] !== r || e[31] !== i.id || e[32] !== i.name ? (O = n ? KF("span", {
    className: "glass-3nfvp2 glass-7la9bn glass-sjqby glass-19991ni glass-7pq1vu glass-6ekqhr",
    "data-subagent-secondary-action": !0,
    children: KF(co, {
      "aria-label": `Close ${i.name}`,
      icon: "x",
      onClick: () => r(i.id),
      onKeyDown: Njs,
      size: "sm"
    })
  }) : null, e[29] = n, e[30] = r, e[31] = i.id, e[32] = i.name, e[33] = O) : O = e[33];
  let U;
  e[34] !== p || e[35] !== l || e[36] !== f || e[37] !== i ? (U = p ? KF(Fn, {
    onClick: () => l(i),
    onKeyDown: Njs,
    size: "sm",
    variant: "ghost",
    children: Ght("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx",
      children: [KF("span", {
        children: "Review"
      }), f ? Ght(tPT, {
        children: [Ght("span", {
          className: "glass-t1zr94",
          children: ["+", f.added]
        }), Ght("span", {
          className: "glass-r243le",
          children: ["-", f.removed]
        })]
      }) : null]
    })
  }) : null, e[34] = p, e[35] = l, e[36] = f, e[37] = i, e[38] = U) : U = e[38];
  let j;
  return e[39] !== N || e[40] !== O || e[41] !== U ? (j = Ght("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-5cdhqx",
    onClick: uPT,
    onKeyDown: cPT,
    children: [N, O, U]
  }), e[39] = N, e[40] = O, e[41] = U, e[42] = j) : j = e[42], j;
}
function lPT(t) {
  return t.stopPropagation();
}
function cPT(t) {
  return t.stopPropagation();
}
function uPT(t) {
  return t.stopPropagation();
}
var Ljs,
  Z2c,
  J2c,
  D8_ = L({
    "subagent-tray-rows.react.js"() {
      "use strict";

      E(), Rt(), Lt(), l_c(), SKl(), JOi(), Bm(), Yn(), Dp(), ioc(), I8_(), Z2T(), k7_(), r7n(), hDt(), Ljs = {
        detailedRowList: {
          ks0D6T: "glass-1x1rfll",
          $$css: !0
        },
        detailedRowMain: {
          kOIVth: "glass-pkkfsy",
          $$css: !0
        },
        hoverRevealRow: {
          "--agent-panel-subagent-secondary-action-opacity": "glass-1dtj937 glass-1f1g32a",
          "--agent-panel-subagent-secondary-action-pointer-events": "glass-tn2xw5 glass-1uau4xd",
          $$css: !0
        }
      }, Z2c = x8_(!1), J2c = x8_(!1);
    }
  });
import { c as mDt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as dPT } from "./react-runtime/react/esm-index-production.js";
import { jsx as zM, Fragment as hPT, jsxs as fDt } from "./react-runtime/react/esm-jsx-runtime-production.js";
function N8_(t) {
  const e = mDt(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = zM("div", {
    className: "glass-1ndxtze glass-h8yej3 glass-78zum5 glass-dt5ytf glass-dudrxx glass-1auhv2c glass-2lwn1j",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function pPT(t) {
  const e = mDt(33),
    {
      expanded: n,
      model: i,
      pillVisible: r,
      toggleExpanded: s
    } = RXe(),
    o = t.onToggle !== void 0;
  if (!r && !o) return null;
  const a = o ? t.expanded : n;
  let l, c, u, d, h, p, f, g, _, b, y, S, k;
  if (e[0] !== o || e[1] !== a || e[2] !== i.activeGroups || e[3] !== i.needsAttentionRowIds.length || e[4] !== t.onToggle || e[5] !== s) {
    const I = fjs(i.activeGroups);
    k = I > 0 ? Qwt({
      count: I,
      label: "Working"
    }) : void 0;
    const A = i.needsAttentionRowIds.length > 0;
    l = eXe, c = k !== void 0 ? `Agents, ${k.ariaLabel}` : void 0, u = "ui-agent-tray__prompt-header-agents-pill", h = "primary", p = A ? zM("span", {
      className: "glass-2lah0s glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-14ju556",
      children: zM(a_c, {
        activityState: "needs-attention"
      })
    }) : k !== void 0 ? zM(swe, {
      rootStyle: yin.pillLoadingIcon,
      shape: "sine_3x3",
      size: "xs",
      syncAnimationInstanceKey: "glass-agent-tray-pill-loader"
    }) : void 0, f = a, g = o ? t.onToggle : s, _ = yin.pillLabel, b = yin.pillLeading, y = yin.pillRoot, S = a, d = Gnn(k?.count), e[0] = o, e[1] = a, e[2] = i.activeGroups, e[3] = i.needsAttentionRowIds.length, e[4] = t.onToggle, e[5] = s, e[6] = l, e[7] = c, e[8] = u, e[9] = d, e[10] = h, e[11] = p, e[12] = f, e[13] = g, e[14] = _, e[15] = b, e[16] = y, e[17] = S, e[18] = k;
  } else l = e[6], c = e[7], u = e[8], d = e[9], h = e[10], p = e[11], f = e[12], g = e[13], _ = e[14], b = e[15], y = e[16], S = e[17], k = e[18];
  const w = k?.label ?? "Agents";
  let T;
  return e[19] !== l || e[20] !== c || e[21] !== u || e[22] !== d || e[23] !== w || e[24] !== h || e[25] !== p || e[26] !== f || e[27] !== g || e[28] !== _ || e[29] !== b || e[30] !== y || e[31] !== S ? (T = zM(l, {
    "aria-label": c,
    className: u,
    color: h,
    leadingContent: p,
    "aria-expanded": f,
    onClick: g,
    labelStyle: _,
    leadingStyle: b,
    rootStyle: y,
    selected: S,
    supplemental: d,
    variant: "ghost",
    children: w
  }), e[19] = l, e[20] = c, e[21] = u, e[22] = d, e[23] = w, e[24] = h, e[25] = p, e[26] = f, e[27] = g, e[28] = _, e[29] = b, e[30] = y, e[31] = S, e[32] = T) : T = e[32], T;
}
function L8_(t) {
  const e = mDt(6),
    {
      group: n,
      section: i
    } = t,
    {
      dismissibleSection: r
    } = RXe(),
    s = r === i,
    o = n.topLevel;
  let a;
  e[0] !== n.nestedRows ? (a = n.nestedRows.filter(fPT).map(mPT), e[0] = n.nestedRows, e[1] = a) : a = e[1];
  let l;
  return e[2] !== n || e[3] !== s || e[4] !== a ? (l = zM(M8_, {
    canDismiss: s,
    group: n,
    row: o,
    children: a
  }), e[2] = n, e[3] = s, e[4] = a, e[5] = l) : l = e[5], l;
}
function mPT(t) {
  return zM(M8_, {
    row: t
  }, t.id);
}
function fPT(t) {
  return t.state !== "completed";
}
function gPT(t) {
  const e = mDt(10),
    {
      groups: n
    } = t,
    {
      visibleCount: i,
      nextPageCount: r,
      showMore: s
    } = j2c(n.length);
  let o;
  e[0] !== n || e[1] !== i ? (o = n.slice(0, i).map(vPT), e[0] = n, e[1] = i, e[2] = o) : o = e[2];
  let a;
  e[3] !== r || e[4] !== s || e[5] !== i ? (a = r > 0 ? zM(Sjs, {
    ariaLabel: `Show ${r} more recent ${r === 1 ? "agent" : "agents"}`,
    onShowMore: s,
    revealedCount: i
  }) : null, e[3] = r, e[4] = s, e[5] = i, e[6] = a) : a = e[6];
  let l;
  return e[7] !== o || e[8] !== a ? (l = fDt(hPT, {
    children: [o, a]
  }), e[7] = o, e[8] = a, e[9] = l) : l = e[9], l;
}
function vPT(t) {
  return zM(L8_, {
    group: t,
    section: "completed"
  }, t.topLevel.id);
}
function _PT(t) {
  const e = mDt(8),
    {
      stoppableRows: n,
      stopRows: i
    } = t,
    [r, s] = dPT(!1),
    o = r ? `Confirm stopping ${n.length} running ${n.length === 1 ? "agent" : "agents"}` : `Stop ${n.length} running ${n.length === 1 ? "agent" : "agents"}`;
  let a;
  e[0] !== r || e[1] !== i || e[2] !== n ? (a = () => {
    if (!r) {
      s(!0);
      return;
    }
    s(!1), i(n);
  }, e[0] = r, e[1] = i, e[2] = n, e[3] = a) : a = e[3];
  const l = r ? "Confirm" : "Stop All";
  let c;
  return e[4] !== o || e[5] !== a || e[6] !== l ? (c = zM(Fn, {
    "aria-label": o,
    onClick: a,
    rootStyle: yin.stopAllButton,
    size: "sm",
    variant: "text",
    children: l
  }), e[4] = o, e[5] = a, e[6] = l, e[7] = c) : c = e[7], c;
}
function bPT(t) {
  const e = mDt(48),
    {
      model: n,
      visible: i
    } = t,
    {
      stopRows: r,
      dismissibleSection: s,
      dismissRow: o
    } = RXe();
  let a, l, c, u, d, h, p, f, g, _, b, y, S, k;
  if (e[0] !== o || e[1] !== s || e[2] !== n || e[3] !== r || e[4] !== i) {
    k = Symbol.for("react.early_return_sentinel");
    e: {
      const M = zxT(n.activeGroups);
      let N;
      if (e[19] !== n ? (N = j7_(n), e[19] = n, e[20] = N) : N = e[20], u = N, (!u || !n.summaryLabel) && !i) {
        k = null;
        break e;
      }
      const O = n.completedGroups.length,
        U = M.length === 0 && s === "completed" && O > 0;
      d = n.activeGroups.length > 0 && n.completedGroups.length > 0, c = gi.Root, g = i ? void 0 : !0, _ = !1, b = i ? void 0 : !0, y = f6s, S = i, l = gi.Header, p = !u;
      const j = n.activeGroups.length + n.completedGroups.length;
      let $;
      e[21] !== j ? ($ = _in(j, {
        one: "Agent",
        other: "Agents"
      }), e[21] = j, e[22] = $) : $ = e[22], e[23] !== $ ? (f = zM(gi.HeaderContent, {
        children: zM(gi.HeaderTitle, {
          tone: "muted",
          children: $
        })
      }), e[23] = $, e[24] = f) : f = e[24], a = gi.HeaderTrailing, h = M.length > 0 ? zM(_PT, {
        stoppableRows: M,
        stopRows: r
      }, M.map(SPT).join(",")) : U ? zM(Fn, {
        "aria-label": `Clear ${O} completed ${O === 1 ? "agent" : "agents"}`,
        onClick: () => {
          for (const H of n.completedGroups) o(H.topLevel.id);
        },
        rootStyle: yin.stopAllButton,
        size: "sm",
        variant: "text",
        children: "Clear All"
      }) : null;
    }
    e[0] = o, e[1] = s, e[2] = n, e[3] = r, e[4] = i, e[5] = a, e[6] = l, e[7] = c, e[8] = u, e[9] = d, e[10] = h, e[11] = p, e[12] = f, e[13] = g, e[14] = _, e[15] = b, e[16] = y, e[17] = S, e[18] = k;
  } else a = e[5], l = e[6], c = e[7], u = e[8], d = e[9], h = e[10], p = e[11], f = e[12], g = e[13], _ = e[14], b = e[15], y = e[16], S = e[17], k = e[18];
  if (k !== Symbol.for("react.early_return_sentinel")) return k;
  let w;
  e[25] === Symbol.for("react.memo_cache_sentinel") ? (w = zM(yEe, {}), e[25] = w) : w = e[25];
  let T;
  e[26] !== a || e[27] !== h ? (T = fDt(a, {
    children: [h, w]
  }), e[26] = a, e[27] = h, e[28] = T) : T = e[28];
  let I;
  e[29] !== l || e[30] !== T || e[31] !== p || e[32] !== f ? (I = fDt(l, {
    paddingBottom: p,
    children: [f, T]
  }), e[29] = l, e[30] = T, e[31] = p, e[32] = f, e[33] = I) : I = e[33];
  let A;
  e[34] !== u || e[35] !== n.activeGroups || e[36] !== n.completedGroups || e[37] !== d ? (A = u ? fDt(rPT, {
    children: [n.activeGroups.map(yPT), d ? zM(X7_, {
      children: "Recent"
    }) : null, zM(gPT, {
      groups: n.completedGroups
    })]
  }) : zM(gi.Body, {
    children: zM(gi.Empty, {
      children: "No recent agents yet."
    })
  }), e[34] = u, e[35] = n.activeGroups, e[36] = n.completedGroups, e[37] = d, e[38] = A) : A = e[38];
  let P;
  return e[39] !== c || e[40] !== I || e[41] !== A || e[42] !== g || e[43] !== _ || e[44] !== b || e[45] !== y || e[46] !== S ? (P = fDt(c, {
    "aria-hidden": g,
    enableKeyboardNavigation: _,
    inert: b,
    maxHeight: y,
    visible: S,
    children: [I, A]
  }), e[39] = c, e[40] = I, e[41] = A, e[42] = g, e[43] = _, e[44] = b, e[45] = y, e[46] = S, e[47] = P) : P = e[47], P;
}
function yPT(t) {
  return zM(L8_, {
    group: t,
    section: "active"
  }, t.topLevel.id);
}
function SPT(t) {
  return t.id;
}
function kPT(t) {
  const e = mDt(30),
    {
      interactive: n,
      snapshot: i
    } = t,
    {
      backFromPreview: r,
      expandPreviewToChat: s
    } = RXe(),
    {
      preview: o,
      previewEnvironmentIcon: a
    } = i,
    l = TxT();
  let c;
  e[0] !== o ? (c = BHi(o), e[0] = o, e[1] = c) : c = e[1];
  const u = c;
  if (!o || !l) return null;
  let d;
  e[2] !== r || e[3] !== o || e[4] !== l.hasPreviewBackTarget ? (d = PxT({
    preview: o,
    hasPreviewBackTarget: l.hasPreviewBackTarget
  }) ? zM(gi.HeaderLeading, {
    children: zM(gi.HeaderBackButton, {
      "aria-label": "Back to tasks",
      onClick: r,
      tooltip: "Back to tasks"
    })
  }) : null, e[2] = r, e[3] = o, e[4] = l.hasPreviewBackTarget, e[5] = d) : d = e[5];
  const h = u?.agentName ?? "";
  let p;
  e[6] !== h ? (p = zM(gi.HeaderContent, {
    children: zM(gi.HeaderTitle, {
      tone: "muted",
      truncate: !0,
      children: h
    })
  }), e[6] = h, e[7] = p) : p = e[7];
  let f;
  e[8] !== a ? (f = a !== void 0 ? zM(gi.HeaderIcon, {
    children: zM(gvv, {
      icon: a,
      size: "base"
    })
  }) : null, e[8] = a, e[9] = f) : f = e[9];
  let g;
  e[10] !== s ? (g = zM(gi.HeaderExpandButton, {
    "aria-label": "Expand full chat",
    onClick: s,
    tooltip: "Expand full chat"
  }), e[10] = s, e[11] = g) : g = e[11];
  let _;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (_ = zM(yEe, {}), e[12] = _) : _ = e[12];
  let b;
  e[13] !== f || e[14] !== g ? (b = fDt(gi.HeaderTrailing, {
    children: [f, g, _]
  }), e[13] = f, e[14] = g, e[15] = b) : b = e[15];
  let y;
  e[16] !== d || e[17] !== p || e[18] !== b ? (y = fDt(gi.Header, {
    children: [d, p, b]
  }), e[16] = d, e[17] = p, e[18] = b, e[19] = y) : y = e[19];
  let S;
  e[20] !== u || e[21] !== n || e[22] !== l.composerMaxWidthPx || e[23] !== l.trayWorkspace ? (S = u ? zM(G2T, {
    agentId: u.agentId,
    composerMaxWidthPx: l.composerMaxWidthPx,
    initialPrompt: u.initialPrompt,
    initialPromptTaskToolCallId: u.initialPromptTaskToolCallId,
    displaced: !n,
    remountKeyWorkspace: l.trayWorkspace
  }) : null, e[20] = u, e[21] = n, e[22] = l.composerMaxWidthPx, e[23] = l.trayWorkspace, e[24] = S) : S = e[24];
  let k;
  e[25] !== S ? (k = zM(gi.Fill, {
    children: S
  }), e[25] = S, e[26] = k) : k = e[26];
  let w;
  return e[27] !== k || e[28] !== y ? (w = zM(N8_, {
    children: fDt(gi.Root, {
      enableKeyboardNavigation: !1,
      visible: !0,
      children: [y, k]
    })
  }), e[27] = k, e[28] = y, e[29] = w) : w = e[29], w;
}
function wPT() {
  const t = mDt(2),
    {
      closePreview: e,
      previewOpen: n
    } = RXe();
  if (!n) return null;
  let i;
  return t[0] !== e ? (i = zM("button", {
    "aria-label": "Close subagent preview",
    className: "glass-10l6tqk glass-10a8y8t glass-1355qak glass-jbqb8w glass-t0e3qv glass-67bb7w glass-c342km glass-ng3xce glass-1r7ld26 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-jyslct glass-1uvtmcs",
    onClick: e,
    tabIndex: -1,
    type: "button"
  }), t[0] = e, t[1] = i) : i = t[1], i;
}
var yin,
  zHi,
  ePc = L({
    "subagent-tray.surfaces.react.js"() {
      "use strict";

      E(), Rt(), vvv(), l_c(), $Hi(), NMt(), tXe(), kjs(), Z7_(), V2T(), pFn(), i7_(), r7n(), hDt(), G7_(), D8_(), Ace(), yin = {
        pillRoot: {
          kB7OPa: "glass-9f619",
          kZKoxP: "glass-1fgtraw",
          kAzted: "glass-e0p6wg",
          kskxy: "glass-z75wtk",
          kLKAdn: "glass-exx8yu",
          kpe85a: "glass-16b7oty",
          kGO01o: "glass-18d9i69",
          kE3dHu: "glass-o7x2bt",
          kOIVth: "glass-11twubx",
          kGNEyG: "glass-6s0dn4",
          $$css: !0
        },
        pillLeading: {
          k1xSpc: "glass-3nfvp2",
          kGNEyG: "glass-6s0dn4",
          kjj79g: "glass-l56j7k",
          kLWn49: "glass-14ju556",
          km5ZXQ: "glass-1f1oiij",
          $$css: !0
        },
        pillLabel: {
          k1xSpc: "glass-3nfvp2",
          kGNEyG: "glass-6s0dn4",
          kLWn49: "glass-spwq11",
          kcqcaj: "glass-ss6m8b",
          $$css: !0
        },
        pillLoadingIcon: {
          kMwMTN: "glass-1lbmi28",
          $$css: !0
        },
        stopAllButton: {
          kwRFfy: "glass-yri2b",
          $$css: !0
        }
      }, zHi = {
        Pill: pPT,
        Expanded: bPT,
        Preview: kPT,
        PanelPreviewBackdrop: wPT
      };
    }
  });
import { c as CPT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as O8_, useMemo as TPT, useReducer as EPT, useRef as IPT } from "./react-runtime/react/esm-index-production.js";
function xPT(t, e) {
  return t !== null && t.from >= 0 && t.to >= t.from && t.to <= e;
}
function APT(t) {
  const e = CPT(7),
    n = IPT(null);
  let i;
  e[0] !== t ? (i = () => {
    const l = t.current?.editor;
    if (!l) {
      n.current = null;
      return;
    }
    const {
      from: c,
      to: u
    } = l.state.selection;
    n.current = {
      from: c,
      to: u
    };
  }, e[0] = t, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] !== t ? (s = () => {
    const l = t.current?.editor;
    if (!l) {
      t.current?.focus();
      return;
    }
    const c = n.current,
      u = l.state.doc.content.size;
    if (xPT(c, u)) {
      l.chain().focus().setTextSelection({
        from: c.from,
        to: c.to
      }).run();
      return;
    }
    l.commands.focus("end");
  }, e[2] = t, e[3] = s) : s = e[3];
  const o = s;
  let a;
  return e[4] !== o || e[5] !== r ? (a = {
    rememberPromptSelection: r,
    focusPromptAndRestoreSelection: o
  }, e[4] = o, e[5] = r, e[6] = a) : a = e[6], a;
}
function tPc({
  promptInputRef: t,
  handleSkillSelected: e,
  isEditingInput: n,
  cancelInputEdit: i
}) {
  const {
      rememberPromptSelection: r,
      focusPromptAndRestoreSelection: s
    } = APT(t),
    [, o] = EPT(u => u + 1, 0),
    a = O8_(u => {
      e(u), o();
    }, [e]),
    l = O8_(() => {
      n && (i(), s());
    }, [i, s, n]);
  return {
    promptSelection: TPT(() => ({
      remember: r,
      focusAndRestore: s,
      refreshRecentlyUsedSkillIds: o,
      handleSkillSelectedWithRecencyRefresh: a
    }), [s, a, r]),
    handleQueueEditCancel: l
  };
}
var nPc = L({
  "use-prompt-selection-controller.react.js"() {
    "use strict";

    E();
  }
});
function iPc(t, e) {
  return t || e;
}
var Ojs,
  VHi = L({
    "glass-usage-lock.js"() {
      "use strict";

      E(), Ojs = "You're out of usage";
    }
  });
function RPT({
  followupPills: t,
  suppressPills: e
}) {
  return !e && t.some(n => n.visible && (n.trayAnchorId !== void 0 || !!n.content));
}
var KHi,
  Fjs,
  rPc,
  c7n,
  sPc,
  F8_,
  B8_,
  YHi,
  K7e = L({
    "followup-header-layout.js"() {
      "use strict";

      E(), Rt(), KHi = {
        containerTokens: {
          "--prompt-input-container-bg": "glass-1ic6w4x",
          "--prompt-input-container-border": "glass-1ep5w7e",
          "--prompt-input-container-border-hover": "glass-n5xyfv",
          $$css: !0
        },
        followupRoot: {
          kVAEAm: "glass-1n2onr6",
          kVQacm: "glass-1rea2x4",
          "--prompt-input-section-gap": "glass-1j9aisd",
          $$css: !0
        },
        emptyStateRootGap: {
          "--prompt-input-section-gap": "glass-1v3k3jf",
          $$css: !0
        }
      }, Fjs = "glass-1mt6tl2 glass-zaro7k glass-1wcj641 glass-1hjzr4d glass-17ue6zv glass-lrlcu6", rPc = pi(Fjs, "glass-ykyuwb glass-1dtibtu"), c7n = {
        root: [KHi.containerTokens, KHi.followupRoot]
      }, sPc = "glass-1j9aisd glass-1n2onr6 glass-ajnqr2 glass-zkaem6 glass-78zum5 glass-dt5ytf glass-13a6bvl glass-qtp20y glass-47corl", F8_ = {
        root: [KHi.containerTokens, KHi.emptyStateRootGap]
      }, B8_ = "glass-1n2onr6 glass-2lah0s glass-1l90r2v glass-tj6cqw glass-ab2vdn glass-1irdwgt", YHi = pi("agent-panel-followup-input", "glass-2lah0s glass-1l90r2v glass-tj6cqw glass-ab2vdn glass-1irdwgt glass-9go8x9 glass-10l6tqk glass-u96u03 glass-3m8u43 glass-1ey2m1c glass-68pp3s glass-67bb7w glass-c8icb0 glass-45rwk0 glass-2o8ri1");
    }
  });
import { c as PPT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function U8_(t) {
  if (!t) return null;
  const e = T$i(t);
  return e ? e.getPendingUserDecisionGroup()().find(i => i.clientSideTool === St.SWITCH_MODE)?.toolCallId ?? null : null;
}
function j8_(t, e) {
  const i = T$i(t)?.getBubbleDataByToolCallId(e);
  if (!(!i || i.tool !== St.SWITCH_MODE)) return i.params;
}
function MPT(t) {
  const {
    composerDataHandle: e
  } = t;
  return zl(e, U8_) !== null;
}