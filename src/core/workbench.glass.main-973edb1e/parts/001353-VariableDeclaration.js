var Yrp,
  Wrt,
  Q7r,
  Z7r,
  pwe = L({
    "Collapsible.js"() {
      "use strict";

      E(), Za(), rv(), Hrt(), xd(), AoS(), PoS(), FoS(), Yrp = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, Wrt = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kfSwDN: "ui-87ps6o",
          kOIVth: "ui-11twubx",
          k8aIck: "ui-jlip5",
          kqG3fB: "ui-kyw5k8",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          kGuDYH: "ui-hwpfco",
          kLWn49: "ui-1bcdmom",
          $$css: !0
        },
        buttonReset: {
          kWkggS: "ui-jbqb8w",
          kMzoRj: "ui-c342km",
          ksu8eU: "ui-ng3xce",
          kLKAdn: "ui-exx8yu",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          kwRFfy: "ui-yri2b",
          keoZOQ: "ui-dj266r",
          k1K539: "ui-at24cr",
          keTefX: "ui-1lziwak",
          k71WvV: "ui-14z9mp",
          kMv6JI: "ui-jb2p0i",
          k63SB2: "ui-1pd3egz",
          kMwMTN: "ui-1heor9g",
          k9WMMc: "ui-1yc453h",
          kMeerF: "ui-1k57tk5 ui-784prv",
          k3XXqK: "ui-1t137rt ui-9v5kkp",
          kInvED: "ui-1wfwxd8 ui-1bqaal",
          kjBf7l: "ui-1uczgqu ui-1725o6r",
          $$css: !0
        },
        presentational: {
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          $$css: !0
        },
        clickable: {
          kkrTdU: "ui-1ypdohk",
          $$css: !0
        },
        disabled: {
          kSiTet: "ui-byyjgo",
          $$css: !0
        },
        detailsButton: {
          kGuDYH: "ui-1qlqyl8",
          kLWn49: "ui-15bjb6t",
          ks0D6T: "ui-193iq5w",
          kVQacm: "ui-b3r6kr",
          kkrTdU: "ui-1ypdohk",
          kMnn75: "ui-ujl8zx",
          k1TLXF: "ui-r5o5jz ui-9ojkr9 ui-1e7jyuc",
          k1ekBW: "ui-eirdtl",
          kIyJzY: "ui-7pq1vu ui-6xbvzw ui-1nk6rg0",
          kAMwcw: "ui-1bt1wk1",
          kg5iWk: "ui-lyipyv",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        },
        detailsButtonShimmer: {
          kMnn75: "ui-krqix3 ui-1sur9pj ui-1f2jko9",
          $$css: !0
        }
      }, Q7r = {
        base: {
          kmuXW: "ui-2lah0s",
          kMwMTN: "ui-19aaqeu ui-1dkqrid",
          k63SB2: "ui-20ajya",
          k1ekBW: "ui-t3l3uh",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-1bt1wk1",
          $$css: !0
        },
        muted: {
          kMwMTN: "ui-4b2ntj ui-1uq8sgy",
          $$css: !0
        },
        tabularNums: {
          kcqcaj: "ui-ss6m8b",
          $$css: !0
        }
      }, Z7r = {
        base: {
          k1xSpc: "ui-1lliihq",
          kmuXW: "ui-s83m0k",
          k7Eaqz: "ui-euugli",
          kMwMTN: "ui-4b2ntj ui-qdr9cq",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kg5iWk: "ui-lyipyv",
          k1ekBW: "ui-t3l3uh",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-1bt1wk1",
          $$css: !0
        },
        muted: {
          kMwMTN: "ui-1e4uaio ui-116yoyw",
          $$css: !0
        },
        tabularNums: {
          kcqcaj: "ui-ss6m8b",
          $$css: !0
        }
      };
    }
  });
