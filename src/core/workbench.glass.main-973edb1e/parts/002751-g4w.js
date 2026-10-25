function g4w(t) {
  const e = p4w(42),
    {
      isRunEverythingMode: n,
      isAutoRunDisabledByAdmin: i,
      trackSettingChange: r
    } = t,
    s = Qe(ia),
    o = Qe(FM),
    a = t6(s, y4w),
    l = t6(s, b4w),
    c = t6(s, _4w),
    u = t6(s, v4w),
    [d, h] = VDv(0),
    [p, f] = VDv(),
    g = p?.attempt === d ? p.enabled : p?.enabled ?? a;
  let _;
  e[0] !== a ? (_ = () => a, e[0] = a, e[1] = _) : _ = e[1];
  const b = su(_);
  let y, S;
  e[2] !== o || e[3] !== b || e[4] !== d ? (y = () => {
    const $ = d;
    let H = !1;
    return (async () => {
      try {
        const W = await o.getShouldWebSearchBeEnabled();
        H || f(z => z !== void 0 && z.attempt > $ ? z : {
          attempt: $,
          enabled: W
        });
      } catch {
        if (!H) {
          const W = b();
          f(z => z !== void 0 && z.attempt > $ ? z : {
            attempt: $,
            enabled: W
          });
        }
      }
    })(), () => {
      H = !0;
    };
  }, S = [o, b, d], e[2] = o, e[3] = b, e[4] = d, e[5] = y, e[6] = S) : (y = e[5], S = e[6]), m4w(y, S);
  const k = n || i;
  let w;
  e[7] !== s || e[8] !== r ? (w = $ => {
    s.setApplicationUserPersistentStorage("composerState", "isWebSearchToolEnabled3", $), r("web_search_tool_enabled", "context", $), h(H => {
      const W = H + 1;
      return f({
        attempt: W,
        enabled: $
      }), W;
    });
  }, e[7] = s, e[8] = r, e[9] = w) : w = e[9];
  let T;
  e[10] !== g || e[11] !== w ? (T = JKe(Ys.Entry, {
    description: "Allow Agent to search the web for relevant information",
    label: "Web Search Tool",
    children: JKe(GA, {
      checked: g,
      onCheckedChange: w
    })
  }), e[10] = g, e[11] = w, e[12] = T) : T = e[12];
  let I;
  e[13] !== k || e[14] !== l || e[15] !== g || e[16] !== i || e[17] !== n || e[18] !== s || e[19] !== r ? (I = g ? JKe(Ys.Entry, {
    description: i ? "Disabled by your team admin." : n ? "Enabled by Run Everything Auto-Run Mode: Agent bypasses approval prompts for tools including Web Search." : "Skip approval dialog; Agent may run web searches automatically",
    label: "Auto-Accept Web Search",
    children: JKe(GA, {
      checked: i ? !1 : n ? !0 : l,
      disabled: k,
      disabledReason: i ? "Disabled by your team admin." : "Enabled by Run Everything Auto-Run Mode.",
      onCheckedChange: $ => {
        k || (s.setApplicationUserPersistentStorage("composerState", "autoAcceptWebSearchTool", $), r("auto_accept_web_search", "context", $));
      }
    })
  }) : null, e[13] = k, e[14] = l, e[15] = g, e[16] = i, e[17] = n, e[18] = s, e[19] = r, e[20] = I) : I = e[20];
  let A;
  e[21] !== s || e[22] !== r ? (A = $ => {
    s.setApplicationUserPersistentStorage("composerState", "isWebFetchToolEnabled", $), r("web_fetch_tool_enabled", "context", $);
  }, e[21] = s, e[22] = r, e[23] = A) : A = e[23];
  let P;
  e[24] !== A || e[25] !== c ? (P = JKe(Ys.Entry, {
    description: "Allow Agent to fetch content from URLs",
    label: "Web Fetch Tool",
    children: JKe(GA, {
      checked: c,
      onCheckedChange: A
    })
  }), e[24] = A, e[25] = c, e[26] = P) : P = e[26];
  let M;
  e[27] === Symbol.for("react.memo_cache_sentinel") ? (M = ["mcp", "authentication", "auth", "oauth", "timeout", "wait"], e[27] = M) : M = e[27];
  let N;
  e[28] !== s || e[29] !== r ? (N = $ => {
    s.setApplicationUserPersistentStorage("composerState", H => ({
      ...H,
      mcpAuthBlocking: $
    })), r("mcp_auth_blocking", "context", $);
  }, e[28] = s, e[29] = r, e[30] = N) : N = e[30];
  let O;
  e[31] !== u || e[32] !== N ? (O = JKe(Ys.Entry, {
    description: "Wait indefinitely to authenticate when prompted. When off, skip authentication prompts after 30 seconds.",
    id: t_l,
    label: "Wait for MCP Authentication",
    searchAliases: M,
    children: JKe(GA, {
      checked: u,
      onCheckedChange: N
    })
  }), e[31] = u, e[32] = N, e[33] = O) : O = e[33];
  let U;
  e[34] !== r ? (U = JKe(c4w, {
    trackSettingChange: r
  }), e[34] = r, e[35] = U) : U = e[35];
  let j;
  return e[36] !== O || e[37] !== U || e[38] !== T || e[39] !== I || e[40] !== P ? (j = JKe(Cg, {
    title: "Context and Tools",
    children: f4w(Ys.Root, {
      accessibleLabel: "Context and Tools",
      children: [T, I, P, O, U]
    })
  }), e[36] = O, e[37] = U, e[38] = T, e[39] = I, e[40] = P, e[41] = j) : j = e[41], j;
}
function v4w(t) {
  return t.composerState.mcpAuthBlocking ?? !0;
}
function _4w(t) {
  return t.composerState.isWebFetchToolEnabled ?? !0;
}
function b4w(t) {
  return t.composerState.autoAcceptWebSearchTool ?? !1;
}
function y4w(t) {
  return t.composerState.isWebSearchToolEnabled3 ?? !0;
}
var S4w = L({
  "agents-context-tools-section.react.js"() {
    "use strict";

    E(), Rt(), Ja(), UO(), t7(), d4w(), ZKe(), jDe(), Nc(), a9i();
  }
});
import { jsx as KDv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function YDv({
  placement: t,
  settingsWorkspace: e
}) {
  const n = Qe(ia),
    i = ji(e, $r),
    r = hic(e),
    s = zl(n, l => l.applicationUserPersistentStorage.voiceModeSubmitKeywords ?? ["submit"]),
    {
      label: o,
      description: a
    } = QDv[t];
  return KDv(Ys.Entry, {
    align: "top",
    description: a,
    label: o,
    searchAliases: ["voice submit keywords"],
    trailingStyle: XDv.fullWidthTrailing,
    children: KDv(m9i, {
      elementName: "keyword",
      elements: s,
      onChange: l => {
        const c = xZl(l);
        c.length < l.length && i.warn("Voice mode submit keywords must be single words without spaces or punctuation; duplicates, spaces, and empty entries are removed automatically"), n.setApplicationUserPersistentStorage("voiceModeSubmitKeywords", c), r("voice_mode_submit_keywords", "voice_mode", `count:${c.length}`);
      },
      placeholder: "e.g., send, submit, cursor"
    })
  });
}
var XDv,
  QDv,
  ZDv = L({
    "voiceSubmitKeywordsEntry.react.js"() {
      "use strict";

      E(), Rt(), Gs(), Ja(), Nc(), S0v(), p5(), TDv(), pic(), XDv = {
        fullWidthTrailing: {
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1l7klhg",
          kjj79g: "glass-1nhvcw1",
          kzqmXN: "glass-h8yej3",
          ks0D6T: "glass-1x1rfll",
          $$css: !0
        }
      }, QDv = {
        agents: {
          label: "Voice Submit Keywords",
          description: "Custom words that submit a voice prompt. Spaces and punctuation are ignored."
        },
        voice: {
          label: "Submit Keywords",
          description: "Words that send your prompt while you dictate. Voice chats ignore them."
        }
      };
    }
  });
import { c as Tic } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as JDv } from "./react-runtime/react/esm-index-production.js";
function k4w(t) {
  const e = n3v.find(n => t[n.key]?.override !== void 0);
  if (e) return e.target;
  if (t.default?.override !== void 0) return t.userRemote?.value !== void 0 || t.userRemote?.override !== void 0 ? 4 : 3;
}
function VX(t, e, n) {
  const i = e3v();
  return mDs(i, t, e, n);
}
function w4w(t) {
  const e = Tic(3),
    n = e3v();
  let i;
  e[0] !== t || e[1] !== n ? (i = () => n.inspect(t).policyValue, e[0] = t, e[1] = n, e[2] = i) : i = e[2];
  const r = i,
    s = t3v(n, t);
  return JDv(s, r);
}
function e3v() {
  return Qe(fi);
}
function Eic(t, e, n, i) {
  const r = ji(t, fi);
  return mDs(r, e, n, i);
}
function mDs(t, e, n, i) {
  const r = Tic(12);
  let s;
  r[0] !== e || r[1] !== t || r[2] !== n || r[3] !== i ? (s = () => (i ? t.getValue(e, i) : t.getValue(e)) ?? n, r[0] = e, r[1] = t, r[2] = n, r[3] = i, r[4] = s) : s = r[4];
  const o = s,
    a = t3v(t, e),
    l = JDv(a, o);
  let c;
  r[5] !== e || r[6] !== t || r[7] !== i ? (c = h => {
    if (i?.overrideIdentifier) {
      const p = t.inspect(e, i),
        f = k4w(p);
      if (f !== void 0) {
        t.updateValue(e, h, i, f);
        return;
      }
    }
    t.updateValue(e, h, {
      resource: i?.resource
    });
  }, r[5] = e, r[6] = t, r[7] = i, r[8] = c) : c = r[8];
  const u = c;
  let d;
  return r[9] !== u || r[10] !== l ? (d = [l, u], r[9] = u, r[10] = l, r[11] = d) : d = r[11], d;
}
function t3v(t, e) {
  const n = Tic(3);
  let i;
  return n[0] !== e || n[1] !== t ? (i = r => {
    const s = t.onDidChangeConfiguration(o => {
      o.affectsConfiguration(e) && r();
    });
    return () => s.dispose();
  }, n[0] = e, n[1] = t, n[2] = i) : i = n[2], i;
}
var n3v,
  $De = L({
    "use-config-value-read-write.react.js"() {
      "use strict";

      E(), ur(), Nc(), n3v = [{
        key: "workspaceFolder",
        target: 6
      }, {
        key: "workspace",
        target: 5
      }, {
        key: "userRemote",
        target: 4
      }, {
        key: "userLocal",
        target: 3
      }, {
        key: "application",
        target: 1
      }];
    }
  });
