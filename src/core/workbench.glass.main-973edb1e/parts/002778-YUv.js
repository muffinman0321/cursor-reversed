function YUv(t, e) {
  const n = t.data.modelConfig;
  if (n === void 0 || vlt(n) || zUv(t) === "stand-in") return !0;
  const i = n.selectedModels?.[0]?.modelId ?? n.modelName;
  return e.isModelTurnedOff(i);
}
function oJw(t, e, n) {
  const i = {
    written: e.getModelConfig(n),
    stored: e.getStoredModelConfig(n)
  };
  if (GBe(t.data.modelConfig) === GBe(i.written)) {
    zUv(t) !== "pick" && VUv(t, i);
    return;
  }
  YUv(t, e) && (VUv(t, i), e.setModelConfigForComposer(t, tTi(i.written), n));
}
var MBi,
  XUv = L({
    "model-picker-live-config.js"() {
      "use strict";

      E(), Vg(), B4e(), MBi = new WeakMap();
    }
  });
function QX(t, e) {
  const n = t.data.unifiedMode === "background" ? "background-composer" : "composer",
    i = t.data.modelConfig ?? e.getModelConfig(n);
  return e.applySubmitModelOverrides(i);
}
function aJw(t, e) {
  const n = eAi(e.type),
    i = Gzt(wF($ae(t.getModelConfig(n)), xi(), "agent"));
  return Ilc(i, t, {
    effectiveSurface: n === "background-composer" ? n : void 0
  }), $ae(QX(i, t));
}
function lJw({
  modelConfigService: t,
  aiSettingsService: e,
  newChatDefaultSwitch: n
}, {
  environment: i,
  emptyStateTargetType: r
}) {
  const s = Gzt(wF(t.getModelConfig("composer"), xi(), "agent"));
  m0v(t.getStoredModelConfig("composer"), n) !== void 0 && t.setModelConfigForComposer(s, EZl, "composer"), s.setData({
    modelConfig: $ae(f0v(s.data.modelConfig, {
      lastSingleModelPreference: e.getLastSingleModelPreference("composer"),
      availableModels: e.getAvailableModelsReactive()
    }))
  });
  const o = eAi(i.type);
  return r !== i.type && t.setModelConfigForComposer(s, tTi(t.getModelConfig(o)), o), Ilc(s, t, {
    effectiveSurface: i.type === "new" ? "background-composer" : void 0
  }), $ae(QX(s, t));
}
async function cJw(t, e, n) {
  return n !== void 0 && (await n.getModelConfigForSubmit()), QX(t, e);
}
var wce = L({
  "agent-submit-model-config.js"() {
    "use strict";

    E(), ta(), Vg(), ATt(), g0v(), vb(), XUv();
  }
});
import { c as uJw } from "./react-runtime/react/esm-compiler-runtime-production.js";
function dJw(t) {
  const e = uJw(6),
    {
      resolvedAgentReference: n,
      workspace: i
    } = _f(),
    r = Qe(oa),
    s = ji(i, Om),
    o = ji(i, Lc),
    a = n.header.id;
  if (t === void 0) return;
  let l;
  return e[0] !== r || e[1] !== a || e[2] !== t || e[3] !== o || e[4] !== s ? (l = (c, u) => {
    const d = async h => {
      if ((await t.moveTask({
        taskId: c.id,
        line: c.line,
        statusId: u.id
      })) !== "written" || h === void 0) return;
      const f = lkk(u, c);
      await h.submitMessage(f, {
        modelConfig: QX(h.composerDataHandle, s),
        simulatedMsgReason: Ou.USER_QUICK_ACTION,
        simulatedMessageMetadata: {
          title: f
        }
      });
    };
    (fle(r, a, d) ?? d(void 0)).catch(h => {
      o.error("[ProjectTaskStatusChange] Failed to change task status:", h);
    });
  }, e[0] = r, e[1] = a, e[2] = t, e[3] = o, e[4] = s, e[5] = l) : l = e[5], l;
}
var hJw = L({
  "use-project-task-status-change.react.js"() {
    "use strict";

    E(), zo(), Su(), OM(), ul(), qf(), Yn(), Cu(), wce(), Xg();
  }
});
import { c as pJw } from "./react-runtime/react/esm-compiler-runtime-production.js";
function mJw(t) {
  const e = pJw(3),
    {
      workspace: n
    } = _f(),
    i = ji(n, Lc);
  if (t === void 0) return;
  let r;
  return e[0] !== t || e[1] !== i ? (r = s => {
    const {
      status: o,
      toStatus: a
    } = s;
    t.reorderStatus({
      statusId: o.id,
      toStatusId: a.id
    }).catch(l => {
      i.error("[useProjectTaskStatusReorder] Failed to reorder statuses:", l);
    });
  }, e[0] = t, e[1] = i, e[2] = r) : r = e[2], r;
}
var fJw = L({
  "use-project-task-status-reorder.react.js"() {
    "use strict";

    E(), Yn(), Cu(), Xg();
  }
});
import { c as QUv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as gJw } from "./react-runtime/react/esm-index-production.js";
import { jsx as Fen } from "./react-runtime/react/esm-jsx-runtime-production.js";
function vJw(t) {
  return tjv[t.id]?.() ?? t.label;
}
function xlc(t) {
  return {
    id: t.id,
    label: vJw(t),
    icon: t.icon,
    ...(t.color === void 0 ? {} : {
      color: t.color
    }),
    complete: t.complete
  };
}
function ZUv(t, e = "") {
  return `${e}${t.id ?? `#${t.line}`}`;
}
function Alc(t, e = "") {
  const n = new Map(t.statuses.map(l => [l.id, l])),
    i = new Map(t.statuses.map(l => [l.id, xlc(l)])),
    r = new Map();
  for (const l of t.tasks) l.id !== void 0 && !r.has(l.id) && r.set(l.id, l.line);
  const s = l => ZUv(l.id !== void 0 && r.get(l.id) === l.line ? l : {
      id: void 0,
      line: l.line
    }, e),
    o = new Map(),
    a = t.tasks.map(l => {
      const c = vSk(t.tasks, l),
        u = s(l);
      return o.set(u, l), {
        key: u,
        id: l.id,
        title: l.title,
        status: i.get(l.status.id) ?? xlc(l.status),
        parentKey: c === void 0 ? void 0 : s(c)
      };
    });
  return {
    statuses: [...i.values()],
    tasks: a,
    projectTasks: o,
    projectStatuses: n
  };
}
function _Jw(t) {
  return t.tag !== void 0 || t.agents.length > 0 || t.pullRequests.length > 0 || t.documents.length > 0 || t.links.length > 0;
}
function bJw(t) {
  return t.pullRequests[0]?.href ?? t.documents[0]?.href ?? t.agents.find(e => e.href !== void 0)?.href;
}
function Rlc(t) {
  const e = QUv(7),
    {
      chat: n,
      childProgress: i,
      owners: r,
      pullRequestStack: s,
      sources: o
    } = t,
    a = s === void 0 ? !1 : s,
    [l, c] = gJw();
  let u;
  return e[0] !== n || e[1] !== i || e[2] !== l || e[3] !== r || e[4] !== a || e[5] !== o ? (u = d => {
    const h = o.find(S => S.views.projectTasks.has(d.key)),
      p = h?.views.projectTasks.get(d.key);
    if (h === void 0 || p === void 0) return {};
    const {
        links: f
      } = h,
      g = p.pullRequests.length > 1,
      _ = bJw(p),
      b = i?.(p),
      y = b !== void 0 && b.total > 1;
    return {
      attributes: {
        [MEs]: EY0(p)
      },
      badge: h.badge,
      onOpen: S => {
        g ? c({
          taskKey: d.key,
          request: S
        }) : _ !== void 0 ? f.openLink(_, S.activation) : h.openUnlinkedTask?.(p);
      },
      action: n === void 0 ? void 0 : S => Fen(JZw, {
        addToChat: n.addToChat,
        rootStyle: S,
        task: p
      }),
      id: n === void 0 || p.id === void 0 ? void 0 : S => Fen(eJw, {
        addToChat: n.addToChat,
        rootStyle: S,
        task: p,
        children: p.id
      }),
      progress: y ? S => Fen("span", {
        ...Ma(S, ejv.host),
        "data-component": "project-task-progress",
        children: Fen(b5n, {
          kind: "progress",
          link: !1,
          children: D("glass.project.taskProgress", "{0} of {1}", b.done, b.total)
        })
      }) : void 0,
      chips: _Jw(p) ? S => Fen(dZw, {
        chipStyle: S,
        pullRequestStack: a ? f : void 0,
        renderChips: f.renderChips,
        task: p
      }) : void 0,
      owner: r === void 0 ? void 0 : Fen(MZw, {
        complete: p.status.complete,
        owner: r(p)
      }),
      popup: g ? Fen(WQw, {
        onClose: () => c(void 0),
        openLink: f.openLink,
        pullRequests: p.pullRequests,
        request: l?.taskKey === d.key ? l.request : null
      }) : void 0
    };
  }, e[0] = n, e[1] = i, e[2] = l, e[3] = r, e[4] = a, e[5] = o, e[6] = u) : u = e[6], u;
}
function yJw({
  changeIcon: t,
  changeStatus: e,
  reorderStatus: n,
  views: i
}) {
  if (!(e === void 0 || t === void 0)) return {
    statuses: i.statuses,
    changeStatus: (r, s) => {
      const o = i.projectTasks.get(r.key),
        a = i.projectStatuses.get(s.id);
      o !== void 0 && a !== void 0 && e(o, a);
    },
    changeIcon: (r, s) => {
      const o = i.projectStatuses.get(r.id);
      o !== void 0 && t(o, s);
    },
    reorderStatus: n === void 0 ? void 0 : ({
      status: r,
      toStatus: s
    }) => {
      const o = i.projectStatuses.get(r.id),
        a = i.projectStatuses.get(s.id);
      o !== void 0 && a !== void 0 && n({
        status: o,
        toStatus: a
      });
    }
  };
}
function JUv(t, e) {
  const n = QUv(26);
  let i;
  n[0] !== e ? (i = e === void 0 ? {} : e, n[0] = e, n[1] = i) : i = n[1];
  const {
      childProgress: r,
      pullRequestStack: s
    } = i,
    o = s === void 0 ? !1 : s,
    a = gXw(),
    l = XZw(),
    c = QZw(),
    u = j7v(),
    d = dJw(u),
    h = iJw(u),
    p = mJw(u),
    f = qZw();
  let g;
  n[2] !== t ? (g = Alc(t), n[2] = t, n[3] = g) : g = n[3];
  const _ = g;
  let b;
  n[4] !== l ? (b = {
    addToChat: l
  }, n[4] = l, n[5] = b) : b = n[5];
  let y;
  n[6] !== a || n[7] !== _ ? (y = [{
    links: a,
    views: _
  }], n[6] = a, n[7] = _, n[8] = y) : y = n[8];
  let S;
  n[9] !== r || n[10] !== f || n[11] !== o || n[12] !== b || n[13] !== y ? (S = {
    chat: b,
    childProgress: r,
    owners: f,
    pullRequestStack: o,
    sources: y
  }, n[9] = r, n[10] = f, n[11] = o, n[12] = b, n[13] = y, n[14] = S) : S = n[14];
  const k = Rlc(S);
  let w;
  n[15] !== h || n[16] !== d || n[17] !== p || n[18] !== _ ? (w = yJw({
    changeIcon: h,
    changeStatus: d,
    reorderStatus: p,
    views: _
  }), n[15] = h, n[16] = d, n[17] = p, n[18] = _, n[19] = w) : w = n[19];
  const T = u !== void 0;
  let I;
  return n[20] !== k || n[21] !== c || n[22] !== w || n[23] !== T || n[24] !== _ ? (I = {
    attributes: c,
    editing: w,
    reorderable: T,
    slots: k,
    views: _
  }, n[20] = k, n[21] = c, n[22] = w, n[23] = T, n[24] = _, n[25] = I) : I = n[25], I;
}
var ejv,
  tjv,
  DBi = L({
    "project-task-views.react.js"() {
      "use strict";

      E(), zo(), nf(), Lt(), Zie(), TBi(), Cac(), EBi(), mZw(), DZw(), GUv(), tJw(), mUv(), rJw(), hJw(), fJw(), ejv = {
        host: {
          kcqcaj: "glass-ss6m8b",
          $$css: !0
        }
      }, tjv = {
        "for-review": () => D("glass.project.document.status.forReview", "For Review"),
        "in-progress": () => D("glass.project.document.status.inProgress", "In Progress"),
        queued: () => D("glass.project.document.status.queued", "Queued"),
        done: () => D("glass.project.document.status.done", "Done"),
        canceled: () => D("glass.project.document.status.canceled", "Canceled")
      };
    }
  });