import { jsx as J7r, jsxs as VoS, Fragment as KoS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as YoS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Avi(t) {
  const e = YoS(19),
    {
      toolCase: n,
      agentName: i,
      agentIcon: r,
      loading: s,
      error: o,
      message: a,
      onAgentClick: l
    } = t,
    [c, u] = $he(!1),
    d = Xrp[n],
    h = s ? d.loading : o !== void 0 ? d.error : d.done,
    p = o ?? a;
  let f;
  e[0] !== p ? (f = p !== void 0 && p.trim().length > 0, e[0] = p, e[1] = f) : f = e[1];
  const g = f,
    _ = !(s && n === "createAgentToolCall"),
    b = r ?? "agent";
  let y;
  e[2] !== b ? (y = J7r("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-15vhz18 ui-lzyvqe ui-14pnk2 ui-8vfdiz ui-87ps6o",
    children: J7r($t, {
      "aria-hidden": !0,
      name: b,
      style: zW
    })
  }), e[2] = b, e[3] = y) : y = e[3];
  let S;
  e[4] !== i || e[5] !== y ? (S = VoS(KoS, {
    children: [y, i]
  }), e[4] = i, e[5] = y, e[6] = S) : S = e[6];
  const k = _ ? l : void 0;
  let w;
  e[7] !== p || e[8] !== g ? (w = g ? J7r("div", {
    className: "ui-4b2ntj ui-hwpfco ui-1bcdmom ui-126k92a ui-j0a0fe ui-1hx0egp",
    children: p
  }) : void 0, e[7] = p, e[8] = g, e[9] = w) : w = e[9];
  let T;
  return e[10] !== h || e[11] !== g || e[12] !== s || e[13] !== c || e[14] !== u || e[15] !== S || e[16] !== k || e[17] !== w ? (T = J7r(ZY, {
    action: h,
    details: S,
    expandable: g,
    loading: s,
    onDetailsClick: k,
    onOpenChange: u,
    open: c,
    children: w
  }), e[10] = h, e[11] = g, e[12] = s, e[13] = c, e[14] = u, e[15] = S, e[16] = k, e[17] = w, e[18] = T) : T = e[18], T;
}
var Xrp,
  XoS = L({
    "AgentToolCallLine.js"() {
      "use strict";

      E(), Cfi(), w2e(), xd(), pwe(), Xrp = {
        createAgentToolCall: {
          loading: "Creating",
          done: "Created",
          error: "Failed to create"
        },
        sendToAgentToolCall: {
          loading: "Messaging",
          done: "Messaged",
          error: "Failed to message"
        },
        stopAgentToolCall: {
          loading: "Stopping",
          done: "Stopped",
          error: "Failed to stop"
        },
        agentUpdateNotification: {
          loading: "Update from",
          done: "Update from",
          error: "Update from"
        }
      };
    }
  });
function QoS(t, e) {
  const n = new Set(e),
    i = Object.keys(e8r);
  return {
    missing: i.filter(r => !n.has(r) && t[r] === void 0),
    invalidWaivers: i.filter(r => n.has(r) && e8r[r] === "required")
  };
}
var e8r,
  ZoS = L({
    "agent-conversation-slot-manifest.js"() {
      "use strict";

      E(), e8r = {
        workspaceRoot: "optional-host",
        lineTokenizer: "optional-host",
        copyToClipboard: "required",
        onFileClick: "required",
        onFileReferenceContextMenu: "glass-only",
        onUrlContextMenu: "glass-only",
        onTableContextMenu: "glass-only",
        onLinkTargetContextMenu: "glass-only",
        onUrlClick: "required",
        onSubscriptionEventOpen: "optional-host",
        onCitationClick: "optional-host",
        stopShellCommand: "glass-only",
        getTurnActions: "required",
        renderEndOfTurnSummary: "optional-host",
        renderHumanRow: "optional-host",
        renderMarkdownLinkContent: "optional-host",
        richLinkPresentationProvider: "optional-host",
        mcpServerIconStore: "glass-only",
        resolveMcpToolTitle: "glass-only",
        resolveMcpToolDisplay: "optional-host",
        isInternalMcpServer: "optional-host",
        onLinkClick: "required",
        onLinkIntent: "glass-only",
        codeBlockWordWrap: "optional-host",
        assistantMarkdownPlugins: "optional-host",
        stableDiffGroupKeys: "optional-host",
        projectAgentToolRows: "optional-host",
        assistantMarkdownComponents: "optional-host",
        preprocessAssistantMarkdown: "optional-host",
        onPromptButtonSubmit: "optional-host",
        renderAssistantCodeBlock: "optional-host",
        assistantInlineCode: "optional-host",
        onBeforeTranscriptDisclosureChange: "optional-host",
        onWorkGroupOpen: "optional-host",
        loadActivityGroupFileChangeSummary: "optional-host",
        onNotificationNavigate: "optional-host",
        onOpenSubagent: "required",
        onOpenPlan: "optional-host",
        userMessageActions: "optional-host",
        conversationDensity: "optional-host",
        messageLayout: "optional-host",
        renderToolCallCard: "glass-only",
        renderToolCallExtras: "glass-only",
        renderNotificationLine: "glass-only",
        resolveGenerateImageFileUrl: "optional-host"
      };
    }
  });
function Qrp(t, e) {
  if (!e) return [];
  const n = new Map(t.map(r => [r.id, r])),
    i = [];
  for (const r of e) {
    const s = n.get(r.questionId);
    if (!s) continue;
    const o = [];
    for (const l of r.selectedOptionIds ?? []) {
      const c = s.options.find(u => u.id === l);
      c && o.push(c.label);
    }
    const a = r.freeformText?.trim();
    a && o.push(a), o.length > 0 && i.push({
      questionPrompt: s.prompt,
      selectedAnswers: o
    });
  }
  return i;
}
var Zrp = L({
    "ask-question-display.js"() {
      "use strict";

      E();
    }
  }),
  SCa,
  Jrp,
  esp,
  tsp = L({
    "background-nudge-defaults.js"() {
      "use strict";

      E(), SCa = "Run in background", Jrp = "Agent is waiting for a command to finish.", esp = "Agent is waiting for commands to finish.";
    }
  });
