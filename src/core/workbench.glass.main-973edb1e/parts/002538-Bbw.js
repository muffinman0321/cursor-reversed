function Bbw(t) {
  const e = Obw(t.headers, t.humanBubbles);
  return Fbw(e, t.toolCallIdHistory.map(n => n?.trim()).filter(n => !!n)), e.filter(n => n.attributedToolCallId !== void 0 && t.taskToolCallIds.has(n.attributedToolCallId)).flatMap(n => n.aiBubbleIds);
}
var BKl = L({
  "composerSubagentRunSegments.js"() {
    "use strict";

    E(), ju(), vTi(), hRi();
  }
});
function UKl(t, e) {
  switch (t.kind) {
    case "edit":
      return {
        ...t,
        index: e
      };
    case "delete":
      return {
        ...t,
        index: e
      };
    default:
      return t;
  }
}
async function Ubw(t, e, n) {
  const i = t.composerDataService.getComposerData(e);
  if (!i) return;
  const r = n.map(l => l.bubbleId),
    s = r.filter(l => i.conversationMap[l] === void 0);
  s.length > 0 && (await t.composerDataService.loadBubblesByIds(e, s));
  const o = i.onPlaceholderDisplayed;
  if (!o) return;
  const a = r.filter(l => i.conversationMap[l]?.isPlaceholder === !0);
  for (let l = 0; l < a.length; l += qKl) {
    const c = a.slice(l, l + qKl);
    await Promise.all(c.map(u => o(u)));
  }
}
async function kfv(t) {
  const e = await jKl(t);
  return t.diffScopeService.resolveScope(t.composerDataHandle.composerId, `turn:${t.pairIndex}`, e);
}
async function jKl(t) {
  const {
      vsContext: e,
      composerDataHandle: n,
      aiHeaders: i,
      diffScopeService: r
    } = t,
    s = e.composerDataService;
  await Ubw(e, n, i);
  const o = await $Kl({
    vsContext: e,
    bubbleIds: i.map(a => a.bubbleId),
    readBubbles: async a => {
      const l = new Map();
      for (const c of a) {
        const u = s.getComposerBubbleUntracked(n, c);
        u && l.set(c, u);
      }
      return l;
    },
    subagentDepthBudget: xfv,
    visited: new Set([n.composerId])
  });
  return Tfv(wfv(o), r);
}
function jbw(t, e) {
  const n = e.toolFormerData;
  if (!n || n.tool === void 0) return;
  if (n.tool === St.TASK_V2) {
    const a = Bwk(n),
      l = n.toolCallId?.trim();
    return !a || !l ? void 0 : {
      kind: "task",
      childComposerId: a,
      toolCallId: l
    };
  }
  const i = w_w(n);
  if (!i) return;
  const r = {
      type: "tool-call",
      callId: t,
      toolCallVm: DAs(i, {
        callId: t
      }),
      status: n.status === "loading" ? "generating" : "none",
      error: n.status === "error" || void 0
    },
    [s] = FCa([{
      step: r,
      index: 0
    }]);
  if (!s || s.path && $n0(s.path)) return;
  const o = n.tool === St.EDIT_FILE_V2 ? RKl(n) : void 0;
  return {
    kind: "fileChange",
    descriptor: {
      event: s,
      createdAtMs: NRf(e),
      beforeContentId: o?.beforeContentId,
      afterContentId: o?.afterContentId,
      precomputedDiff: o?.precomputedDiff
    }
  };
}
async function $Kl(t) {
  const {
      vsContext: e,
      bubbleIds: n,
      readBubbles: i,
      subagentDepthBudget: r,
      visited: s
    } = t,
    o = [],
    a = new Map();
  for (let u = 0; u < n.length; u += GKl) {
    const d = n.slice(u, u + GKl),
      h = await i(d);
    for (const p of d) {
      const f = h.get(p),
        g = f ? jbw(p, f) : void 0,
        _ = o.length;
      if (o.push(g?.kind === "fileChange" ? g.descriptor : void 0), g?.kind === "task") {
        const b = a.get(g.childComposerId);
        b ? b.toolCallIds.add(g.toolCallId) : a.set(g.childComposerId, {
          toolCallIds: new Set([g.toolCallId]),
          firstPosition: _
        });
      }
    }
  }
  const l = new Map();
  for (const [u, d] of a) {
    const h = await $bw({
      vsContext: e,
      subagentComposerId: u,
      taskToolCallIds: d.toolCallIds,
      subagentDepthBudget: r,
      visited: s
    });
    h.length > 0 && l.set(d.firstPosition, h);
  }
  const c = [];
  for (let u = 0; u < o.length; u++) {
    const d = o[u];
    d && c.push(d);
    const h = l.get(u);
    h && c.push(...h);
  }
  return c;
}
async function $bw(t) {
  var e = [];
  try {
    const {
      vsContext: r,
      subagentComposerId: s,
      taskToolCallIds: o,
      subagentDepthBudget: a,
      visited: l
    } = t;
    if (a <= 0 || o.size === 0 || l.has(s)) return [];
    l.add(s);
    const c = r.composerDataService,
      u = Efv(e, await c.getSubagentSpanReader(s));
    if (!u) return [];
    const d = u.headers;
    if (d.length === 0) return [];
    const h = d.filter(g => g.type === qr.HUMAN).map(g => g.bubbleId),
      p = await u.peekBubbles(h),
      f = Bbw({
        headers: d,
        humanBubbles: p,
        toolCallIdHistory: u.toolCallIdHistory,
        taskToolCallIds: o
      });
    return f.length === 0 ? [] : await $Kl({
      vsContext: r,
      bubbleIds: f,
      readBubbles: g => u.peekBubbles(g),
      subagentDepthBudget: a - 1,
      visited: l
    });
  } catch (r) {
    var n = r,
      i = !0;
  } finally {
    Ifv(e, n, i);
  }
}
function wfv(t) {
  let e;
  const n = t.map((r, s) => (r.createdAtMs !== void 0 && (e = r.createdAtMs), {
      descriptor: r,
      effectiveTs: e,
      seq: s
    })),
    i = n.find(r => r.effectiveTs !== void 0)?.effectiveTs;
  for (const r of n) {
    if (r.effectiveTs !== void 0) break;
    r.effectiveTs = i;
  }
  return n.sort((r, s) => (r.effectiveTs ?? 0) - (s.effectiveTs ?? 0) || r.seq - s.seq), n.map(r => r.descriptor);
}
function Hbw(t) {
  const e = [];
  for (const c of t) {
    const {
      beforeContentId: u,
      afterContentId: d
    } = c;
    if (u === void 0 || d === void 0) return;
    e.push({
      descriptor: c,
      beforeId: u,
      afterId: d
    });
  }
  const n = new Set(e.map(c => c.beforeId)),
    i = new Set(e.map(c => c.afterId));
  if (n.size !== e.length || i.size !== e.length) return;
  const r = e.filter(c => !i.has(c.beforeId)),
    s = e.filter(c => !n.has(c.afterId));
  if (r.length !== 1 || s.length !== 1) return;
  const o = new Map();
  for (const c of e) {
    if (o.has(c.beforeId)) return;
    o.set(c.beforeId, c);
  }
  const a = new Set();
  let l = r[0];
  for (; !a.has(l.descriptor);) {
    a.add(l.descriptor);
    const c = o.get(l.afterId);
    if (c === void 0) break;
    l = c;
  }
  if (!(a.size !== e.length || l.descriptor !== s[0].descriptor)) return {
    first: r[0].descriptor,
    last: l.descriptor
  };
}
function Cfv(t) {
  return Hbw(t) ?? {
    first: t[0],
    last: t[t.length - 1]
  };
}
async function Tfv(t, e) {
  const n = new Map();
  for (let d = 0; d < t.length; d++) {
    const h = t[d],
      p = h.event,
      f = p.path && p.path.length > 0 ? p.path : `__no_path_${d}`;
    let g = n.get(f);
    g || (g = {
      successful: [],
      failedEvents: []
    }, n.set(f, g)), p.kind === "edit" && !p.isSuccessful ? g.failedEvents.push(p) : g.successful.push(h);
  }
  const i = d => d.event.kind === "edit" ? d.event.beforeContent : d.event.prevContent,
    r = d => d.event.kind === "edit" ? d.event.afterContent : "",
    s = [];
  for (const d of n.values()) {
    const {
      first: h,
      last: p
    } = Cfv(d.successful);
    h?.beforeContentId && s.push(h.beforeContentId), p?.afterContentId && s.push(p.afterContentId);
  }
  const o = s.length > 0 ? await e.getContentsByIds(s) : new Map(),
    a = d => d.beforeContentId ? o.get(d.beforeContentId) : i(d),
    l = d => d.afterContentId ? o.get(d.afterContentId) : r(d),
    c = (d, h) => {
      const p = a(d),
        f = l(h);
      return d.beforeContentId !== void 0 && p === void 0 || h.afterContentId !== void 0 && f === void 0 ? {
        beforeContent: void 0,
        afterContent: void 0
      } : {
        beforeContent: p,
        afterContent: f
      };
    },
    u = [];
  for (const d of n.values()) {
    const {
      successful: h,
      failedEvents: p
    } = d;
    if (h.length === 1) {
      const f = h[0];
      if (f.event.kind === "edit") {
        const {
          beforeContent: g,
          afterContent: _
        } = c(f, f);
        u.push({
          ...f.event,
          beforeContent: g,
          afterContent: _,
          precomputedDiff: f.precomputedDiff
        });
      } else u.push(f.event);
    } else if (h.length > 1) {
      const {
          first: f,
          last: g
        } = Cfv(h),
        _ = f.event.path,
        b = g.event.kind === "delete",
        y = h.some(k => k.event.kind === "delete"),
        S = h.some(k => k.event.kind === "edit");
      if (b) {
        const {
          beforeContent: k
        } = c(f, g);
        S && u.push({
          kind: "edit",
          path: _,
          index: 0,
          isSuccessful: !1
        }), u.push({
          kind: "delete",
          path: _,
          index: 0,
          prevContent: k
        });
      } else if (y) {
        const {
          beforeContent: k,
          afterContent: w
        } = c(f, g);
        u.push({
          kind: "delete",
          path: _,
          index: 0,
          prevContent: k
        }), u.push({
          kind: "edit",
          path: _,
          index: 0,
          beforeContent: k === void 0 || w === void 0 ? void 0 : "",
          afterContent: w,
          isSuccessful: !0
        });
      } else {
        const {
          beforeContent: k,
          afterContent: w
        } = c(f, g);
        u.push({
          kind: "edit",
          path: _,
          index: 0,
          beforeContent: k,
          afterContent: w,
          isSuccessful: !0
        });
      }
    }
    u.push(...p);
  }
  return u.map(UKl);
}
async function Wbw(t) {
  const {
    vsContext: e,
    composerDataHandle: n,
    bubbleIds: i,
    composerId: r,
    scopeTag: s,
    diffScopeService: o
  } = t;
  if (i.length === 0) return {
    edits: 0,
    deletes: 0,
    fileChangeFiles: []
  };
  const a = e.composerDataService.getComposerData(n),
    l = a === void 0 ? [...i] : i.filter(d => a.conversationMap[d] === void 0);
  l.length > 0 && (await e.composerDataService.loadBubblesByIds(n, l));
  const c = await $Kl({
      vsContext: e,
      bubbleIds: i,
      readBubbles: async d => {
        const h = e.composerDataService.getComposerData(n),
          p = new Map();
        if (!h) return p;
        for (const f of d) {
          const g = h.conversationMap[f];
          g && p.set(f, g);
        }
        return p;
      },
      subagentDepthBudget: 0,
      visited: new Set([n.composerId])
    }),
    u = await Tfv(wfv(c), o);
  return o.resolveScopeSummary(r, s, u);
}
function Gbw(t) {
  const e = l => l.toolCallCase === "editToolCall" || l.toolCallCase === "deleteToolCall";
  let n = !1,
    i = !1;
  const r = new Map(),
    s = new Map();
  for (const l of t) {
    if (!e(l)) continue;
    const c = l.path ?? "";
    c.length === 0 ? n = !0 : r.has(c) ? i = !0 : r.set(c, l.bubbleId), s.set(c, l.bubbleId), l.editLinesAdded === void 0 && l.editLinesRemoved === void 0 && (i = !0);
  }
  if (s.size === 0 && !n) return [];
  if (n) return t.filter(e).map(l => l.bubbleId);
  if (!i) return [];
  const o = [],
    a = new Set();
  for (const l of r.keys()) for (const c of [r.get(l), s.get(l)]) a.has(c) || (a.add(c), o.push(c));
  return o;
}
var HKl,
  WKl,
  Efv,
  Ifv,
  xfv,
  GKl,
  qKl,
  zKl = L({
    "composerTurnDiffScope.js"() {
      "use strict";

      E(), Rt(), ju(), Lu(), e7(), vFi(), LAs(), BKl(), hbe(), Bze(), HKl = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), WKl = t => {
        throw TypeError(t);
      }, Efv = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && WKl("Object expected");
          var i, r;
          n && (i = e[HKl("asyncDispose")]), i === void 0 && (i = e[HKl("dispose")], n && (r = i)), typeof i != "function" && WKl("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, Ifv = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      }, xfv = 3, GKl = 50, qKl = 50;
    }
  });
