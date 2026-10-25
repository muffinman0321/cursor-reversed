function Sjv() {
  const t = geC(11),
    [e, n] = bjv(null),
    [i, r] = bjv(null),
    s = _jv(null),
    o = _jv(null);
  let a;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = () => {
    r(null);
  }, t[0] = a) : a = t[0];
  const l = a;
  let c;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (c = _ => {
    s.current = _;
  }, t[1] = c) : c = t[1];
  const u = c;
  let d;
  t[2] !== e ? (d = () => {
    e && (o.current = null, r(UNs(e)));
  }, t[2] = e, t[3] = d) : d = t[3];
  const h = d;
  let p, f;
  t[4] !== e || t[5] !== h ? (p = () => {
    if (!e) return;
    const _ = e.ownerDocument,
      b = _.defaultView,
      y = U => !!(b && U instanceof b.Node),
      S = U => y(U) && e.contains(U),
      k = () => {
        o.current = null;
      },
      w = () => {
        k(), l();
      },
      T = () => {
        const U = o.current;
        if (U?.kind === "pressed") {
          const j = jen(e);
          j && (U.latestSelection = j);
          return;
        }
        if (U?.kind === "released") {
          const j = jen(e);
          if (j && yjv(j, U.staleSelection)) return;
          k(), r(j ? UNs(e) : null);
          return;
        }
        jen(e) || l();
      },
      I = U => {
        const j = U.target;
        y(j) && s.current?.contains(j) || S(j) || w();
      },
      A = U => {
        o.current = U.isPrimary && U.button === 0 ? {
          kind: "pressed",
          initialSelection: jen(e),
          pointerId: U.pointerId,
          latestSelection: null
        } : null;
      },
      P = U => {
        const j = o.current;
        if (j?.kind !== "pressed" || j.pointerId !== U.pointerId) return;
        if (!jen(e)) {
          w();
          return;
        }
        if (j.latestSelection || !j.initialSelection) {
          k(), r(UNs(e));
          return;
        }
        if (!S(U.target)) {
          k();
          return;
        }
        o.current = {
          kind: "released",
          staleSelection: j.initialSelection
        };
      },
      M = () => {
        const U = o.current;
        if (U?.kind !== "released") return;
        const j = jen(e);
        j && yjv(j, U.staleSelection) || (k(), r(j ? UNs(e) : null));
      },
      N = U => {
        const j = o.current;
        j?.kind !== "pressed" || j.pointerId !== U.pointerId || w();
      },
      O = () => {
        h();
      };
    return e.addEventListener("keyup", O, !0), e.addEventListener("scroll", w, !0), e.addEventListener("pointerdown", A, !0), _.addEventListener("selectionchange", T), _.addEventListener("pointerdown", I, !0), _.addEventListener("pointerup", P, !0), _.addEventListener("pointercancel", N, !0), _.addEventListener("click", M, !0), b?.addEventListener("resize", w), () => {
      k(), e.removeEventListener("keyup", O, !0), e.removeEventListener("scroll", w, !0), e.removeEventListener("pointerdown", A, !0), _.removeEventListener("selectionchange", T), _.removeEventListener("pointerdown", I, !0), _.removeEventListener("pointerup", P, !0), _.removeEventListener("pointercancel", N, !0), _.removeEventListener("click", M, !0), b?.removeEventListener("resize", w);
    };
  }, f = [l, e, h], t[4] = e, t[5] = h, t[6] = p, t[7] = f) : (p = t[6], f = t[7]), veC(p, f);
  let g;
  return t[8] !== i || t[9] !== e ? (g = {
    close: l,
    menuRef: u,
    snapshot: i,
    surfaceElement: e,
    surfaceRef: n
  }, t[8] = i, t[9] = e, t[10] = g) : g = t[10], g;
}
var kjv = L({
  "use-glass-selection-menu-lifecycle.react.js"() {
    "use strict";

    E(), Rt(), sRt();
  }
});
function wjv({
  sideChatAvailable: t
}) {
  return {
    showAskInSideChat: t
  };
}
var Cjv = L({
  "use-glass-selection-action-availability.react.js"() {
    "use strict";

    E();
  }
});
import { c as Tjv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as _eC } from "./react-runtime/react/esm-index-production.js";
import { jsx as jNs, jsxs as beC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function yeC(t) {
  const e = Tjv(11),
    {
      activateOnMouseDown: n,
      actions: i,
      "aria-label": r,
      onMouseDown: s,
      ref: o,
      style: a
    } = t;
  let l;
  if (e[0] !== i || e[1] !== n) {
    let u;
    e[3] !== n ? (u = (d, h) => beC(_eC, {
      children: [h > 0 ? jNs(HKp, {}) : null, jNs($Kp, {
        activateOnMouseDown: n,
        onClick: d.onClick,
        shortcut: d.shortcut,
        children: d.label
      })]
    }, d.label), e[3] = n, e[4] = u) : u = e[4], l = i.map(u), e[0] = i, e[1] = n, e[2] = l;
  } else l = e[2];
  let c;
  return e[5] !== r || e[6] !== s || e[7] !== o || e[8] !== a || e[9] !== l ? (c = jNs(_7a, {
    "aria-label": r,
    onMouseDown: s,
    ref: o,
    style: a,
    children: l
  }), e[5] = r, e[6] = s, e[7] = o, e[8] = a, e[9] = l, e[10] = c) : c = e[10], c;
}
function $Ns(t) {
  const e = Tjv(21);
  let n, i, r, s, o;
  e[0] !== t ? ({
    addToChatKeybindingLabel: n,
    onAddToChat: r,
    onAskInSideChat: s,
    sideChatAvailable: o,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5]);
  const a = Op(XHl),
    l = !!(s && o);
  let c;
  e[6] !== l ? (c = {
    sideChatAvailable: l
  }, e[6] = l, e[7] = c) : c = e[7];
  const {
    showAskInSideChat: u
  } = wjv(c);
  let d;
  e[8] !== n || e[9] !== r ? (d = {
    label: "Add to Chat",
    onClick: r,
    shortcut: n
  }, e[8] = n, e[9] = r, e[10] = d) : d = e[10];
  let h;
  e[11] !== a || e[12] !== s || e[13] !== u ? (h = u && s ? [{
    label: "Add to Side Chat",
    onClick: s,
    shortcut: a
  }] : [], e[11] = a, e[12] = s, e[13] = u, e[14] = h) : h = e[14];
  let p;
  e[15] !== d || e[16] !== h ? (p = [d, ...h], e[15] = d, e[16] = h, e[17] = p) : p = e[17];
  let f;
  return e[18] !== i || e[19] !== p ? (f = jNs(yeC, {
    ...i,
    actions: p
  }), e[18] = i, e[19] = p, e[20] = f) : f = e[20], f;
}
var HNs = L({
  "glass-selection-actions-menu.react.js"() {
    "use strict";

    E(), Rt(), Bm(), Uk(), Cjv();
  }
});
import { c as Flc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useId as SeC } from "./react-runtime/react/esm-index-production.js";
import { jsx as hYe, jsxs as Ejv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function keC(t) {
  const e = Flc(13),
    {
      children: n,
      notesLinkRestyleEnabled: i,
      ref: r,
      sourceDocumentUri: s
    } = t,
    o = i === void 0 ? !1 : i,
    a = o ? xjv : Blc,
    l = s !== void 0;
  let c;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    0: {
      className: "glass-kz0k9k glass-h8yej3 glass-193iq5w glass-euugli glass-2lwn1j glass-101abm8 glass-ryxfnj"
    },
    1: {
      className: "glass-kz0k9k glass-h8yej3 glass-193iq5w glass-euugli glass-2lwn1j glass-101abm8 glass-ryxfnj glass-1mw2ys1 glass-1sc3mjw glass-9t2quw glass-1gtc0eo glass-jqnjgw glass-1v04lv3 glass-1ti9m5i"
    }
  }, e[0] = c) : c = e[0];
  const u = c[!!o << 0],
    d = l ? "Project notes" : void 0,
    h = l ? "project-notes-markdown-preview" : void 0,
    p = l ? "document" : void 0,
    f = l ? 0 : void 0;
  let g;
  e[1] !== n || e[2] !== a ? (g = hYe(frt, {
    ...a,
    children: n
  }), e[1] = n, e[2] = a, e[3] = g) : g = e[3];
  let _;
  return e[4] !== r || e[5] !== s || e[6] !== u || e[7] !== d || e[8] !== h || e[9] !== p || e[10] !== f || e[11] !== g ? (_ = hYe("div", {
    ...u,
    "aria-label": d,
    "data-component": h,
    "data-file-path": s,
    "data-project-tasks-markdown-frame": !0,
    ref: r,
    role: p,
    tabIndex: f,
    children: g
  }), e[4] = r, e[5] = s, e[6] = u, e[7] = d, e[8] = h, e[9] = p, e[10] = f, e[11] = g, e[12] = _) : _ = e[12], _;
}
function weC(t) {
  const e = Flc(12),
    {
      children: n,
      tldr: i
    } = t,
    r = SeC();
  if (i == null) return n;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = D("glass.project.notes.tldrFocus", "Focus"), e[0] = s) : s = e[0];
  let o;
  e[1] !== r ? (o = hYe("header", {
    "data-component": "project-notes-tldr-section-header",
    className: "glass-78zum5 glass-6s0dn4",
    children: hYe("div", {
      "aria-level": 2,
      id: r,
      role: "heading",
      className: "glass-11wthnw glass-1s688f glass-1wd3ewq glass-j9uezu glass-pf9j6y",
      children: s
    })
  }), e[1] = r, e[2] = o) : o = e[2];
  let a;
  e[3] !== o || e[4] !== i ? (a = hYe(QW.Content, {
    children: Ejv("div", {
      className: "glass-78zum5 glass-euugli glass-dt5ytf glass-xhr3t glass-t9g0qb glass-1940jhy glass-20eq2h glass-ggc3ho glass-1s0rlrt",
      children: [o, i]
    })
  }), e[3] = o, e[4] = i, e[5] = a) : a = e[5];
  let l;
  e[6] !== r || e[7] !== a ? (l = hYe(QW.Root, {
    "aria-labelledby": r,
    "data-component": "project-notes-tldr-card",
    rootStyle: pYe.tldrCard,
    role: "region",
    size: "lg",
    children: a
  }), e[6] = r, e[7] = a, e[8] = l) : l = e[8];
  let c;
  return e[9] !== n || e[10] !== l ? (c = Ejv("div", {
    "data-component": "project-notes-content",
    className: "glass-78zum5 glass-h8yej3 glass-euugli glass-dt5ytf glass-1m87ff3 glass-1d3oze9",
    children: [l, n]
  }), e[9] = n, e[10] = l, e[11] = c) : c = e[11], c;
}
function CeC(t) {
  const e = Flc(2),
    {
      tasks: n
    } = t;
  let i;
  return e[0] !== n ? (i = hYe("div", {
    className: "glass-euugli glass-c8qplx",
    children: hYe(uwe.ContentInset, {
      children: hYe(uwe.Root, {
        contentInset: "none",
        scrollMode: "expand",
        children: hYe("section", {
          "aria-label": "Project tasks",
          className: "glass-78zum5 glass-h8yej3 glass-euugli glass-dt5ytf glass-1qjc9v5 glass-oyc9vk",
          children: n
        })
      })
    })
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var pYe,
  Ijv,
  Blc,
  xjv,
  Ajv = L({
    "project-tasks-composition.react.js"() {
      "use strict";

      E(), Rt(), Lt(), pYe = {
        taskList: {
          kOIVth: "glass-1lin62n",
          $$css: !0
        },
        listItem: {
          kLWn49: "glass-1jjo3f5",
          $$css: !0
        },
        notesLink: {
          "--notes-chip-icon-color": "glass-1qe5mz6",
          kMwMTN: "glass-1wd3ewq glass-1p8fkj",
          k63SB2: "glass-1v8v64w",
          kMnn75: "glass-ujl8zx",
          kmVMDM: "glass-6ur5ct",
          k1TLXF: "glass-1ix3cnw",
          kNySMw: "glass-yi4chj",
          kcSHmL: "glass-rys4gj",
          kGzVvX: "glass-1sjiwpj",
          $$css: !0
        },
        notesHeading2: {
          kMwMTN: "glass-1wd3ewq",
          kGuDYH: "glass-1pz8kdr",
          k63SB2: "glass-1v8v64w",
          kLKAdn: "glass-179g5vw glass-10zg81t",
          $$css: !0
        },
        notesHeading3: {
          kMwMTN: "glass-1wd3ewq",
          kGuDYH: "glass-10siri3",
          k63SB2: "glass-1v8v64w",
          kLKAdn: "glass-falczv glass-10zg81t",
          $$css: !0
        },
        notesHeading4: {
          kMwMTN: "glass-1wd3ewq",
          kGuDYH: "glass-rv4cvt",
          k63SB2: "glass-1v8v64w",
          kLKAdn: "glass-14uo3rm glass-10zg81t",
          $$css: !0
        },
        notesSectionHeading: {
          kMwMTN: "glass-4b2ntj",
          kGuDYH: "glass-1wm8ruf",
          k63SB2: "glass-20ajya",
          kb6lSQ: "glass-14s4slr",
          kLWn49: "glass-spwq11",
          kLKAdn: "glass-14uo3rm glass-10zg81t",
          $$css: !0
        },
        tldrCard: {
          kzqmXN: "glass-ihbwum",
          k7Eaqz: "glass-euugli",
          km5ZXQ: "glass-22nk9t",
          koQZXg: "glass-75gtxk",
          kaIpWk: "glass-1828qc5",
          kWkggS: "glass-flfp0o",
          $$css: !0
        }
      }, Ijv = {
        ul: pYe.taskList,
        li: pYe.listItem
      }, Blc = {
        generatedChildStyles: Ijv,
        taskMarkerIconColor: "quaternary"
      }, xjv = {
        ...Blc,
        generatedChildStyles: {
          a: pYe.notesLink,
          h2: pYe.notesHeading2,
          h3: pYe.notesHeading3,
          h4: pYe.notesHeading4,
          h5: pYe.notesSectionHeading,
          li: pYe.listItem
        }
      };
    }
  });
import { c as TeC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createPortal as EeC } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as Rjv, Fragment as IeC, jsxs as xeC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function AeC(t) {
  const e = TeC(38),
    {
      children: n,
      notesLinkRestyleEnabled: i,
      sourceDocumentUri: r
    } = t,
    {
      workspace: s,
      selectionMenuSideChatAvailable: o
    } = _f(),
    a = ji(s, iu),
    l = Qe(Zr),
    {
      close: c,
      menuRef: u,
      snapshot: d,
      surfaceElement: h,
      surfaceRef: p
    } = Sjv(),
    f = d?.anchor ?? null;
  let g;
  e[0] !== f ? (g = {
    anchor: f
  }, e[0] = f, e[1] = g) : g = e[1];
  const {
      floatingRef: _,
      floatingStyle: b
    } = TSi(g),
    {
      zIndex: y
    } = Zj("tooltip", d !== null),
    S = Op(mle);
  let k;
  e[2] !== _ || e[3] !== u ? (k = W => {
    u(W), _(W);
  }, e[2] = _, e[3] = u, e[4] = k) : k = e[4];
  const w = k;
  let T;
  e[5] !== d || e[6] !== r ? (T = d ? {
    markdownPreviewSelection: {
      text: d.text,
      uri: r.toJSON()
    }
  } : void 0, e[5] = d, e[6] = r, e[7] = T) : T = e[7];
  const I = T;
  let A;
  e[8] !== l || e[9] !== c || e[10] !== I || e[11] !== a ? (A = () => {
    I && (l.trackEvent("glass.projects.notes_selection_action", {
      action: "add_to_chat",
      section: "notes"
    }), a.executeCommand(mle, I), c());
  }, e[8] = l, e[9] = c, e[10] = I, e[11] = a, e[12] = A) : A = e[12];
  const P = A;
  let M;
  e[13] !== l || e[14] !== c || e[15] !== I || e[16] !== a ? (M = () => {
    I && (l.trackEvent("glass.projects.notes_selection_action", {
      action: "ask_side_chat",
      section: "notes"
    }), a.executeCommand(XZt, I), c());
  }, e[13] = l, e[14] = c, e[15] = I, e[16] = a, e[17] = M) : M = e[17];
  const N = M,
    O = ReC;
  let U;
  e[18] !== r ? (U = r.toString(), e[18] = r, e[19] = U) : U = e[19];
  let j;
  e[20] !== n || e[21] !== i || e[22] !== p || e[23] !== U ? (j = Rjv(keC, {
    notesLinkRestyleEnabled: i,
    ref: p,
    sourceDocumentUri: U,
    children: n
  }), e[20] = n, e[21] = i, e[22] = p, e[23] = U, e[24] = j) : j = e[24];
  let $;
  e[25] !== S || e[26] !== b || e[27] !== P || e[28] !== N || e[29] !== o || e[30] !== w || e[31] !== d || e[32] !== h || e[33] !== y ? ($ = d && h ? EeC(Rjv($Ns, {
    activateOnMouseDown: !0,
    addToChatKeybindingLabel: S,
    "aria-label": "Project notes selection actions",
    onAddToChat: P,
    onAskInSideChat: N,
    onMouseDown: O,
    ref: w,
    sideChatAvailable: o,
    style: {
      ...b,
      zIndex: y ?? void 0
    }
  }), h.ownerDocument.body) : null, e[25] = S, e[26] = b, e[27] = P, e[28] = N, e[29] = o, e[30] = w, e[31] = d, e[32] = h, e[33] = y, e[34] = $) : $ = e[34];
  let H;
  return e[35] !== j || e[36] !== $ ? (H = xeC(IeC, {
    children: [j, $]
  }), e[35] = j, e[36] = $, e[37] = H) : H = e[37], H;
}
function ReC(t) {
  t.preventDefault();
}
var PeC = L({
  "project-markdown-selection-actions.react.js"() {
    "use strict";

    E(), Rt(), Ss(), Bm(), Uk(), Yn(), Dp(), kjv(), HNs(), Xg(), Ajv();
  }
});
function MeC(t) {
  return (t.size ?? 0) > 0;
}
function WNs(t, e) {
  if (t.kind === "unavailable") return {
    kind: "unavailable",
    message: t.message
  };
  if (t.kind === "probing") return {
    kind: "unlisted"
  };
  const n = t.entries.filter(r => r.kind === "file"),
    i = n.find(r => r.path === m5n && MeC(r)) ?? n.find(r => r.path === fBi);
  if (i !== void 0) return {
    kind: "found",
    entry: i
  };
  switch (e) {
    case "opening":
      return {
        kind: "unlisted"
      };
    case "sync-failed":
      return {
        kind: "unavailable",
        message: M7v("mount-failed")
      };
    default:
      return {
        kind: "absent"
      };
  }
}
function DeC({
  resolution: t,
  tasksFile: e,
  visibleFile: n
}) {
  if (t.status === "unavailable") return {
    kind: "unavailable",
    message: M7v(t.reason)
  };
  if (e.kind === "unavailable") return {
    kind: "unavailable",
    message: e.message
  };
  if (t.status === "resolving" || e.kind === "unlisted") return {
    kind: "loading"
  };
  if (e.kind === "absent") return {
    kind: "absent"
  };
  const i = n?.content;
  return n === void 0 || i === void 0 ? {
    kind: "loading"
  } : i.kind === "error" ? {
    kind: "unavailable",
    message: i.message
  } : {
    kind: "ready",
    file: {
      ...n,
      content: i
    }
  };
}
var Ulc = L({
  "project-tasks-body-state.js"() {
    "use strict";

    E(), gBi(), mNs();
  }
});
function A5n({
  agentId: t,
  isDraftAgent: e,
  isProjectStore: n
}) {
  return `${t}:${e}:${n}`;
}
var B2t,
  Pjv,
  NBi = L({
    "project-notes-read-service.js"() {
      "use strict";

      E(), qt(), Ve(), Un(), kt(), Ulc(), B2t = gl("projectNotesReadService"), Pjv = class {
        constructor() {
          this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event, this.entries = new Map(), this.slots = [];
        }
        get(t) {
          return this.entries.get(A5n(t))?.state;
        }
        retain(t) {
          const e = this.count(t, "retained");
          return e.state.error !== void 0 && (e.generation++, e.state = {
            ...e.state,
            read: void 0,
            error: void 0
          }, this.changed(!0)), this.release(t, "retained");
        }
        poll(t) {
          return this.count(t, "polled"), this.release(t, "polled");
        }
        retainTaskStatuses(t) {
          return this.count(t, "statusHolders"), this.release(t, "statusHolders");
        }
        readers() {
          return this.slots;
        }
        publish(t, e) {
          const n = this.entries.get(A5n(t));
          if (n !== void 0 && n.state.error === void 0) {
            const i = WNs(e.store.listingState, e.store.syncState),
              r = e.visibleFile ?? (i.kind === "absent" ? void 0 : n.state.file);
            n.state = {
              ...n.state,
              read: e,
              error: void 0,
              file: r
            }, this.changed(!1);
          }
        }
        publishTaskStatuses(t, e) {
          const n = this.entries.get(A5n(t));
          n !== void 0 && (n.state = {
            ...n.state,
            taskStatuses: e
          }, this.changed(!1));
        }
        fail(t, e) {
          const n = this.entries.get(A5n(t));
          n !== void 0 && (n.state = {
            ...n.state,
            error: e
          }, this.changed(!1));
        }
        dispose() {
          this._onDidChange.dispose();
        }
        count(t, e) {
          const n = A5n(t);
          let i = this.entries.get(n);
          return i === void 0 && (i = {
            key: t,
            retained: 0,
            polled: 0,
            statusHolders: 0,
            generation: 0,
            state: {
              read: void 0,
              error: void 0,
              file: void 0,
              taskStatuses: void 0
            }
          }, this.entries.set(n, i)), i[e]++, this.changed(!0), i;
        }
        release(t, e) {
          let n = !1;
          return On(() => {
            const i = A5n(t),
              r = this.entries.get(i);
            n || r === void 0 || (n = !0, r[e]--, r.retained + r.polled + r.statusHolders === 0 && this.entries.delete(i), this.changed(!0));
          });
        }
        changed(t) {
          t && (this.slots = [...this.entries.entries()].map(([e, n]) => ({
            id: `${e}:${n.generation}`,
            key: n.key,
            enabled: n.polled > 0,
            taskStatuses: n.statusHolders > 0
          }))), this._onDidChange.fire();
        }
      }, Cn(B2t, Pjv, 1, 1);
    }
  }),
  Mjv = {};
fa(Mjv, {
  ProjectTaskStatusesPublisher: () => OeC
});
import { c as NeC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as LeC } from "./react-runtime/react/esm-index-production.js";
function Djv(t) {
  const e = Yot(t);
  return e.format === "document" ? e : void 0;
}
function OeC(t) {
  const e = NeC(11),
    {
      readKey: n
    } = t,
    i = Qe(B2t);
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    enabled: !1,
    retain: !1
  }, e[0] = r) : r = e[0];
  const {
      file: s
    } = GNs(n, r),
    o = s?.content;
  let a;
  e[1] !== o ? (a = (o?.kind === "ready" ? Djv(o.text) : void 0) ?? Njv, e[1] = o, e[2] = a) : a = e[2];
  const l = a;
  let c;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    enrollPrPolling: !1
  }, e[3] = c) : c = e[3];
  const {
    document: u
  } = wlc(l, n.agentId, void 0, c);
  let d;
  e[4] !== u.tasks ? (d = Object.fromEntries(u.tasks.flatMap(FeC)), e[4] = u.tasks, e[5] = d) : d = e[5];
  const h = QNn(d);
  let p, f;
  return e[6] !== n || e[7] !== i || e[8] !== h ? (p = () => {
    i.publishTaskStatuses(n, h);
  }, f = [n, i, h], e[6] = n, e[7] = i, e[8] = h, e[9] = p, e[10] = f) : (p = e[9], f = e[10]), LeC(p, f), null;
}
function FeC(t) {
  return t.id === void 0 ? [] : [[t.id, t.status]];
}
var Njv,
  BeC = L({
    "project-task-statuses-publisher.react.js"() {
      "use strict";

      E(), zo(), Yn(), FOi(), NBi(), P5n(), MNs(), Njv = Djv(`## Tasks
`);
    }
  });