import { jsx as Rvi, jsxs as t8r, Fragment as JoS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as eaS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as taS, useState as nsp, useEffect as isp } from "./react-runtime/react/esm-index-production.js";
function rsp(t) {
  return [$5e.stack, t.withTab ? $5e.stackWithTab : null];
}
function ssp(t) {
  return [$5e.shell, t.withTab ? $5e.shellWithTab : null];
}
function osp() {
  return $5e.tabGap;
}
function asp() {
  return $5e.root;
}
function lsp() {
  return $5e.inner;
}
function csp() {
  return $5e.row;
}
function usp() {
  return $5e.text;
}
function dsp() {
  return $5e.button;
}
function hsp(t) {
  const e = eaS(37),
    {
      show: n,
      delayMs: i,
      startedAtMs: r,
      onBackground: s,
      children: o,
      text: a,
      actionLabel: l
    } = t,
    c = i === void 0 ? 0 : i,
    u = l === void 0 ? SCa : l;
  let d;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (d = Date.now(), e[0] = d) : d = e[0];
  const h = taS(d);
  let p;
  e[1] !== c ? (p = () => c <= 0, e[1] = c, e[2] = p) : p = e[2];
  const [f, g] = nsp(p),
    [_, b] = nsp(!1);
  let y, S;
  e[3] !== c || e[4] !== n || e[5] !== r ? (y = () => {
    if (!n) {
      g(!1);
      return;
    }
    if (c <= 0) {
      g(!0);
      return;
    }
    const se = r ?? h.current,
      oe = Math.max(0, se + c - Date.now());
    if (oe === 0) {
      g(!0);
      return;
    }
    g(!1);
    const le = window.setTimeout(() => {
      g(!0);
    }, oe);
    return () => window.clearTimeout(le);
  }, S = [c, n, r], e[3] = c, e[4] = n, e[5] = r, e[6] = y, e[7] = S) : (y = e[6], S = e[7]), isp(y, S);
  let k, w;
  e[8] !== n ? (k = () => {
    n || b(!1);
  }, w = [n], e[8] = n, e[9] = k, e[10] = w) : (k = e[9], w = e[10]), isp(k, w);
  const T = n && f && !_;
  let I;
  e[11] !== T ? (I = yr({
    rootClass: "ui-background-nudge-stack",
    stylexStyles: rsp({
      withTab: T
    }),
    className: T ? "ui-background-nudge-stack--with-tab" : void 0
  }), e[11] = T, e[12] = I) : I = e[12];
  const A = I;
  let P;
  e[13] !== T ? (P = yr({
    rootClass: "ui-background-nudge-stack__shell",
    stylexStyles: ssp({
      withTab: T
    })
  }), e[13] = T, e[14] = P) : P = e[14];
  const M = P;
  let N;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (N = yr({
    rootClass: "ui-background-nudge",
    stylexStyles: asp()
  }), e[15] = N) : N = e[15];
  const O = N;
  let U;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (U = yr({
    rootClass: "ui-background-nudge__inner",
    stylexStyles: lsp()
  }), e[16] = U) : U = e[16];
  const j = U;
  let $;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? ($ = yr({
    rootClass: "ui-background-nudge__row",
    stylexStyles: csp()
  }), e[17] = $) : $ = e[17];
  const H = $;
  let W;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (W = yr({
    rootClass: "ui-background-nudge__text",
    stylexStyles: usp()
  }), e[18] = W) : W = e[18];
  const z = W;
  let K;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (K = yr({
    rootClass: "ui-background-nudge__button",
    stylexStyles: dsp()
  }), e[19] = K) : K = e[19];
  const G = K;
  let Y;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (Y = yr({
    rootClass: "ui-background-nudge-stack__tab-gap",
    stylexStyles: osp()
  }), e[20] = Y) : Y = e[20];
  const Q = Y;
  let X;
  e[21] !== s ? (X = async se => {
    se.stopPropagation(), b(!0);
    try {
      (await s()) === !1 && b(!1);
    } catch {
      b(!1);
    }
  }, e[21] = s, e[22] = X) : X = e[22];
  const ee = X;
  let te;
  e[23] !== o || e[24] !== M.className || e[25] !== M.style ? (te = Rvi("div", {
    className: M.className,
    style: M.style,
    children: o
  }), e[23] = o, e[24] = M.className, e[25] = M.style, e[26] = te) : te = e[26];
  let ie;
  e[27] !== u || e[28] !== ee || e[29] !== T || e[30] !== a ? (ie = T && t8r(JoS, {
    children: [Rvi("div", {
      className: O.className,
      style: O.style,
      children: Rvi("div", {
        className: j.className,
        style: j.style,
        children: t8r("div", {
          className: H.className,
          style: H.style,
          children: [a != null && a !== "" && t8r("span", {
            className: z.className,
            style: z.style,
            children: ["\u2570 ", a]
          }), Rvi("button", {
            type: "button",
            className: G.className,
            style: G.style,
            onClick: ee,
            children: u
          })]
        })
      })
    }), Rvi("div", {
      className: Q.className,
      style: Q.style,
      "aria-hidden": !0
    })]
  }), e[27] = u, e[28] = ee, e[29] = T, e[30] = a, e[31] = ie) : ie = e[31];
  let re;
  return e[32] !== A.className || e[33] !== A.style || e[34] !== te || e[35] !== ie ? (re = t8r("div", {
    className: A.className,
    style: A.style,
    children: [te, ie]
  }), e[32] = A.className, e[33] = A.style, e[34] = te, e[35] = ie, e[36] = re) : re = e[36], re;
}
var $5e,
  psp = L({
    "BackgroundNudge.js"() {
      "use strict";

      E(), tsp(), Zu(), $5e = {
        stack: {
          k1xSpc: "ui-ufnvkl",
          k7Eaqz: "ui-euugli",
          kzqmXN: "ui-h8yej3",
          kVAEAm: "ui-1n2onr6",
          $$css: !0
        },
        stackWithTab: {
          kHBbk8: "ui-c8icb0",
          "--ui-background-nudge-tab-block-height": "ui-1vmouhm",
          $$css: !0
        },
        shell: {
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        shellWithTab: {
          kVAEAm: "ui-1n2onr6",
          kY2c9j: "ui-1vjfegm",
          $$css: !0
        },
        tabGap: {
          kAzted: "ui-fdmdrd",
          kzqmXN: "ui-h8yej3",
          kfzvcC: "ui-47corl",
          $$css: !0
        },
        root: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-13vifvy",
          kCIrl2: "ui-3m8u43",
          krVfgx: "ui-1ey2m1c",
          kbCHJM: "ui-u96u03",
          kY2c9j: "ui-1ja2u2z",
          kB7OPa: "ui-9f619",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kMv6JI: "ui-1acoasx",
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-x6cpbe",
          kb6lSQ: "ui-12oo3zp",
          kMwMTN: "ui-4b2ntj",
          kWkggS: "ui-jbqb8w",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          kaIpWk: "ui-2u8bby",
          kfzvcC: "ui-47corl",
          kfSwDN: "ui-87ps6o",
          $$css: !0
        },
        inner: {
          kB7OPa: "ui-9f619",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          kAzted: "ui-fdmdrd",
          k7Eaqz: "ui-euugli",
          kzqmXN: "ui-h8yej3",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kjj79g: "ui-13a6bvl",
          kfzvcC: "ui-67bb7w",
          kWkggS: "ui-1fmjivh",
          kaIpWk: "ui-6iuazf",
          $$css: !0
        },
        row: {
          kB7OPa: "ui-9f619",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-1q0g3np",
          kwnvtZ: "ui-1a02dak",
          kGNEyG: "ui-6s0dn4",
          kfiyM8: "ui-c26acl",
          k1C7PZ: "ui-17wnvr4",
          kAzted: "ui-fdmdrd",
          kzqmXN: "ui-h8yej3",
          kg3NbH: "ui-negsyr",
          $$css: !0
        },
        text: {
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        button: {
          kysU6D: "ui-jyslct",
          kWkggS: "ui-jbqb8w",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          kMwMTN: "ui-19aaqeu ui-7gh5u8",
          kkrTdU: "ui-1ypdohk",
          kMnn75: "ui-krqix3",
          kXLuUW: "ui-11njtxf",
          kMeerF: "ui-1k57tk5 ui-4xl6zf",
          k3XXqK: "ui-1t137rt ui-9v5kkp",
          kjBf7l: "ui-1uczgqu ui-88thiw",
          kInvED: "ui-1wfwxd8 ui-13iak60",
          kaIpWk: "ui-2u8bby ui-1f4ar3y",
          $$css: !0
        }
      };
    }
  });
function kCa({
  kind: t,
  loading: e,
  hasError: n
}) {
  const i = t === "delete" ? ["Deleting canvas", "Delete canvas", "Deleted canvas"] : ["Updating canvas", "Update canvas", "Updated canvas"];
  return {
    action: e ? i[0] : n ? i[1] : i[2],
    details: n ? "attempted" : ""
  };
}
var msp = L({
  "canvas-tool-call.js"() {
    "use strict";

    E();
  }
});
function naS(t) {
  const e = t.toolName.trim();
  if (!iaS(e)) return;
  const n = e.replace(/^fsd-/i, ""),
    i = t.loading ? "loading" : t.hasError ? "error" : "completed",
    r = fsp[n];
  return r ? {
    action: r[i],
    details: ""
  } : {
    action: CCa[n] ?? "Ran FSD MCP",
    details: ""
  };
}
function wCa(t) {
  const e = t?.trim();
  return e === "fsd" || e === "FSD";
}
function iaS(t) {
  return t?.trim()?.toLowerCase().startsWith("fsd-") === !0;
}
function raS(t, e) {
  if (!wCa(t)) return;
  const i = (e?.trim() ?? "").replace(/^fsd-/i, "");
  return {
    action: CCa[i] ?? "Ran FSD MCP",
    details: ""
  };
}
var CCa,
  fsp,
  TCa = L({
    "fsd-mcp-tool-description.js"() {
      "use strict";

      E(), CCa = {
        list_outputs: "Listed FSD outputs",
        record_outputs: "Recorded FSD output",
        update_output: "Updated FSD output",
        supersede_output: "Superseded FSD output",
        dismiss_output: "Dismissed FSD output",
        get_pr_metadata: "Read PR metadata",
        get_pr_comments: "Read PR comments",
        get_pr_ci: "Read PR CI",
        notify: "Sent FSD Slack update",
        set_slack_thread_status: "Updated FSD Slack status",
        start: "Started FSD",
        stop: "Stopped FSD"
      }, fsp = {
        start: {
          loading: "Starting FSD",
          completed: "Started FSD",
          error: "Couldn't start FSD"
        },
        stop: {
          loading: "Stopping FSD",
          completed: "Stopped FSD",
          error: "Couldn't stop FSD"
        }
      };
    }
  });
function saS(t) {
  return typeof t == "string" && t.length > 0 ? t : void 0;
}
function T2e(t) {
  const e = t.split(/[/\\]/).filter(Boolean);
  return e[e.length - 1] || t;
}
var Pvi = L({
  "string.js"() {
    "use strict";

    E();
  }
});
function ECa(t, e) {
  return {
    additions: t.additions + e.additions,
    deletions: t.deletions + e.deletions
  };
}
function oaS() {
  return {
    successfulChangeCount: 0,
    snapshotChangeCount: 0,
    hasMissingStats: !1,
    isDeleted: !1
  };
}
function gsp(t, e, n) {
  return e === void 0 || n === void 0 ? !1 : (t.snapshot ? t.snapshot.afterContent = n : t.snapshot = {
    beforeContent: e,
    afterContent: n
  }, t.snapshotChangeCount++, !0);
}
function aaS(t, e) {
  if (t !== void 0) return t;
  if (e !== void 0 && e.length > 0) return "";
}
function laS(t, e) {
  return !e || t.successfulChangeCount !== 1 ? !1 : (t.singleEditDiffStats = aQh(e), t.singleEditPrecomputedDiff = e, !0);
}
function caS(t, e, n) {
  if (e === void 0 && n === void 0) return !1;
  const i = {
    additions: e ?? 0,
    deletions: n ?? 0
  };
  return i.additions === 0 && i.deletions === 0 ? !1 : (t.reportedStats = t.reportedStats ? ECa(t.reportedStats, i) : i, !0);
}
function vsp(t, e) {
  if (t.successfulChangeCount !== 0) {
    if (t.snapshot && t.snapshotChangeCount === t.successfulChangeCount) return pSa(t.snapshot.beforeContent, t.snapshot.afterContent, e);
    if (t.successfulChangeCount === 1) {
      if (t.singleEditDiffStats) return t.singleEditDiffStats;
      if (t.reportedStats && (t.reportedStats.additions > 0 || t.reportedStats.deletions > 0)) return t.reportedStats;
    }
  }
}
function uaS(t) {
  const e = Date.now() + F9r;
  let n = {
    additions: 0,
    deletions: 0
  };
  for (const i of t.values()) {
    const r = vsp(i, e - Date.now());
    if (!r) return;
    n = ECa(n, r);
  }
  return n.additions > 0 || n.deletions > 0 ? n : void 0;
}
function _sp(t, e) {
  return t && t.length > 0 ? t : `__no_path_${e}`;
}
function daS() {
  return {
    editPaths: new Set(),
    deletePaths: new Set(),
    fileChangeFilesByPath: new Map(),
    fileChangeStatsByPath: new Map()
  };
}
function bsp(t, e, n) {
  n && n.length > 0 && !t.fileChangeFilesByPath.has(e) && t.fileChangeFilesByPath.set(e, T2e(n));
}
function ysp(t, e, n) {
  let i = t.fileChangeStatsByPath.get(e);
  return i || (i = oaS(), i.path = n && n.length > 0 ? n : void 0, t.fileChangeStatsByPath.set(e, i)), i;
}
function haS(t, e) {
  const n = _sp(e.path, e.index);
  if (t.editPaths.add(n), bsp(t, n, e.path), !e.isSuccessful) return;
  const i = ysp(t, n, e.path);
  i.successfulChangeCount++;
  const r = aaS(e.beforeContent, e.afterContent),
    s = gsp(i, r, e.afterContent),
    o = laS(i, e.precomputedDiff),
    a = caS(i, e.linesAdded, e.linesRemoved);
  !s && !o && !a && (i.hasMissingStats = !0);
}
function paS(t, e) {
  const n = _sp(e.path, e.index);
  t.deletePaths.add(n), bsp(t, n, e.path);
  const i = ysp(t, n, e.path);
  i.successfulChangeCount++, i.isDeleted = !0, gsp(i, e.prevContent, "") || (i.hasMissingStats = !0);
}
function maS(t) {
  return {
    edits: t.editPaths.size,
    deletes: t.deletePaths.size,
    fileChangeFiles: [...t.fileChangeFilesByPath.values()],
    fileChangeStats: uaS(t.fileChangeStatsByPath)
  };
}
function Ssp(t) {
  const e = daS();
  for (const n of t) n.kind === "edit" ? haS(e, n) : paS(e, n);
  return e;
}
function ICa(t) {
  return maS(Ssp(t));
}
function faS(t, e) {
  const n = t.snapshot !== void 0 && t.snapshotChangeCount === t.successfulChangeCount;
  return {
    stats: e,
    originalContent: n ? t.snapshot?.beforeContent : void 0,
    modifiedContent: n ? t.snapshot?.afterContent : void 0,
    precomputedDiff: t.singleEditPrecomputedDiff,
    isDeleted: t.isDeleted
  };
}
function gaS(t) {
  const e = new Map();
  let n = {
      additions: 0,
      deletions: 0
    },
    i = !1;
  const r = Date.now() + F9r;
  for (const s of t.fileChangeStatsByPath.values()) {
    const o = vsp(s, r - Date.now());
    o ? n = ECa(n, o) : i = !0, s.path && e.set(s.path, faS(s, o ?? {
      additions: 0,
      deletions: 0
    }));
  }
  return {
    summary: {
      edits: t.editPaths.size,
      deletes: t.deletePaths.size,
      fileChangeFiles: [...t.fileChangeFilesByPath.values()],
      fileChangeStats: !i && (n.additions > 0 || n.deletions > 0) ? n : void 0
    },
    perFile: e
  };
}
function xCa(t) {
  return gaS(Ssp(t));
}
function vaS(t) {
  return new Map(xCa(t).perFile);
}
function n8r(t) {
  return t.map(e => e.kind === "edit" ? `E:${e.path ?? ""}:${e.isSuccessful ? 1 : 0}:${e.beforeContent?.length ?? -1}:${e.afterContent?.length ?? -1}:${e.precomputedDiff ? 1 : 0}:${e.linesAdded ?? -1}:${e.linesRemoved ?? -1}` : `D:${e.path ?? ""}:${e.prevContent?.length ?? -1}`).join("|");
}
function _aS(t) {
  if (t.precomputedDiff) return t.precomputedDiff;
  if (t.originalContent !== void 0 && t.modifiedContent !== void 0) return p2e(t.originalContent, t.modifiedContent);
}
var ksp = L({
  "file-change-rollup.js"() {
    "use strict";

    E(), M5e(), Pvi();
  }
});
function baS(t) {
  return `${t.providerIdentifier}/${t.toolName || t.name}`;
}
function wsp(t) {
  return t.split(/[/\\]/).filter(Boolean);
}
function ACa(t, e) {
  const n = wsp(t);
  for (let i = 0; i < n.length - 3; i++) if (n[i] === ".cursor" && n[i + 1] === "projects" && n[i + 3] === e) return n.slice(i + 4);
  return null;
}
function Csp(t) {
  const e = t.replace(/\\/g, "/");
  return e.endsWith("/SKILL.md") || e === "SKILL.md" ? Rsp.some(n => e.includes(n)) : e.endsWith(".md") && e.includes(".cursor/cloud-skills/");
}
function Tsp(t) {
  const e = wsp(t);
  if (e.length < 2) return null;
  const n = t.replace(/\\/g, "/");
  if (n.endsWith("/SKILL.md") || n === "SKILL.md") return e[e.length - 2] ?? null;
  if (n.endsWith(".md") && n.includes(".cursor/cloud-skills/")) {
    const i = e[e.length - 1];
    return i ? i.replace(/\.md$/, "") : null;
  }
  return null;
}
function Esp(t) {
  const e = ACa(t, "terminals");
  return e !== null && e.length === 1 && /^(ext-)?\d+\.txt$/.test(e[0]);
}
function yaS(t) {
  return ACa(t, "agent-transcripts") !== null;
}
function SaS(t) {
  const e = ACa(t, "agent-tools");
  return e !== null && e.length === 1 && e[0].endsWith(".txt");
}
function Isp(t) {
  if (Csp(t)) {
    const e = Tsp(t);
    if (e) return {
      loadingAction: "Using",
      completedAction: "Used",
      details: e
    };
  }
  return Esp(t) ? {
    loadingAction: "Reading",
    completedAction: "Read",
    details: "terminal"
  } : yaS(t) ? {
    loadingAction: "Reading",
    completedAction: "Read",
    details: "agent transcript"
  } : null;
}
function PD(t, e) {
  const n = t?.[e];
  return n == null ? "" : typeof n == "string" ? n : typeof n == "number" || typeof n == "boolean" ? String(n) : n.kind && (n.kind.case === "stringValue" || n.kind.case === "numberValue") ? String(n.kind.value ?? "") : "";
}
function cHt(t, e) {
  return t.length > e ? `${t.slice(0, e - 3)}...` : t;
}
function kaS(t) {
  return t.length === 0 ? t : t[0].toUpperCase() + t.slice(1);
}
function waS(t, e) {
  switch (t) {
    case "click":
      return {
        action: "Clicked",
        details: PD(e, "element")
      };
    case "mouse_click_xy":
      return {
        action: "Clicked on page",
        details: ""
      };
    case "navigate":
      return {
        action: "Navigated to",
        details: cHt(PD(e, "url"), 40)
      };
    case "snapshot":
      return {
        action: "Took snapshot",
        details: ""
      };
    case "type":
      {
        const n = cHt(PD(e, "text"), 20),
          i = PD(e, "element");
        return n && i ? {
          action: "Typed",
          details: `"${n}" into ${i}`
        } : n ? {
          action: "Typed",
          details: `"${n}"`
        } : {
          action: "Typed",
          details: ""
        };
      }
    case "fill":
      {
        const n = cHt(PD(e, "value"), 20),
          i = PD(e, "element");
        return n && i ? {
          action: "Filled",
          details: `${i} with "${n}"`
        } : n ? {
          action: "Filled",
          details: `"${n}"`
        } : {
          action: "Filled",
          details: ""
        };
      }
    case "scroll":
      {
        const n = PD(e, "direction"),
          i = PD(e, "ref");
        return i && !n ? {
          action: "Scrolled",
          details: `${i} into view`
        } : n ? {
          action: "Scrolled",
          details: n
        } : {
          action: "Scrolled",
          details: ""
        };
      }
    case "tabs":
      return {
        action: "Browser tabs",
        details: ""
      };
    case "cdp":
      return {
        action: "CDP",
        details: cHt(PD(e, "method"), 40)
      };
    case "wait":
      {
        const n = PD(e, "time"),
          i = PD(e, "text");
        return i ? {
          action: "Waited for",
          details: `"${cHt(i, 25)}"`
        } : n ? {
          action: "Waited",
          details: `${n}ms`
        } : {
          action: "Waited",
          details: ""
        };
      }
    case "wait_for":
      {
        const n = PD(e, "text");
        return n ? {
          action: "Waited for",
          details: `"${cHt(n, 25)}"`
        } : {
          action: "Waited",
          details: ""
        };
      }
    case "hover":
      {
        const n = PD(e, "element");
        return n ? {
          action: "Hovered over",
          details: n
        } : {
          action: "Hovered",
          details: ""
        };
      }
    case "drag":
      {
        const n = PD(e, "startElement") || PD(e, "sourceRef"),
          i = PD(e, "endElement") || PD(e, "targetRef");
        return n && i ? {
          action: "Dragged",
          details: `${n} to ${i}`
        } : {
          action: "Dragged",
          details: ""
        };
      }
    case "get_bounding_box":
      return {
        action: "Got bounding box",
        details: PD(e, "element") || PD(e, "ref")
      };
    case "highlight":
      return {
        action: "Highlighted",
        details: PD(e, "element") || PD(e, "ref")
      };
    case "select_option":
      {
        const n = PD(e, "element"),
          i = PD(e, "values");
        return n ? {
          action: "Selected",
          details: `in ${n}`
        } : i ? {
          action: "Selected",
          details: i
        } : {
          action: "Selected option",
          details: ""
        };
      }
    case "press_key":
      return {
        action: "Pressed",
        details: PD(e, "key")
      };
    case "take_screenshot":
      return {
        action: "Took screenshot",
        details: ""
      };
    case "evaluate":
      {
        const n = PD(e, "element");
        return n ? {
          action: "Executed JS on",
          details: n
        } : {
          action: "Executed JS",
          details: ""
        };
      }
    case "close_tab":
      return {
        action: "Closed tab",
        details: ""
      };
    case "new_tab":
      return {
        action: "Opened new tab",
        details: ""
      };
    case "switch_tab":
      return {
        action: "Switched tab",
        details: PD(e, "tabId")
      };
    case "handle_dialog":
      return {
        action: PD(e, "accept") === "true" ? "Accepted dialog" : "Dismissed dialog",
        details: ""
      };
    case "lock":
      return {
        action: PD(e, "action") === "unlock" ? "Unlocked browser" : "Locked browser",
        details: ""
      };
    case "install":
      return {
        action: "Installed browser",
        details: ""
      };
    case "close":
      return {
        action: "Closed browser",
        details: ""
      };
    case "profile_start":
      return {
        action: "Started CPU profiling",
        details: ""
      };
    case "profile_stop":
      return {
        action: "Stopped CPU profiling",
        details: ""
      };
    case "trace_start":
      return {
        action: "Started tracing",
        details: ""
      };
    case "trace_stop":
      return {
        action: "Stopped tracing",
        details: ""
      };
    case "navigate_back":
      return {
        action: "Navigated back",
        details: ""
      };
    case "navigate_forward":
      return {
        action: "Navigated forward",
        details: ""
      };
    case "reload":
      return {
        action: "Reloaded page",
        details: ""
      };
    case "resize":
      {
        const n = PD(e, "width"),
          i = PD(e, "height");
        return n && i ? {
          action: "Resized to",
          details: `${n}x${i}`
        } : {
          action: "Resized window",
          details: ""
        };
      }
    case "console_messages":
      return {
        action: "Checked console logs",
        details: ""
      };
    case "network_requests":
      return {
        action: "Checked network",
        details: ""
      };
    case "file_upload":
      return {
        action: "Uploaded file",
        details: ""
      };
    case "fill_form":
      return {
        action: "Filled form",
        details: ""
      };
    case "search":
      {
        const n = PD(e, "query");
        return n ? {
          action: "Searched",
          details: `"${cHt(n, 30)}"`
        } : {
          action: "Searched",
          details: ""
        };
      }
    default:
      return {
        action: kaS(t.replace(/_/g, " ")) || "Browser action",
        details: ""
      };
  }
}
function xsp(t, e) {
  return t.providerIdentifier?.includes("cursor-ide-browser") === !0 || t.providerIdentifier?.includes("cursor-browser-extension") === !0 || e?.startsWith("browser_") === !0;
}
function CaS(t) {
  if (!t) return;
  const e = t.toolName || t.name,
    n = t.providerIdentifier;
  if (!(!e || !n || xsp(t, e) || wCa(n))) return {
    toolName: e,
    serverName: n
  };
}
function Asp(t) {
  const e = t ?? 0;
  return e <= 0 ? "questions" : e === 1 ? "1 question" : `${e} questions`;
}
var Rsp,
  i8r = L({
    "tool-call-description.js"() {
      "use strict";

      E(), TCa(), Rsp = [".cursor/skills/", ".cursor/skills-cursor/", ".cursor/cloud-skills/", ".cursor/plugins/", ".claude/skills/", ".claude/plugins/", ".codex/skills/", ".grok/skills/", ".agents/skills/"];
    }
  });
function TaS(t) {
  return t.replace(/^run(?=\s|$)\s*/i, "");
}
function r8r(t) {
  const e = TaS(t?.trim() ?? "");
  return e ? e.charAt(0).toUpperCase() + e.slice(1) : "command";
}
function EaS(t, e) {
  if (!t) return;
  const n = t.parsingResult?.executableCommands;
  if (!n?.length || t.parsingResult?.parsingFailed) return t.command.split(/\s/)[0] || void 0;
  const i = [...new Set(n.map(r => r.name))];
  return e?.compact ? i.length <= s8r ? i.join(", ") : `${i.slice(0, s8r).join(", ")} +${i.length - s8r}` : i.length <= Psp ? i.join(", ") : `${i[0]}, ${i.length - 1}+`;
}
var s8r,
  Psp,
  o8r = L({
    "shell-command-summary.js"() {
      "use strict";

      E(), s8r = 5, Psp = 2;
    }
  });
function Msp(t, e, n) {
  if (n) return {
    action: "Updating",
    details: "to-do list"
  };
  if (!e || e.length === 0) return t.length > 0 ? {
    action: "Cleared",
    details: "to-do list"
  } : {
    action: "Checked",
    details: "to-do list"
  };
  const i = new Map(t.map(l => [l.id, l.status])),
    r = e.filter(l => l.status === "inProgress" && i.get(l.id) !== "inProgress"),
    s = e.filter(l => l.status === "completed" && i.get(l.id) !== "completed"),
    o = e.filter(l => l.status === "pending" && !i.has(l.id)),
    a = e.filter(l => l.status === "cancelled" && i.get(l.id) !== "cancelled");
  if (r.length > 0) return r.length === 1 ? {
    action: "Started to-do",
    details: r[0].content
  } : {
    action: `Started ${r.length} to-dos`,
    details: ""
  };
  if (s.length > 0) {
    const l = e.filter(c => c.status === "completed").length;
    return s.length === 1 ? {
      action: `Completed ${l} of ${e.length}`,
      details: s[0].content
    } : {
      action: `Completed ${l} of ${e.length} to-dos`,
      details: ""
    };
  }
  return o.length > 0 ? o.length === 1 ? {
    action: "Added to-do",
    details: o[0].content
  } : {
    action: `Added ${o.length} to-dos`,
    details: ""
  } : a.length > 0 ? a.length === 1 ? {
    action: "Cancelled to-do",
    details: a[0].content
  } : {
    action: `Cancelled ${a.length} to-dos`,
    details: ""
  } : {
    action: "Checked",
    details: "to-do list"
  };
}
var Dsp = L({
  "tool-call-view-model-todo-summary.js"() {
    "use strict";

    E();
  }
});
function Nsp(t, e) {
  return t.length > e ? `${t.slice(0, e - 3)}...` : t;
}
function RCa(t) {
  return t.replace(/ToolCall$/, "").replace(/([A-Z])/g, " $1").trim();
}
function PCa(t) {
  const e = t?.trim() ?? "";
  return e.length === 0 ? "" : /^[0-9]+$/.test(e) ? "shell" : "agent";
}
function a8r(t) {
  const e = t.questions.length;
  if (e > 0) return e;
  const n = t.answers?.length;
  return n !== void 0 && n > 0 ? n : e;
}
function Lsp(t) {
  return t.resourceName ? T2e(t.resourceName) : t.uri ? T2e(t.uri) : t.server ?? "";
}
function l8r(t, e) {
  return Msp(t.previousTodos, t.updatedTodos, e);
}
function uHt(t) {
  return {
    providerIdentifier: t.providerIdentifier ?? "",
    toolName: t.toolName ?? "",
    name: t.rawName ?? ""
  };
}