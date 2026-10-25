function k50(t) {
  const {
    source: e,
    rootPromptMessagesJson: n,
    ctx: i
  } = t;
  switch (e.kind) {
    case "local":
      return b50({
        blobStore: new UD(e.storageService, t.composerId),
        ctx: i,
        rootPromptMessagesJson: n
      });
    case "cloud":
      return e.agentClientService.getPromptContextUsage(i, {
        conversationId: e.bcId,
        rootPromptMessagesJson: n,
        selfContained: !0
      });
  }
}
function w50(t) {
  return t.kind === "local" ? {
    kind: "local",
    workspaceRoots: t.workspaceRoots
  } : {
    kind: "remote"
  };
}
function GFl(t) {
  return t !== uu.NO_STORAGE;
}
function K4g(t) {
  return GFl(t.privacyMode) && (!t.isCloudAgent || t.cloudAgentReportEnabled);
}
function C50(t) {
  return `${X4g}-${t}`;
}
function T50(t) {
  const e = t?.trim();
  return e !== void 0 && e.length > 0 ? e : Q4g;
}
function E50(t) {
  const {
      model: e,
      files: n,
      focus: i
    } = t,
    r = t.composerId?.trim(),
    s = n.kind === "local" ? n.workspaceRoots[0]?.name?.trim() : void 0,
    o = xPk(t.items, {
      files: n
    }),
    a = APk(o);
  return {
    categories: e.categories.map(l => ({
      id: l.id,
      label: l.label,
      tokens: l.tokens,
      displayTokens: l.displayTokens ?? String(l.tokens),
      color: l.color
    })),
    contextWindowSize: e.contextWindowSize,
    contextWindowLabel: e.contextWindowLabel ?? String(e.contextWindowSize),
    totalTokensUsed: e.totalTokensUsed,
    totalTokensLabel: e.totalTokensLabel ?? String(e.totalTokensUsed),
    percentFullLabel: e.percentFullLabel ?? "",
    composerChatName: T50(t.composerChatName),
    ...(r !== void 0 && r.length > 0 ? {
      composerId: r
    } : {}),
    ...(o.length > 0 ? {
      items: o
    } : {}),
    ...(a.length > 0 ? {
      conversationTurns: a
    } : {}),
    ...(s !== void 0 && s.length > 0 ? {
      repository: s
    } : {}),
    ...(i !== void 0 ? {
      focus: i
    } : {}),
    ...(t.incompleteReport === !0 ? {
      incompleteReport: !0
    } : {})
  };
}
async function I50(t) {
  if (!GFl(t.privacyMode)) throw new Error(qFl);
  const {
      CONTEXT_USAGE_CANVAS_SOURCE: e
    } = await Promise.resolve().then(() => (S50(), z4g)),
    {
      path: n,
      resource: i
    } = await t.canvasService.ensureManagedCanvasFile(C50(t.composerId), e),
    r = t.model.categories.find(l => l.id === "conversation"),
    s = _Pk({
      nodes: t.promptContext.nodes,
      conversationTokenTotal: r?.tokens ?? 0,
      conversationCharacterTotal: r?.characterCount
    }),
    o = t.focusCategoryId?.trim(),
    a = o !== void 0 && o.length > 0 ? {
      categoryId: o,
      nonce: Date.now()
    } : void 0;
  return await t.canvasService.writeManagedCanvasDataFile(i, {
    [HFl]: E50({
      model: t.model,
      items: s,
      files: t.files,
      composerChatName: t.composerChatName,
      composerId: t.composerId,
      focus: a,
      incompleteReport: t.promptContext.incomplete
    })
  }), n;
}
function x50(t) {
  const e = efh(t);
  return ["The user opened a context-usage canvas from the context tray in this conversation.", `Canvas source: ${t}`, `Canvas data: ${e}`, "It shows a token breakdown of what is currently in the conversation context.", "If they ask about context usage, what is using tokens, or what to remove, read both files and answer from that breakdown.", "You may update the canvas if further exploration would help."].join(`
`);
}
function A50(t) {
  const e = t.data.pendingContextUsageCanvasReminder;
  if (e != null) return t.setData("pendingContextUsageCanvasReminder", null), x50(e.canvasPath);
}
function R50(t) {
  return t.categories.some(e => e.tokens > 0 && !Z4g.has(e.id));
}
function P50(t) {
  if (!mG(t)) return;
  const e = t.createdFromBackgroundAgent?.bcId.trim();
  return e === void 0 || e.length === 0 ? void 0 : e;
}
async function M50(t, e, n) {
  const i = t.composerId?.trim();
  if (i === void 0 || i.length === 0) return t;
  let r;
  try {
    r = (await n.getCloudAgentState({
      bcId: e,
      composerId: i
    })).value.conversationState;
  } catch {
    return t;
  }
  return r === void 0 ? t : {
    composerId: t.composerId,
    name: t.name,
    promptContextUsageTree: t.promptContextUsageTree,
    conversationState: r
  };
}
async function Y4g(t) {
  if (t.model === void 0) return;
  if (!GFl(t.privacyMode)) {
    t.notificationService.error(qFl);
    return;
  }
  const e = t.composer,
    n = e?.composerId?.trim();
  if (n === void 0 || n.length === 0) {
    t.notificationService.error(zFl);
    return;
  }
  const {
    model: i,
    source: r,
    analytics: s
  } = t;
  try {
    const o = Yp(),
      a = Ref(e?.promptContextUsageTree) ?? [],
      l = e?.conversationState?.rootPromptMessagesJson ?? [],
      c = l.length === 0 ? {
        nodes: [],
        incomplete: R50(i)
      } : await k50({
        source: r,
        composerId: n,
        rootPromptMessagesJson: l,
        ctx: o
      }),
      u = await I50({
        composerId: n,
        composerChatName: t.chatName?.trim() || e?.name,
        model: t.model,
        canvasService: t.canvasService,
        privacyMode: t.privacyMode,
        promptContext: {
          nodes: [...c.nodes, ...a],
          incomplete: c.incomplete
        },
        files: w50(r),
        focusCategoryId: t.focusCategoryId
      });
    await t.canvasService.openCanvasPath(u, {
      local: !0
    }), s !== void 0 && s.service.trackEvent("context_usage.canvas_opened", {
      viewMode: s.viewMode,
      totalTokensUsed: i.totalTokensUsed,
      contextWindowSize: i.contextWindowSize,
      composerId: n
    }), r.kind === "local" && t.composerHandle?.setData("pendingContextUsageCanvasReminder", {
      canvasPath: u
    });
  } catch {
    t.notificationService.error(zFl);
  }
}
var X4g,
  qFl,
  Q4g,
  zFl,
  Z4g,
  VFl = L({
    "contextUsageCanvasFileContents.js"() {
      "use strict";

      E(), TP(), Ef(), aI(), S_(), ID(), cG(), y50(), q4g(), X4g = "context-usage", qFl = "Context usage canvas requires data storage.", Q4g = "Untitled Chat", zFl = "Could not open context usage canvas.", Z4g = new Set(["system_prompt", "tools", "uncategorized"]);
    }
  });