function OAs(t) {
  if (t === void 0 || t.questions.length !== 1) return;
  const e = t.questions[0];
  if (e === void 0 || e.id !== wbd || e.allowMultiple) return;
  const n = e.options ?? [],
    i = new Set(n.map(r => r.id));
  if (!(i.size !== 2 || n.length !== 2 || !i.has(B1r) || !i.has(vNo))) return {
    title: t.title ?? "",
    reason: e.prompt,
    questionId: e.id,
    machineLabel: VJy(t.title)
  };
}
var FAs = L({
  "placementConsent.js"() {
    "use strict";

    E(), _a();
  }
});
import { useMemo as qbw, useRef as BAs, useSyncExternalStore as zbw } from "./react-runtime/react/esm-index-production.js";
function zut(t, e, n, i = Object.is) {
  const r = BAs(t),
    s = BAs(e),
    o = BAs(i);
  r.current = t, s.current = e, o.current = i;
  const a = BAs({
      initialized: !1
    }),
    l = qbw(() => ({
      subscribe: c => r.current(c),
      getSnapshot: () => {
        const c = s.current(),
          u = a.current;
        return u.initialized && o.current(u.value, c) ? u.value : (a.current = {
          initialized: !0,
          value: c
        }, c);
      }
    }), n);
  return zbw(l.subscribe, l.getSnapshot, l.getSnapshot);
}
var UAs = L({
  "useEventSnapshot.react.js"() {
    "use strict";

    E();
  }
});
import { useMemo as Vbw } from "./react-runtime/react/esm-index-production.js";
function Kbw(t) {
  return Vbw(() => t.invokeFunction(e => e.get(oa)), [t]);
}
function jAs(t, e) {
  const n = zut(r => {
      if (e === void 0) return () => {};
      const s = t.agents.onChange(r),
        o = t.onDidChangeCloudSubagentHeaderIdentity(a => {
          a === e && r();
        });
      return () => x1(s, o);
    }, () => e === void 0 ? void 0 : t.getAgentHeader(e), [t, e]),
    i = zut(r => {
      const s = n?.name.onChange(r);
      return () => s?.dispose();
    }, () => n?.name.value.trim(), [n]);
  return {
    header: n,
    name: i
  };
}
function Ybw(t, e) {
  const {
      instantiationService: n
    } = t,
    i = n.invokeFunction(r => ({
      instantiationService: n,
      parentHandle: t.composerDataHandle,
      sourceComposerId: t.isGlass ? t.composerDataHandle.composerId : void 0,
      isGlass: t.isGlass,
      composerDataService: r.get(no),
      composerService: r.get(ep),
      composerViewsService: r.get(Uy),
      editorGroupService: r.get(wa),
      editorService: r.get(mr)
    }));
  return sfv(i, e.agentId, {
    openToSide: e.openToSide
  });
}
var VKl = L({
  "composerAgentLink.react.js"() {
    "use strict";

    E(), Ve(), ul(), Nd(), $o(), g1(), Hl(), C2(), ofv(), UAs();
  }
});
import { createContext as Xbw } from "./react-runtime/react/esm-index-production.js";
var $As,
  KKl = L({
    "composerAgentPreviewCard.react.js"() {
      "use strict";

      E(), $As = Xbw((t, e) => e);
    }
  });
