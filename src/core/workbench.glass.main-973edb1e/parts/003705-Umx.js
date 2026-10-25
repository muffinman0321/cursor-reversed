function Umx(t) {
  const e = Gou(8),
    {
      item: n,
      lookupKeybindingLabel: i,
      onOpenSideChat: r
    } = t,
    s = n.newSideChatAction;
  let o;
  e[0] !== s || e[1] !== i ? (o = s ? {
    icon: s.icon,
    label: s.label,
    onSelect: s.onSelect,
    trailing: s.keybindingCommandId ? i(s.keybindingCommandId) : void 0
  } : void 0, e[0] = s, e[1] = i, e[2] = o) : o = e[2];
  let a;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    trigger: "Side Chats",
    content: "Side Chats",
    search: "Search side chats",
    empty: "No matching side chats",
    placeholder: jmx
  }, e[3] = a) : a = e[3];
  let l;
  return e[4] !== n || e[5] !== r || e[6] !== o ? (l = SQ(ZVb, {
    footer: o,
    getKey: Hmx,
    getLabel: $mx,
    icon: "chat-bubble",
    items: n.sideChats,
    labels: a,
    searchThreshold: APc,
    onSelect: r,
    rank: MU_,
    triggerValue: n
  }), e[4] = n, e[5] = r, e[6] = o, e[7] = l) : l = e[7], l;
}
function jmx(t) {
  return `Search ${t} side chats\u2026`;
}
function $mx(t) {
  return t.label;
}
function Hmx(t) {
  return t.agentId;
}
import { jsx as U7, jsxs as JVb, Fragment as Wmx } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Gmx(t) {
  const e = XVb(7),
    {
      suggestion: n
    } = t;
  if (n.type === "search") {
    let o;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = U7($t, {
      name: "search",
      size: "base"
    }), e[0] = o) : o = e[0], o;
  }
  if (!n.favicon) {
    let o;
    return e[1] === Symbol.for("react.memo_cache_sentinel") ? (o = U7($t, {
      name: "globe",
      size: "base"
    }), e[1] = o) : o = e[1], o;
  }
  let i;
  e[2] !== n.favicon ? (i = U7("img", {
    alt: "",
    onError: qmx,
    src: n.favicon,
    className: "glass-1lliihq glass-1kky2od glass-lup9mm glass-i51sqy glass-1akln4p glass-19kjcj4 glass-115dhu7"
  }), e[2] = n.favicon, e[3] = i) : i = e[3];
  let r;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (r = U7("span", {
    hidden: !0,
    className: "glass-6s0dn4 glass-l56j7k glass-1kky2od glass-lup9mm",
    children: U7($t, {
      name: "globe",
      size: "base"
    })
  }), e[4] = r) : r = e[4];
  let s;
  return e[5] !== i ? (s = JVb("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-1kky2od glass-lup9mm glass-b3r6kr",
    children: [i, r]
  }), e[5] = i, e[6] = s) : s = e[6], s;
}
function qmx(t) {
  const e = t.currentTarget;
  e.hidden = !0;
  const n = e.nextElementSibling;
  n instanceof HTMLElement && (n.hidden = !1);
}
function zmx(t) {
  const e = XVb(70),
    {
      actions: n,
      item: i
    } = t;
  switch (i.kind) {
    case "static":
      {
        let r;
        e[0] !== i.app.icon ? (r = U7($t, {
          name: i.app.icon
        }), e[0] = i.app.icon, e[1] = r) : r = e[1];
        let s;
        e[2] !== n || e[3] !== i.app.keybindingCommandId ? (s = i.app.keybindingCommandId ? n.lookupKeybindingLabel(i.app.keybindingCommandId) : void 0, e[2] = n, e[3] = i.app.keybindingCommandId, e[4] = s) : s = e[4];
        let o;
        return e[5] !== i || e[6] !== r || e[7] !== s ? (o = U7(Ua.Item, {
          leading: r,
          onSelect: i.app.onSelect,
          trailing: s,
          value: i,
          children: i.app.label
        }), e[5] = i, e[6] = r, e[7] = s, e[8] = o) : o = e[8], o;
      }
    case "openPlans":
      {
        let r;
        return e[9] !== n.onOpenPlan || e[10] !== i ? (r = U7(Lmx, {
          item: i,
          onOpenPlan: n.onOpenPlan
        }), e[9] = n.onOpenPlan, e[10] = i, e[11] = r) : r = e[11], r;
      }
    case "openSideChats":
      {
        let r;
        return e[12] !== n.lookupKeybindingLabel || e[13] !== n.onOpenSideChat || e[14] !== i ? (r = U7(Umx, {
          item: i,
          lookupKeybindingLabel: n.lookupKeybindingLabel,
          onOpenSideChat: n.onOpenSideChat
        }), e[12] = n.lookupKeybindingLabel, e[13] = n.onOpenSideChat, e[14] = i, e[15] = r) : r = e[15], r;
      }
    case "pullRequest":
      {
        let r;
        e[16] === Symbol.for("react.memo_cache_sentinel") ? (r = U7($t, {
          name: "git-pull-request"
        }), e[16] = r) : r = e[16];
        let s;
        e[17] !== n || e[18] !== i.match.url ? (s = () => n.onOpenPullRequest(i.match.url), e[17] = n, e[18] = i.match.url, e[19] = s) : s = e[19];
        let o;
        return e[20] !== i || e[21] !== s ? (o = U7(Ua.Item, {
          description: i.match.url,
          leading: r,
          onSelect: s,
          value: i,
          children: i.match.label
        }), e[20] = i, e[21] = s, e[22] = o) : o = e[22], o;
      }
    case "navigateUrl":
      {
        let r;
        e[23] === Symbol.for("react.memo_cache_sentinel") ? (r = U7($t, {
          name: "globe"
        }), e[23] = r) : r = e[23];
        let s;
        e[24] !== n || e[25] !== i.match.url ? (s = () => n.onNavigateToUrl(i.match.url), e[24] = n, e[25] = i.match.url, e[26] = s) : s = e[26];
        let o;
        return e[27] !== i || e[28] !== s ? (o = U7(Ua.Item, {
          description: i.match.url,
          leading: r,
          onSelect: s,
          value: i,
          children: i.match.label
        }), e[27] = i, e[28] = s, e[29] = o) : o = e[29], o;
      }
    case "plan":
      {
        let r;
        e[30] === Symbol.for("react.memo_cache_sentinel") ? (r = U7($t, {
          name: "list-todo"
        }), e[30] = r) : r = e[30];
        let s;
        e[31] !== n || e[32] !== i.plan ? (s = () => n.onOpenPlan(i.plan), e[31] = n, e[32] = i.plan, e[33] = s) : s = e[33];
        let o;
        return e[34] !== i || e[35] !== s ? (o = U7(Ua.Item, {
          leading: r,
          onSelect: s,
          value: i,
          children: i.plan.title
        }), e[34] = i, e[35] = s, e[36] = o) : o = e[36], o;
      }
    case "sideChat":
      {
        let r;
        e[37] === Symbol.for("react.memo_cache_sentinel") ? (r = U7($t, {
          name: "chat-bubble"
        }), e[37] = r) : r = e[37];
        let s;
        e[38] !== n || e[39] !== i.sideChat ? (s = () => n.onOpenSideChat(i.sideChat), e[38] = n, e[39] = i.sideChat, e[40] = s) : s = e[40];
        let o;
        return e[41] !== i || e[42] !== s ? (o = U7(Ua.Item, {
          leading: r,
          onSelect: s,
          value: i,
          children: i.sideChat.label
        }), e[41] = i, e[42] = s, e[43] = o) : o = e[43], o;
      }
    case "browser":
      {
        const r = i.suggestion.type !== "search" && i.suggestion.title && i.suggestion.title !== i.suggestion.url ? i.suggestion.url : void 0;
        let s;
        e[44] !== i.suggestion ? (s = U7(Gmx, {
          suggestion: i.suggestion
        }), e[44] = i.suggestion, e[45] = s) : s = e[45];
        let o;
        e[46] !== n || e[47] !== i.suggestion.url ? (o = () => n.onNavigateToUrl(i.suggestion.url), e[46] = n, e[47] = i.suggestion.url, e[48] = o) : o = e[48];
        let a;
        e[49] !== i.suggestion.title || e[50] !== i.suggestion.type || e[51] !== i.suggestion.url ? (a = i.suggestion.type === "search" ? JVb(Wmx, {
          children: [U7("span", {
            className: "glass-4b2ntj",
            children: "Search Google for "
          }), i.suggestion.title]
        }) : i.suggestion.title || i.suggestion.url, e[49] = i.suggestion.title, e[50] = i.suggestion.type, e[51] = i.suggestion.url, e[52] = a) : a = e[52];
        let l;
        return e[53] !== i || e[54] !== r || e[55] !== s || e[56] !== o || e[57] !== a ? (l = U7(Ua.Item, {
          description: r,
          leading: s,
          onSelect: o,
          value: i,
          children: a
        }), e[53] = i, e[54] = r, e[55] = s, e[56] = o, e[57] = a, e[58] = l) : l = e[58], l;
      }
    case "file":
      {
        let r;
        e[59] !== i.file.label ? (r = U7("span", {
          className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-1kky2od glass-lup9mm glass-b3r6kr",
          children: U7(I4, {
            name: i.file.label,
            size: "sm"
          })
        }), e[59] = i.file.label, e[60] = r) : r = e[60];
        let s;
        e[61] !== n || e[62] !== i.file.uriString ? (s = () => n.onOpenFile(i.file.uriString), e[61] = n, e[62] = i.file.uriString, e[63] = s) : s = e[63];
        let o;
        return e[64] !== i || e[65] !== r || e[66] !== s ? (o = U7(Ua.Item, {
          description: i.file.description,
          leading: r,
          onSelect: s,
          value: i,
          children: i.file.label
        }), e[64] = i, e[65] = r, e[66] = s, e[67] = o) : o = e[67], o;
      }
    case "searchingFiles":
      {
        let r;
        return e[68] !== i ? (r = U7(Ua.Item, {
          disabled: !0,
          value: i,
          children: "Searching files\u2026"
        }), e[68] = i, e[69] = r) : r = e[69], r;
      }
    default:
      return i;
  }
}
JHi();
import { jsx as Ymt, jsxs as eKb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Vmx(t) {
  const e = Pmx(29),
    {
      actions: n,
      groups: i,
      inputValue: r,
      onInputValueChange: s,
      onOpenChange: o,
      open: a,
      pinned: l,
      placeholder: c,
      shortcutLabel: u,
      showSearch: d
    } = t,
    h = c === void 0 ? "Open any file, URL, ..." : c;
  let p;
  e[0] !== u ? (p = Ymt(to, {
    shortcut: u,
    title: "New Tab"
  }), e[0] = u, e[1] = p) : p = e[1];
  const f = l ? "ghost" : "text";
  let g;
  e[2] !== f ? (g = Ymt("span", {
    children: Ymt(Ua.Trigger, {
      children: Ymt(co, {
        "aria-label": "Open new tab menu",
        icon: "plus",
        size: "md",
        iconSize: "base",
        variant: f
      })
    })
  }), e[2] = f, e[3] = g) : g = e[3];
  let _;
  e[4] !== p || e[5] !== g ? (_ = Ymt(Cs, {
    content: p,
    placement: "bottom",
    children: g
  }), e[4] = p, e[5] = g, e[6] = _) : _ = e[6];
  const b = l ? "bottom-end" : "bottom-start";
  let y;
  e[7] !== h || e[8] !== d ? (y = d ? Ymt(Ua.Input, {
    placeholder: h
  }) : null, e[7] = h, e[8] = d, e[9] = y) : y = e[9];
  let S;
  if (e[10] !== n || e[11] !== i) {
    let I;
    e[13] !== n ? (I = A => Ymt(Ua.Section, {
      group: A,
      title: A.title,
      children: P => Ymt(zmx, {
        actions: n,
        item: P
      }, JMT(P))
    }, A.id), e[13] = n, e[14] = I) : I = e[14], S = i.map(I), e[10] = n, e[11] = i, e[12] = S;
  } else S = e[12];
  let k;
  e[15] !== S ? (k = Ymt(Ua.List, {
    children: S
  }), e[15] = S, e[16] = k) : k = e[16];
  let w;
  e[17] !== b || e[18] !== y || e[19] !== k ? (w = eKb(Ua.Content, {
    "aria-label": "New tab options",
    flip: !1,
    maxHeight: Jjs,
    offset: 4,
    placement: b,
    width: NU_,
    children: [y, k]
  }), e[17] = b, e[18] = y, e[19] = k, e[20] = w) : w = e[20];
  let T;
  return e[21] !== i || e[22] !== r || e[23] !== s || e[24] !== o || e[25] !== a || e[26] !== w || e[27] !== _ ? (T = eKb(Ua.Root, {
    filteredItems: i,
    groups: i,
    inputValue: r,
    itemToStringLabel: ZMT,
    mode: "action",
    onInputValueChange: s,
    onOpenChange: o,
    open: a,
    returnFocusOnSelect: !1,
    children: [_, w]
  }), e[21] = i, e[22] = r, e[23] = s, e[24] = o, e[25] = a, e[26] = w, e[27] = _, e[28] = T) : T = e[28], T;
}
JHi(), E(), Bm(), LBi();
var Kmx = new Set(["changes", "file", "terminal", "desktop", "machine", "environment"]);
function Ymx(t) {
  const e = [...(t.project ? [{
      id: "project",
      label: t.project.label,
      keywords: ["context"],
      icon: t.project.icon,
      onSelect: t.project.onSelect
    }] : []), {
      id: "file",
      label: "File",
      icon: "file",
      keybindingCommandId: q6i,
      onSelect: t.onCreateFileTab
    }, {
      id: "terminal",
      label: "Terminal",
      keywords: ["zsh", "shell", "bash"],
      icon: U2t,
      keybindingCommandId: JZg,
      onSelect: t.onCreateTerminalTab
    }, ...(t.showBrowserAction ? [{
      id: "browser",
      label: "Browser",
      keywords: ["web", "website"],
      icon: "globe",
      keybindingCommandId: g$l,
      onSelect: t.onCreateBrowserTab
    }] : []), ...(t.showChangesAction ? [{
      id: "changes",
      label: "Changes",
      keywords: ["git"],
      icon: "plus-minus",
      keybindingCommandId: Uus,
      onSelect: t.onActivateChanges
    }] : []), ...(t.showDesktopAction ? [{
      id: "desktop",
      label: "Desktop",
      keywords: ["vm", "vnc", "virtual machine"],
      icon: "device-desktop",
      onSelect: t.onActivateDesktop
    }] : []), ...(t.showEnvironmentAction ? [{
      id: "environment",
      label: "Environment",
      keywords: ["env", "setup"],
      icon: "settings-gear",
      onSelect: t.onActivateEnvironment
    }] : []), ...(t.showCanvasAction ? [{
      id: "canvas",
      label: "Canvas",
      icon: "brush",
      keybindingCommandId: jus,
      onSelect: t.onCreateCanvasTab
    }] : []), ...(t.showSideChatAction ? [{
      id: "sideChat",
      label: "Side Chat",
      icon: "chat-bubble",
      keybindingCommandId: XHl,
      onSelect: t.onCreateSideChat
    }] : []), ...(t.showMachineAction ? [{
      id: "machine",
      label: "Machine Metrics",
      keywords: ["memory", "cpu", "disk", "resources"],
      icon: "chart-line",
      onSelect: t.onActivateMachine
    }] : [])],
    n = t.hiddenAppIds;
  return n ? e.filter(i => !n.has(i.id)) : e;
}
function Xmx(t, e) {
  const n = t.toLowerCase();
  if (!n) return [];
  const i = [];
  for (const r of e) {
    const s = r.label.toLowerCase().includes(n),
      o = r.keywords?.some(a => a.toLowerCase().includes(n));
    (s || o) && i.push({
      kind: "static",
      ...r
    });
  }
  return i;
}
E(), SMi(), qvs(), AF(), zo(), E5s(), Yn(), fu(), a3(), lj_(), JHi(), Zjs();
import { c as Qmx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Zmx, useState as Jmx } from "./react-runtime/react/esm-index-production.js";
var efx = 5,
  tfx = 5,
  qou = [],
  nfx = {
    agentId: void 0,
    plans: qou
  };
function ifx(t, e) {
  const n = Np(t, z4),
    [i, r] = Jmx(nfx);
  Zmx(() => {
    if (!n || !e) return;
    let o = !1,
      a = 0;
    const l = () => {
      const u = ++a;
      n.getPlanEntriesForComposer(e).then(d => {
        !o && u === a && r({
          agentId: e,
          plans: QMT(d)
        });
      }, () => {
        !o && u === a && r({
          agentId: e,
          plans: qou
        });
      });
    };
    l();
    const c = n.onDidPlanUpdate(l);
    return () => {
      o = !0, c.dispose();
    };
  }, [e, n]);
  const s = !e || !n || i.agentId === e;
  return {
    plans: i.agentId === e ? i.plans : qou,
    ready: s
  };
}
function rfx(t, e) {
  return ifx(t, e).plans;
}
function sfx(t, e, n) {
  const i = new Set(),
    r = [];
  for (const s of t) if (!i.has(s.uriString) && (i.add(s.uriString), r.push(s), r.length >= n)) return r;
  for (const s of e) if (!i.has(s.uriString) && (i.add(s.uriString), r.push(s), r.length >= n)) break;
  return r;
}
function ofx(t, e) {
  const n = t.trim();
  return n ? Hvs(n) ? e.slice(0, e$s) : e.filter(i => i.type === "history" || i.type === "bookmark").slice(0, e$s) : [];
}
function afx(t, e) {
  if (!e) return !1;
  if (nEl(t)) return !0;
  try {
    const n = new URL(e);
    return n.hostname === "localhost" || n.hostname === "127.0.0.1" || n.hostname.startsWith("www.") ? !0 : n.hostname.includes(".") && n.pathname !== "/";
  } catch {
    return !1;
  }
}
function lfx(t) {
  const e = Qmx(52),
    {
      query: n,
      workspace: i,
      open: r,
      automationService: s,
      staticApps: o,
      agentId: a
    } = t;
  let l;
  e[0] !== n ? (l = n.trim(), e[0] = n, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e: {
    if (!c || !Hvs(c)) {
      u = void 0;
      break e;
    }
    let Q;
    e[2] !== c ? (Q = yMi(c), e[2] = c, e[3] = Q) : Q = e[3], u = Q;
  }
  const d = u;
  let h;
  e[4] !== d || e[5] !== c ? (h = afx(c, d), e[4] = d, e[5] = c, e[6] = h) : h = e[6];
  const p = h,
    f = r && !p;
  let g;
  e[7] !== n || e[8] !== f ? (g = {
    open: f,
    query: n,
    maxResults: t$s
  }, e[7] = n, e[8] = f, e[9] = g) : g = e[9];
  const _ = pfc(i, g);
  let b;
  e: {
    if (!d) {
      b = void 0;
      break e;
    }
    let Q;
    e[10] !== d ? (Q = lI(d), e[10] = d, e[11] = Q) : Q = e[11];
    const X = Q;
    if (!X) {
      b = void 0;
      break e;
    }
    const ee = `Open PR #${X.prNumber}`;
    let te;
    e[12] !== X.canonicalUrl || e[13] !== ee ? (te = {
      kind: "pullRequest",
      url: X.canonicalUrl,
      label: ee
    }, e[12] = X.canonicalUrl, e[13] = ee, e[14] = te) : te = e[14], b = te;
  }
  const y = b;
  let S;
  e: {
    if (!d) {
      S = void 0;
      break e;
    }
    if (y) {
      S = void 0;
      break e;
    }
    const Q = `Open ${c}`;
    let X;
    e[15] !== d || e[16] !== Q ? (X = {
      kind: "navigateUrl",
      url: d,
      label: Q
    }, e[15] = d, e[16] = Q, e[17] = X) : X = e[17], S = X;
  }
  const k = S;
  let w;
  e[18] !== o || e[19] !== c ? (w = Xmx(c, o), e[18] = o, e[19] = c, e[20] = w) : w = e[20];
  const T = w,
    I = rfx(i, a);
  let A;
  e[21] !== I || e[22] !== c ? (A = Qjs(c, I, efx), e[21] = I, e[22] = c, e[23] = A) : A = e[23];
  const P = A,
    M = Np(i, dh),
    N = aj_(M, a ?? "");
  let O;
  e[24] !== N ? (O = N.filter(ufx).map(cfx), e[24] = N, e[25] = O) : O = e[25];
  const U = O;
  let j;
  e[26] !== U || e[27] !== c ? (j = MU_(c, U, tfx), e[26] = U, e[27] = c, e[28] = j) : j = e[28];
  const $ = j;
  let H;
  e: {
    if (!c || !s) {
      let X;
      e[29] === Symbol.for("react.memo_cache_sentinel") ? (X = [], e[29] = X) : X = e[29], H = X;
      break e;
    }
    if (y) {
      let X;
      e[30] === Symbol.for("react.memo_cache_sentinel") ? (X = [], e[30] = X) : X = e[30], H = X;
      break e;
    }
    let Q;
    if (e[31] !== s || e[32] !== d || e[33] !== c) {
      const X = Gvs(c, s.getHistory(), s.getBookmarks(qo.PROFILE));
      if (Q = ofx(c, X), d) {
        let ee;
        e[35] !== d ? (ee = te => te.url !== d, e[35] = d, e[36] = ee) : ee = e[36], Q = Q.filter(ee);
      }
      e[31] = s, e[32] = d, e[33] = c, e[34] = Q;
    } else Q = e[34];
    H = Q;
  }
  const W = H;
  let z;
  e: {
    if (!c || p) {
      let X;
      e[37] === Symbol.for("react.memo_cache_sentinel") ? (X = [], e[37] = X) : X = e[37], z = X;
      break e;
    }
    let Q;
    e[38] !== _.recentFiles || e[39] !== _.searchedFiles ? (Q = sfx(_.recentFiles, _.searchedFiles, t$s), e[38] = _.recentFiles, e[39] = _.searchedFiles, e[40] = Q) : Q = e[40], z = Q;
  }
  const K = z,
    G = p ? !1 : _.isSearching;
  let Y;
  return e[41] !== W || e[42] !== K || e[43] !== k || e[44] !== P || e[45] !== I || e[46] !== y || e[47] !== $ || e[48] !== U || e[49] !== T || e[50] !== G ? (Y = {
    navigateUrl: k,
    pullRequestMatch: y,
    staticMatches: T,
    browserSuggestions: W,
    fileItems: K,
    isSearching: G,
    plans: I,
    planMatches: P,
    sideChats: U,
    sideChatMatches: $
  }, e[41] = W, e[42] = K, e[43] = k, e[44] = P, e[45] = I, e[46] = y, e[47] = $, e[48] = U, e[49] = T, e[50] = G, e[51] = Y) : Y = e[51], Y;
}
function cfx(t) {
  return {
    agentId: t.agentId,
    label: t.label
  };
}
function ufx(t) {
  return !t.isOpen;
}
import { jsx as dfx } from "./react-runtime/react/esm-jsx-runtime-production.js";
var hfx = Amx(function (e) {
  const n = xmx(52),
    {
      agentWorkspace: i,
      agentId: r,
      automationService: s,
      shortcutLabel: o,
      onActivateProject: a,
      onActivateChanges: l,
      showChangesAction: c,
      onActivateDesktop: u,
      showDesktopAction: d,
      onActivateEnvironment: h,
      showEnvironmentAction: p,
      onActivateMachine: f,
      showMachineAction: g,
      onCreateBrowserTab: _,
      showBrowserAction: b,
      onCreateFileTab: y,
      onCreateTerminalTab: S,
      onCreateCanvasTab: k,
      showCanvasAction: w,
      onCreateSideChat: T,
      showSideChatAction: I,
      onOpenSideChat: A,
      onNavigateToUrl: P,
      onOpenPullRequest: M,
      onOpenFile: N,
      onOpenPlan: O,
      onOpenChange: U,
      open: j,
      defaultListHiddenAppIds: $,
      hiddenAppIds: H,
      showSearch: W,
      mainBotTasks: z,
      pinned: K
    } = e,
    G = W === void 0 ? !0 : W,
    [Y, Q] = Rmx(""),
    X = mnv();
  let ee;
  n[0] !== H || n[1] !== z || n[2] !== l || n[3] !== u || n[4] !== h || n[5] !== f || n[6] !== a || n[7] !== _ || n[8] !== k || n[9] !== y || n[10] !== T || n[11] !== S || n[12] !== b || n[13] !== w || n[14] !== c || n[15] !== d || n[16] !== p || n[17] !== g || n[18] !== I ? (ee = z !== void 0 ? [{
    id: "tasks",
    ...z
  }] : Ymx({
    project: a ? {
      label: pee.label,
      icon: pee.icon,
      onSelect: a
    } : void 0,
    onActivateChanges: l,
    showChangesAction: c,
    onActivateDesktop: u,
    showDesktopAction: d,
    onActivateEnvironment: h,
    showEnvironmentAction: p,
    onActivateMachine: f,
    showMachineAction: g,
    onCreateBrowserTab: _,
    showBrowserAction: b,
    onCreateFileTab: y,
    onCreateTerminalTab: S,
    onCreateCanvasTab: k,
    showCanvasAction: w,
    onCreateSideChat: T,
    showSideChatAction: I,
    hiddenAppIds: H
  }), n[0] = H, n[1] = z, n[2] = l, n[3] = u, n[4] = h, n[5] = f, n[6] = a, n[7] = _, n[8] = k, n[9] = y, n[10] = T, n[11] = S, n[12] = b, n[13] = w, n[14] = c, n[15] = d, n[16] = p, n[17] = g, n[18] = I, n[19] = ee) : ee = n[19];
  const te = ee,
    ie = j && z === void 0 && G;
  let re;
  n[20] !== r || n[21] !== i || n[22] !== s || n[23] !== Y || n[24] !== te || n[25] !== ie ? (re = {
    query: Y,
    workspace: i,
    open: ie,
    automationService: s,
    staticApps: te,
    agentId: r
  }, n[20] = r, n[21] = i, n[22] = s, n[23] = Y, n[24] = te, n[25] = ie, n[26] = re) : re = n[26];
  const se = lfx(re);
  let oe;
  if (n[27] !== $ || n[28] !== Y || n[29] !== z || n[30] !== se || n[31] !== te) {
    e: {
      const fe = Y.trim();
      if (z !== void 0) {
        oe = DU_({
          staticApps: te.filter(be => be.label.toLowerCase().includes(fe.toLowerCase())),
          plans: [],
          sideChats: []
        });
        break e;
      }
      oe = fe ? eDT(se) : DU_({
        staticApps: te,
        defaultListHiddenAppIds: $,
        plans: se.plans,
        sideChats: se.sideChats
      });
    }
    n[27] = $, n[28] = Y, n[29] = z, n[30] = se, n[31] = te, n[32] = oe;
  } else oe = n[32];
  const le = oe;
  let ce;
  n[33] !== X || n[34] !== P || n[35] !== N || n[36] !== O || n[37] !== M || n[38] !== A ? (ce = {
    lookupKeybindingLabel: X,
    onNavigateToUrl: P,
    onOpenFile: N,
    onOpenPlan: O,
    onOpenPullRequest: M,
    onOpenSideChat: A
  }, n[33] = X, n[34] = P, n[35] = N, n[36] = O, n[37] = M, n[38] = A, n[39] = ce) : ce = n[39];
  const ae = ce;
  let de;
  n[40] !== U ? (de = fe => {
    fe || Q(""), U(fe);
  }, n[40] = U, n[41] = de) : de = n[41];
  const ue = de,
    pe = z === void 0 ? void 0 : "Search apps";
  let me;
  return n[42] !== ae || n[43] !== le || n[44] !== ue || n[45] !== Y || n[46] !== j || n[47] !== K || n[48] !== o || n[49] !== G || n[50] !== pe ? (me = dfx(Vmx, {
    actions: ae,
    groups: le,
    inputValue: Y,
    onInputValueChange: Q,
    onOpenChange: ue,
    open: j,
    pinned: K,
    placeholder: pe,
    shortcutLabel: o,
    showSearch: G
  }), n[42] = ae, n[43] = le, n[44] = ue, n[45] = Y, n[46] = j, n[47] = K, n[48] = o, n[49] = G, n[50] = pe, n[51] = me) : me = n[51], me;
});
E(), mp(), mm();
function pfx({
  remoteAuthority: t,
  header: e,
  machineKind: n
}) {
  return t ? pF(t) === void 0 ? !0 : n !== void 0 ? n !== "worker-without-cursor-server" : !LNn(e) : !1;
}
E(), Rt(), Lt();
import { c as tKb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as nKb, useState as bJi, useSyncExternalStore as yJi } from "./react-runtime/react/esm-index-production.js";
k1(), Tce(), eBi(), rx(), l_(), oMt(), Fdt(), E(), Rt();
import { c as mfx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as SJi, jsxs as ffx } from "./react-runtime/react/esm-jsx-runtime-production.js";
function gfx(t) {
  const e = mfx(7),
    {
      actions: n
    } = t,
    i = n.length;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    0: {
      className: "glass-rvj5dj glass-1oot3zn glass-y0nghz"
    },
    2: {
      className: "glass-rvj5dj glass-1oot3zn glass-y0nghz glass-185a7wo"
    },
    1: {
      className: "glass-rvj5dj glass-1oot3zn glass-nby9oq glass-ke5s2"
    },
    3: {
      className: "glass-rvj5dj glass-1oot3zn glass-nby9oq glass-ke5s2"
    }
  }, e[0] = r) : r = e[0];
  const s = r[(n.length === 3) << 1 | (n.length === 4) << 0];
  let o;
  e[1] !== n ? (o = n.map(vfx), e[1] = n, e[2] = o) : o = e[2];
  let a;
  return e[3] !== n.length || e[4] !== s || e[5] !== o ? (a = SJi("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-1n6jgo6",
    children: SJi("div", {
      "data-action-count": i,
      ...s,
      children: o
    })
  }), e[3] = n.length, e[4] = s, e[5] = o, e[6] = a) : a = e[6], a;
}
function vfx(t) {
  return ffx("button", {
    onClick: t.onClick,
    type: "button",
    className: "glass--default-marker glass-78zum5 glass-dt5ytf glass-6s0dn4 glass-l56j7k glass-ehausa glass-16m1ya2 glass-euugli glass-mkeg23 glass-1y0btm7 glass-qz0629 glass-1g5a2ak glass-1pkpdue glass-jbqb8w glass-19d5j6c glass-19aaqeu glass-7gh5u8 glass-jb2p0i glass-1t35e8 glass-1pd3egz glass-1qlqyl8 glass-15bjb6t glass-1ghz6dp glass-1717udv glass-1ypdohk glass-1eaenvl glass-gdialr glass-wji4o3 glass-4xl6zf glass-9v5kkp glass-1725o6r glass-7s97pk",
    children: [SJi("span", {
      className: "glass-1lbmi28 glass-8gj9d glass-t3l3uh glass-gdialr glass-wji4o3",
      children: SJi($t, {
        name: t.icon,
        size: "lg"
      })
    }), SJi("span", {
      children: t.label
    })]
  }, t.id);
}
oWs(), H1_();
import { jsx as TIe, Fragment as iKb, jsxs as GHn } from "./react-runtime/react/esm-jsx-runtime-production.js";
var _fx = _Vr(),
  rKb = {
    cardTab: {
      kaIpWk: "glass-1jx5ue3",
      k9fTBi: "glass-a22041",
      kMRASg: "glass-120e886",
      $$css: !0
    },
    fileTabContent: {
      k1xSpc: "glass-78zum5",
      kzQI83: "glass-1iyjqo2",
      kmuXW: "glass-s83m0k",
      kCS8Yb: "glass-1t1x2f9",
      k7Eaqz: "glass-euugli",
      kAzted: "glass-2lwn1j",
      $$css: !0
    }
  },
  bfx = {
    tab: rKb.cardTab
  };