function KFl(t) {
  return t === void 0 || !Number.isFinite(t) ? 0 : Math.max(0, Math.round(t));
}
function D50({
  totalTokensUsed: t,
  contextWindowSize: e
}) {
  if (e <= 0) return "0% Full";
  const n = t / e * 100;
  return `${Math.round(n)}% Full`;
}
function pws(t) {
  if (!t) return;
  const e = KFl(t.maxTokens),
    n = t.categories.map(o => {
      const a = KFl(o.estimatedTokens);
      return {
        id: o.id,
        label: o.label,
        tokens: a,
        displayTokens: mat(a),
        color: YFl[o.id],
        ...(o.characterCount !== void 0 ? {
          characterCount: o.characterCount
        } : {})
      };
    }).filter(o => o.tokens > 0),
    i = n.reduce((o, a) => o + a.tokens, 0),
    r = Math.max(KFl(t.totalUsedTokens), i),
    s = Math.max(0, r - i);
  return s > 0 && n.push({
    id: "uncategorized",
    label: "Other",
    tokens: s,
    displayTokens: mat(s),
    color: YFl.uncategorized
  }), {
    categories: n,
    contextWindowLabel: mat(e, !1),
    contextWindowSize: e,
    percentFullLabel: D50({
      totalTokensUsed: r,
      contextWindowSize: e
    }),
    totalTokensLabel: `~${mat(r)}`,
    totalTokensUsed: r
  };
}
var YFl,
  J4g = L({
    "contextUsageTrayModel.js"() {
      "use strict";

      E(), TP(), YFl = {
        system_prompt: "gray",
        tools: "purple",
        rules: "green",
        skills: "yellow",
        mcp: "pink",
        subagents: "blue",
        conversation: "orange",
        summarized_conversation: "red",
        uncategorized: "gray"
      };
    }
  });