function s2t(t, e) {
  const n = Qe(yi);
  return qO(n, t, e);
}
var Iic = L({
  "use-root-application-property.react.js"() {
    "use strict";

    E(), VJ(), er(), Nc();
  }
});
import { c as C4w } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as v7, Fragment as T4w, jsxs as i3v } from "./react-runtime/react/esm-jsx-runtime-production.js";
function E4w(t) {
  const e = C4w(63),
    {
      isGlass: n,
      trackSettingChange: i,
      settingsWorkspace: r,
      defaultEnvironmentEntry: s
    } = t,
    o = Qe(ia),
    a = Qe(yi),
    l = Qe(RV),
    c = _l(eDe),
    u = zl(l, A4w),
    [d, h] = VX(N0r, 1),
    [p, f] = VX(dW, "queue"),
    [g, _] = VX(xAe, "interrupt"),
    [b, y] = VX(Pni, see.defaultValue),
    [S, k] = VX(xfn, "auto"),
    w = _l("agent_context_injection"),
    T = p === "send" ? "queue" : p,
    I = g === "steer" ? "steer" : "interrupt",
    A = s2t("chatSubmitOnCmdEnter") ?? !1,
    P = s2t("composerAutocompleteHeuristicsEnabled") ?? !1,
    M = s2t("modelNudgesEnabled") ?? !0,
    N = t6(o, x4w);
  let O;
  e[0] !== d || e[1] !== n || e[2] !== h || e[3] !== i ? (O = n ? null : v7(Ys.Entry, {
    description: "Adjust the conversation text size",
    label: "Text Size",
    children: v7(F1, {
      onValueChange: ce => {
        if (ce === null) return;
        const ae = Number.parseFloat(ce);
        Number.isNaN(ae) || (h(ae), i("chat_text_size", "agents", ae));
      },
      options: j0r.map(I4w),
      placement: "bottom-end",
      value: `${d}`
    })
  }), e[0] = d, e[1] = n, e[2] = h, e[3] = i, e[4] = O) : O = e[4];
  const U = A === !0;
  let j;
  e[5] !== a || e[6] !== i ? (j = ce => {
    gg(a, "chatSubmitOnCmdEnter", ce), i("chat_submit_on_cmd_enter", "agents", ce);
  }, e[5] = a, e[6] = i, e[7] = j) : j = e[7];
  let $;
  e[8] !== U || e[9] !== j ? ($ = v7(Ys.Entry, {
    description: `${vr ? "\u2318Enter" : "Ctrl+Enter"} submits chat, Enter inserts a newline, and primary actions move to ${vr ? "\u2325\u2318Enter" : "Ctrl+Alt+Enter"}`,
    label: `Submit with ${vr ? "\u2318 + " : "Ctrl + "}Enter`,
    children: v7(GA, {
      checked: U,
      onCheckedChange: j
    })
  }), e[8] = U, e[9] = j, e[10] = $) : $ = e[10];
  let H;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (H = ["model default", "last used model", "model nudges", "model suggestions", "model auto switching"], e[11] = H) : H = e[11];
  let W;
  e[12] !== a || e[13] !== i ? (W = ce => {
    if (ce === null) return;
    const ae = ce === "cursor-default";
    gg(a, "modelNudgesEnabled", ae), i("model_recommendations_enabled", "agents", ae);
  }, e[12] = a, e[13] = i, e[14] = W) : W = e[14];
  let z;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (z = [{
    value: "cursor-default",
    label: "Cursor Default"
  }, {
    value: "last-model-used",
    label: "Last Used"
  }], e[15] = z) : z = e[15];
  const K = M ? "cursor-default" : "last-model-used";
  let G;
  e[16] !== W || e[17] !== K ? (G = v7(Ys.Entry, {
    description: "What model new agents use by default",
    label: "Default Model",
    searchAliases: H,
    children: v7(F1, {
      onValueChange: W,
      options: z,
      placement: "bottom-end",
      value: K
    })
  }), e[16] = W, e[17] = K, e[18] = G) : G = e[18];
  let Y;
  e[19] !== I || e[20] !== T || e[21] !== p || e[22] !== _ || e[23] !== f || e[24] !== w || e[25] !== a || e[26] !== i ? (Y = w ? i3v(T4w, {
    children: [v7(Ys.Entry, {
      description: "Choose the default behavior of messages sent while Agent is working",
      id: tYt,
      label: "New Messages",
      searchAliases: ["steer", "steering", "interrupt", "send now", "queue messages"],
      children: v7(F1, {
        "aria-label": "New Messages",
        contentWidth: 280,
        onValueChange: ce => {
          ce !== null && (f(ce), gg(a, "steerQueuedMessagesNuxDismissed", !0), gg(a, "firstSteerNoticeShown", !0), i("queue_messages_behavior", "agents", ce));
        },
        options: r3v,
        placement: "bottom-end",
        renderTrigger: (ce, ae) => v7(gne, {
          ...ce,
          open: ae.open,
          size: "md",
          children: xic[T] ?? "Queue"
        }),
        value: T
      })
    }), v7(Ys.Entry, {
      description: "Choose the default behavior of messages sent from the queue",
      label: "Manually Sent Messages from Queue",
      searchAliases: ["steer", "interrupt", "send now", "queue"],
      children: v7(F1, {
        "aria-label": "Manually Sent Messages from Queue",
        contentWidth: 280,
        onValueChange: ce => {
          ce !== null && (_(ce), gg(a, "steerQueuedMessagesNuxDismissed", !0), i("queue_manual_send_behavior", "agents", ce));
        },
        options: s3v,
        placement: "bottom-end",
        renderTrigger: (ce, ae) => v7(gne, {
          ...ce,
          open: ae.open,
          size: "md",
          children: xic[I] ?? "Interrupt"
        }),
        value: I
      })
    })]
  }) : v7(Ys.Entry, {
    description: "Adjust the default behavior of sending a message while Agent is running",
    id: tYt,
    label: "Queue Messages",
    searchAliases: ["steer", "steering", "interrupt", "send now"],
    children: v7(F1, {
      onValueChange: ce => {
        ce !== null && (f(ce), i("queue_messages_behavior", "agents", ce));
      },
      options: fDv,
      placement: "bottom-end",
      value: p === "send" || p === "steer" ? "queue" : p
    })
  }), e[19] = I, e[20] = T, e[21] = p, e[22] = _, e[23] = f, e[24] = w, e[25] = a, e[26] = i, e[27] = Y) : Y = e[27];
  let Q;
  e[28] !== b || e[29] !== n || e[30] !== y || e[31] !== i ? (Q = n ? null : v7(Ys.Entry, {
    description: see.description,
    label: see.label,
    searchAliases: see.searchAliases,
    children: v7(GA, {
      checked: b,
      onCheckedChange: ce => {
        y(ce), i("code_block_word_wrap", "agents", ce);
      }
    })
  }), e[28] = b, e[29] = n, e[30] = y, e[31] = i, e[32] = Q) : Q = e[32];
  let X;
  e[33] !== k || e[34] !== i || e[35] !== u || e[36] !== S ? (X = u ? v7(Ys.Entry, {
    description: "When to show the usage summary at the bottom of the chat pane",
    label: "Usage Summary",
    children: v7(F1, {
      onValueChange: ce => {
        ce !== null && (k(ce), i("usage_summary_display", "agents", ce));
      },
      options: gDv,
      placement: "bottom-end",
      value: S
    })
  }) : null, e[33] = k, e[34] = i, e[35] = u, e[36] = S, e[37] = X) : X = e[37];
  const ee = P === !0;
  let te;
  e[38] !== a ? (te = ce => {
    gg(a, "composerAutocompleteHeuristicsEnabled", ce);
  }, e[38] = a, e[39] = te) : te = e[39];
  let ie;
  e[40] !== ee || e[41] !== te ? (ie = v7(Ys.Entry, {
    description: "Contextual suggestions while prompting Agent",
    label: "Agent Autocomplete",
    children: v7(GA, {
      checked: ee,
      onCheckedChange: te
    })
  }), e[40] = ee, e[41] = te, e[42] = ie) : ie = e[42];
  let re;
  e[43] !== o || e[44] !== i ? (re = ce => {
    o.setApplicationUserPersistentStorage("composerState", ae => ({
      ...ae,
      autoApproveModeTransitions: ce,
      autoApprovedModeTransitions: [],
      autoRejectedModeTransitions: ce ? [] : ae?.autoRejectedModeTransitions ?? []
    })), i("auto_approve_mode_transitions", "agents", ce);
  }, e[43] = o, e[44] = i, e[45] = re) : re = e[45];
  let se;
  e[46] !== N || e[47] !== re ? (se = v7(Ys.Entry, {
    description: "Allow agent to switch to modes like Plan or Debug without asking. When off, Cursor asks first, but skips if unanswered within 15 seconds.",
    label: "Auto-Approve Mode Transitions",
    children: v7(GA, {
      checked: N,
      onCheckedChange: re
    })
  }), e[46] = N, e[47] = re, e[48] = se) : se = e[48];
  let oe;
  e[49] !== r || e[50] !== c ? (oe = c ? null : v7(YDv, {
    placement: "agents",
    settingsWorkspace: r
  }), e[49] = r, e[50] = c, e[51] = oe) : oe = e[51];
  let le;
  return e[52] !== s || e[53] !== O || e[54] !== Y || e[55] !== Q || e[56] !== X || e[57] !== ie || e[58] !== se || e[59] !== oe || e[60] !== $ || e[61] !== G ? (le = v7(Cg, {
    title: "Conversation",
    children: i3v(Ys.Root, {
      accessibleLabel: "Conversation",
      children: [O, $, s, G, Y, Q, X, ie, se, oe]
    })
  }), e[52] = s, e[53] = O, e[54] = Y, e[55] = Q, e[56] = X, e[57] = ie, e[58] = se, e[59] = oe, e[60] = $, e[61] = G, e[62] = le) : le = e[62], le;
}
function I4w(t) {
  return {
    value: `${t}`,
    label: hFw(t)
  };
}
function x4w(t) {
  return Ems(t.composerState);
}
function A4w(t) {
  return t.usageDisplayEnabled();
}
var fDs,
  _9i,
  xic,
  r3v,
  s3v,
  R4w = L({
    "agents-conversation-section.react.js"() {
      "use strict";

      E(), Rt(), ba(), Ri(), Ja(), wu(), d9i(), UO(), Ims(), WG(), xie(), ZDv(), h9i(), ZKe(), $De(), pN(), Iic(), jDe(), Nc(), p5(), er(), fDs = {
        label: "Steer",
        description: "Steer the agent without stopping it"
      }, _9i = {
        label: "Interrupt",
        description: "Stop the agent and send the message"
      }, xic = {
        queue: "Queue",
        steer: fDs.label,
        "stop-and-send": _9i.label,
        interrupt: _9i.label
      }, r3v = [{
        value: "steer",
        ...fDs
      }, {
        value: "queue",
        label: "Queue",
        description: "Send after Agent finishes"
      }, {
        value: "stop-and-send",
        ..._9i
      }], s3v = [{
        value: "steer",
        ...fDs
      }, {
        value: "interrupt",
        ..._9i
      }];
    }
  });
