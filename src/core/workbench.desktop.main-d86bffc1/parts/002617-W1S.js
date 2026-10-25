function W1S(e, t) {
  const n = t.toolFormerData;
  if (!n || n.tool === void 0) return;
  if (n.tool === ct.TASK_V2) {
    const a = Nqv(n),
      c = n.toolCallId?.trim();
    return !a || !c ? void 0 : {
      kind: "task",
      childComposerId: a,
      toolCallId: c
    };
  }
  const i = b0S(n);
  if (!i) return;
  const r = {
      type: "tool-call",
      callId: e,
      toolCallVm: _dm(i, {
        callId: e
      }),
      status: n.status === "loading" ? "generating" : "none",
      error: n.status === "error" || void 0
    },
    [s] = Oeu([{
      step: r,
      index: 0
    }]);
  if (!s || s.path && vM_(s.path)) return;
  const o = n.tool === ct.EDIT_FILE_V2 ? idm(n) : void 0;
  return {
    kind: "fileChange",
    descriptor: {
      event: s,
      createdAtMs: X2h(t),
      beforeContentId: o?.beforeContentId,
      afterContentId: o?.afterContentId,
      precomputedDiff: o?.precomputedDiff
    }
  };
}
async function Nda(e) {
  const {
      vsContext: t,
      bubbleIds: n,
      readBubbles: i,
      subagentDepthBudget: r,
      visited: s
    } = e,
    o = [],
    a = new Map();
  for (let u = 0; u < n.length; u += wdm) {
    const h = n.slice(u, u + wdm),
      p = await i(h);
    for (const g of h) {
      const f = p.get(g),
        v = f ? W1S(g, f) : void 0,
        b = o.length;
      if (o.push(v?.kind === "fileChange" ? v.descriptor : void 0), v?.kind === "task") {
        const y = a.get(v.childComposerId);
        y ? y.toolCallIds.add(v.toolCallId) : a.set(v.childComposerId, {
          toolCallIds: new Set([v.toolCallId]),
          firstPosition: b
        });
      }
    }
  }
  const c = new Map();
  for (const [u, h] of a) {
    const p = await G1S({
      vsContext: t,
      subagentComposerId: u,
      taskToolCallIds: h.toolCallIds,
      subagentDepthBudget: r,
      visited: s
    });
    p.length > 0 && c.set(h.firstPosition, p);
  }
  const l = [];
  for (let u = 0; u < o.length; u++) {
    const h = o[u];
    h && l.push(h);
    const p = c.get(u);
    p && l.push(...p);
  }
  return l;
}
async function G1S(e) {
  var t = [];
  try {
    const {
      vsContext: r,
      subagentComposerId: s,
      taskToolCallIds: o,
      subagentDepthBudget: a,
      visited: c
    } = e;
    if (a <= 0 || o.size === 0 || c.has(s)) return [];
    c.add(s);
    const l = r.composerDataService,
      u = N1S(t, await l.getSubagentSpanReader(s));
    if (!u) return [];
    const h = u.headers;
    if (h.length === 0) return [];
    const p = h.filter(v => v.type === kr.HUMAN).map(v => v.bubbleId),
      g = await u.peekBubbles(p),
      f = L1S({
        headers: h,
        humanBubbles: g,
        toolCallIdHistory: u.toolCallIdHistory,
        taskToolCallIds: o
      });
    return f.length === 0 ? [] : await Nda({
      vsContext: r,
      bubbleIds: f,
      readBubbles: v => u.peekBubbles(v),
      subagentDepthBudget: a - 1,
      visited: c
    });
  } catch (r) {
    var n = r,
      i = !0;
  } finally {
    O1S(t, n, i);
  }
}
function Tdm(e) {
  let t;
  const n = e.map((r, s) => (r.createdAtMs !== void 0 && (t = r.createdAtMs), {
      descriptor: r,
      effectiveTs: t,
      seq: s
    })),
    i = n.find(r => r.effectiveTs !== void 0)?.effectiveTs;
  for (const r of n) {
    if (r.effectiveTs !== void 0) break;
    r.effectiveTs = i;
  }
  return n.sort((r, s) => (r.effectiveTs ?? 0) - (s.effectiveTs ?? 0) || r.seq - s.seq), n.map(r => r.descriptor);
}
function j1S(e) {
  const t = [];
  for (const l of e) {
    const {
      beforeContentId: u,
      afterContentId: h
    } = l;
    if (u === void 0 || h === void 0) return;
    t.push({
      descriptor: l,
      beforeId: u,
      afterId: h
    });
  }
  const n = new Set(t.map(l => l.beforeId)),
    i = new Set(t.map(l => l.afterId));
  if (n.size !== t.length || i.size !== t.length) return;
  const r = t.filter(l => !i.has(l.beforeId)),
    s = t.filter(l => !n.has(l.afterId));
  if (r.length !== 1 || s.length !== 1) return;
  const o = new Map();
  for (const l of t) {
    if (o.has(l.beforeId)) return;
    o.set(l.beforeId, l);
  }
  const a = new Set();
  let c = r[0];
  for (; !a.has(c.descriptor);) {
    a.add(c.descriptor);
    const l = o.get(c.afterId);
    if (l === void 0) break;
    c = l;
  }
  if (!(a.size !== t.length || c.descriptor !== s[0].descriptor)) return {
    first: r[0].descriptor,
    last: c.descriptor
  };
}
function Edm(e) {
  return j1S(e) ?? {
    first: e[0],
    last: e[e.length - 1]
  };
}
async function Idm(e, t) {
  const n = new Map();
  for (let h = 0; h < e.length; h++) {
    const p = e[h],
      g = p.event,
      f = g.path && g.path.length > 0 ? g.path : `__no_path_${h}`;
    let v = n.get(f);
    v || (v = {
      successful: [],
      failedEvents: []
    }, n.set(f, v)), g.kind === "edit" && !g.isSuccessful ? v.failedEvents.push(g) : v.successful.push(p);
  }
  const i = h => h.event.kind === "edit" ? h.event.beforeContent : h.event.prevContent,
    r = h => h.event.kind === "edit" ? h.event.afterContent : "",
    s = [];
  for (const h of n.values()) {
    const {
      first: p,
      last: g
    } = Edm(h.successful);
    p?.beforeContentId && s.push(p.beforeContentId), g?.afterContentId && s.push(g.afterContentId);
  }
  const o = s.length > 0 ? await t.getContentsByIds(s) : new Map(),
    a = h => h.beforeContentId ? o.get(h.beforeContentId) : i(h),
    c = h => h.afterContentId ? o.get(h.afterContentId) : r(h),
    l = (h, p) => {
      const g = a(h),
        f = c(p);
      return h.beforeContentId !== void 0 && g === void 0 || p.afterContentId !== void 0 && f === void 0 ? {
        beforeContent: void 0,
        afterContent: void 0
      } : {
        beforeContent: g,
        afterContent: f
      };
    },
    u = [];
  for (const h of n.values()) {
    const {
      successful: p,
      failedEvents: g
    } = h;
    if (p.length === 1) {
      const f = p[0];
      if (f.event.kind === "edit") {
        const {
          beforeContent: v,
          afterContent: b
        } = l(f, f);
        u.push({
          ...f.event,
          beforeContent: v,
          afterContent: b,
          precomputedDiff: f.precomputedDiff
        });
      } else u.push(f.event);
    } else if (p.length > 1) {
      const {
          first: f,
          last: v
        } = Edm(p),
        b = f.event.path,
        y = v.event.kind === "delete",
        w = p.some(x => x.event.kind === "delete"),
        E = p.some(x => x.event.kind === "edit");
      if (y) {
        const {
          beforeContent: x
        } = l(f, v);
        E && u.push({
          kind: "edit",
          path: b,
          index: 0,
          isSuccessful: !1
        }), u.push({
          kind: "delete",
          path: b,
          index: 0,
          prevContent: x
        });
      } else if (w) {
        const {
          beforeContent: x,
          afterContent: A
        } = l(f, v);
        u.push({
          kind: "delete",
          path: b,
          index: 0,
          prevContent: x
        }), u.push({
          kind: "edit",
          path: b,
          index: 0,
          beforeContent: x === void 0 || A === void 0 ? void 0 : "",
          afterContent: A,
          isSuccessful: !0
        });
      } else {
        const {
          beforeContent: x,
          afterContent: A
        } = l(f, v);
        u.push({
          kind: "edit",
          path: b,
          index: 0,
          beforeContent: x,
          afterContent: A,
          isSuccessful: !0
        });
      }
    }
    u.push(...g);
  }
  return u.map(B1S);
}
async function V1S(e) {
  const {
    vsContext: t,
    composerDataHandle: n,
    bubbleIds: i,
    composerId: r,
    scopeTag: s,
    diffScopeService: o
  } = e;
  if (i.length === 0) return {
    edits: 0,
    deletes: 0,
    fileChangeFiles: []
  };
  const a = t.composerDataService.getComposerData(n),
    c = a === void 0 ? [...i] : i.filter(h => a.conversationMap[h] === void 0);
  c.length > 0 && (await t.composerDataService.loadBubblesByIds(n, c));
  const l = await Nda({
      vsContext: t,
      bubbleIds: i,
      readBubbles: async h => {
        const p = t.composerDataService.getComposerData(n),
          g = new Map();
        if (!p) return g;
        for (const f of h) {
          const v = p.conversationMap[f];
          v && g.set(f, v);
        }
        return g;
      },
      subagentDepthBudget: 0,
      visited: new Set([n.composerId])
    }),
    u = await Idm(Tdm(l), o);
  return o.resolveScopeSummary(r, s, u);
}
function q1S(e) {
  const t = c => c.toolCallCase === "editToolCall" || c.toolCallCase === "deleteToolCall";
  let n = !1,
    i = !1;
  const r = new Map(),
    s = new Map();
  for (const c of e) {
    if (!t(c)) continue;
    const l = c.path ?? "";
    l.length === 0 ? n = !0 : r.has(l) ? i = !0 : r.set(l, c.bubbleId), s.set(l, c.bubbleId), c.editLinesAdded === void 0 && c.editLinesRemoved === void 0 && (i = !0);
  }
  if (s.size === 0 && !n) return [];
  if (n) return e.filter(t).map(c => c.bubbleId);
  if (!i) return [];
  const o = [],
    a = new Set();
  for (const c of r.keys()) for (const l of [r.get(c), s.get(c)]) a.has(l) || (a.add(l), o.push(l));
  return o;
}
I(), mi(), rl(), ybe();
import { createElement as vme, Fragment as z1S } from "./react-runtime/react/esm-index-production.js";
I(), Sc();
function K1S(e) {
  if (e === void 0 || e.questions.length !== 1) return;
  const t = e.questions[0];
  if (t === void 0 || t.id !== kcl || t.allowMultiple) return;
  const n = t.options ?? [],
    i = new Set(n.map(r => r.id));
  if (!(i.size !== 2 || n.length !== 2 || !i.has(Gms) || !i.has(wcl))) return {
    title: e.title ?? "",
    reason: t.prompt,
    questionId: t.id,
    machineLabel: QXg(e.title)
  };
}
I(), Sc(), a_(), mi(), uu(), ii(), SFn();
import { useCallback as Y1S, useContext as X1S, useMemo as Z1S } from "./react-runtime/react/esm-index-production.js";
Jhe(), Ks(), rl(), ybe(), I(), we(), N_(), Gc(), $i(), Ty(), rl(), WI();
import { useMemo as Q1S } from "./react-runtime/react/esm-index-production.js";
I();
import { useMemo as J1S, useRef as wCr, useSyncExternalStore as eTS } from "./react-runtime/react/esm-index-production.js";
function oGe(e, t, n, i = Object.is) {
  const r = wCr(e),
    s = wCr(t),
    o = wCr(i);
  r.current = e, s.current = t, o.current = i;
  const a = wCr({
      initialized: !1
    }),
    c = J1S(() => ({
      subscribe: l => r.current(l),
      getSnapshot: () => {
        const l = s.current(),
          u = a.current;
        return u.initialized && o.current(u.value, l) ? u.value : (a.current = {
          initialized: !0,
          value: l
        }, l);
      }
    }), n);
  return eTS(c.subscribe, c.getSnapshot, c.getSnapshot);
}
function tTS(e) {
  return Q1S(() => e.invokeFunction(t => t.get($f)), [e]);
}
function Oda(e, t) {
  const n = oGe(r => {
      if (t === void 0) return () => {};
      const s = e.agents.onChange(r),
        o = e.onDidChangeCloudSubagentHeaderIdentity(a => {
          a === t && r();
        });
      return () => Mk(s, o);
    }, () => t === void 0 ? void 0 : e.getAgentHeader(t), [e, t]),
    i = oGe(r => {
      const s = n?.name.onChange(r);
      return () => s?.dispose();
    }, () => n?.name.value.trim(), [n]);
  return {
    header: n,
    name: i
  };
}
function nTS(e, t) {
  const {
      instantiationService: n
    } = e,
    i = n.invokeFunction(r => ({
      instantiationService: n,
      parentHandle: e.composerDataHandle,
      sourceComposerId: e.isGlass ? e.composerDataHandle.composerId : void 0,
      isGlass: e.isGlass,
      composerDataService: r.get(Qs),
      composerService: r.get(Hh),
      composerViewsService: r.get(v_),
      editorGroupService: r.get(ys),
      editorService: r.get(hn)
    }));
  return ldm(i, t.agentId, {
    openToSide: t.openToSide
  });
}
I();
import { createContext as iTS } from "./react-runtime/react/esm-index-production.js";
var rTS = iTS((e, t) => t);
import { jsx as Fda } from "./react-runtime/react/esm-jsx-runtime-production.js";
var xdm = "glass_project_agent_tool_rows";
function Adm(e) {
  return e.invokeFunction(t => t.get(zr).checkFeatureGate(xdm, {
    disableExposureLog: !0
  }));
}
var sTS = {
  kind: "agent",
  agentId: void 0
};
function oTS(e) {
  const t = e.composerDataService.getComposerBubble(e.parentHandle, e.bubbleId)?.toolFormerData,
    n = t?.toolCall;
  switch (n?.tool.case) {
    case "taskToolCall":
      {
        const {
            args: i,
            result: r,
            cloudAgentBcId: s
          } = n.tool.value,
          o = r?.result;
        return {
          target: t?.tool === ct.TASK_V2 && t.additionalData?.targetsParent === !0 ? {
            kind: "parent"
          } : {
            kind: "agent",
            agentId: s?.trim() || void 0
          },
          argsName: i?.description ?? "",
          message: i?.prompt,
          error: o?.case === "error" ? o.value.error : void 0
        };
      }
    case "stopAgentToolCall":
      {
        const {
            args: i,
            result: r
          } = n.tool.value,
          s = r?.result;
        return {
          target: {
            kind: "agent",
            agentId: i?.agentId.trim() || void 0
          },
          argsName: "",
          message: void 0,
          error: s?.case === "error" ? s.value.error : void 0
        };
      }
    case "sendToAgentToolCall":
      {
        const i = n.tool.value;
        return {
          target: Vzi(i) ? {
            kind: "mainBot"
          } : {
            kind: "agent",
            agentId: i.args?.agentId.trim() || void 0
          },
          argsName: "",
          message: i.args?.message,
          error: void 0
        };
      }
    default:
      return;
  }
}
function Bda(e, t) {
  const {
      bubbleId: n,
      composerDataHandle: i,
      instantiationService: r
    } = e,
    s = Z1S(() => ({
      composerDataService: r.invokeFunction(o => o.get(Qs)),
      parentHandle: i,
      bubbleId: n
    }), [r, i, n]);
  return nce(s, t);
}
function aTS(e) {
  return e.parentHandle.data.subagentInfo?.parentComposerId?.trim() || void 0;
}
function cTS(e, t, n) {
  const i = n.kind === "parent",
    {
      header: r
    } = Oda(t, i ? e.composerDataHandle.composerId : void 0),
    s = Bda(e, aTS);
  if (n.kind === "agent") return n.agentId;
  if (n.kind !== "mainBot") return r?.subagentParentId?.trim() || s;
}
function Rdm(e, t, n) {
  const {
      composerDataHandle: i,
      instantiationService: r,
      isGlass: s
    } = e,
    o = tTS(r),
    a = cTS(e, o, t),
    {
      header: c,
      name: l
    } = Oda(o, a),
    u = X1S(rTS),
    h = l || n || "agent",
    p = lme(c?.projectAppearance),
    g = lme(c?.projectIcon),
    f = c !== void 0 && Kte(c) ? hbh({
      appearance: p,
      generatedIcon: g
    }).icon : void 0,
    v = Y1S(b => {
      a !== void 0 && nTS({
        composerDataHandle: i,
        instantiationService: r,
        isGlass: s
      }, {
        agentId: a,
        openToSide: Sqn(b)
      }).catch(Vr);
    }, [r, i, s, a]);
  return {
    agentName: c === void 0 ? h : u(c, Fda("span", {
      children: h
    })),
    agentIcon: f,
    onAgentClick: a === void 0 ? void 0 : v
  };
}
function Mdm(e) {
  const {
      toolCase: t,
      loading: n,
      hasError: i
    } = e,
    r = Bda(e, oTS),
    s = t === "createAgentToolCall" ? r?.argsName : r?.target.kind === "mainBot" ? Gwn : void 0,
    {
      agentName: o,
      agentIcon: a,
      onAgentClick: c
    } = Rdm(e, r?.target ?? sTS, s);
  return Fda(WNs, {
    agentName: o,
    agentIcon: a,
    error: r?.error ?? (i ? "" : void 0),
    toolCase: t,
    loading: n,
    message: r?.message,
    onAgentClick: c
  });
}
function lTS(e) {
  return _Xd(e.composerDataService.getComposerBubble(e.parentHandle, e.bubbleId));
}
function uTS(e) {
  const t = Bda(e, lTS),
    n = t?.title?.replace(/^Message from worker:\s*/, ""),
    {
      agentName: i,
      onAgentClick: r
    } = Rdm(e, {
      kind: "agent",
      agentId: t?.agentId
    }, n);
  return Fda(WNs, {
    agentName: i,
    toolCase: "agentUpdateNotification",
    loading: !1,
    message: t?.message,
    onAgentClick: r
  });
}
I(), mi(), uu();
import { useMemo as Ddm } from "./react-runtime/react/esm-index-production.js";
rl(), I(), yDn();
function dTS(e) {
  switch (e) {
    case bHt.UP:
      return "up";
    case bHt.DOWN:
      return "down";
    case bHt.LEFT:
      return "left";
    case bHt.RIGHT:
      return "right";
    default:
      return "down";
  }
}
function Pdm(e, t, n) {
  const i = e.action.case;
  if (!i) return "Unknown action";
  switch (i) {
    case "mouseMove":
      {
        const r = e.action.value.coordinate,
          s = t ? "Moved" : n ? "Moving" : "Move";
        return r ? `${s} mouse to (${r.x}, ${r.y})` : `${s} mouse`;
      }
    case "click":
      {
        const {
            coordinate: r,
            button: s,
            count: o
          } = e.action.value,
          a = o === 2 ? "Double-" : o === 3 ? "Triple-" : "",
          c = s === wkt.RIGHT ? "Right-" : s === wkt.MIDDLE ? "Middle-" : "",
          l = t ? `${a}${c}Clicked` : n ? `${a}${c}Clicking` : `${a}${c}Click`;
        return r ? `${l} at (${r.x}, ${r.y})` : l;
      }
    case "drag":
      {
        const {
            path: r
          } = e.action.value,
          s = t ? "Dragged" : n ? "Dragging" : "Drag";
        if (r.length >= 2) {
          const o = r[0],
            a = r[r.length - 1];
          return `${s} from (${o.x}, ${o.y}) to (${a.x}, ${a.y})`;
        }
        return s;
      }
    case "scroll":
      {
        const {
            direction: r
          } = e.action.value,
          s = dTS(r);
        return `${t ? "Scrolled" : n ? "Scrolling" : "Scroll"} ${s}`;
      }
    case "type":
      {
        const r = e.action.value.text,
          s = r.length > 30 ? r.substring(0, 30) + "..." : r;
        return `${t ? "Typed" : n ? "Typing" : "Type"} "${s}"`;
      }
    case "key":
      return `${t ? "Pressed" : n ? "Pressing" : "Press"} ${e.action.value.key}`;
    case "wait":
      {
        const {
          durationMs: r
        } = e.action.value;
        return `${t ? "Waited" : n ? "Waiting" : "Wait"} ${r}ms`;
      }
    case "screenshot":
      return `${t ? "Captured" : n ? "Capturing" : "Capture"} screenshot`;
    case "cursorPosition":
      return `${t ? "Got" : n ? "Getting" : "Get"} cursor position`;
    case "mouseDown":
      return `${t ? "Pressed" : n ? "Pressing" : "Press"} mouse button down`;
    case "mouseUp":
      return `${t ? "Released" : n ? "Releasing" : "Release"} mouse button`;
    default:
      return "Unknown action";
  }
}
function hTS(e) {
  for (let t = e.length - 1; t >= 0; t--) {
    const n = e[t],
      i = n?.action?.case;
    if (i) switch (i) {
      case "click":
        {
          const r = n.action.value.coordinate;
          if (r) return {
            x: r.x,
            y: r.y,
            type: "click"
          };
          break;
        }
      case "mouseMove":
        {
          const r = n.action.value.coordinate;
          if (r) return {
            x: r.x,
            y: r.y,
            type: "move"
          };
          break;
        }
      case "drag":
        {
          const {
            path: r
          } = n.action.value;
          if (r.length > 0) {
            const s = r[r.length - 1];
            return {
              x: s.x,
              y: s.y,
              type: "drag"
            };
          }
          break;
        }
    }
  }
}
function pTS(e, t, n) {
  return e.length === 0 ? n ? "Executing computer action..." : "Computer action" : e.length === 1 ? Pdm(e[0], t, n) : `${t ? "Executed" : n ? "Executing" : "Execute"} ${e.length} actions`;
}
function Ldm(e) {
  if (e === void 0 || e.length === 0) return;
  const t = e.filter(n => n.action.case);
  return t.length > 0 ? [...t] : void 0;
}
function mTS(e) {
  if (!e) return [];
  try {
    return [..._Dn.fromJsonString(e, {
      ignoreUnknownFields: !0
    }).actions];
  } catch {
    return [];
  }
}
function gTS(e) {
  return Ldm(e.paramsActions) ?? Ldm(e.fallbackActions) ?? mTS(e.rawArgs);
}
import { jsx as fTS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function vTS(e, t, n) {
  const i = e.getComposerBubble(t, n)?.toolFormerData;
  return i?.tool === ct.COMPUTER_USE ? i : void 0;
}
function _TS(e) {
  const {
      bubbleId: t,
      composerDataHandle: n,
      composerDataService: i,
      stepLoading: r
    } = e,
    s = vTS(i, n, t),
    o = s?.toolCall?.tool.case === "computerUseToolCall" ? s.toolCall.tool.value : void 0,
    a = gTS({
      paramsActions: s?.params?.actions,
      fallbackActions: o?.args?.actions,
      rawArgs: s?.rawArgs
    }),
    c = s?.result?.result ?? o?.result?.result,
    l = s?.status,
    u = l === "loading" || l !== "completed" && l !== "error" && r,
    h = l === "error" || c?.case === "error",
    p = !u && !h,
    g = c?.case === "success" ? c.value : void 0,
    f = c?.case === "error" ? c.value : void 0,
    v = g ?? f,
    b = g?.screenshot,
    y = b === void 0 || b.length === 0 ? void 0 : b.startsWith("data:") ? b : `data:image/webp;base64,${b}`,
    w = h ? f?.error ?? s?.error?.clientVisibleErrorMessage ?? "Unknown error occurred" : void 0;
  return {
    action: pTS(a, p, u),
    actions: a.map(E => ({
      description: Pdm(E, p, u)
    })),
    cursorPosition: hTS(a),
    durationMs: v?.durationMs,
    error: w,
    loading: u,
    screenshotDataUri: y
  };
}
function bTS({
  bubbleId: e,
  composerDataHandle: t,
  instantiationService: n,
  stepLoading: i
}) {
  const r = Ddm(() => n.invokeFunction(a => a.get(Qs)), [n]),
    s = Ddm(() => ({
      bubbleId: e,
      composerDataHandle: t,
      composerDataService: r,
      stepLoading: i
    }), [e, t, r, i]),
    o = nce(s, _TS);
  return fTS(uev, {
    action: o.action,
    actions: [...o.actions],
    cursorPosition: o.cursorPosition,
    durationMs: o.durationMs,
    error: o.error,
    loading: o.loading,
    screenshotDataUri: o.screenshotDataUri
  });
}
I(), mi(), Sc(), uu(), k6n(), N_(), IEo();
import { useMemo as Ndm } from "./react-runtime/react/esm-index-production.js";
h9(), I(), Sc(), IEo();
function Odm(e, t, n) {
  if (n) return STh(e.getComposerBubble(t, eul(n)));
}
rl();
import { jsx as yTS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function STS(e) {
  if (!(!e?.owner || !e.repo)) return `${e.owner}/${e.repo}`;
}
function kTS(e, t, n) {
  const i = e.getComposerBubble(t, n)?.toolFormerData;
  return i?.tool === ct.CONNECT_SCM ? i : void 0;
}
function wTS(e) {
  if (e.cloudAnswer !== void 0) return e.cloudAnswer === "connected" ? "connected" : "skipped";
  const t = e.connectOutcome === "failed";
  let n = e.userDecision;
  n === void 0 && !t && e.hasCapability && !e.hasPendingDecision && !e.hasResult && e.status !== "loading" && (n = "rejected");
  const i = n === "accepted",
    r = e.status === "completed" || e.resultSuccess;
  return t ? "failed" : n === "rejected" ? "skipped" : i && e.status === "loading" ? "connecting" : i && r ? "connected" : i ? "canceled" : "pending";
}
function CTS(e) {
  const {
      bubbleId: t,
      composerDataHandle: n,
      composerDataService: i,
      vm: r
    } = e,
    s = kTS(i, n, t),
    o = s?.params?.github,
    a = o ? STS(o.repository) : r.githubRepo,
    c = o ? o.gheApplication || void 0 : r.gheApplication,
    l = s?.params ? jwn(s.params.provider) : r.providerLabel ?? jwn(void 0),
    u = s?.params ? s.params.instanceHost || void 0 : r.instanceHost,
    h = i.getToolFormer(n),
    p = h !== void 0 && h.pendingDecisions().pendingDecisions[t] !== void 0,
    g = Ek_(s?.result?.message),
    f = wTS({
      userDecision: s?.userDecision,
      status: s?.status,
      connectOutcome: s?.additionalData?.connectOutcome,
      hasPendingDecision: p,
      hasResult: s?.result !== void 0,
      hasCapability: h !== void 0,
      resultSuccess: s?.result?.success === !0,
      cloudAnswer: g ? Odm(i, n, s?.toolCallId) : void 0
    }),
    v = oir(n.data),
    b = v && g;
  return {
    state: f,
    githubRepo: a,
    gheApplication: c,
    providerLabel: l,
    instanceHost: u,
    alreadyConnected: s?.additionalData?.alreadyConnected === !0,
    failureReason: s?.additionalData?.failureReason,
    canAct: b ? f === "pending" || f === "connecting" : !v && h !== void 0,
    useCloudActions: b,
    toolCallId: s?.toolCallId
  };
}
function TTS({
  bubbleId: e,
  composerDataHandle: t,
  instantiationService: n,
  vm: i
}) {
  const {
      composerDataService: r,
      agentRepositoryService: s
    } = Ndm(() => n.invokeFunction(h => ({
      composerDataService: h.get(Qs),
      agentRepositoryService: h.get($f)
    })), [n]),
    o = Ndm(() => ({
      bubbleId: e,
      composerDataHandle: t,
      composerDataService: r,
      vm: i
    }), [e, t, r, i]),
    a = nce(o, CTS),
    c = a.canAct ? a.toolCallId : void 0,
    l = c === void 0 ? void 0 : a.useCloudActions ? () => {
      S6n(s, t.composerId, h => h.acceptCloudConnectScm?.(c));
    } : () => {
      r.getToolFormer(t)?.acceptToolCall(c);
    },
    u = c === void 0 ? void 0 : a.useCloudActions ? () => {
      S6n(s, t.composerId, h => h.skipCloudConnectScm?.(c));
    } : () => {
      r.getToolFormer(t)?.rejectToolCall(c, {
        skipReason: "user"
      });
    };
  return yTS(Iou, {
    alreadyConnected: a.alreadyConnected,
    failureReason: a.failureReason,
    gheApplication: a.gheApplication,
    githubRepo: a.githubRepo,
    instanceHost: a.instanceHost,
    providerLabel: a.providerLabel,
    onConnect: l,
    onSkip: u,
    state: a.state
  });
}
I(), mi(), I(), mi();
import { useCallback as Uda, useState as Fdm } from "./react-runtime/react/esm-index-production.js";
import { jsx as FSe, jsxs as $da } from "./react-runtime/react/esm-jsx-runtime-production.js";
var kqn = {
    agent: "Build Locally",
    background: "Build in Cloud"
  },
  ETS = "Parallelize Build with Multitask Mode.",
  ITS = "Execute the plan across parallel subagents.";
function xTS(e) {
  switch (e) {
    case "active":
      return "Building...";
    case "none":
    case "complete":
      return;
    default:
      return e;
  }
}
function ATS({
  disabled: e,
  label: t,
  kbs: n,
  onClick: i,
  mainTooltip: r,
  dropdownTooltip: s
}) {
  return FSe(MMu, {
    tone: "plan",
    disabled: e,
    dropdownTooltip: s,
    dropdownTriggerProps: {
      "aria-label": "Build options"
    },
    kbs: n,
    mainTooltip: r,
    onClick: i,
    renderDropdownTrigger: o => FSe(Pi.Trigger, {
      children: o
    }),
    children: t
  });
}
function RTS({
  disabled: e,
  label: t,
  kbs: n,
  onClick: i,
  mainTooltip: r
}) {
  const s = FSe(Sr, {
    tone: "plan",
    disabled: e,
    kbs: n,
    onClick: i,
    variant: "primary",
    children: t
  });
  return r ? FSe(Zh, {
    content: r,
    disabled: e,
    placement: "bottom",
    sameAxisOnly: !0,
    children: s
  }) : s;
}
function MTS({
  onClick: e
}) {
  return FSe(Sr, {
    onClick: e,
    variant: "secondary",
    children: kqn.background
  });
}
function DTS({
  onBuild: e,
  onBuildParallel: t,
  disabled: n = !1,
  label: i = "Build",
  buildStatus: r = "none",
  showCloudBuild: s = !1,
  showSeparateCloudBuildButton: o = !1,
  showParallelBuild: a = !1,
  parallelBuildUsesMultitask: c = !0,
  ctaMenuOpen: l,
  onCtaMenuOpenChange: u,
  menuPlacement: h = "bottom-end",
  mainTooltip: p,
  dropdownTooltip: g,
  kbs: f
}) {
  const [v, b] = Fdm(!1),
    [y, w] = Fdm("agent"),
    E = s && o,
    x = s && !E ? y : "agent";
  let A;
  E ? A = kqn.agent : x === "agent" ? A = i : A = kqn.background;
  const M = xTS(r),
    D = M !== void 0 && M !== "" ? M : A,
    L = Uda(() => {
      e(x);
    }, [e, x]),
    O = Uda(() => {
      e("background");
    }, [e]),
    F = l ?? v,
    H = Uda(q => {
      l === void 0 && b(q), u?.(q);
    }, [l, u]),
    B = s && !E || a && t !== void 0,
    G = E && !n ? FSe(MTS, {
      onClick: O
    }) : null,
    j = q => {
      if (!G) return q;
      const z = {
        className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy"
      };
      return $da("div", {
        className: z.className,
        style: z.style,
        children: [G, q]
      });
    };
  return B ? n ? FSe(MMu, {
    tone: "plan",
    disabled: !0,
    dropdownDisabled: !0,
    dropdownTooltip: g,
    dropdownTriggerProps: {
      "aria-label": "Build options"
    },
    kbs: f,
    mainTooltip: p,
    children: D
  }) : j($da(Pi, {
    open: F,
    onOpenChange: H,
    children: [FSe(ATS, {
      dropdownTooltip: g,
      kbs: f,
      label: D,
      mainTooltip: p,
      onClick: L
    }), $da(Pi.Content, {
      "aria-label": "Build options",
      placement: h,
      children: [!E && FSe(Pi.Item, {
        onSelect: () => w("agent"),
        children: kqn.agent
      }), s && !E && FSe(Pi.Item, {
        onSelect: () => w("background"),
        children: kqn.background
      }), a && t && FSe(Pi.Item, {
        onSelect: t,
        tooltip: c ? ETS : ITS,
        children: "Build in Parallel"
      })]
    })]
  })) : j(FSe(RTS, {
    disabled: n,
    kbs: f,
    label: D,
    mainTooltip: p,
    onClick: L
  }));
}
uu(), Ui(), wi(), YG(), ao(), Ks();
import { useEffect as Bdm, useMemo as Udm, useState as $dm } from "./react-runtime/react/esm-index-production.js";
I(), ni(), Hr(), dn(), $i(), I(), AEt(), us(), GUn(), Vn(), nt(), Nc(), Gc(), I(), Ve(), _0(), I(), Ve(), Ve(), Ve(), mi(), I(), mi();
import { useCallback as PTS } from "./react-runtime/react/esm-index-production.js";
import { jsx as Mat, jsxs as Stn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function LTS({
  agent: e,
  isHighlighted: t,
  isDimmed: n,
  onAgentClick: i
}) {
  const r = i !== void 0,
    s = e.name || "New Chat",
    o = PTS(() => {
      i?.(e.id);
    }, [e.id, i]),
    a = !r,
    c = t || e.isGenerating === !0,
    l = {
      0: {
        className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-1qx5ct2 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jyslct glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-dpxx8g glass-h8yej3 glass-19991ni glass-g3p6pi glass-1bt1wk1"
      },
      4: {
        className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-1qx5ct2 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jyslct glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-dpxx8g glass-h8yej3 glass-1ypdohk glass-19991ni glass-g3p6pi glass-1bt1wk1"
      },
      2: {
        className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-1qx5ct2 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jyslct glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-dpxx8g glass-h8yej3 glass-t0e3qv glass-19991ni glass-g3p6pi glass-1bt1wk1"
      },
      6: {
        className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-1qx5ct2 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jyslct glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-dpxx8g glass-h8yej3 glass-t0e3qv glass-19991ni glass-g3p6pi glass-1bt1wk1"
      },
      1: {
        className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-1qx5ct2 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jyslct glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-dpxx8g glass-h8yej3 glass-19991ni glass-g3p6pi glass-1bt1wk1 glass-byyjgo"
      },
      5: {
        className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-1qx5ct2 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jyslct glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-dpxx8g glass-h8yej3 glass-1ypdohk glass-19991ni glass-g3p6pi glass-1bt1wk1 glass-byyjgo"
      },
      3: {
        className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-1qx5ct2 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jyslct glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-dpxx8g glass-h8yej3 glass-t0e3qv glass-19991ni glass-g3p6pi glass-1bt1wk1 glass-byyjgo"
      },
      7: {
        className: "glass-78zum5 glass-6s0dn4 glass-1dbef6d glass-1qx5ct2 glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-jbqb8w glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jyslct glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-dpxx8g glass-h8yej3 glass-t0e3qv glass-19991ni glass-g3p6pi glass-1bt1wk1 glass-byyjgo"
      }
    }[!a << 2 | !!a << 1 | !!n << 0],
    u = {
      0: {
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jbqb8w glass-1pwdyn5 glass-4b2ntj"
      },
      1: {
        className: "glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-jbqb8w glass-1pwdyn5 glass-19aaqeu"
      }
    }[!!c << 0],
    h = {
      className: "glass-fc7y3v"
    },
    p = {
      0: {
        className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-jb2p0i glass-fc7y3v glass-1yxxptd glass-19aaqeu glass-7gh5u8 glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-6ikm8r glass-10wlt62 glass-lyipyv glass-jlip5 glass-kyw5k8"
      },
      1: {
        className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-jb2p0i glass-fc7y3v glass-1yxxptd glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-6ikm8r glass-10wlt62 glass-lyipyv glass-jlip5 glass-kyw5k8 glass-1wd3ewq"
      }
    }[!!t << 0],
    g = {
      0: {
        className: "glass-4b2ntj glass-xs50az glass-t3l3uh glass-g3p6pi glass-1bt1wk1"
      },
      1: {
        className: "glass-t3l3uh glass-g3p6pi glass-1bt1wk1 glass-19aaqeu"
      }
    }[!!t << 0];
  return Stn("button", {
    type: "button",
    className: ri("ui-plan__reference-row", l.className, ri("plan-list-row", "plan-references-section__item", t && "plan-references-section__item--highlighted", n && "plan-references-section__item--dimmed")),
    style: l.style,
    onClick: o,
    disabled: !r,
    "aria-label": r ? `Open agent ${s}` : s,
    children: [Mat("span", {
      className: ri("ui-plan__reference-icon", u.className, ri("plan-list-row__icon", "plan-references-section__icon", e.isGenerating && "plan-references-section__icon--generating")),
      style: u.style,
      children: e.isGenerating ? Mat(ki, {
        name: "spinner",
        modifier: "spin",
        size: "base",
        "aria-hidden": "true"
      }) : Mat("span", {
        className: ri("ui-plan__reference-chat-icon", h.className, ri(rPs("chat"), "plan-references-section__chat-icon")),
        style: h.style,
        "aria-hidden": "true"
      })
    }), Stn("span", {
      className: ri("ui-plan__row-text", p.className, "plan-list-row__text"),
      style: p.style,
      children: [s, e.isAuthor && Stn("span", {
        className: ri("ui-plan__row-meta", g.className, "plan-list-row__meta"),
        style: g.style,
        children: [" \xB7 ", "Author"]
      }), (e.assignedTodoCount ?? 0) > 0 && Stn("span", {
        className: ri("ui-plan__row-meta", g.className, "plan-list-row__meta"),
        style: g.style,
        children: [" \xB7 ", e.assignedTodoCount, " todo", e.assignedTodoCount !== 1 ? "s" : "", " assigned"]
      })]
    })]
  });
}