function yfx(t) {
  const e = tKb(51),
    {
      tabPersistenceService: n
    } = t,
    i = n.panes.tilingManager;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = [], e[0] = r) : r = e[0];
  const [s, o] = bJi(r);
  let a;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (a = [], e[1] = a) : a = e[1];
  const [l, c] = bJi(a);
  let u;
  e[2] !== s ? (u = new Set(s.map(Sfx)), e[2] = s, e[3] = u) : u = e[3];
  const d = u;
  let h;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (h = ae => {
    o(de => [...de.filter(ue => ue.tabId !== ae.tabId), ae]);
  }, e[4] = h) : h = e[4];
  const p = h;
  let f;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (f = ae => {
    o(de => de.filter(ue => ue.tabId !== ae));
  }, e[5] = f) : f = e[5];
  const g = f;
  let _, b;
  e[6] !== s ? (_ = () => {
    s.length !== 0 && (o([]), c(ae => [...ae, ...s]));
  }, b = [s], e[6] = s, e[7] = _, e[8] = b) : (_ = e[7], b = e[8]), nKb(_, b);
  let y;
  e[9] !== l || e[10] !== n.manager ? (y = () => {
    if (l.length === 0) return;
    const ae = n.manager,
      de = new Map();
    for (const ue of l) {
      let pe = de.get(ue.paneId);
      pe || (pe = new Set(), de.set(ue.paneId, pe)), pe.add(ue.tabId);
    }
    c([]);
    for (const ue of l) {
      const pe = ae.findGroupIdForTab(ue.tabId);
      if (pe === void 0) continue;
      const me = ae.getGroup(pe);
      if (!me) continue;
      const fe = me.activeTabId,
        be = de.get(ue.paneId);
      fe !== ue.previousActiveTabId && (fe === null || !be?.has(fe)) || fe !== ue.tabId && ae.setActive({
        groupId: pe,
        tabId: ue.tabId
      });
    }
  }, e[9] = l, e[10] = n.manager, e[11] = y) : y = e[11];
  let S;
  e[12] !== l || e[13] !== n ? (S = [l, n], e[12] = l, e[13] = n, e[14] = S) : S = e[14], nKb(y, S);
  let k;
  e[15] !== n.manager || e[16] !== n.panes ? (k = ae => {
    const {
        paneId: de,
        tabId: ue
      } = ae,
      pe = n.manager,
      me = pe.getGroup(de)?.activeTabId ?? null;
    if (p({
      paneId: de,
      tabId: ue,
      previousActiveTabId: me
    }), n.panes.transferTabToPane({
      paneId: de,
      tabId: ue,
      activate: !1
    }), pe.findGroupIdForTab(ue) !== de) {
      g(ue);
      return;
    }
  }, e[15] = n.manager, e[16] = n.panes, e[17] = k) : k = e[17];
  const w = k;
  let T;
  e[18] !== i ? (T = ae => i.subscribe("layout-changed", ae), e[18] = i, e[19] = T) : T = e[19];
  const I = T;
  let A;
  e[20] !== i.root ? (A = () => i.root, e[20] = i.root, e[21] = A) : A = e[21];
  const P = A,
    M = yJi(I, P, P),
    {
      tabFilter: N
    } = t;
  let O;
  e[22] !== n.manager || e[23] !== i ? (O = ae => {
    const de = n.manager.subscribeAll(ae),
      ue = i.subscribe("layout-changed", ae);
    return () => {
      de(), ue();
    };
  }, e[22] = n.manager, e[23] = i, e[24] = O) : O = e[24];
  const U = O;
  let j;
  e[25] !== N || e[26] !== n.manager || e[27] !== i.root ? (j = () => CFv({
    root: i.root,
    rootPaneId: Ds,
    getGroup: ae => n.manager.getGroup(ae),
    isTabVisible: N
  }).join(`
`), e[25] = N, e[26] = n.manager, e[27] = i.root, e[28] = j) : j = e[28];
  const $ = j,
    H = yJi(U, $, $);
  let W;
  e[29] !== H ? (W = H.length === 0 ? void 0 : new Set(H.split(`
`)), e[29] = H, e[30] = W) : W = e[30];
  const z = W;
  let K;
  e[31] !== z || e[32] !== M ? (K = VGw(M, z), e[31] = z, e[32] = M, e[33] = K) : K = e[33];
  const G = K;
  let Y;
  e[34] !== z || e[35] !== M ? (Y = Zsc(M, z), e[34] = z, e[35] = M, e[36] = Y) : Y = e[36];
  const Q = Y,
    [X, ee] = bJi(null);
  let te;
  e[37] !== n.panes ? (te = () => {
    ee(n.panes.getActiveGroupId());
  }, e[37] = n.panes, e[38] = te) : te = e[38], du("editorPanelNewTabMenuRequested", te);
  let re;
  e[39] !== w || e[40] !== G || e[41] !== Q || e[42] !== X || e[43] !== d || e[44] !== t ? (re = ae => TIe(kfx, {
    ...t,
    appendTabToPane: w,
    isChromePane: ae === G,
    isLeadingPane: ae === Q,
    newTabMenuOpen: X === ae,
    onNewTabMenuOpenChange: de => ee(de ? ae : null),
    paneId: ae,
    pendingAppendActivationTabIds: d
  }), e[39] = w, e[40] = G, e[41] = Q, e[42] = X, e[43] = d, e[44] = t, e[45] = re) : re = e[45];
  const se = re;
  let oe;
  e[46] === Symbol.for("react.memo_cache_sentinel") ? (oe = {
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j"
  }, e[46] = oe) : oe = e[46];
  const le = oe;
  let ce;
  return e[47] !== z || e[48] !== se || e[49] !== i ? (ce = TIe(_fx.Root, {
    className: le.className,
    getPanelAriaLabel: lhC,
    hiddenPanelIds: z,
    manager: i,
    renderPanel: se,
    style: le.style
  }), e[47] = z, e[48] = se, e[49] = i, e[50] = ce) : ce = e[50], ce;
}
function Sfx(t) {
  return t.tabId;
}