import { useCallback as e9g, useRef as uNn, useSyncExternalStore as t9g } from "./react-runtime/react/esm-index-production.js";
function N50(t, e) {
  if (t.length !== e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n] && !CAt(t[n], e[n])) return !1;
  return !0;
}
function L50(t, e) {
  if (t.size !== e.size) return !1;
  for (const n of t) if (!e.has(n)) return !1;
  return !0;
}
function O50(t, e) {
  if (t.size !== e.size) return !1;
  for (const [n, i] of t) {
    if (!e.has(n)) return !1;
    const r = e.get(n);
    if (i !== r && !CAt(i, r)) return !1;
  }
  return !0;
}
function F50(t, e) {
  const n = Object.keys(t),
    i = Object.keys(e);
  if (n.length !== i.length) return !1;
  for (const r of n) {
    if (!Object.hasOwn(e, r)) return !1;
    const s = t[r],
      o = e[r];
    if (s !== o && !CAt(s, o)) return !1;
  }
  return !0;
}
function CAt(t, e) {
  return t === e ? !0 : Array.isArray(t) && Array.isArray(e) ? N50(t, e) : st.isUri(t) && st.isUri(e) ? t.toString() === e.toString() : t instanceof Set && e instanceof Set ? L50(t, e) : t instanceof Map && e instanceof Map ? O50(t, e) : t && e && typeof t == "object" && typeof e == "object" && !Array.isArray(t) && !Array.isArray(e) && Object.getPrototypeOf(t) === Object.prototype && Object.getPrototypeOf(e) === Object.prototype ? F50(t, e) : t === e;
}
function n9g(t, e, n) {
  const i = uNn({
      initialized: !1
    }),
    r = uNn(void 0),
    s = uNn(!0),
    o = uNn(t),
    a = uNn(e);
  o.current = t, a.current = e;
  const l = n ? e : void 0,
    c = () => ws(() => {
      const d = i.current,
        h = r.current;
      if (n && d.initialized && h !== void 0 && h.store === o.current && h.selector === a.current && d.store === o.current && d.selector === a.current && !s.current) return d.value;
      let p;
      try {
        p = a.current(o.current);
      } catch (g) {
        if (jTi(g) && d.initialized) return d.value;
        throw g;
      }
      const f = s.current;
      if (s.current = !1, d.initialized && (!n || d.store === o.current && d.selector === a.current)) {
        if (CAt(d.value, p)) return i.current = {
          initialized: !0,
          value: d.value,
          store: o.current,
          selector: a.current
        }, d.value;
        f && emn("bridge.selector");
      }
      return i.current = {
        initialized: !0,
        value: p,
        store: o.current,
        selector: a.current
      }, p;
    }),
    u = e9g(d => {
      let h = !0;
      const p = Mx(f => (jn(() => {
        const g = n ? t : o.current,
          _ = l ?? a.current;
        let b;
        try {
          b = _(g);
        } catch (y) {
          if (!jTi(y)) throw y;
          h = !1, s.current = !0;
          return;
        }
        if (h) {
          h = !1, n && ws(() => {
            r.current = {
              store: g,
              selector: _
            };
            const y = i.current;
            (!y.initialized || y.store !== g || y.selector !== _ || !CAt(y.value, b)) && (i.current = {
              initialized: !0,
              value: b,
              store: g,
              selector: _
            }), s.current = !1;
          });
          return;
        }
        s.current = !0, ws(() => d());
      }), f));
      return () => {
        p();
        const f = r.current;
        n && f !== void 0 && f.store === t && f.selector === l && (r.current = void 0);
      };
    }, [t, l]);
  return t9g(u, c, c);
}
function zl(t, e) {
  return n9g(t, e, !1);
}
function O2(t, e) {
  return n9g(t, e, !0);
}
function i9g(t, e) {
  e.dispose = Mx(n => {
    let i = !0;
    return jn(() => {
      let r;
      try {
        r = t.selector(t.store, e.key, e.inputs);
      } catch (o) {
        if (!jTi(o)) throw o;
        i = !1;
        return;
      }
      const s = !CAt(e.value, r);
      if (s && (e.value = r, t.version++), i) {
        i = !1;
        return;
      }
      s && (emn("bridge.keyed"), ws(() => t.onStoreChange?.()));
    }), n;
  });
}
function B50(t, e, n, i) {
  let r;
  try {
    r = ws(() => t.selector(t.store, e, n));
  } catch (a) {
    if (!jTi(a) || i === void 0) throw a;
    r = i.value;
  }
  const s = i !== void 0 && CAt(i.value, r) ? i.value : r,
    o = {
      key: e,
      inputs: n,
      value: s,
      dispose: () => {}
    };
  return t.subscribed && i9g(t, o), o;
}
function U50(t, e, n, i) {
  const r = t.store !== e || t.selector !== i;
  t.store = e, t.selector = i, t.inputsByKey = n;
  for (const [s, o] of t.entries) n.has(s) || (o.dispose(), t.entries.delete(s), t.version++);
  for (const [s, o] of n) {
    const a = t.entries.get(s);
    if (a !== void 0 && !r && CAt(a.inputs, o)) continue;
    a?.dispose();
    const l = B50(t, s, o, a);
    t.entries.set(s, l), (a === void 0 || a.value !== l.value) && t.version++;
  }
}
function mws(t, e, n) {
  const i = uNn(null);
  i.current ??= {
    entries: new Map(),
    store: t,
    selector: n,
    inputsByKey: void 0,
    version: 0,
    snapshot: void 0,
    subscribed: !1,
    onStoreChange: void 0
  };
  const r = i.current;
  (r.store !== t || r.selector !== n || r.inputsByKey !== e) && U50(r, t, e, n);
  const s = e9g(a => {
      const l = i.current;
      if (l === null) return () => {};
      l.onStoreChange = a, l.subscribed = !0;
      for (const c of l.entries.values()) i9g(l, c);
      return () => {
        l.subscribed = !1, l.onStoreChange = void 0;
        for (const c of l.entries.values()) c.dispose(), c.dispose = () => {};
      };
    }, []),
    o = () => {
      const a = i.current;
      if (a === null) return new Map();
      if (a.snapshot?.version === a.version) return a.snapshot.result;
      const l = new Map();
      for (const [c, u] of a.entries) l.set(c, u.value);
      return a.snapshot = {
        version: a.version,
        result: l
      }, l;
    };
  return t9g(s, o, o);
}
var p5 = L({
  "use-solid-selector.react.js"() {
    "use strict";

    E(), _i(), Sn(), imn(), pJ();
  }
});
function r9g(t) {
  return new Intl.DateTimeFormat(t, l9g);
}
function fws(t = "always", e) {
  return new Intl.RelativeTimeFormat(e, {
    numeric: t
  });
}
function gws(t) {
  if (t === void 0) return;
  const e = typeof t == "number" ? t : new Date(t).getTime();
  return Number.isFinite(e) ? e : void 0;
}
function s9g(t, e = r9g()) {
  if (!(t === void 0 || !Number.isFinite(t))) return e.format(new Date(t)).replace(/\u202f/g, " ");
}
function j50(t, e) {
  if (t === void 0 || !Number.isFinite(t) || t <= 0) return;
  const n = Math.max(0, e - t);
  return n < vws ? "just now" : n < _ws ? `${Math.floor(n / vws)}m ago` : n < dNn ? `${Math.floor(n / _ws)}h ago` : n < XFl ? `${Math.floor(n / dNn)}d ago` : n < QFl ? `${Math.floor(n / XFl)}w ago` : n < ZFl ? `${Math.floor(n / QFl)}mo ago` : `${Math.floor(n / ZFl)}y ago`;
}
function o9g(t) {
  return new Date(t.getFullYear(), t.getMonth(), t.getDate()).getTime();
}
function $50(t, e) {
  return Math.max(0, Math.round((o9g(e) - o9g(t)) / a9g));
}
function H50(t, e) {
  return Math.max(0, (e.getFullYear() - t.getFullYear()) * 12 + (e.getMonth() - t.getMonth()));
}
function W50(t, e, n = fws(), i = fws("auto")) {
  if (t === void 0 || !Number.isFinite(t)) return;
  const r = new Date(t),
    s = new Date(e),
    o = Math.max(0, e - t),
    a = Math.floor(o / 1e3);
  if (a < 60) return "just now";
  const l = Math.floor(a / 60);
  if (l < 60) return n.format(-l, "minute");
  const c = Math.floor(l / 60);
  if (c < 12) return n.format(-c, "hour");
  const u = $50(r, s);
  if (u === 0) return n.format(-c, "hour");
  if (u === 1) return i.format(-1, "day");
  if (u < 7) return n.format(-u, "day");
  if (u < 14) return i.format(-1, "week");
  if (u < 30) return n.format(-Math.floor(u / 7), "week");
  const d = H50(r, s);
  return d === 1 ? i.format(-1, "month") : d < 12 ? n.format(-Math.max(1, d), "month") : n.format(-Math.max(1, Math.floor(d / 12)), "year");
}
var vws,
  _ws,
  dNn,
  XFl,
  QFl,
  ZFl,
  a9g,
  l9g,
  JFl = L({
    "timestampFormatting.js"() {
      "use strict";

      E(), vws = 60 * 1e3, _ws = 60 * vws, dNn = 24 * _ws, XFl = 7 * dNn, QFl = 30 * dNn, ZFl = 365 * dNn, a9g = 1440 * 60 * 1e3, l9g = {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: !0
      };
    }
  });