import { c as SJw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as njv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function kJw(t, e) {
  const n = t.statuses.map(i => ({
    status: i,
    tasks: TNs(t.tasks, i)
  }));
  return e ? n : [...n.filter(i => i.tasks.length > 0), ...n.filter(i => i.tasks.length === 0)];
}
function wJw(t) {
  const e = SJw(25),
    {
      document: n,
      onJumpToTask: i
    } = t;
  let r;
  e[0] !== n ? (r = {
    childProgress: S => oqm(S, n)
  }, e[0] = n, e[1] = r) : r = e[1];
  const {
    attributes: s,
    editing: o,
    reorderable: a,
    slots: l,
    views: c
  } = JUv(n, r);
  let u, d, h, p, f, g, _, b;
  if (e[2] !== s || e[3] !== o || e[4] !== i || e[5] !== a || e[6] !== l || e[7] !== c) {
    const S = kJw(c, a);
    u = ABi, d = s, h = o, p = i, f = S.map(TJw), g = l, _ = c.tasks, b = S.map(CJw), e[2] = s, e[3] = o, e[4] = i, e[5] = a, e[6] = l, e[7] = c, e[8] = u, e[9] = d, e[10] = h, e[11] = p, e[12] = f, e[13] = g, e[14] = _, e[15] = b;
  } else u = e[8], d = e[9], h = e[10], p = e[11], f = e[12], g = e[13], _ = e[14], b = e[15];
  let y;
  return e[16] !== u || e[17] !== d || e[18] !== h || e[19] !== p || e[20] !== f || e[21] !== g || e[22] !== _ || e[23] !== b ? (y = njv(u, {
    attributes: d,
    editing: h,
    onJumpToTask: p,
    order: f,
    slots: g,
    tasks: _,
    children: b
  }), e[16] = u, e[17] = d, e[18] = h, e[19] = p, e[20] = f, e[21] = g, e[22] = _, e[23] = b, e[24] = y) : y = e[24], y;
}
function CJw(t) {
  const {
    status: e,
    tasks: n
  } = t;
  return njv(ABi.Column, {
    status: e,
    tasks: n
  }, e.id);
}
function TJw(t) {
  return t.status;
}
var EJw = L({
  "project-notes-board-view.react.js"() {
    "use strict";

    E(), zo(), X8v(), S5n(), DBi();
  }
});
import { c as IJw } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ijv(t) {
  return Array.isArray(t) && t.every(e => typeof e == "string") ? t : void 0;
}
function rjv(t) {
  return `${Uh.PROJECT_NOTES_COLLAPSED_SECTIONS}/${t}`;
}
function xJw(t) {
  const e = IJw(13),
    {
      workspace: n
    } = _f(),
    i = ji(n, Vu);
  let r;
  e[0] !== t ? (r = rjv(t), e[0] = t, e[1] = r) : r = e[1];
  let s;
  e[2] !== i || e[3] !== r ? (s = {
    storageService: i,
    key: r,
    scope: qo.PROFILE,
    defaultValue: Plc,
    decode: ijv
  }, e[2] = i, e[3] = r, e[4] = s) : s = e[4];
  const [o, a] = KJ(s);
  let l;
  e[5] !== a ? (l = p => {
    a(f => f.includes(p) ? f.filter(g => g !== p) : [...f, p]);
  }, e[5] = a, e[6] = l) : l = e[6];
  const c = l;
  let u;
  e[7] !== a ? (u = p => {
    const {
      statusIds: f,
      collapsed: g
    } = p;
    a(_ => {
      const b = _.filter(y => !f.includes(y));
      return g ? [...b, ...f] : b;
    });
  }, e[7] = a, e[8] = u) : u = e[8];
  const d = u;
  let h;
  return e[9] !== o || e[10] !== d || e[11] !== c ? (h = {
    collapsed: o,
    toggleCollapsed: c,
    setSectionsCollapsed: d
  }, e[9] = o, e[10] = d, e[11] = c, e[12] = h) : h = e[12], h;
}
function AJw(t, {
  projectId: e,
  statusId: n
}) {
  const i = rjv(e),
    r = Ict(t.get(i, qo.PROFILE), Plc, ijv);
  r.includes(n) && t.store(i, JSON.stringify(r.filter(s => s !== n)), qo.PROFILE, qg.USER);
}
var Plc,
  sjv = L({
    "use-project-notes-collapsed-sections.react.js"() {
      "use strict";

      E(), xct(), $Te(), F_(), Yn(), fu(), Xg(), Plc = [];
    }
  });
import { c as RJw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as ojv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function PJw(t) {
  const e = RJw(21),
    {
      document: n,
      projectId: i
    } = t,
    {
      collapsed: r,
      setSectionsCollapsed: s,
      toggleCollapsed: o
    } = xJw(i);
  let a;
  e[0] !== n.tasks ? (a = n.tasks.some(LJw), e[0] = n.tasks, e[1] = a) : a = e[1];
  const l = yb("glass_project_notes_pr_stack_pill", a);
  let c;
  e[2] !== n ? (c = _ => oqm(_, n), e[2] = n, e[3] = c) : c = e[3];
  let u;
  e[4] !== l || e[5] !== c ? (u = {
    childProgress: c,
    pullRequestStack: l
  }, e[4] = l, e[5] = c, e[6] = u) : u = e[6];
  const {
    attributes: d,
    editing: h,
    slots: p,
    views: f
  } = JUv(n, u);
  let g;
  if (e[7] !== d || e[8] !== r || e[9] !== h || e[10] !== s || e[11] !== p || e[12] !== o || e[13] !== f.statuses || e[14] !== f.tasks) {
    let _;
    e[16] !== f.tasks ? (_ = S => ({
      status: S,
      tasks: TNs(f.tasks, S)
    }), e[16] = f.tasks, e[17] = _) : _ = e[17];
    const b = f.statuses.map(_).filter(NJw);
    let y;
    e[18] !== r || e[19] !== o ? (y = S => {
      const {
        status: k,
        tasks: w
      } = S;
      return ojv(PBi.Group, {
        collapsed: r.includes(k.id),
        onToggleCollapsed: () => o(k.id),
        status: k,
        tasks: w
      }, k.id);
    }, e[18] = r, e[19] = o, e[20] = y) : y = e[20], g = ojv(PBi, {
      attributes: d,
      editing: h,
      expandChipsOnHover: !0,
      onSetAllCollapsed: S => s({
        statusIds: b.map(DJw),
        collapsed: S
      }),
      order: b.map(MJw),
      slots: p,
      tasks: f.tasks,
      children: b.map(y)
    }), e[7] = d, e[8] = r, e[9] = h, e[10] = s, e[11] = p, e[12] = o, e[13] = f.statuses, e[14] = f.tasks, e[15] = g;
  } else g = e[15];
  return g;
}
function MJw(t) {
  return t.status;
}
function DJw(t) {
  return t.status.id;
}
function NJw(t) {
  return t.tasks.length > 0;
}
function LJw(t) {
  return t.pullRequests.length > 1;
}
var OJw = L({
  "project-notes-rows-view.react.js"() {
    "use strict";

    E(), zo(), pu(), mlc(), S5n(), DBi(), sjv();
  }
});
function ajv(t) {
  Ben = {
    ...t,
    requestedAt: Date.now()
  };
  for (const e of [...DNs]) e();
}
function FJw(t) {
  if (Ben !== void 0 && Date.now() - Ben.requestedAt > ljv && (Ben = void 0), Ben?.agentId !== t) return;
  const {
    taskId: e
  } = Ben;
  return Ben = void 0, e;
}
function BJw(t) {
  return DNs.add(t), () => DNs.delete(t);
}
var ljv,
  Ben,
  DNs,
  Mlc = L({
    "project-task-reveal.js"() {
      "use strict";

      E(), ljv = 1e4, DNs = new Set();
    }
  });
import { c as UJw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as cjv, useEffectEvent as jJw, useState as $Jw } from "./react-runtime/react/esm-index-production.js";
function HJw(t) {
  const e = UJw(21),
    {
      agentId: n,
      document: i,
      isActive: r,
      mode: s
    } = t,
    {
      workspace: o
    } = _f(),
    a = ji(o, el),
    l = ji(o, Vu),
    [c, u] = $Jw();
  let d;
  e[0] !== s ? (d = T => u(I => ({
    target: {
      taskKey: T,
      count: (I?.target.count ?? 0) + 1
    },
    mode: s
  })), e[0] = s, e[1] = d) : d = e[1];
  const h = d;
  let p;
  e[2] !== i || e[3] !== s || e[4] !== a || e[5] !== h || e[6] !== l ? (p = T => {
    const I = FJw(T);
    if (I === void 0) return;
    const A = i.tasks.find(P => P.id === I);
    if (A === void 0) {
      a.info(D("glass.project.taskLink.missing", "{0} is no longer in the notes", I));
      return;
    }
    s === "rows" && AJw(l, {
      projectId: T,
      statusId: A.status.id
    }), h(ZUv(A));
  }, e[2] = i, e[3] = s, e[4] = a, e[5] = h, e[6] = l, e[7] = p) : p = e[7];
  const f = jJw(p);
  let g;
  e[8] !== n || e[9] !== r || e[10] !== f ? (g = () => {
    if (r) return f(n), BJw(() => f(n));
  }, e[8] = n, e[9] = r, e[10] = f, e[11] = g) : g = e[11];
  let _;
  e[12] !== n || e[13] !== r ? (_ = [n, r], e[12] = n, e[13] = r, e[14] = _) : _ = e[14], cjv(g, _);
  const b = c?.target.count;
  let y, S;
  e[15] !== b ? (y = () => {
    if (b === void 0) return;
    const T = setTimeout(() => u(I => I?.target.count === b ? void 0 : I), s8v);
    return () => clearTimeout(T);
  }, S = [b], e[15] = b, e[16] = y, e[17] = S) : (y = e[16], S = e[17]), cjv(y, S);
  const k = c?.mode === s ? c.target : void 0;
  let w;
  return e[18] !== h || e[19] !== k ? (w = {
    pulse: k,
    pulseTask: h
  }, e[18] = h, e[19] = k, e[20] = w) : w = e[20], w;
}
var WJw = L({
  "use-project-task-reveal.react.js"() {
    "use strict";

    E(), Lt(), Yn(), xc(), fu(), _Ns(), Xg(), Mlc(), DBi(), sjv();
  }
});
import { jsx as x5n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function GJw({
  document: t,
  isActive: e,
  projectAgentReference: n
}) {
  const i = n.header.id,
    {
      mode: r
    } = kBv(i),
    s = j7v(),
    o = yb("glass_project_notes_manual_status", s !== void 0),
    {
      document: a,
      recordPick: l
    } = wlc(t, i, s),
    c = s === void 0 || !o ? void 0 : {
      ...s,
      moveTask: f => (l(f), s.moveTask(f))
    },
    u = zZw(n.header),
    {
      pulse: d,
      pulseTask: h
    } = HJw({
      agentId: i,
      document: a,
      isActive: e,
      mode: r
    });
  return x5n(wac, {
    value: c,
    children: x5n(Nac, {
      value: d,
      children: u === void 0 ? p() : x5n(VZw, {
        sharedProjectRootId: u,
        tasks: a.tasks,
        children: p()
      })
    })
  });
  function p() {
    switch (r) {
      case "rows":
        return a.tasks.length === 0 ? x5n(Fac, {}) : x5n(PJw, {
          document: a,
          projectId: i
        });
      case "board":
        return x5n(wJw, {
          document: a,
          onJumpToTask: h
        });
      default:
        return r;
    }
  }
}
var qJw = L({
  "project-notes-document.react.js"() {
    "use strict";

    E(), pu(), _Ns(), o8v(), Cac(), EJw(), OJw(), MNs(), wBv(), GUv(), WJw();
  }
});
function Dlc({
  kind: t,
  windowHasFocus: e,
  focusWithinTarget: n
}) {
  const i = t === "overlay";
  return e ? n ? i ? Uen.FocusedWindowFocusedOverlay : Uen.FocusedWindowFocusedSurface : i ? Uen.FocusedWindowOverlay : Uen.FocusedWindow : i ? Uen.BackgroundWindowOverlay : Uen.BackgroundWindow;
}
var Uen,
  F2t,
  NNs,
  LNs = L({
    "glass-chat-find-service.js"() {
      "use strict";

      E(), Ve(), Un(), kt(), Ss(), Av(), ax(), Uen = {
        BackgroundWindow: 1,
        BackgroundWindowOverlay: 2,
        FocusedWindow: 3,
        FocusedWindowFocusedSurface: 4,
        FocusedWindowOverlay: 5,
        FocusedWindowFocusedOverlay: 6
      }, F2t = gl("glassChatFindService"), NNs = class extends at {
        constructor(t, e) {
          super(), this.keybindingRouterService = t, this.analyticsService = e, this.targets = this._register(new ua());
        }
        registerTarget(t) {
          const e = Symbol("glass-chat-find-target"),
            n = t.onDidChange(() => this.syncVisibleContext());
          return this.targets.set(e, {
            target: t,
            dispose: () => n.dispose()
          }), this.syncVisibleContext(), On(() => {
            this.targets.get(e)?.target === t && (t.isVisible() && t.hide(), this.targets.deleteAndDispose(e), this.syncVisibleContext());
          });
        }
        run(t) {
          if (t === "hide") {
            let n = !1;
            for (const {
              target: i
            } of this.availableTargets()) i.isVisible() && (i.hide(), n = !0);
            return n;
          }
          const e = this.resolveTarget(t !== "show");
          if (e === void 0) return !1;
          switch (t) {
            case "show":
              {
                const n = e.isVisible();
                for (const {
                  target: i
                } of this.availableTargets()) i !== e && i.isVisible() && i.hide();
                return e.show(), n || this.analyticsService.trackEvent("glass.chat_find.opened"), !0;
              }
            case "next":
              return e.next(), !0;
            case "previous":
              return e.previous(), !0;
            default:
              return t;
          }
        }
        resolveTarget(t) {
          let e,
            n = Number.NEGATIVE_INFINITY;
          for (const {
            target: i
          } of this.availableTargets()) {
            if (t && !i.isVisible()) continue;
            const r = i.priority();
            r >= n && (e = i, n = r);
          }
          return e !== void 0 || !t ? e : this.resolveTarget(!1);
        }
        availableTargets() {
          return Array.from(this.targets.values()).filter(({
            target: t
          }) => t.isAvailable?.() !== !1);
        }
        syncVisibleContext() {
          const t = this.availableTargets().some(({
            target: e
          }) => e.isVisible());
          this.keybindingRouterService.setContext(EDn.key, t);
        }
        dispose() {
          this.keybindingRouterService.deleteContext(EDn.key), super.dispose();
        }
      }, NNs = Ae([F(0, fC), F(1, Zr)], NNs), Cn(F2t, NNs, 2, 1);
    }
  });
function ujv(t, e) {
  const n = xeg(),
    i = oSv({
      registry: n,
      getContainer: t,
      highlightKeys: e
    }),
    r = new Pt();
  return r.add(i), r.add(n), {
    controllerStore: i,
    registry: n,
    findPort: {
      controller: i.controller,
      registry: n,
      refreshSearch: i.refreshSearch
    },
    dispose: () => r.dispose()
  };
}
function zJw(t, e) {
  const n = new Ze();
  let i;
  const r = () => i?.findPort.controller;
  return {
    controller: {
      onDidChangeSnapshot: n.event,
      getSnapshot: () => r()?.getSnapshot() ?? JRs,
      reveal: () => r()?.reveal(),
      hide: o => r()?.hide(o),
      setQuery: o => r()?.setQuery(o),
      setOptions: o => r()?.setOptions(o),
      findNext: () => r()?.findNext(),
      findPrevious: () => r()?.findPrevious()
    },
    refreshSearch: () => i?.findPort.refreshSearch(),
    attach: () => {
      const o = ujv(t, e),
        a = o.findPort.controller.onDidChangeSnapshot(l => n.fire(l));
      return i = o, On(() => {
        a.dispose(), o.dispose(), i === o && (i = void 0, n.fire(JRs));
      });
    }
  };
}
var djv = L({
  "agent-conversation-find.react.js"() {
    "use strict";

    E(), qt(), Ve(), cSv(), wXt();
  }
});
import { c as hjv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as VJw, useLayoutEffect as KJw, useRef as pjv, useSyncExternalStore as YJw } from "./react-runtime/react/esm-index-production.js";
import { jsx as ONs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function FNs(t) {
  const e = hjv(8),
    {
      findController: n,
      inputAriaLabel: i
    } = t;
  let r;
  e[0] !== n ? (r = u => {
    const d = n.onDidChangeSnapshot(u);
    return () => d.dispose();
  }, e[0] = n, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] !== n ? (o = () => n.getSnapshot(), e[2] = n, e[3] = o) : o = e[3];
  const a = o,
    l = YJw(s, a, a);
  if (!l.visible) return null;
  let c;
  return e[4] !== n || e[5] !== i || e[6] !== l ? (c = ONs(XJw, {
    findController: n,
    inputAriaLabel: i,
    snapshot: l
  }), e[4] = n, e[5] = i, e[6] = l, e[7] = c) : c = e[7], c;
}
function XJw(t) {
  const e = hjv(27),
    {
      findController: n,
      inputAriaLabel: i,
      snapshot: r
    } = t,
    s = i === void 0 ? "Find in chat" : i,
    o = Qe(fC),
    a = pjv(null),
    l = pjv(!1),
    c = Op(kJg),
    u = Op(wJg),
    d = Op(SJg);
  let h, p;
  e[0] !== r.focusRequest ? (h = () => {
    r.focusRequest < 0 || (a.current?.focus(), a.current?.select());
  }, p = [r.focusRequest], e[0] = r.focusRequest, e[1] = h, e[2] = p) : (h = e[1], p = e[2]), KJw(h, p);
  let f;
  e[3] !== o ? (f = () => {
    l.current && (l.current = !1, o.deleteContext(IDn.key), o.deleteContext(MX.key));
  }, e[3] = o, e[4] = f) : f = e[4];
  const g = f;
  let _, b;
  e[5] !== g ? (_ = () => () => {
    g();
  }, b = [g], e[5] = g, e[6] = _, e[7] = b) : (_ = e[6], b = e[7]), VJw(_, b);
  let y;
  e[8] !== g || e[9] !== o ? (y = P => {
    P ? (l.current = !0, o.setContext(IDn.key, !0), o.setContext(MX.key, !0)) : g();
  }, e[8] = g, e[9] = o, e[10] = y) : y = e[10];
  const S = y;
  let k;
  e[11] !== n ? (k = P => {
    if ((vr ? P.metaKey : P.ctrlKey) && P.key.toLowerCase() === "f") {
      P.preventDefault(), a.current?.select();
      return;
    }
    if (P.key === "Enter") {
      P.preventDefault(), P.stopPropagation(), P.shiftKey ? n.findPrevious() : n.findNext();
      return;
    }
    if (P.key === "Escape") {
      P.preventDefault(), P.stopPropagation(), n.hide();
      return;
    }
  }, e[11] = n, e[12] = k) : k = e[12];
  const w = k,
    T = r.query.length === 0 || r.resultPending ? void 0 : r.resultCount === 0 ? "0 of 0" : `${r.resultIndex + 1} of ${r.resultCount}${r.truncated ? "+" : ""}`,
    I = r.resultCount === 0;
  let A;
  return e[13] !== d || e[14] !== n.findNext || e[15] !== n.findPrevious || e[16] !== n.hide || e[17] !== n.setQuery || e[18] !== S || e[19] !== w || e[20] !== s || e[21] !== T || e[22] !== c || e[23] !== u || e[24] !== r.query || e[25] !== I ? (A = ONs("div", {
    className: "glass-10l6tqk glass-1epp9v1 glass-1qo02jc glass-134kyd4 glass-1tnnvj glass-78zum5 glass-13a6bvl glass-47corl",
    "data-component": "chat-find-bar",
    children: ONs("div", {
      className: "glass-1m258z3 glass-193iq5w glass-67bb7w",
      children: ONs(TWt, {
        closeShortcut: d,
        inputAriaLabel: s,
        inputRef: a,
        matchCountLabel: T,
        navigationDisabled: I,
        nextShortcut: c,
        onClose: n.hide,
        onFocusChange: S,
        onKeyDown: w,
        onNext: n.findNext,
        onPrevious: n.findPrevious,
        onQueryChange: n.setQuery,
        placeholder: "Find",
        previousShortcut: u,
        query: r.query
      })
    })
  }), e[13] = d, e[14] = n.findNext, e[15] = n.findPrevious, e[16] = n.hide, e[17] = n.setQuery, e[18] = S, e[19] = w, e[20] = s, e[21] = T, e[22] = c, e[23] = u, e[24] = r.query, e[25] = I, e[26] = A) : A = e[26], A;
}
var BNs = L({
  "chat-find-bar.react.js"() {
    "use strict";

    E(), Rt(), Ri(), Av(), Bm(), Uk(), Yn(), ax();
  }
});
import { c as QJw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useContext as ZJw, useState as JJw } from "./react-runtime/react/esm-index-production.js";
import { createPortal as eeC } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as mjv, Fragment as teC, jsxs as neC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ieC() {
  let t;
  const {
    controller: e,
    refreshSearch: n,
    attach: i
  } = zJw(() => t, Nlc);
  return {
    controller: e,
    refreshSearch: n,
    attach: i,
    getSearchRoot: () => t,
    setSearchRoot: r => {
      t = r ?? void 0;
    }
  };
}
function reC(t) {
  const e = QJw(26),
    {
      agentId: n,
      children: i,
      isActive: r
    } = t,
    s = Qe(F2t),
    o = ZJw(Joc),
    [a] = JJw(ieC),
    {
      controller: l,
      getSearchRoot: c,
      refreshSearch: u,
      setSearchRoot: d
    } = a;
  let h, p;
  e[0] !== a ? (h = T => {
    T.add(a.attach());
  }, p = [a], e[0] = a, e[1] = h, e[2] = p) : (h = e[1], p = e[2]), cx(h, p);
  let f, g;
  e[3] !== n || e[4] !== s || e[5] !== l || e[6] !== o || e[7] !== c || e[8] !== r || e[9] !== u ? (f = T => {
    if (!r) return;
    T.add(On(() => l.hide(!1))), T.add(s.registerTarget({
      priority: () => {
        const O = c(),
          U = Qr(O),
          j = U.document.activeElement;
        return O?.contains(j) === !0 || o?.contains(j) === !0 ? Dlc({
          kind: "overlay",
          windowHasFocus: U.document.hasFocus(),
          focusWithinTarget: !0
        }) : fjv;
      },
      isVisible: () => l.getSnapshot().visible,
      onDidChange: O => l.onDidChangeSnapshot(O),
      show: l.reveal,
      hide: l.hide,
      next: l.findNext,
      previous: l.findPrevious
    }));
    const I = c();
    if (I === void 0) return;
    const A = T.add(new Wu(() => {
        l.getSnapshot().visible && u();
      }, gjv)),
      P = new (Qr(I).MutationObserver)(() => A.schedule());
    P.observe(I, {
      characterData: !0,
      childList: !0,
      subtree: !0
    }), T.add(On(() => P.disconnect()));
    let M;
    const N = T.add(new Wu(() => {
      const U = Qr(I).CSS.highlights.get(Nlc.current)?.values().next().value;
      if (U === void 0 || U === M) return;
      const j = U.startContainer.parentElement,
        $ = j?.closest("[data-task-id]")?.getAttribute("data-task-id");
      !j || j.checkVisibility() || !$ || (M = U, ajv({
        agentId: n,
        taskId: $
      }));
    }, 0));
    T.add(l.onDidChangeSnapshot(() => N.schedule()));
  }, g = [n, s, l, o, c, r, u], e[3] = n, e[4] = s, e[5] = l, e[6] = o, e[7] = c, e[8] = r, e[9] = u, e[10] = f, e[11] = g) : (f = e[10], g = e[11]), cx(f, g);
  let _;
  e[12] !== s || e[13] !== l ? (_ = () => {
    l.getSnapshot().visible || s.run("hide"), l.reveal();
  }, e[12] = s, e[13] = l, e[14] = _) : _ = e[14];
  const b = _;
  let y;
  e[15] !== r ? (y = {
    enabled: r
  }, e[15] = r, e[16] = y) : y = e[16], du("projectNotesFindRequested", b, y);
  let S;
  e[17] !== l || e[18] !== o ? (S = o === null ? null : eeC(mjv(FNs, {
    findController: l,
    inputAriaLabel: D("glass.project.notes.find", "Find in notes")
  }), o), e[17] = l, e[18] = o, e[19] = S) : S = e[19];
  let k;
  e[20] !== i || e[21] !== d ? (k = mjv("div", {
    ref: d,
    className: "glass-78zum5 glass-euugli glass-2lwn1j glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-dt5ytf glass-1a2a7pz",
    "data-component": "project-notes-find",
    tabIndex: -1,
    children: i
  }), e[20] = i, e[21] = d, e[22] = k) : k = e[22];
  let w;
  return e[23] !== S || e[24] !== k ? (w = neC(teC, {
    children: [S, k]
  }), e[23] = S, e[24] = k, e[25] = w) : w = e[25], w;
}
var Nlc,
  fjv,
  gjv,
  seC = L({
    "project-notes-find.react.js"() {
      "use strict";

      E(), qn(), Xn(), Ve(), Lt(), k1(), WA(), Yn(), LNs(), djv(), BNs(), _Bv(), Mlc(), Nlc = {
        all: "project-notes-find-all",
        current: "project-notes-find-current"
      }, fjv = 0, gjv = 100;
    }
  });
import { useCallback as oeC, useRef as aeC, useState as Llc } from "./react-runtime/react/esm-index-production.js";
function leC(t, e, n) {
  let i = e;
  const r = t.map(a => i = i === void 0 ? void 0 : a.edit(i)),
    s = t.slice(r.lastIndexOf(n) + 1),
    o = s.filter(a => a.phase !== "writing");
  return s.flatMap(a => a.phase === "writing" ? [{
    ...a,
    sawRead: !0
  }] : !(o.slice(o.indexOf(a)).reduce((u, d) => d.edit(u), n) === n) && a.findsById && a.phase === "landed" ? [{
    ...a,
    phase: "unconfirmed"
  }] : []);
}
function ceC(t, e, n) {
  return t.flatMap(i => i.id !== e ? [i] : n && (i.findsById || !i.sawRead) ? [{
    ...i,
    phase: "landed"
  }] : []);
}
function ueC(t, e) {
  const [n, i] = Llc(Olc),
    [r, s] = Llc(t);
  t !== void 0 && t !== r && (s(t), i(Olc));
  const [o, a] = Llc(e);
  e !== o && (a(e), e !== void 0 && i(d => leC(d, o, e)));
  const l = aeC(0),
    c = oeC(async (d, h, p) => {
      const f = l.current++;
      i(_ => [..._, {
        id: f,
        edit: d,
        findsById: h,
        phase: "writing",
        sawRead: !1
      }]);
      let g;
      try {
        return g = await p, g;
      } finally {
        const _ = g === "written" || g === "unchanged";
        i(b => ceC(b, f, _));
      }
    }, []);
  return {
    text: e === void 0 ? void 0 : n.reduce((d, h) => h.edit(d), e),
    showUntilRead: c
  };
}
var Olc,
  deC = L({
    "use-pending-document-edits.react.js"() {
      "use strict";

      E(), Olc = [];
    }
  });
import { c as heC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as peC } from "./react-runtime/react/esm-index-production.js";
function meC() {
  const t = heC(3),
    [e, n] = peC(vjv);
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = (o, a) => n(l => {
    if (a === void 0 ? !l.has(o) : l.get(o) === a) return l;
    const c = new Map(l);
    return a === void 0 ? c.delete(o) : c.set(o, a), c;
  }), t[0] = i) : i = t[0];
  const r = i;
  let s;
  return t[1] !== e ? (s = {
    picks: e,
    setPick: r
  }, t[1] = e, t[2] = s) : s = t[2], s;
}
var vjv,
  feC = L({
    "use-project-task-status-picks.react.js"() {
      "use strict";

      E(), vjv = new Map();
    }
  });
import { c as geC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as veC, useRef as _jv, useState as bjv } from "./react-runtime/react/esm-index-production.js";
function jen(t) {
  const e = t.ownerDocument.defaultView?.getSelection();
  return !e || Nki.isCollapsed(e) || !BUl(e, t) || !e.anchorNode || !e.focusNode ? null : {
    anchorNode: e.anchorNode,
    anchorOffset: e.anchorOffset,
    focusNode: e.focusNode,
    focusOffset: e.focusOffset
  };
}
function yjv(t, e) {
  return t.anchorNode === e.anchorNode && t.anchorOffset === e.anchorOffset && t.focusNode === e.focusNode && t.focusOffset === e.focusOffset;
}
function UNs(t) {
  const e = t.ownerDocument.defaultView,
    n = e?.getSelection();
  if (!e || !n || !jen(t)) return null;
  const i = n.toString().trim();
  if (!i) return null;
  const r = u4a({
    fallbackContextElement: t,
    range: n.getRangeAt(0)
  });
  return r ? {
    anchor: r,
    text: i
  } : null;
}