import { c as jlc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as UeC, lazy as Ljv, Suspense as Ojv, useState as jeC, useSyncExternalStore as $lc } from "./react-runtime/react/esm-index-production.js";
import { jsx as R5n, jsxs as $eC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function HeC() {
  const t = jlc(8),
    e = Qe(B2t);
  let n, i;
  t[0] !== e ? (n = o => {
    const a = e.onDidChange(o);
    return () => a.dispose();
  }, i = () => e.readers(), t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  const r = $lc(n, i);
  let s;
  if (t[3] !== e || t[4] !== r) {
    let o;
    t[6] !== e ? (o = a => {
      const {
        id: l,
        key: c,
        enabled: u,
        taskStatuses: d
      } = a;
      return $eC(UeC, {
        children: [R5n(UJ, {
          boundaryName: "ProjectNotesReader",
          fallback: GeC,
          onError: h => e.fail(c, h),
          children: R5n(Ojv, {
            fallback: null,
            children: R5n(Bjv, {
              enabled: u,
              readKey: c
            })
          })
        }), d ? R5n(UJ, {
          boundaryName: "ProjectTaskStatusesPublisher",
          fallback: WeC,
          children: R5n(Ojv, {
            fallback: null,
            children: R5n(Ujv, {
              readKey: c
            })
          })
        }) : null]
      }, l);
    }, t[6] = e, t[7] = o) : o = t[7], s = r.map(o), t[3] = e, t[4] = r, t[5] = s;
  } else s = t[5];
  return s;
}
function WeC() {
  return null;
}
function GeC() {
  return null;
}
function GNs(t, e) {
  const n = jlc(30),
    {
      enabled: i,
      retain: r
    } = e,
    s = r === void 0 ? !0 : r,
    o = Qe(B2t),
    {
      agentId: a,
      isDraftAgent: l,
      isProjectStore: c
    } = t;
  let u, d;
  n[0] !== a || n[1] !== l || n[2] !== c || n[3] !== s || n[4] !== o ? (u = w => {
    s && w.add(o.retain({
      agentId: a,
      isDraftAgent: l,
      isProjectStore: c
    }));
  }, d = [a, l, c, s, o], n[0] = a, n[1] = l, n[2] = c, n[3] = s, n[4] = o, n[5] = u, n[6] = d) : (u = n[5], d = n[6]), cx(u, d);
  let h, p;
  n[7] !== a || n[8] !== i || n[9] !== l || n[10] !== c || n[11] !== s || n[12] !== o ? (h = w => {
    s && i && w.add(o.poll({
      agentId: a,
      isDraftAgent: l,
      isProjectStore: c
    }));
  }, p = [a, i, l, c, s, o], n[7] = a, n[8] = i, n[9] = l, n[10] = c, n[11] = s, n[12] = o, n[13] = h, n[14] = p) : (h = n[13], p = n[14]), cx(h, p);
  let f;
  n[15] !== a || n[16] !== l || n[17] !== c || n[18] !== o ? (f = () => o.get({
    agentId: a,
    isDraftAgent: l,
    isProjectStore: c
  })?.error, n[15] = a, n[16] = l, n[17] = c, n[18] = o, n[19] = f) : f = n[19];
  const [g] = jeC(f);
  let _;
  n[20] !== o ? (_ = w => {
    const T = o.onDidChange(w);
    return () => T.dispose();
  }, n[20] = o, n[21] = _) : _ = n[21];
  let b;
  n[22] !== a || n[23] !== l || n[24] !== c || n[25] !== o ? (b = () => o.get({
    agentId: a,
    isDraftAgent: l,
    isProjectStore: c
  }) ?? Fjv, n[22] = a, n[23] = l, n[24] = c, n[25] = o, n[26] = b) : b = n[26];
  const y = $lc(_, b),
    S = y.error !== void 0 && y.error === g;
  let k;
  return n[27] !== S || n[28] !== y ? (k = S ? {
    ...y,
    error: void 0
  } : y, n[27] = S, n[28] = y, n[29] = k) : k = n[29], k;
}
function qeC(t, e) {
  const n = jlc(14),
    i = Qe(B2t),
    {
      agentId: r,
      isDraftAgent: s,
      isProjectStore: o
    } = t;
  let a, l;
  n[0] !== r || n[1] !== s || n[2] !== o || n[3] !== i ? (a = d => {
    d.add(i.retainTaskStatuses({
      agentId: r,
      isDraftAgent: s,
      isProjectStore: o
    }));
  }, l = [r, s, o, i], n[0] = r, n[1] = s, n[2] = o, n[3] = i, n[4] = a, n[5] = l) : (a = n[4], l = n[5]), cx(a, l);
  let c;
  n[6] !== i ? (c = d => {
    const h = i.onDidChange(d);
    return () => h.dispose();
  }, n[6] = i, n[7] = c) : c = n[7];
  let u;
  return n[8] !== r || n[9] !== s || n[10] !== o || n[11] !== i || n[12] !== e ? (u = () => i.get({
    agentId: r,
    isDraftAgent: s,
    isProjectStore: o
  })?.taskStatuses?.[e], n[8] = r, n[9] = s, n[10] = o, n[11] = i, n[12] = e, n[13] = u) : u = n[13], $lc(c, u);
}
var Fjv,
  Bjv,
  Ujv,
  P5n = L({
    "project-notes-reads.react.js"() {
      "use strict";

      E(), WA(), Yn(), Jbe(), NBi(), Fjv = {
        read: void 0,
        error: void 0,
        file: void 0,
        taskStatuses: void 0
      }, Bjv = Ljv(async () => ({
        default: (await Promise.resolve().then(() => (T$v(), ecc))).ProjectNotesReader
      })), Ujv = Ljv(async () => ({
        default: (await Promise.resolve().then(() => (BeC(), Mjv))).ProjectTaskStatusesPublisher
      }));
    }
  }),
  Hlc,
  jjv,
  $jv,
  Hjv = L({
    "project-notes-sync-clock.js"() {
      "use strict";

      E(), Xn(), gBi(), Hlc = [m5n, fBi], jjv = 6e4, $jv = class {
        constructor(t) {
          this.options = t, this.timer = new JE(), this.started = !1, this.inFlight = !1, this.disposed = !1, this.consecutiveFailures = 0, this.ticksFired = 0, this.ticksSkipped = 0;
        }
        start() {
          return this.disposed || this.started ? this : (this.started = !0, this.arm(), this);
        }
        get intervalMs() {
          return Math.max(this.options.intervalMs, Math.min(jjv, this.options.intervalMs * 2 ** this.consecutiveFailures));
        }
        get stats() {
          return {
            fired: this.ticksFired,
            skipped: this.ticksSkipped
          };
        }
        arm() {
          this.timer.cancelAndSet(() => {
            this.fire();
          }, this.intervalMs);
        }
        async fire() {
          if (this.disposed) return;
          if (this.inFlight) {
            this.ticksSkipped += 1;
            return;
          }
          this.inFlight = !0, this.ticksFired += 1;
          let t;
          try {
            t = await this.options.tick();
          } catch {
            t = void 0;
          } finally {
            this.inFlight = !1;
          }
          if (this.disposed) return;
          const e = this.intervalMs,
            n = t === void 0 || this.options.isFailure(t);
          this.consecutiveFailures = n ? this.consecutiveFailures + 1 : 0, this.intervalMs !== e && this.arm(), this.options.onTick?.(t);
        }
        dispose() {
          this.disposed = !0, this.timer.dispose();
        }
      };
    }
  });
import { c as zeC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function VeC(t) {
  const e = zeC(7),
    {
      enabled: n,
      fileService: i,
      metricsService: r,
      relist: s,
      storeRootUri: o
    } = t;
  let a, l;
  e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== s || e[4] !== o ? (a = c => {
    if (!n || o === void 0) return;
    const u = Hlc.map(p => js(o, p)),
      d = c.add(i.createWatcher(o, {
        recursive: !1,
        excludes: []
      }));
    let h;
    c.add(On(() => clearTimeout(h))), c.add(d.onDidChange(p => {
      u.some(f => p.contains(f)) && (clearTimeout(h), h = setTimeout(() => {
        h = void 0, r.increment({
          stat: Wjv
        }), s();
      }, Gjv));
    }));
  }, l = [n, i, r, s, o], e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l) : (a = e[5], l = e[6]), cx(a, l);
}
var Wjv,
  Gjv,
  KeC = L({
    "use-project-notes-mirror-watch.react.js"() {
      "use strict";

      E(), Ve(), Rr(), WA(), Hjv(), Wjv = "glass.projects.notes_mirror_watch_relist", Gjv = 50;
    }
  });
function qjv(t) {
  return t ?? "none";
}
function YeC(t) {
  return {
    bodyMountedMs: t
  };
}
function XeC(t, e, n) {
  let i = t;
  return i.probeSettledMs === void 0 && e.resolution.status !== "resolving" && (i = {
    ...i,
    probeSettledMs: n,
    mirrorAtProbe: qjv(e.syncState)
  }), i.listingReadyMs === void 0 && i.probeSettledMs !== void 0 && e.listingState.kind !== "probing" && (i = {
    ...i,
    listingReadyMs: n
  }), i.bodySettledMs === void 0 && e.bodyState.kind !== "loading" && (i = {
    ...i,
    probeSettledMs: i.probeSettledMs ?? n,
    mirrorAtProbe: i.mirrorAtProbe ?? qjv(e.syncState),
    listingReadyMs: i.listingReadyMs ?? n,
    bodySettledMs: n,
    outcome: e.bodyState.kind
  }), i;
}
function QeC(t, e) {
  const {
    bodyMountedMs: n,
    probeSettledMs: i,
    listingReadyMs: r,
    bodySettledMs: s,
    outcome: o,
    mirrorAtProbe: a
  } = t;
  if (s === void 0 || i === void 0 || r === void 0 || o === void 0 || a === void 0) return;
  const l = {
      outcome: o,
      mirror: a
    },
    c = (u, d, h) => ({
      stat: zjv,
      value: Wlc(d, h),
      tags: {
        ...l,
        stage: u
      }
    });
  return [{
    stat: Glc,
    value: Wlc(0, e),
    tags: {
      ...l,
      since: "renderer_start"
    }
  }, {
    stat: Glc,
    value: Wlc(n, e),
    tags: {
      ...l,
      since: "tab_open"
    }
  }, c("probe", n, i), c("listing", i, r), c("read", r, s), c("paint", s, e)];
}
function Wlc(t, e) {
  return Math.max(0, Math.round(e - t));
}
var Glc,
  zjv,
  ZeC = L({
    "project-notes-ready-timing.js"() {
      "use strict";

      E(), Glc = "glass.projects.notes_ready_ms", zjv = "glass.projects.notes_stage_ms";
    }
  });
import { c as JeC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Vjv, useRef as Kjv } from "./react-runtime/react/esm-index-production.js";
function etC(t) {
  const e = JeC(11),
    {
      agentId: n,
      bodyState: i,
      enabled: r,
      listingState: s,
      metricsService: o,
      resolution: a,
      syncState: l
    } = t,
    c = Kjv(void 0),
    u = Kjv(void 0);
  let d, h;
  e[0] !== n || e[1] !== i || e[2] !== r || e[3] !== s || e[4] !== o || e[5] !== a || e[6] !== l ? (d = () => {
    if (!r) {
      qNs(u);
      return;
    }
    const g = c.current,
      _ = g === void 0 || g.agentId !== n ? {
        agentId: n,
        timeline: YeC(performance.now()),
        emitted: !1
      } : g;
    if (_ !== g && qNs(u), _.emitted) {
      c.current = _;
      return;
    }
    const b = {
      ..._,
      timeline: XeC(_.timeline, {
        resolution: a,
        syncState: l,
        listingState: s,
        bodyState: i
      }, performance.now())
    };
    c.current = b, b.timeline.bodySettledMs !== void 0 && u.current?.timeline !== b.timeline && (qNs(u), u.current = {
      timeline: b.timeline,
      frames: ttC(o, c, b)
    });
  }, h = [n, i, r, s, o, a, l], e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l, e[7] = d, e[8] = h) : (d = e[7], h = e[8]), Vjv(d, h);
  let p, f;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (p = () => () => qNs(u), f = [], e[9] = p, e[10] = f) : (p = e[9], f = e[10]), Vjv(p, f);
}
function qNs(t) {
  t.current?.frames.dispose(), t.current = void 0;
}
function ttC(t, e, n) {
  const i = new Pt();
  return H1(() => {
    H1(() => {
      try {
        const r = QeC(n.timeline, performance.now());
        if (r === void 0 || e.current?.emitted === !0) return;
        e.current = {
          ...n,
          emitted: !0
        };
        for (const s of r) t.distribution(s);
      } finally {
        i.dispose();
      }
    }, i, Ut);
  }, i, Ut), i;
}
var ntC = L({
    "use-project-notes-ready-timing.react.js"() {
      "use strict";

      E(), CR(), Ns(), Ve(), ZeC();
    }
  }),
  y7 = L({
    "use-experiment.react.js"() {
      "use strict";

      E(), hOn();
    }
  });
function Yjv(t) {
  return typeof t == "number" && Number.isFinite(t) && t > 0;
}
function Xjv(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function itC(t, e) {
  return Yjv(t) ? Math.min(e.maxMs, Math.max(e.minMs, Math.floor(t))) : e.defaultMs;
}
function Qjv(t) {
  const e = Xjv(t.surfaces) ? t.surfaces : void 0,
    i = (Xjv(e?.[qlc]) ? e[qlc] : void 0)?.[t.key];
  return itC(Yjv(i) ? i : t.rootValue, t.bounds);
}
var qlc,
  Zjv = L({
    "poll-interval.js"() {
      "use strict";

      E(), qlc = "ide";
    }
  });
function rtC(t) {
  return Qjv({
    key: zlc,
    rootValue: t.rootValue,
    surfaces: t.surfaces,
    bounds: n$v
  });
}
var zlc,
  Jjv,
  e$v,
  t$v,
  n$v,
  stC = L({
    "project-notes-poll-interval.js"() {
      "use strict";

      E(), Zjv(), zlc = "project_notes_poll_interval_ms", Jjv = 5e3, e$v = 1e3, t$v = 36e5, n$v = {
        defaultMs: Jjv,
        minMs: e$v,
        maxMs: t$v
      };
    }
  });
import { c as i$v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as otC, useEffectEvent as atC } from "./react-runtime/react/esm-index-production.js";
function ltC(t) {
  return t === void 0 ? "failed" : t.kind === "settled" ? t.value?.outcome ?? "no-answer" : t.kind;
}
function ctC(t) {
  return t.kind !== "settled" || t.value?.outcome === "error";
}
function utC(t) {
  return t?.kind === "settled" && t.value?.outcome === "refreshed" && t.value.pulled > 0;
}
function dtC() {
  const t = i$v(3),
    e = DR(fti, zlc),
    n = DR(fti, "surfaces");
  let i;
  return t[0] !== e || t[1] !== n ? (i = rtC({
    rootValue: e,
    surfaces: n
  }), t[0] = e, t[1] = n, t[2] = i) : i = t[2], i;
}
function htC(t) {
  const e = i$v(15),
    {
      agentId: n,
      store: i,
      isProjectStore: r,
      metricsService: s
    } = t,
    o = i.storeCommandService,
    a = dtC(),
    l = t.enabled && r && i.resolution.status === "ready";
  let c;
  e[0] !== i ? (c = () => {
    i.relist();
  }, e[0] = i, e[1] = c) : c = e[1];
  const u = atC(c);
  let d;
  e[2] !== n || e[3] !== o || e[4] !== l || e[5] !== a || e[6] !== s || e[7] !== u ? (d = () => {
    if (!l) return;
    const p = new $jv({
      intervalMs: a,
      isFailure: ctC,
      tick: () => fls(o, cNo, {
        agentId: n,
        relPaths: Hlc,
        isProjectStore: !0
      }),
      onTick: f => {
        s.increment({
          stat: r$v,
          tags: {
            outcome: ltC(f)
          }
        }), utC(f) && u();
      }
    }).start();
    return () => p.dispose();
  }, e[2] = n, e[3] = o, e[4] = l, e[5] = a, e[6] = s, e[7] = u, e[8] = d) : d = e[8];
  let h;
  e[9] !== n || e[10] !== o || e[11] !== l || e[12] !== a || e[13] !== s ? (h = [n, o, l, a, s], e[9] = n, e[10] = o, e[11] = l, e[12] = a, e[13] = s, e[14] = h) : h = e[14], otC(d, h);
}
var r$v,
  ptC = L({
    "use-project-notes-sync-clock.react.js"() {
      "use strict";

      E(), _a(), Bbe(), y7(), stC(), Hjv(), r$v = "glass.projects.notes_clock_tick";
    }
  });
function mtC(t) {
  return Qjv({
    key: Vlc,
    rootValue: t.rootValue,
    surfaces: t.surfaces,
    bounds: l$v
  });
}
var Vlc,
  s$v,
  o$v,
  a$v,
  l$v,
  ftC = L({
    "project-store-poll-interval.js"() {
      "use strict";

      E(), Zjv(), Vlc = "project_store_poll_interval_ms", s$v = 4e3, o$v = 250, a$v = 36e5, l$v = {
        defaultMs: s$v,
        minMs: o$v,
        maxMs: a$v
      };
    }
  });
import { c as gtC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function c$v() {
  const t = gtC(3),
    e = DR(fti, Vlc),
    n = DR(fti, "surfaces");
  let i;
  return t[0] !== e || t[1] !== n ? (i = mtC({
    rootValue: e,
    surfaces: n
  }), t[0] = e, t[1] = n, t[2] = i) : i = t[2], i;
}
var vtC = L({
  "use-project-store-poll-interval.react.js"() {
    "use strict";

    E(), _a(), y7(), ftC();
  }
});