import { c as o3v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as sK, jsxs as a3v } from "./react-runtime/react/esm-jsx-runtime-production.js";
function P4w(t) {
  const e = o3v(24),
    {
      trackSettingChange: n
    } = t,
    i = Qe(yi),
    r = Qe(RCe);
  let s;
  e[0] !== r ? (s = S => {
    const k = r.onDidChangeGlobal(() => S());
    return () => k.dispose();
  }, e[0] = r, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== r ? (a = () => r.shouldHideInlineDiffs(), e[2] = r, e[3] = a) : a = e[3];
  const l = Lp(o, a),
    c = s2t("jumpOnDiffAccept"),
    u = s2t("autoFormatOnAgentFinish"),
    d = !l;
  let h;
  e[4] !== r ? (h = S => {
    r.setNoInlineDiffsSetting(!S);
  }, e[4] = r, e[5] = h) : h = e[5];
  let p;
  e[6] !== d || e[7] !== h ? (p = sK(Ys.Entry, {
    description: "Show inline diff decorations in the editor instead of only showing changes in the review panel",
    label: "Inline Diffs",
    children: sK(GA, {
      checked: d,
      onCheckedChange: h
    })
  }), e[6] = d, e[7] = h, e[8] = p) : p = e[8];
  let f;
  e[9] !== l || e[10] !== c || e[11] !== i || e[12] !== n ? (f = l ? null : sK(Ys.Entry, {
    description: `Automatically jump to the next diff when accepting changes with ${vr ? "\u2318" : "Ctrl+"}Y`,
    label: "Jump to Next Diff on Accept",
    children: sK(GA, {
      checked: c ?? !0,
      onCheckedChange: S => {
        gg(i, "jumpOnDiffAccept", S), n("jump_on_diff_accept", "applying_changes", S);
      }
    })
  }), e[9] = l, e[10] = c, e[11] = i, e[12] = n, e[13] = f) : f = e[13];
  const g = u === !0;
  let _;
  e[14] !== i || e[15] !== n ? (_ = S => {
    gg(i, "autoFormatOnAgentFinish", S), n("auto_format_on_agent_finish", "applying_changes", S);
  }, e[14] = i, e[15] = n, e[16] = _) : _ = e[16];
  let b;
  e[17] !== g || e[18] !== _ ? (b = sK(Ys.Entry, {
    description: "Automatically format files when the agent finishes",
    label: "Auto Format on Agent Finish",
    children: sK(GA, {
      checked: g,
      onCheckedChange: _
    })
  }), e[17] = g, e[18] = _, e[19] = b) : b = e[19];
  let y;
  return e[20] !== p || e[21] !== f || e[22] !== b ? (y = sK(Cg, {
    title: "Applying Changes",
    children: a3v(Ys.Root, {
      accessibleLabel: "Applying Changes",
      children: [p, f, b]
    })
  }), e[20] = p, e[21] = f, e[22] = b, e[23] = y) : y = e[23], y;
}
function M4w(t) {
  const e = o3v(39),
    {
      isGlass: n,
      trackSettingChange: i
    } = t,
    r = Qe(ia),
    [s, o] = VX(JOe, oee.defaultValue),
    [a, l] = VX(r4o, s4o),
    c = t6(r, O4w),
    u = t6(r, L4w),
    d = t6(r, N4w),
    h = t6(r, D4w);
  let p;
  e[0] !== r || e[1] !== i ? (p = T => {
    r.setApplicationUserPersistentStorage("composerState", "useLegacyTerminalTool", T), i("legacy_terminal_tool", "inline_terminal", T);
  }, e[0] = r, e[1] = i, e[2] = p) : p = e[2];
  let f;
  e[3] !== p || e[4] !== c ? (f = sK(Ys.Entry, {
    description: "Use the legacy terminal tool in agent mode, for use on systems with unsupported shell configurations",
    label: "Legacy Terminal Tool",
    children: sK(GA, {
      checked: c,
      onCheckedChange: p
    })
  }), e[3] = p, e[4] = c, e[5] = f) : f = e[5];
  let g;
  e[6] !== n || e[7] !== r || e[8] !== u || e[9] !== i ? (g = n ? null : sK(Ys.Entry, {
    description: "Show Add to Chat & Quick Edit buttons when selecting code",
    label: "Toolbar on Selection",
    children: sK(GA, {
      checked: u,
      onCheckedChange: T => {
        r.setApplicationUserPersistentStorage("hideChatEditTooltip", !T), i("toolbar_on_selection", "inline_terminal", T);
      }
    })
  }), e[6] = n, e[7] = r, e[8] = u, e[9] = i, e[10] = g) : g = e[10];
  let _;
  e[11] !== r || e[12] !== i ? (_ = T => {
    r.setApplicationUserPersistentStorage("shouldAutoParseCmdKLinks", T), i("auto_parse_links", "inline_terminal", T);
  }, e[11] = r, e[12] = i, e[13] = _) : _ = e[13];
  let b;
  e[14] !== d || e[15] !== _ ? (b = sK(Ys.Entry, {
    description: `Automatically parse links when pasted into Quick Edit (${vr ? "\u2318" : "Ctrl+"}K) input`,
    label: "Auto-Parse Links",
    children: sK(GA, {
      checked: d,
      onCheckedChange: _
    })
  }), e[14] = d, e[15] = _, e[16] = b) : b = e[16];
  let y;
  e[17] !== n || e[18] !== o || e[19] !== s || e[20] !== i ? (y = n ? null : sK(Ys.Entry, {
    description: oee.description,
    label: oee.label,
    searchAliases: oee.searchAliases,
    children: sK(GA, {
      checked: s,
      onCheckedChange: T => {
        o(T), i("themed_diff_background", "inline_terminal", T);
      }
    })
  }), e[17] = n, e[18] = o, e[19] = s, e[20] = i, e[21] = y) : y = e[21];
  let S;
  e[22] !== n || e[23] !== r || e[24] !== h || e[25] !== i ? (S = n ? null : sK(Ys.Entry, {
    description: `Show a hint for ${vr ? "\u2318" : "Ctrl+"}K in the Terminal`,
    label: "Terminal Hint",
    children: sK(GA, {
      checked: h,
      onCheckedChange: T => {
        r.setApplicationUserPersistentStorage("hideTerminalTooltip", !T), i("terminal_hint", "inline_terminal", T);
      }
    })
  }), e[22] = n, e[23] = r, e[24] = h, e[25] = i, e[26] = S) : S = e[26];
  let k;
  e[27] !== n || e[28] !== l || e[29] !== a || e[30] !== i ? (k = n ? null : sK(Ys.Entry, {
    description: "Use a preview box instead of streaming responses directly into the shell",
    id: n_l,
    label: `Preview Box for Terminal ${vr ? "\u2318" : "Ctrl+"}K`,
    children: sK(GA, {
      checked: a,
      onCheckedChange: T => {
        l(T), i("terminal_preview_box", "inline_terminal", T);
      }
    })
  }), e[27] = n, e[28] = l, e[29] = a, e[30] = i, e[31] = k) : k = e[31];
  let w;
  return e[32] !== f || e[33] !== g || e[34] !== b || e[35] !== y || e[36] !== S || e[37] !== k ? (w = sK(Cg, {
    title: "Terminal and Editing",
    children: a3v(Ys.Root, {
      accessibleLabel: "Terminal and Editing",
      children: [f, g, b, y, S, k]
    })
  }), e[32] = f, e[33] = g, e[34] = b, e[35] = y, e[36] = S, e[37] = k, e[38] = w) : w = e[38], w;
}
function D4w(t) {
  return t.hideTerminalTooltip === !1;
}
function N4w(t) {
  return t.shouldAutoParseCmdKLinks !== !1;
}
function L4w(t) {
  return t.hideChatEditTooltip !== !0;
}
function O4w(t) {
  return t.composerState.useLegacyTerminalTool ?? !1;
}
var F4w = L({
  "agents-editing-sections.react.js"() {
    "use strict";

    E(), Rt(), ba(), Ri(), wPe(), Ja(), wu(), d9i(), UO(), ZKe(), $De(), Iic(), jDe(), Nc(), vme(), er();
  }
});
import { c as B4w } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as b9i, jsxs as U4w } from "./react-runtime/react/esm-jsx-runtime-production.js";
function j4w(t) {
  const e = B4w(13),
    {
      isGlass: n
    } = t,
    i = Qe(yi),
    r = Qe(SR),
    s = _l("import_cc_conversation"),
    o = _l("import_cc_conversation_default"),
    a = n && s,
    l = qO(i, "thirdPartyExtensibilityEnabled") ?? !1,
    c = qO(i, "importClaudeCodeAgents", o) ?? !1,
    u = l === !0;
  let d;
  e[0] !== r || e[1] !== i ? (d = g => {
    gg(i, "thirdPartyExtensibilityEnabled", g), r.refresh();
  }, e[0] = r, e[1] = i, e[2] = d) : d = e[2];
  let h;
  e[3] !== u || e[4] !== d ? (h = b9i(Ys.Entry, {
    description: "Automatically import agent configs from other tools",
    id: $ds,
    label: "Include Third-Party Plugins, Skills, and Other Configs",
    children: b9i(GA, {
      checked: u,
      onCheckedChange: d
    })
  }), e[3] = u, e[4] = d, e[5] = h) : h = e[5];
  let p;
  e[6] !== c || e[7] !== a || e[8] !== i ? (p = a ? b9i(Ys.Entry, {
    description: "Sync chats and continue them in Cursor",
    id: i_l,
    label: "Import Claude Code Conversations",
    children: b9i(GA, {
      checked: c === !0,
      onCheckedChange: g => {
        gg(i, "importClaudeCodeAgents", g);
      }
    })
  }) : null, e[6] = c, e[7] = a, e[8] = i, e[9] = p) : p = e[9];
  let f;
  return e[10] !== h || e[11] !== p ? (f = b9i(Cg, {
    title: "Third-Party Imports",
    children: U4w(Ys.Root, {
      accessibleLabel: "Third-Party Imports",
      children: [h, p]
    })
  }), e[10] = h, e[11] = p, e[12] = f) : f = e[12], f;
}
var $4w = L({
  "agents-third-party-imports-section.react.js"() {
    "use strict";

    E(), Rt(), VJ(), wu(), UO(), xw(), ZKe(), pN(), Nc(), er();
  }
});
import { c as y9i } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as gDs, useState as Aic } from "./react-runtime/react/esm-index-production.js";
function H4w() {
  const t = y9i(3),
    e = Qe(Fh),
    n = _l("composer_sandbox_settings_visible"),
    i = _l("sandbox_force_disable_win32"),
    [r, s] = Aic(void 0);
  let o, a;
  return t[0] !== e ? (o = () => {
    let l = !1;
    return e.getEnvironment().then(c => {
      l || s(c?.os ?? Hf);
    }).catch(() => {
      l || s(Hf);
    }), () => {
      l = !0;
    };
  }, a = [e], t[0] = e, t[1] = o, t[2] = a) : (o = t[1], a = t[2]), gDs(o, a), r === void 0 || !n ? !1 : !(r === Ju.Windows && i);
}
function W4w(t) {
  const e = y9i(3),
    [n, i] = Aic(0);
  let r, s;
  return e[0] !== t ? (r = () => {
    const o = t.onDidChangePermissionsFile(() => i(G4w));
    return () => o.dispose();
  }, s = [t], e[0] = t, e[1] = r, e[2] = s) : (r = e[1], s = e[2]), gDs(r, s), n;
}
function G4w(t) {
  return t + 1;
}
function q4w() {
  const t = y9i(6),
    e = Qe(hk),
    n = Qe(rVe),
    i = Qe(Om),
    r = Qe(ia),
    s = W4w(n);
  let o;
  return t[0] !== e || t[1] !== n || t[2] !== i || t[3] !== s || t[4] !== r ? (o = {
    composerModesService: e,
    effectiveAllowlistService: n,
    modelConfigService: i,
    reactiveStorageService: r,
    permissionsFileVersion: s
  }, t[0] = e, t[1] = n, t[2] = i, t[3] = s, t[4] = r, t[5] = o) : o = t[5], zl(o, z4w);
}
function z4w(t) {
  const e = t.reactiveStorageService.applicationUserPersistentStorage.composerState,
    n = t.composerModesService.getModeAutoRun("agent"),
    i = t.composerModesService.getModeFullAutoRun("agent"),
    r = t.composerModesService.getModeSmartModeAutoRun("agent"),
    s = n ? i ? Yg.FULL_YOLO : r ? Yg.SMART_AUTO : Yg.YOLO : Yg.ASK_EVERY_TIME;
  return {
    settings: kR(),
    currentAutoRunMode: s,
    terminalAllowlist: t.effectiveAllowlistService.getEffectiveTerminalAllowlist(),
    mcpAllowlist: t.effectiveAllowlistService.getEffectiveMcpAllowlist(),
    terminalAllowlistSource: t.effectiveAllowlistService.getEffectiveTerminalAllowlistSource(),
    mcpAllowlistSource: t.effectiveAllowlistService.getEffectiveMcpAllowlistSource(),
    canEditTerminalAllowlist: t.effectiveAllowlistService.canAddToAllowlistFromIde("terminal"),
    canAddMcpAllowlistFromIde: t.effectiveAllowlistService.canAddToAllowlistFromIde("mcp"),
    permissionsFileApprovalMode: t.effectiveAllowlistService.getEffectivePermissionsFileApprovalMode(),
    permissionsFileApprovalModeSource: t.effectiveAllowlistService.getEffectivePermissionsFileApprovalModeSource(),
    hasAdminConfiguredPermissionsFilePaths: t.effectiveAllowlistService.hasAdminConfiguredPermissionsFilePaths(),
    permissionsFileConstrainsUnrestrictedMode: t.effectiveAllowlistService.shouldPermissionsFileConstrainUnrestrictedMode(),
    smartModeClassifierModelsAvailable: t.modelConfigService.hasSmartModeClassifierModel(),
    legacyTerminalEnabled: e.useLegacyTerminalTool ?? !1,
    storedSmartAllowlistEnabled: e.smartAllowlistEnabled ?? !0,
    commandDenylist: e.yoloCommandDenylist ?? [],
    webFetchDomainAllowlist: e.webFetchDomainAllowlist ?? [],
    sandboxReadBoundary: t.effectiveAllowlistService.getSandboxJsonReadBoundary(),
    sandboxReadAllowlist: t.effectiveAllowlistService.getSandboxJsonReadAllowlist(),
    sandboxReadBoundarySource: t.effectiveAllowlistService.getSandboxJsonReadBoundarySource(),
    sandboxReadAllowlistSource: t.effectiveAllowlistService.getSandboxJsonReadAllowlistSource()
  };
}