import { useCallback as Qbw, useContext as Zbw, useMemo as Jbw } from "./react-runtime/react/esm-index-production.js";
import { jsx as YKl } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Afv(t) {
  return t.invokeFunction(e => e.get(Pr).checkFeatureGate(QKl, {
    disableExposureLog: !0
  }));
}
function eyw(t) {
  const e = t.composerDataService.getComposerBubble(t.parentHandle, t.bubbleId)?.toolFormerData,
    n = e?.toolCall;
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
          target: e?.tool === St.TASK_V2 && e.additionalData?.targetsParent === !0 ? {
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
          target: Ets(i) ? {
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
function XKl(t, e) {
  const {
      bubbleId: n,
      composerDataHandle: i,
      instantiationService: r
    } = t,
    s = Jbw(() => ({
      composerDataService: r.invokeFunction(o => o.get(no)),
      parentHandle: i,
      bubbleId: n
    }), [r, i, n]);
  return O2(s, e);
}
function tyw(t) {
  return t.parentHandle.data.subagentInfo?.parentComposerId?.trim() || void 0;
}
function nyw(t, e, n) {
  const i = n.kind === "parent",
    {
      header: r
    } = jAs(e, i ? t.composerDataHandle.composerId : void 0),
    s = XKl(t, tyw);
  if (n.kind === "agent") return n.agentId;
  if (n.kind !== "mainBot") return r?.subagentParentId?.trim() || s;
}
function Rfv(t, e, n) {
  const {
      composerDataHandle: i,
      instantiationService: r,
      isGlass: s
    } = t,
    o = Kbw(r),
    a = nyw(t, o, e),
    {
      header: l,
      name: c
    } = jAs(o, a),
    u = Zbw($As),
    d = c || n || "agent",
    h = Gm(l?.projectAppearance),
    p = Gm(l?.projectIcon),
    f = l !== void 0 && jf(l) ? LCe({
      appearance: h,
      generatedIcon: p
    }).icon : void 0,
    g = Qbw(_ => {
      a !== void 0 && Ybw({
        composerDataHandle: i,
        instantiationService: r,
        isGlass: s
      }, {
        agentId: a,
        openToSide: yJt(_)
      }).catch(Sr);
    }, [r, i, s, a]);
  return {
    agentName: l === void 0 ? d : u(l, YKl("span", {
      children: d
    })),
    agentIcon: f,
    onAgentClick: a === void 0 ? void 0 : g
  };
}
function Pfv(t) {
  const {
      toolCase: e,
      loading: n,
      hasError: i
    } = t,
    r = XKl(t, eyw),
    s = e === "createAgentToolCall" ? r?.argsName : r?.target.kind === "mainBot" ? ok : void 0,
    {
      agentName: o,
      agentIcon: a,
      onAgentClick: l
    } = Rfv(t, r?.target ?? Mfv, s);
  return YKl(Avi, {
    agentName: o,
    agentIcon: a,
    error: r?.error ?? (i ? "" : void 0),
    toolCase: e,
    loading: n,
    message: r?.message,
    onAgentClick: l
  });
}
function iyw(t) {
  return AQa(t.composerDataService.getComposerBubble(t.parentHandle, t.bubbleId));
}
function ryw(t) {
  const e = XKl(t, iyw),
    n = e?.title?.replace(/^Message from worker:\s*/, ""),
    {
      agentName: i,
      onAgentClick: r
    } = Rfv(t, {
      kind: "agent",
      agentId: e?.agentId
    }, n);
  return YKl(Avi, {
    agentName: i,
    toolCase: "agentUpdateNotification",
    loading: !1,
    message: e?.message,
    onAgentClick: r
  });
}
var QKl,
  Mfv,
  Dfv = L({
    "ComposerAgentToolTranscriptRow.react.js"() {
      "use strict";

      E(), _a(), lp(), Rt(), Lu(), bi(), YCi(), aut(), ZB(), bs(), p5(), Hl(), hbe(), IAs(), VKl(), KKl(), QKl = "glass_project_agent_tool_rows", Mfv = {
        kind: "agent",
        agentId: void 0
      };
    }
  });
function syw(t) {
  switch (t) {
    case ogn.UP:
      return "up";
    case ogn.DOWN:
      return "down";
    case ogn.LEFT:
      return "left";
    case ogn.RIGHT:
      return "right";
    default:
      return "down";
  }
}
function Nfv(t, e, n) {
  const i = t.action.case;
  if (!i) return "Unknown action";
  switch (i) {
    case "mouseMove":
      {
        const r = t.action.value.coordinate,
          s = e ? "Moved" : n ? "Moving" : "Move";
        return r ? `${s} mouse to (${r.x}, ${r.y})` : `${s} mouse`;
      }
    case "click":
      {
        const {
            coordinate: r,
            button: s,
            count: o
          } = t.action.value,
          a = o === 2 ? "Double-" : o === 3 ? "Triple-" : "",
          l = s === gBt.RIGHT ? "Right-" : s === gBt.MIDDLE ? "Middle-" : "",
          c = e ? `${a}${l}Clicked` : n ? `${a}${l}Clicking` : `${a}${l}Click`;
        return r ? `${c} at (${r.x}, ${r.y})` : c;
      }
    case "drag":
      {
        const {
            path: r
          } = t.action.value,
          s = e ? "Dragged" : n ? "Dragging" : "Drag";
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
          } = t.action.value,
          s = syw(r);
        return `${e ? "Scrolled" : n ? "Scrolling" : "Scroll"} ${s}`;
      }
    case "type":
      {
        const r = t.action.value.text,
          s = r.length > 30 ? r.substring(0, 30) + "..." : r;
        return `${e ? "Typed" : n ? "Typing" : "Type"} "${s}"`;
      }
    case "key":
      return `${e ? "Pressed" : n ? "Pressing" : "Press"} ${t.action.value.key}`;
    case "wait":
      {
        const {
          durationMs: r
        } = t.action.value;
        return `${e ? "Waited" : n ? "Waiting" : "Wait"} ${r}ms`;
      }
    case "screenshot":
      return `${e ? "Captured" : n ? "Capturing" : "Capture"} screenshot`;
    case "cursorPosition":
      return `${e ? "Got" : n ? "Getting" : "Get"} cursor position`;
    case "mouseDown":
      return `${e ? "Pressed" : n ? "Pressing" : "Press"} mouse button down`;
    case "mouseUp":
      return `${e ? "Released" : n ? "Releasing" : "Release"} mouse button`;
    default:
      return "Unknown action";
  }
}
function oyw(t) {
  for (let e = t.length - 1; e >= 0; e--) {
    const n = t[e],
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
function ayw(t, e, n) {
  return t.length === 0 ? n ? "Executing computer action..." : "Computer action" : t.length === 1 ? Nfv(t[0], e, n) : `${e ? "Executed" : n ? "Executing" : "Execute"} ${t.length} actions`;
}
function Lfv(t) {
  if (t === void 0 || t.length === 0) return;
  const e = t.filter(n => n.action.case);
  return e.length > 0 ? [...e] : void 0;
}
function lyw(t) {
  if (!t) return [];
  try {
    return [...mri.fromJsonString(t, {
      ignoreUnknownFields: !0
    }).actions];
  } catch {
    return [];
  }
}
function cyw(t) {
  return Lfv(t.paramsActions) ?? Lfv(t.fallbackActions) ?? lyw(t.rawArgs);
}
var uyw = L({
  "computerUseActionText.js"() {
    "use strict";

    E(), gri();
  }
});
import { useMemo as Ofv } from "./react-runtime/react/esm-index-production.js";
import { jsx as dyw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hyw(t, e, n) {
  const i = t.getComposerBubble(e, n)?.toolFormerData;
  return i?.tool === St.COMPUTER_USE ? i : void 0;
}
function pyw(t) {
  const {
      bubbleId: e,
      composerDataHandle: n,
      composerDataService: i,
      stepLoading: r
    } = t,
    s = hyw(i, n, e),
    o = s?.toolCall?.tool.case === "computerUseToolCall" ? s.toolCall.tool.value : void 0,
    a = cyw({
      paramsActions: s?.params?.actions,
      fallbackActions: o?.args?.actions,
      rawArgs: s?.rawArgs
    }),
    l = s?.result?.result ?? o?.result?.result,
    c = s?.status,
    u = c === "loading" || c !== "completed" && c !== "error" && r,
    d = c === "error" || l?.case === "error",
    h = !u && !d,
    p = l?.case === "success" ? l.value : void 0,
    f = l?.case === "error" ? l.value : void 0,
    g = p ?? f,
    _ = p?.screenshot,
    b = _ === void 0 || _.length === 0 ? void 0 : _.startsWith("data:") ? _ : `data:image/webp;base64,${_}`,
    y = d ? f?.error ?? s?.error?.clientVisibleErrorMessage ?? "Unknown error occurred" : void 0;
  return {
    action: ayw(a, h, u),
    actions: a.map(S => ({
      description: Nfv(S, h, u)
    })),
    cursorPosition: oyw(a),
    durationMs: g?.durationMs,
    error: y,
    loading: u,
    screenshotDataUri: b
  };
}
function myw({
  bubbleId: t,
  composerDataHandle: e,
  instantiationService: n,
  stepLoading: i
}) {
  const r = Ofv(() => n.invokeFunction(a => a.get(no)), [n]),
    s = Ofv(() => ({
      bubbleId: t,
      composerDataHandle: e,
      composerDataService: r,
      stepLoading: i
    }), [t, e, r, i]),
    o = O2(s, pyw);
  return dyw(shp, {
    action: o.action,
    actions: [...o.actions],
    cursorPosition: o.cursorPosition,
    durationMs: o.durationMs,
    error: o.error,
    loading: o.loading,
    screenshotDataUri: o.screenshotDataUri
  });
}
var fyw = L({
  "ComposerComputerUseTranscriptCard.react.js"() {
    "use strict";

    E(), Rt(), Lu(), p5(), Hl(), uyw();
  }
});
function Ffv(t, e, n) {
  if (n) return m1f(t.getComposerBubble(e, w1d(n)));
}
var Bfv = L({
  "cloudConnectAnswer.js"() {
    "use strict";

    E(), _a(), xls();
  }
});
import { useMemo as Ufv } from "./react-runtime/react/esm-index-production.js";
import { jsx as gyw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function vyw(t) {
  if (!(!t?.owner || !t.repo)) return `${t.owner}/${t.repo}`;
}
function _yw(t, e, n) {
  const i = t.getComposerBubble(e, n)?.toolFormerData;
  return i?.tool === St.CONNECT_SCM ? i : void 0;
}
function byw(t) {
  if (t.cloudAnswer !== void 0) return t.cloudAnswer === "connected" ? "connected" : "skipped";
  const e = t.connectOutcome === "failed";
  let n = t.userDecision;
  n === void 0 && !e && t.hasCapability && !t.hasPendingDecision && !t.hasResult && t.status !== "loading" && (n = "rejected");
  const i = n === "accepted",
    r = t.status === "completed" || t.resultSuccess;
  return e ? "failed" : n === "rejected" ? "skipped" : i && t.status === "loading" ? "connecting" : i && r ? "connected" : i ? "canceled" : "pending";
}
function yyw(t) {
  const {
      bubbleId: e,
      composerDataHandle: n,
      composerDataService: i,
      vm: r
    } = t,
    s = _yw(i, n, e),
    o = s?.params?.github,
    a = o ? vyw(o.repository) : r.githubRepo,
    l = o ? o.gheApplication || void 0 : r.gheApplication,
    c = s?.params ? Sti(s.params.provider) : r.providerLabel ?? Sti(void 0),
    u = s?.params ? s.params.instanceHost || void 0 : r.instanceHost,
    d = i.getToolFormer(n),
    h = d !== void 0 && d.pendingDecisions().pendingDecisions[e] !== void 0,
    p = Zqk(s?.result?.message),
    f = byw({
      userDecision: s?.userDecision,
      status: s?.status,
      connectOutcome: s?.additionalData?.connectOutcome,
      hasPendingDecision: h,
      hasResult: s?.result !== void 0,
      hasCapability: d !== void 0,
      resultSuccess: s?.result?.success === !0,
      cloudAnswer: p ? Ffv(i, n, s?.toolCallId) : void 0
    }),
    g = Kus(n.data),
    _ = g && p;
  return {
    state: f,
    githubRepo: a,
    gheApplication: l,
    providerLabel: c,
    instanceHost: u,
    alreadyConnected: s?.additionalData?.alreadyConnected === !0,
    failureReason: s?.additionalData?.failureReason,
    canAct: _ ? f === "pending" || f === "connecting" : !g && d !== void 0,
    useCloudActions: _,
    toolCallId: s?.toolCallId
  };
}
function Syw({
  bubbleId: t,
  composerDataHandle: e,
  instantiationService: n,
  vm: i
}) {
  const {
      composerDataService: r,
      agentRepositoryService: s
    } = Ufv(() => n.invokeFunction(d => ({
      composerDataService: d.get(no),
      agentRepositoryService: d.get(oa)
    })), [n]),
    o = Ufv(() => ({
      bubbleId: t,
      composerDataHandle: e,
      composerDataService: r,
      vm: i
    }), [t, e, r, i]),
    a = O2(o, yyw),
    l = a.canAct ? a.toolCallId : void 0,
    c = l === void 0 ? void 0 : a.useCloudActions ? () => {
      fle(s, e.composerId, d => d.acceptCloudConnectScm?.(l));
    } : () => {
      r.getToolFormer(e)?.acceptToolCall(l);
    },
    u = l === void 0 ? void 0 : a.useCloudActions ? () => {
      fle(s, e.composerId, d => d.skipCloudConnectScm?.(l));
    } : () => {
      r.getToolFormer(e)?.rejectToolCall(l, {
        skipReason: "user"
      });
    };
  return gyw(DIa, {
    alreadyConnected: a.alreadyConnected,
    failureReason: a.failureReason,
    gheApplication: a.gheApplication,
    githubRepo: a.githubRepo,
    instanceHost: a.instanceHost,
    providerLabel: a.providerLabel,
    onConnect: c,
    onSkip: u,
    state: a.state
  });
}
var kyw = L({
  "ComposerConnectScmTranscriptCard.react.js"() {
    "use strict";

    E(), Rt(), _a(), Lu(), OM(), ul(), xls(), p5(), e7(), Bfv(), Hl();
  }
});
import { useCallback as ZKl, useState as jfv } from "./react-runtime/react/esm-index-production.js";
import { jsx as DDe, jsxs as JKl } from "./react-runtime/react/esm-jsx-runtime-production.js";
function wyw(t) {
  switch (t) {
    case "active":
      return "Building...";
    case "none":
    case "complete":
      return;
    default:
      return t;
  }
}
function Cyw({
  disabled: t,
  label: e,
  kbs: n,
  onClick: i,
  mainTooltip: r,
  dropdownTooltip: s
}) {
  return DDe(yki, {
    tone: "plan",
    disabled: t,
    dropdownTooltip: s,
    dropdownTriggerProps: {
      "aria-label": "Build options"
    },
    kbs: n,
    mainTooltip: r,
    onClick: i,
    renderDropdownTrigger: o => DDe(mn.Trigger, {
      children: o
    }),
    children: e
  });
}
function Tyw({
  disabled: t,
  label: e,
  kbs: n,
  onClick: i,
  mainTooltip: r
}) {
  const s = DDe(Fn, {
    tone: "plan",
    disabled: t,
    kbs: n,
    onClick: i,
    variant: "primary",
    children: e
  });
  return r ? DDe(Cs, {
    content: r,
    disabled: t,
    placement: "bottom",
    sameAxisOnly: !0,
    children: s
  }) : s;
}
function Eyw({
  onClick: t
}) {
  return DDe(Fn, {
    onClick: t,
    variant: "secondary",
    children: COn.background
  });
}
function eYl({
  onBuild: t,
  onBuildParallel: e,
  disabled: n = !1,
  label: i = "Build",
  buildStatus: r = "none",
  showCloudBuild: s = !1,
  showSeparateCloudBuildButton: o = !1,
  showParallelBuild: a = !1,
  parallelBuildUsesMultitask: l = !0,
  ctaMenuOpen: c,
  onCtaMenuOpenChange: u,
  menuPlacement: d = "bottom-end",
  mainTooltip: h,
  dropdownTooltip: p,
  kbs: f
}) {
  const [g, _] = jfv(!1),
    [b, y] = jfv("agent"),
    S = s && o,
    k = s && !S ? b : "agent";
  let w;
  S ? w = COn.agent : k === "agent" ? w = i : w = COn.background;
  const T = wyw(r),
    I = T !== void 0 && T !== "" ? T : w,
    A = ZKl(() => {
      t(k);
    }, [t, k]),
    P = ZKl(() => {
      t("background");
    }, [t]),
    M = c ?? g,
    N = ZKl($ => {
      c === void 0 && _($), u?.($);
    }, [c, u]),
    O = s && !S || a && e !== void 0,
    U = S && !n ? DDe(Eyw, {
      onClick: P
    }) : null,
    j = $ => {
      if (!U) return $;
      const H = {
        className: "glass-3nfvp2 glass-6s0dn4 glass-pkkfsy"
      };
      return JKl("div", {
        className: H.className,
        style: H.style,
        children: [U, $]
      });
    };
  return O ? n ? DDe(yki, {
    tone: "plan",
    disabled: !0,
    dropdownDisabled: !0,
    dropdownTooltip: p,
    dropdownTriggerProps: {
      "aria-label": "Build options"
    },
    kbs: f,
    mainTooltip: h,
    children: I
  }) : j(JKl(mn, {
    open: M,
    onOpenChange: N,
    children: [DDe(Cyw, {
      dropdownTooltip: p,
      kbs: f,
      label: I,
      mainTooltip: h,
      onClick: A
    }), JKl(mn.Content, {
      "aria-label": "Build options",
      placement: d,
      children: [!S && DDe(mn.Item, {
        onSelect: () => y("agent"),
        children: COn.agent
      }), s && !S && DDe(mn.Item, {
        onSelect: () => y("background"),
        children: COn.background
      }), a && e && DDe(mn.Item, {
        onSelect: e,
        tooltip: l ? $fv : Hfv,
        children: "Build in Parallel"
      })]
    })]
  })) : j(DDe(Tyw, {
    disabled: n,
    kbs: f,
    label: I,
    mainTooltip: h,
    onClick: A
  }));
}
var COn,
  $fv,
  Hfv,
  tYl = L({
    "plan-build-controls.react.js"() {
      "use strict";

      E(), Rt(), COn = {
        agent: "Build Locally",
        background: "Build in Cloud"
      }, $fv = "Parallelize Build with Multitask Mode.", Hfv = "Execute the plan across parallel subagents.";
    }
  });
import { useCallback as Iyw } from "./react-runtime/react/esm-index-production.js";
import { jsx as TRt, jsxs as TOn } from "./react-runtime/react/esm-jsx-runtime-production.js";