function G50(t, e) {
  const n = new Date(t),
    i = new Date(e),
    r = n.getFullYear() === i.getFullYear();
  return r && n.getMonth() === i.getMonth() && n.getDate() === i.getDate() ? e4l : {
    ...u9g,
    ...(r ? {} : {
      year: "numeric"
    }),
    ...e4l
  };
}
function c9g(t, e = Date.now()) {
  const n = t === void 0 ? void 0 : s9g(t, new Intl.DateTimeFormat(void 0, G50(t, e)));
  return n === void 0 ? D("glass.realtimeVoice.callTabLabelUnknown", "Voice call") : D("glass.realtimeVoice.callTabLabel", "Voice call \xB7 {0}", n);
}
var e4l,
  u9g,
  d9g = L({
    "voiceCallTranscriptLabel.js"() {
      "use strict";

      E(), JFl(), Lt(), e4l = {
        hour: "numeric",
        minute: "2-digit"
      }, u9g = {
        month: "short",
        day: "numeric"
      };
    }
  });
function q50(t, e) {
  const n = t.get(_n).createInstance(nDe, e);
  return t.get(mr).openEditor(n, {
    pinned: !0
  });
}
var t4l,
  nDe,
  h9g,
  p9g = L({
    "voiceCallTranscriptEditorInput.js"() {
      "use strict";

      E(), Rr(), Sn(), kt(), BO(), $o(), bs(), WG(), d9g(), t4l = "workbench.editor.voiceCallTranscript", nDe = class extends MA {
        constructor(t, e) {
          super(), this.call = t, this.voiceService = e, this._register(e.onDidChangeCalls(n => {
            n === t.agentId && this._onDidChangeLabel.fire();
          }));
        }
        get typeId() {
          return nDe.ID;
        }
        get resource() {
          return st.from({
            scheme: "cursor-voice-call",
            path: `/${this.call.agentId}/${this.call.callId}`
          });
        }
        matches(t) {
          return t instanceof nDe && Xc(t.resource, this.resource);
        }
        getName() {
          return c9g(this.voiceService.getCall(this.call)?.startedAtMs);
        }
      }, nDe.ID = "workbench.editor.voiceCallTranscript.input", nDe = Ae([F(1, HG)], nDe), h9g = class {
        canSerialize(t) {
          return t instanceof nDe;
        }
        serialize(t) {
          return t instanceof nDe ? JSON.stringify(t.call) : void 0;
        }
        deserialize(t, e) {
          const n = t.invokeFunction(r => r.get(Pr).checkFeatureGate(eDe, {
              disableExposureLog: !0
            })),
            i = JSON.parse(e);
          if (!(!n || typeof i.agentId != "string" || typeof i.callId != "string")) return t.createInstance(nDe, {
            agentId: i.agentId,
            callId: i.callId
          });
        }
      };
    }
  });
import { useCallback as z50 } from "./react-runtime/react/esm-index-production.js";
function m9g(t) {
  const e = Qe(_n);
  return z50(n => {
    e.invokeFunction(i => q50(i, {
      agentId: t,
      callId: n
    }));
  }, [t, e]);
}
var f9g = L({
  "use-open-voice-call-transcript.react.js"() {
    "use strict";

    E(), kt(), Nc(), p9g();
  }
});
import { jsx as n4l } from "./react-runtime/react/esm-jsx-runtime-production.js";
function g9g(t) {
  const e = KFg();
  return e === void 0 ? null : n4l(V50, {
    callee: e,
    ...t
  });
}
function V50({
  callee: t,
  onReturn: e,
  useAgentName: n
}) {
  const i = Qe(HG),
    r = O60(i),
    s = n(t.agentId) ?? t.agentName;
  return n4l(uk.HeaderTray, {
    trigger: null,
    visible: !0,
    children: n4l(BUp, {
      agentName: s,
      connectedAtMs: t.connectedAtMs,
      muted: r,
      onMutedChange: o => i.setMuted(o),
      onReturn: () => e(t.agentId)
    })
  });
}
var v9g = L({
  "realtime-voice-return-row.react.js"() {
    "use strict";

    E(), Rt(), Nc(), WG(), oBe();
  }
});
import { useCallback as K50, useEffect as Y50, useRef as X50, useState as Q50 } from "./react-runtime/react/esm-index-production.js";
function _9g(t) {
  const e = t?.getState().status;
  return e !== void 0 && e !== "idle";
}
function i4l(t) {
  _9g(t) && t?.stop();
}
function b9g(t) {
  const e = jh(QQr),
    [n, i] = Q50(null),
    r = K50(() => _9g(e), [e]),
    s = Lp(e?.onStateChanged, r),
    o = X50("none");
  Y50(() => {
    const c = e?.onStateChanged(u => {
      u.status === "loading" ? o.current = o.current === "requested" ? "sounding" : "none" : u.status === "idle" && o.current === "sounding" && (o.current = "none");
    });
    return () => {
      c?.dispose(), o.current !== "none" && i4l(e);
    };
  }, [e]);
  const a = s ? n : null,
    l = c => {
      o.current = "requested", i(c), e?.playVoicePreview({
        voiceId: c,
        speed: t
      });
    };
  return {
    sounding: s,
    soundingVoiceId: a,
    play: l,
    toggle: c => {
      if (a === c) {
        i4l(e);
        return;
      }
      l(c);
    },
    stop: () => i4l(e)
  };
}
var y9g = L({
  "use-voice-preview.react.js"() {
    "use strict";

    E(), vme(), Ss(), Nc();
  }
});
import { jsx as Z50 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function J50({
  onChange: t,
  settings: e
}) {
  const n = b9g(e.speed);
  return Z50(HVr.Settings, {
    languages: s5l,
    onChange: t,
    preview: n,
    settings: e,
    speeds: w0s,
    voices: k0s
  });
}
var eF0 = L({
  "realtime-voice-settings.react.js"() {
    "use strict";

    E(), rBe(), Rt(), y9g();
  }
});
import { useCallback as tF0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as bws } from "./react-runtime/react/esm-jsx-runtime-production.js";
function S9g({
  appearance: t,
  inHeaderTray: e = !1,
  useOpenTranscript: n
}) {
  const {
    service: i,
    state: r
  } = D60();
  return i === void 0 ? null : bws(UUp, {
    inHeaderTray: e,
    onDismissFailure: () => i.dismissFailure(),
    state: r,
    children: s => bws(nF0, {
      appearance: t,
      service: i,
      state: s,
      useOpenTranscript: n
    })
  });
}
function nF0({
  appearance: t,
  service: e,
  state: n,
  useOpenTranscript: i
}) {
  const r = i(n.agent.agentId),
    s = N60(e),
    o = n.phase === "live",
    a = tF0(() => o ? e.getLineAudio() : void 0, [o, e]),
    l = Lp(e.onDidChangeState, a);
  return bws(HVr, {
    appearance: t,
    audio: l,
    call: n,
    onHangUp: () => e.hangUp(),
    onMutedChange: c => e.setMuted(c),
    onOpenTranscript: r && (() => {
      e.uiOpened("transcript"), r(n.callId);
    }),
    onTrayChange: c => e.setTrayState(c),
    settings: bws(J50, {
      onChange: c => e.setVoiceSettings(c),
      settings: n.settings
    }),
    tray: s
  });
}
var k9g = L({
  "realtime-voice-tray.react.js"() {
    "use strict";

    E(), Rt(), vme(), eF0(), oBe();
  }
});
import { useCallback as iF0 } from "./react-runtime/react/esm-index-production.js";
function w9g() {
  const t = Qe(M$),
    e = iF0(() => she(t.getColorTheme().type) ? "dark" : "light", [t]);
  return Lp(t.onDidColorThemeChange, e);
}
var C9g = L({
  "use-workbench-appearance.react.js"() {
    "use strict";

    E(), vme(), SE(), DF(), Nc();
  }
});
import { jsx as yws } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rF0({
  agentId: t
}) {
  return _l(eDe) ? yws(sF0, {
    agentId: t
  }) : null;
}
function sF0({
  agentId: t
}) {
  const e = w9g(),
    n = VFg(t),
    i = Qe(ep);
  return yws("div", {
    className: "composer-realtime-voice-tray-slot",
    children: n ? yws(S9g, {
      appearance: e,
      useOpenTranscript: m9g
    }) : yws(g9g, {
      onReturn: r => void i.openComposer(r),
      useAgentName: oF0
    })
  });
}
function oF0(t) {
  const e = Qe(no);
  return zl(e, n => n.getComposerDataIfLoadedReactive(t)?.name);
}
var aF0 = L({
    "composer-realtime-voice-tray.react.js"() {
      "use strict";

      E(), p5(), pN(), Nc(), g1(), Hl(), f9g(), v9g(), k9g(), WG(), oBe(), C9g();
    }
  }),
  lF0 = L({
    "ContextUsageTray.css"() {}
  });
import { useState as T9g } from "./react-runtime/react/esm-index-production.js";
import { jsx as _me, jsxs as eut } from "./react-runtime/react/esm-jsx-runtime-production.js";
function cF0(t) {
  return s4l[t % s4l.length];
}
function E9g(t, e) {
  return t.color ?? cF0(e);
}
function r4l(t) {
  return Math.abs(t) >= 1e3 ? `${(t / 1e3).toFixed(1).replace(/\.0$/, "")}K` : `${t}`;
}
function uF0({
  category: t,
  color: e,
  onHoverChange: n
}) {
  const i = Math.max(0, t.tokens);
  return _me("span", {
    "aria-hidden": "true",
    className: "composer-context-usage-tray__bar-segment",
    "data-color": e,
    "data-empty": i === 0 || void 0,
    onMouseEnter: () => n(t.id),
    onMouseLeave: () => n(void 0),
    style: {
      flexGrow: i
    }
  });
}
function dF0({
  category: t,
  color: e,
  highlighted: n,
  onHoverChange: i,
  onSelect: r
}) {
  return eut("li", {
    className: "composer-context-usage-tray__category",
    "data-clickable": r ? !0 : void 0,
    "data-color": e,
    "data-highlighted": n || void 0,
    onMouseEnter: () => i(t.id),
    onMouseLeave: () => i(void 0),
    ...(r ? {
      role: "button",
      tabIndex: 0,
      onClick: r
    } : {}),
    children: [_me("span", {
      "aria-hidden": "true",
      className: "composer-context-usage-tray__category-swatch"
    }), _me(Jt, {
      as: "div",
      className: "composer-context-usage-tray__category-label",
      color: "primary",
      size: "sm",
      truncate: !0,
      children: t.label
    }), _me(Jt, {
      as: "div",
      className: "composer-context-usage-tray__category-value",
      color: "secondary",
      size: "sm",
      children: t.displayTokens ?? r4l(t.tokens)
    })]
  });
}
function I9g({
  categories: t,
  contextWindowSize: e,
  onCategorySelect: n,
  onDismiss: i,
  onSeeMore: r,
  percentFullLabel: s,
  totalTokensLabel: o,
  totalTokensUsed: a,
  contextWindowLabel: l,
  placement: c,
  visible: u
}) {
  const [d, h] = T9g(void 0),
    [p, f] = T9g(!1),
    g = async I => {
      if (!(I === void 0 || p)) {
        f(!0);
        try {
          await I();
        } finally {
          f(!1);
        }
      }
    },
    _ = Math.max(0, e),
    b = Math.max(0, a),
    y = _ > 0 ? Math.round(b / _ * 100) : 0,
    S = s ?? `${y}% Full`,
    k = o ?? r4l(b),
    w = l ?? r4l(_),
    T = Math.max(0, _ - b);
  return eut(gi.Root, {
    "aria-label": "Context usage preview",
    className: "composer-context-usage-tray",
    maxHeight: 280,
    placement: c,
    visible: u,
    children: [eut(gi.Header, {
      children: [_me(gi.HeaderContent, {
        children: _me(gi.HeaderTitle, {
          tone: "muted",
          children: "Context Usage"
        })
      }), r || i ? eut(gi.HeaderTrailing, {
        children: [r ? _me(Fn, {
          className: "composer-context-usage-tray__see-details-button",
          disabled: p,
          onClick: () => void g(r),
          size: "sm",
          variant: "text",
          children: "View Report"
        }) : null, i ? _me(gi.HeaderActionButton, {
          "aria-label": "Minimize",
          icon: "minus",
          onClick: i
        }) : null]
      }) : null]
    }), _me(gi.Body, {
      children: eut("div", {
        className: "composer-context-usage-tray__content",
        children: [eut("div", {
          className: "composer-context-usage-tray__summary",
          children: [eut("div", {
            className: "composer-context-usage-tray__metadata",
            children: [_me(Jt, {
              as: "div",
              color: "secondary",
              size: "sm",
              children: S
            }), eut(Jt, {
              as: "div",
              className: "composer-context-usage-tray__token-count",
              color: "secondary",
              size: "sm",
              children: [k, " / ", w, " Tokens"]
            })]
          }), _me("div", {
            "aria-label": `Context usage by category: ${k} of ${w} tokens used`,
            className: "composer-context-usage-tray__bar",
            role: "img",
            children: eut("div", {
              className: "composer-context-usage-tray__bar-segments",
              children: [t.map((I, A) => {
                const P = E9g(I, A);
                return _me(uF0, {
                  category: I,
                  color: P,
                  onHoverChange: h
                }, I.id);
              }), _me("span", {
                "aria-hidden": "true",
                className: "composer-context-usage-tray__bar-remainder",
                style: {
                  flexGrow: T
                }
              })]
            })
          })]
        }), _me("ul", {
          className: "composer-context-usage-tray__categories",
          children: t.map((I, A) => {
            const P = E9g(I, A);
            return _me(dF0, {
              category: I,
              color: P,
              highlighted: d === I.id,
              onHoverChange: h,
              onSelect: n !== void 0 && !p ? () => g(() => n(I.id)) : void 0
            }, I.id);
          })
        })]
      })
    })]
  });
}