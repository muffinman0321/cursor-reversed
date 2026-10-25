function iew(t) {
  switch (t) {
    case "failed":
      return Mlt.failed;
    case "ready":
    case "ready-with-warnings":
      return Mlt.ready;
    default:
      return Mlt.settingUp;
  }
}
function rew(t) {
  if (t === void 0) return [];
  const e = [];
  for (const {
    phaseKey: n,
    categoryKey: i
  } of dZg) {
    const r = t.substates[n];
    if (!r.show || r.startedAtMs === void 0) continue;
    const s = r.completedAtMs ?? (r.status === "completed" ? r.startedAtMs : void 0),
      o = s === void 0,
      a = s === void 0 ? void 0 : Math.max(0, s - r.startedAtMs),
      l = g0l(i);
    e.push({
      spanId: `synthetic:${n}`,
      categoryKey: i,
      label: o ? l.runningLabel : l.doneLabel,
      status: o ? "running" : "done",
      startedAtMs: r.startedAtMs,
      endedAtMs: s,
      durationMs: a,
      durationLabel: a === void 0 ? void 0 : CCi(a),
      showDuration: !o && a !== void 0 && !(n === "waitingForWorker" && a === 0),
      logs: [],
      warnings: [],
      warningCount: 0,
      error: void 0,
      children: []
    });
  }
  return e;
}
function sew(t, e) {
  if (t === void 0) return [];
  const n = hZg[e];
  if (n === void 0) return [];
  const i = [];
  for (const r of n) {
    const s = t.substates[r];
    i.push(...oew(r, s));
  }
  return i;
}
function oew(t, e) {
  return e.commands.map(n => {
    const i = n.logs.map(r => ({
      id: `${t}-${n.index}-${r.index}`,
      text: uZg(r.data),
      kind: r.status === "stdin" ? "command" : r.status
    })).filter(r => r.text.length > 0);
    return {
      id: `${t}-${n.index}`,
      lines: i
    };
  }).filter(n => n.lines.length > 0);
}
function uZg(t) {
  const n = t.replace(/\r?\n$/, "").split("\r").filter(i => i.trim() !== "").at(-1) ?? "";
  return n.startsWith("[GIT_TIMING]") ? "" : n.trimEnd();
}
function aew(t, e, n) {
  if (!n) return;
  if (t !== void 0) return t;
  let i, r;
  for (const s of e) s.startedAtMs !== void 0 && (i = i === void 0 ? s.startedAtMs : Math.min(i, s.startedAtMs)), s.endedAtMs !== void 0 && (r = r === void 0 ? s.endedAtMs : Math.max(r, s.endedAtMs));
  return i !== void 0 && r !== void 0 ? {
    startMs: i,
    endMs: r
  } : void 0;
}
var dZg,
  hZg,
  Vjl = L({
    "useCloudAgentWaterfallView.js"() {
      "use strict";

      E(), zo(), _i(), Hu(), f$f(), k$f(), aZg(), dZg = [{
        phaseKey: "hydration",
        categoryKey: "restoreWorkspaceFiles"
      }, {
        phaseKey: "imagePull",
        categoryKey: "pullDockerImages"
      }, {
        phaseKey: "build",
        categoryKey: "dockerBuild"
      }, {
        phaseKey: "extensionInstall",
        categoryKey: "installExtensions"
      }, {
        phaseKey: "waitingForWorker",
        categoryKey: "waitForWorker"
      }], hZg = {
        installDependencies: ["installDependencies", "install"],
        runWorkspaceSetup: ["prepare", "verify"],
        startAgentServices: ["start"]
      };
    }
  });
function lew(t) {
  if (t === void 0 || t === "") return;
  let e;
  try {
    e = new URL(t);
  } catch {
    return;
  }
  if (!(e.protocol !== "https:" || !gZg.some(n => e.hostname.endsWith(n)))) return e.origin;
}
function cew(t) {
  if (t?.teamId === void 0 || t.teamId === "") return;
  const e = encodeURIComponent(t.teamId),
    n = lew(t.messagePermalink);
  let i;
  if (n !== void 0) i = r => `${n}/team/${r}`;else if (t.channelId !== void 0 && t.channelId !== "") {
    const r = encodeURIComponent(t.channelId);
    i = s => `https://app.slack.com/client/${e}/${r}/user_profile/${s}`;
  } else return;
  return r => {
    const s = encodeURIComponent(r);
    return {
      appUrl: `slack://user?team=${e}&id=${s}`,
      webUrl: i(s)
    };
  };
}
function uew(t, e, n) {
  if (t[e - 1] !== ")") return;
  let i = 0;
  for (let r = e - 1; r >= n; r--) {
    const s = t[r];
    if (s === `
`) return;
    if (s === ")") i++;else if (s === "(" && --i === 0) {
      const o = t.slice(r + 1, e - 1).trim();
      return o === "" ? void 0 : {
        start: r,
        name: o
      };
    }
  }
}
function Kjl(t, e) {
  if (e === "") return;
  const n = t[t.length - 1];
  n?.kind === "text" ? t[t.length - 1] = {
    kind: "text",
    text: n.text + e
  } : t.push({
    kind: "text",
    text: e
  });
}
function pZg(t, e) {
  if (!t.includes("<@")) return [{
    kind: "text",
    text: t
  }];
  const n = cew(e),
    i = [];
  let r = 0;
  for (const s of t.matchAll(vZg)) {
    const o = s.index,
      a = s[1],
      l = uew(t, o, r);
    Kjl(i, t.slice(r, l?.start ?? o));
    const c = `@${l?.name ?? a}`;
    n === void 0 ? Kjl(i, c) : i.push({
      kind: "slackUserMention",
      label: c,
      link: n(a)
    }), r = o + s[0].length;
  }
  return Kjl(i, t.slice(r)), i;
}
function mZg(t) {
  return t.map(e => e.kind === "text" ? e.text : e.label).join("");
}
function fZg(t) {
  return mZg(pZg(t, void 0));
}
async function dew(t, e) {
  return (await e(t.appUrl).catch(() => !1)) ? t.appUrl : t.webUrl;
}
var gZg,
  vZg,
  tIs = L({
    "composerHumanRowSlackMentions.js"() {
      "use strict";

      E(), gZg = [".slack.com", ".slack-gov.com"], vZg = /<@([A-Z0-9]+)>/g;
    }
  });
function hew(t, e) {
  const n = vt(() => {
    const i = t();
    return i === "generating" || i === "applying" ? e() : void 0;
  });
  return Wse(n);
}
function pew({
  overrideIsGeneratingAndLast: t,
  bubbleId: e,
  isActiveGeneratingHumanBubbleId: n,
  fallback: i
}) {
  return t !== void 0 ? t : n !== void 0 ? n(e) : i();
}
var _Zg = L({
  "composerHumanMessageGeneratingSelector.js"() {
    "use strict";

    E(), _i();
  }
});
function mew(t) {
  return t.isRateLimitedRetry ? {
    canCancel: !t.isCloudAgent && t.canCancel,
    canViewOutput: !1
  } : t.message === Agl ? {
    canCancel: !t.isCloudAgent,
    canViewOutput: !1
  } : t.message === iRi ? {
    canCancel: !t.isCloudAgent && t.canCancel,
    canViewOutput: !t.isCloudAgent && t.isRemoteSshWorkspace
  } : {
    canCancel: !1,
    canViewOutput: !1
  };
}
var few = L({
  "simulatedThinkingAction.js"() {
    "use strict";

    E(), UEt();
  }
});
import { jsx as gew } from "./react-runtime/react/esm-jsx-runtime-production.js";
function vew({
  label: t,
  rating: e,
  onRatingChange: n
}) {
  return gew(u4k, {
    label: t,
    onRatingChange: n,
    rating: e
  });
}
var _ew = L({
  "AutoRoutingResultDisplay.react.js"() {
    "use strict";

    E(), lp();
  }
});
import { useCallback as bew, useState as yew } from "./react-runtime/react/esm-index-production.js";
import { jsx as Sew } from "./react-runtime/react/esm-jsx-runtime-production.js";
function kew(t, e) {
  e.requestId !== void 0 && t.reportAutoRoutingResultFeedback({
    requestId: e.requestId,
    rating: e.rating,
    source: e.source,
    displayedModelLabel: e.displayedModelLabel
  });
}
function wew({
  bubbleId: t,
  label: e,
  onReport: n
}) {
  const [i, r] = yew(void 0),
    s = bew(o => {
      r(o), n(t, e, o);
    }, [t, e, n]);
  return Sew(vew, {
    label: e,
    onRatingChange: s,
    rating: i
  });
}
var bZg = L({
  "ComposerAutoRoutingResultDisplayRow.react.js"() {
    "use strict";

    E(), _ew();
  }
});
function yZg(t, e) {
  return e === "failed" ? TZg[t] : e === "running" ? wZg[t] : CZg[t];
}
function Cew() {
  return {
    phases: [{
      phase: "creatingWorktree",
      startedAt: Date.now()
    }],
    currentPhase: "creatingWorktree"
  };
}
function Tew(t, e) {
  const n = Date.now();
  return {
    phases: [...t.phases.map(r => r.phase === t.currentPhase && !r.completedAt ? {
      ...r,
      completedAt: n
    } : r), {
      phase: e,
      startedAt: n
    }],
    currentPhase: e
  };
}
function Yjl(t, e) {
  const n = t.phases.find(i => i.phase === e);
  return n ? n.completedAt !== void 0 ? "completed" : "running" : "pending";
}
function SZg(t, e = Date.now()) {
  if (t.completedAt === void 0) return KLi({
    startTimeMs: t.startedAt,
    nowMs: e
  });
  const n = t.completedAt - t.startedAt;
  if (n < 1e3) return;
  const i = Math.round(n / 1e3);
  if (i < 60) return `${i}s`;
  const r = Math.floor(i / 60),
    s = i % 60;
  return s > 0 ? `${r}m ${s}s` : `${r}m`;
}
function Xjl(t, e, n) {
  const i = Date.now(),
    r = t.phases.map(o => {
      const a = o.phase === t.currentPhase,
        l = e === "failed" && a && !o.completedAt;
      return {
        ...o,
        completedAt: o.completedAt ?? i,
        ...(l ? {
          failed: !0
        } : {})
      };
    });
  return {
    type: "worktree-creation",
    startedAt: r[0]?.startedAt ?? i,
    completedAt: i,
    outcome: e,
    phases: r,
    failureMessage: n?.failureMessage,
    scriptOutput: n?.scriptOutput
  };
}
var kZg,
  wZg,
  CZg,
  TZg,
  EZg,
  Qjl = L({
    "worktreeSetupTypes.js"() {
      "use strict";

      E(), XQt(), kZg = ["creatingWorktree", "runningSetupScript"], wZg = {
        creatingWorktree: "Creating worktree",
        runningSetupScript: "Running setup script"
      }, CZg = {
        creatingWorktree: "Created worktree",
        runningSetupScript: "Ran setup script"
      }, TZg = {
        creatingWorktree: "Worktree creation failed",
        runningSetupScript: "Setup script failed"
      }, EZg = 2048;
    }
  });
import { Fragment as Eew, useEffect as Iew, useState as xew } from "./react-runtime/react/esm-index-production.js";
import { jsx as KZt, jsxs as W6i, Fragment as Aew } from "./react-runtime/react/esm-jsx-runtime-production.js";
function IZg({
  durationLabel: t,
  label: e,
  status: n
}) {
  return W6i("div", {
    className: `flex items-center gap-1 ${n === "failed" ? "text-error-foreground" : n === "running" ? "text-foreground/80" : "text-foreground/70"}`,
    style: {
      fontSize: "var(--conversation-font-size, 13px)",
      lineHeight: "var(--conversation-line-height, var(--cursor-line-height-lg, 22px))"
    },
    children: [KZt("span", {
      className: `min-w-0 wrap-break-word ${n === "running" ? "solid-collapsible-shimmer" : ""}`,
      children: e
    }), t !== void 0 && W6i("span", {
      className: n === "failed" ? "text-error-foreground/70" : "text-foreground/55",
      children: [n === "failed" ? "after" : "for", " ", t]
    })]
  });
}
function xZg({
  message: t,
  scriptOutput: e
}) {
  return W6i(Aew, {
    children: [KZt("div", {
      className: "text-error-foreground",
      style: {
        fontSize: "var(--conversation-font-size, 13px)",
        lineHeight: "var(--conversation-line-height, var(--cursor-line-height-lg, 22px))"
      },
      children: t
    }), e !== void 0 && e.length > 0 && KZt("pre", {
      className: "text-foreground/60",
      style: {
        fontSize: "12px",
        whiteSpace: "pre-wrap",
        wordBreak: "break-all",
        maxHeight: "200px",
        overflowY: "auto",
        marginTop: "4px",
        padding: "6px",
        borderRadius: "4px",
        background: "var(--vscode-textCodeBlock-background, rgba(0,0,0,0.1))"
      },
      children: e
    })]
  });
}
function Rew({
  setupHistory: t,
  setupState: e
}) {
  const n = e && (e.status === "setting-up" || e.status === "running-script") ? e.phaseState : void 0,
    i = n !== void 0 || e?.status === "failed" || t.length > 0,
    r = !t.some(c => c.type === "worktree-creation" && c.outcome === "success"),
    s = n === void 0 ? [] : kZg.filter(c => Yjl(n, c) !== "pending"),
    o = r && n !== void 0 && s.some(c => Yjl(n, c) === "running"),
    [a, l] = xew(() => Date.now());
  return Iew(() => {
    if (!o) return;
    const c = window.setInterval(() => {
      l(Date.now());
    }, 1e3);
    return () => {
      window.clearInterval(c);
    };
  }, [o]), i ? W6i("div", {
    "data-local-worktree-setup-row": "",
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "6px",
      paddingInline: "var(--conversation-text-inset, 0px)"
    },
    children: [t.map(c => W6i(Eew, {
      children: [c.phases.map(u => KZt(IZg, {
        durationLabel: SZg(u),
        label: yZg(u.phase, u.failed ? "failed" : "completed"),
        status: u.failed ? "failed" : "completed"
      }, u.phase)), c.outcome === "failed" && c.failureMessage !== void 0 && KZt(xZg, {
        message: c.failureMessage,
        scriptOutput: c.scriptOutput
      })]
    }, `${c.startedAt}-${c.completedAt}`)), r && n !== void 0 && s.map(c => {
      const u = Yjl(n, c),
        d = n.phases.find(p => p.phase === c),
        h = u === "completed" ? "completed" : "running";
      return KZt(IZg, {
        durationLabel: d === void 0 ? void 0 : SZg(d, a),
        label: yZg(c, h),
        status: h
      }, c);
    }), e?.status === "failed" && !t.some(c => c.outcome === "failed") && KZt(xZg, {
      message: e.message,
      scriptOutput: e.scriptOutput
    })]
  }) : null;
}
var Pew = L({
  "ComposerLocalWorktreeSetupRow.react.js"() {
    "use strict";

    E(), Qjl();
  }
});
import { jsx as Mew } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Dew({
  copyToClipboard: t,
  message: e,
  stopShellCommand: n,
  waitSeconds: i
}) {
  return Mew(w4k, {
    copyToClipboard: t,
    message: e,
    stepGap: kRf,
    stopShellCommand: n,
    waitSeconds: i
  });
}
var New = L({
  "ComposerOptimisticPlanningRow.react.js"() {
    "use strict";

    E(), lp(), UEt();
  }
});
async function Lew(t, e, n) {
  if (e.data.isNAL !== !0) return;
  const i = t.composerDataService.getComposerCapability(e, lo.TOOL_FORMER);
  if (!i) return;
  let r = n,
    s = i.getBubbleData(r);
  if (!s || s.tool !== St.RUN_TERMINAL_COMMAND_V2) try {
    await t.composerDataService.loadBubblesByIds(e, [r]), s = i.getBubbleData(r);
  } catch {}
  if (!s || s.tool !== St.RUN_TERMINAL_COMMAND_V2) {
    const _ = await i.getHydratedBubbleByToolCallId(r);
    _?.bubbleData.tool === St.RUN_TERMINAL_COMMAND_V2 && (r = _.bubbleId, s = _.bubbleData);
  }
  if (!s || s.tool !== St.RUN_TERMINAL_COMMAND_V2) return;
  const o = s.toolCallId;
  if (!o) return;
  const a = s.additionalData?.sessionId,
    l = t.toolCallHumanReviewService.getTerminalReviewModelForBubble(e, r),
    c = s.additionalData?.status;
  if (!!a && !s.params?.isBackground && (c === "running" || c === "loading") && a) try {
    t.terminalExecutionService.cancelStream(a);
  } catch {}
  i.setBubbleData(r, {
    status: "cancelled",
    additionalData: {
      ...s.additionalData,
      status: "cancelled"
    }
  }), l?.reset();
  let d = t.instantiationService,
    h;
  const p = t.workspaceCollectionService.getMaterializedWorkspaceIdentifiers(),
    f = e.data.workspaceIdentifier ?? (p.length === 1 ? p[0] : void 0),
    g = f !== void 0 && p.some(_ => _.id === f.id);
  if (f && g) try {
    h = await t.workspaceCollectionService.createWorkspaceReference(f, Oc.Terminal), d = h.object.instantiationService;
  } catch {}
  try {
    await d.invokeFunction(async _ => {
      await _.get(s5).cancelExecByToolCallId(e.data.composerId, o);
    });
  } finally {
    h?.dispose();
  }
}
var Oew = L({
  "cancelRunTerminalFromBubble.js"() {
    "use strict";

    E(), og(), Lu(), C$(), zd();
  }
});
import { jsx as AZg } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Few({
  events: t,
  onOpenUrl: e,
  onUrlContextMenu: n
}) {
  return AZg("div", {
    style: {
      paddingInline: "var(--conversation-text-inset, 0px)"
    },
    children: AZg(EAa, {
      events: t.map(({
        source: i,
        headline: r,
        detail: s,
        url: o
      }) => ({
        source: i,
        headline: r,
        detail: s,
        onOpen: o !== void 0 ? () => e(o) : void 0,
        onContextMenu: o !== void 0 && n !== void 0 ? a => n(a, o) : void 0
      }))
    })
  });
}
var Bew = L({
    "ComposerSubscriptionEvents.react.js"() {
      "use strict";

      E(), Rt();
    }
  }),
  RZg = L({
    "ComposerHumanMessage.css"() {}
  }),
  Uew = L({
    "ComposerFadeOverlay.css"() {}
  });
function kKe(t, e) {
  const n = new Set(),
    i = [];
  for (const r of t) {
    const s = e(r);
    n.has(s) || (n.add(s), i.push(r));
  }
  return i;
}
function jew(t, e, n) {
  const i = new Map(n.map(o => [o.uuid, fus(st.revive(o.uri))])),
    r = e.flatMap(o => {
      const a = i.get(o.uuid);
      if (a === void 0) return [];
      const l = o.plainText ?? o.rawText ?? o.label;
      return [{
        position: o.position,
        serializedText: l,
        path: a
      }];
    }).sort((o, a) => a.position - o.position);
  let s = t;
  for (const {
    position: o,
    serializedText: a,
    path: l
  } of r) s.slice(o, o + a.length) === a && (s = s.slice(0, o) + l + s.slice(o + a.length));
  return s;
}
function $ew(t) {
  return t.some(e => e.type === "skill" && KRn(e.content));
}
function PZg(t, e, n) {
  const i = t.trim();
  if (!(!i.startsWith(e) || !i.endsWith(n))) return i.slice(e.length, i.length - n.length);
}
function MZg(t, e, n) {
  return PZg(t, e, n) !== void 0;
}
function Hew(t) {
  return MZg(t, nIs, iIs) || MZg(t, Jjl, e$l);
}
function DZg(t, e) {
  const n = t.trim(),
    i = e.replace(/\r?\n/g, " ").replace(/\s+/g, " ").trim();
  return [`agent_id=${n}`, `agent_name=${i}`];
}
function Wew(t, e) {
  return [nIs, ...DZg(t, e), iIs].join(`
`);
}
function Zjl(t) {
  if (t?.length) for (const e of t) {
    const n = PZg(e, nIs, iIs);
    if (n === void 0) continue;
    const r = n.split(`
`).map(s => s.trim()).find(s => s.startsWith("agent_name="))?.slice(11).replace(/\r?\n/g, " ").replace(/\s+/g, " ").trim();
    return r && r.length > 0 ? r : void 0;
  }
}
function Gew(t, e) {
  return [Jjl, LZg, ...DZg(t, e), e$l].join(`
`);
}
function BLn(t, e, n, i) {
  const r = SS(t ?? Ly()),
    s = [],
    o = [],
    a = [],
    l = [],
    c = [],
    u = [],
    d = [],
    h = [];
  let p = !1;
  for (const f of e) {
    const g = iTt(f.slashSubject);
    switch (f.type) {
      case "skill":
        {
          const _ = PAf(f.content);
          if (_ !== void 0) {
            o.push({
              filename: f.name,
              content: void 0,
              ...(g !== void 0 ? {
                slashSubject: g
              } : {}),
              parameters: {
                pluginCapability: _
              }
            });
            break;
          }
          if (KRn(f.content)) break;
          s.push({
            filename: JAi(f.id),
            ...(g !== void 0 ? {
              slashSubject: g
            } : {})
          });
          break;
        }
      case "command":
        {
          const _ = HAf(f);
          if (!_) break;
          o.push({
            filename: _,
            content: f.content || void 0,
            ...(g !== void 0 ? {
              slashSubject: g
            } : {})
          });
          break;
        }
      case "subagent":
        {
          const _ = HAf(f);
          if (!_) break;
          a.push({
            name: _,
            uuid: f.id,
            ...(g !== void 0 ? {
              slashSubject: g
            } : {})
          });
          break;
        }
      case "action":
      case "mode":
      case "mention":
      case "heading":
      case "divider":
      case void 0:
        break;
      default:
        {
          const _ = f.type;
          break;
        }
    }
  }
  for (const f of n) {
    const g = f.payload;
    if (f.type === "subagent") {
      h.push(Gew(f.uuid, f.label));
      continue;
    }
    if (f.type === "branch" && g?.case === "branch") {
      const _ = g.content.trim();
      o.push({
        filename: g.commandFilename,
        ...(_.length > 0 ? {
          content: _
        } : {})
      });
      continue;
    }
    if (g?.case === "pastChatSelection") {
      const _ = g.transcriptUri === void 0 ? void 0 : zml(g.transcriptUri);
      _ !== void 0 ? u.push({
        uri: _.toJSON(),
        uuid: f.uuid
      }) : c.push({
        composerId: g.agentId,
        name: g.name
      });
      continue;
    }
    if (g?.case === "fileSelection") {
      const _ = zml(g.uri);
      _ !== void 0 && u.push({
        uri: _.toJSON(),
        uuid: f.uuid
      });
      continue;
    }
    if (g?.case === "folderSelection") {
      d.push({
        relativePath: g.relativePath,
        uuid: f.uuid
      });
      continue;
    }
    if (f.type === "browser") {
      if (RZk(f.payload)) {
        p = !0, o.push({
          filename: NZg
        });
        continue;
      }
      PZk(f.payload) && l.push({
        browserId: f.payload.browserId,
        url: f.payload.url,
        pageTitle: f.payload.pageTitle,
        uuid: f.uuid
      });
    }
  }
  return r.cursorRules = kKe(s, f => f.filename), r.cursorCommands = kKe(o, f => f.filename), r.subagentSelections = kKe(a, f => f.name), r.browserSelections = kKe(l, f => f.browserId), r.composers = kKe([...(r.composers ?? []), ...c], f => f.composerId), r.fileSelections = kKe([...(r.fileSelections ?? []), ...u], f => st.from(f.uri).toString()), r.folderSelections = kKe([...(r.folderSelections ?? []), ...d], f => f.relativePath), r.extraContext = kKe((r.extraContext ?? []).filter(f => !Hew(f)), f => f), h.length > 0 && (r.extraContext = kKe([...r.extraContext, ...h], f => f)), i?.extraContext && i.extraContext.length > 0 && (r.extraContext = kKe([...r.extraContext, ...i.extraContext], f => f)), {
    context: r,
    hasBrowserMention: p
  };
}
var NZg,
  nIs,
  iIs,
  Jjl,
  e$l,
  LZg,
  G6i = L({
    "promptInputCommandContext.js"() {
      "use strict";

      E(), zo(), Sn(), Vml(), N4e(), IM(), BT(), ZAi(), $us(), NZg = "use-browser.md", nIs = "<open_subagent_context>", iIs = "</open_subagent_context>", Jjl = "<user_mentioned_subagent>", e$l = "</user_mentioned_subagent>", LZg = 'The user has "@" mentioned the following subagent in their reply:';
    }
  });
function qew(t, e, n) {
  return t.composerDataService.getToolFormer(e)?.getBubbleData(n.bubbleId)?.tool === St.DELETE_FILE;
}
function zew(t, e, n) {
  const r = t.composerDataService.getToolFormer(e)?.getBubbleData(n.bubbleId);
  if (r?.tool !== St.EDIT_FILE && r?.tool !== St.EDIT_FILE_V2) return !1;
  const s = r.result;
  return s?.afterContentId !== void 0 && s.afterContentId !== "" ? !0 : r.status === "completed" && r.additionalData?.precomputedDiff !== void 0;
}
function Vew(t) {
  const e = t.grouping;
  return e === void 0 ? !1 : e.toolFormerTool === St.DELETE_FILE ? !0 : e.toolFormerTool === St.EDIT_FILE || e.toolFormerTool === St.EDIT_FILE_V2 || e.toolCallCase === "editToolCall" ? e.editLinesAdded !== void 0 || e.editLinesRemoved !== void 0 || e.editIsNewFile === !0 : !1;
}
function Kew(t, e, n) {
  const i = t.composerDataService.getComposerData(e);
  if (i === void 0) return !1;
  const r = t.composerDataService.getComposerBubbleIndex(e, n);
  if (r === -1) return !1;
  for (let s = r + 1; s < i.fullConversationHeadersOnly.length; s++) {
    const o = i.fullConversationHeadersOnly[s],
      a = t.composerDataService.getComposerBubble(e, o.bubbleId);
    if (!a) {
      if (Vew(o)) return !0;
      continue;
    }
    if (qew(t, e, a) || zew(t, e, a)) return !0;
    if (a.type === qr.AI) {
      const l = a.codeBlocks?.filter(c => !c.unregistered);
      if (l?.length && l.some(u => t.composerCodeBlockService.getComposerCodeBlock(e, u.uri, u.codeblockId)?.isNotApplied !== !0)) return !0;
    }
  }
  return !1;
}
function Yew(t, e, n) {
  return t.composerDataService.getComposerBubble(e, n)?.checkpointId !== void 0;
}
function Xew(t, e, n, i) {
  const r = t.composerDataService.getComposerData(e);
  if (r === void 0 || !i || !Yew(t, e, n) || !(ws(() => r.fullConversationHeadersOnly.length > 2) || !r.chatGenerationUUID)) return !1;
  const o = r.currentBubbleId,
    a = o ? t.composerDataService.getComposerBubbleIndex(e, o) : -1,
    l = t.composerDataService.getComposerBubbleIndex(e, n);
  return a === -1 || l !== a;
}
var Qew = L({
  "composerCheckpointMessageShared.js"() {
    "use strict";

    E(), _i(), ju(), Lu();
  }
});
function t$l(t) {
  return t !== null && typeof t == "object" && !Array.isArray(t);
}
function OZg(t) {
  if (!t$l(t)) return !1;
  const e = t.root;
  return t$l(e) && Array.isArray(e.children);
}
function rIs(t) {
  try {
    return OZg(JSON.parse(t));
  } catch {
    return !1;
  }
}
function ULn(t) {
  return t.startsWith("@") ? t.slice(1) : t;
}
function Zew(t, e, n) {
  const i = ULn((n ?? "").trim());
  if (i.length > 0) return t === "folder" ? i.replace(/\/$/u, "") : i;
  const r = ULn(e.trim());
  return t === "folder" ? r.replace(/\/$/u, "") : r;
}
function Jew(t) {
  if (!(!fyr(t) || typeof t.path != "string" || t.path.length === 0)) try {
    return st.revive(t);
  } catch {
    return;
  }
}
function FZg(t) {
  if (!t) return;
  const e = t.trim(),
    n = /\((\d+)(?:\s*-\s*(\d+))?\)\s*$/.exec(e),
    i = /:(\d+)(?:\s*-\s*(\d+))?\s*$/.exec(e),
    r = n ?? i;
  if (!r) return;
  const s = Number(r[1]),
    o = r[2] ? Number(r[2]) : s;
  if (!(!Number.isFinite(s) || !Number.isFinite(o) || s <= 0 || o <= 0)) return {
    startLineNumber: Math.min(s, o),
    endLineNumber: Math.max(s, o)
  };
}
function n$l(t) {
  return t.replace(/\s*\((\d+)(?:\s*-\s*(\d+))?\)\s*$/u, "").replace(/:(\d+)(?:\s*-\s*(\d+))?\s*$/u, "").trim();
}
function i$l(t) {
  const e = t.trim();
  if (e.length !== 0) {
    if ($pn(e, !0)) return EV(st.file(ebt(e)));
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(e)) try {
      return EV(st.parse(e));
    } catch {
      return;
    }
    if (e.startsWith("/")) return EV(st.file(e));
    if (e.includes("/")) return {
      scheme: "file",
      path: e
    };
  }
}
function etw(t) {
  const e = t.metadata?.selection,
    n = Jew(e?.selectionWithoutUuid?.uri ?? e?.uri);
  if (n !== void 0) return EV(n);
  const i = t.storedKey;
  if (i?.startsWith("file:")) try {
    return EV(st.parse(i.substring(5)));
  } catch {}
  const r = n$l(ULn((t.text ?? "").trim())),
    s = n$l(ULn((t.mentionName ?? "").trim()));
  return i$l(r) ?? i$l(s);
}
function ttw(t, e) {
  if (e.case !== "cursor_command") return;
  const n = (t.text ?? "").trim().replace(/^\/+/u, ""),
    i = typeof e.filename == "string" ? e.filename.trim().replace(/\.(?:md|mcp|txt)$/iu, "") : "",
    r = (t.mentionName ?? "").trim().replace(/^\/+/u, ""),
    s = n || i || r;
  if (s.length !== 0) return {
    type: "commandNode",
    attrs: {
      id: t.storedKey || s,
      name: s,
      content: typeof e.content == "string" ? e.content : ""
    }
  };
}
function ntw(t, e) {
  const n = (t.text ?? "").trim().replace(/^\/+/u, "") || (t.mentionName ?? "").trim().replace(/^\/+/u, "");
  return n.length === 0 ? void 0 : {
    type: "commandNode",
    attrs: {
      id: `skill-${(typeof e.filename == "string" ? e.filename.trim() : "") || n}`,
      name: n,
      content: "",
      type: "skill"
    }
  };
}
function itw(t) {
  const e = t.metadata?.uiElementData;
  if (e === void 0) return;
  const n = (t.text ?? "").trim(),
    i = t.mentionName ?? "",
    r = typeof e.element == "string" ? e.element : "",
    s = typeof e.xpath == "string" ? e.xpath : "",
    o = typeof e.textContent == "string" ? e.textContent : "",
    a = typeof e.extra == "string" ? e.extra : "";
  if (n.length === 0 && r.length === 0) return;
  const l = t.storedKey || `lexical:ui-element:${n || r}`;
  return {
    type: "mentionNode",
    attrs: {
      id: l,
      uuid: l,
      label: n || `<${r}>`,
      rawText: i,
      mentionType: "file",
      mentionTypeRaw: "ui-element",
      secondaryText: typeof e.component == "string" && e.component.length > 0 ? e.component : r,
      payload: {
        case: "uiElement",
        element: r,
        xpath: s,
        textContent: o,
        extra: a
      }
    }
  };
}
function rtw(t) {
  const e = ULn((t.mentionName ?? "").trim()).replace(/\s*\(\d+(?:\s*-\s*\d+)?\)$/u, ""),
    n = ULn((t.text ?? "").trim());
  if (!/:\d+(?:-\d+)?$/u.test(n)) return;
  const i = n$l(n),
    r = i$l(i),
    s = FZg(n);
  if (e.length === 0 || r === void 0 || s === void 0) return;
  const o = t.storedKey || `lexical:terminal_selection:${n}`;
  return {
    type: "mentionNode",
    attrs: {
      id: o,
      uuid: o,
      label: e,
      rawText: n,
      mentionType: "code",
      mentionTypeRaw: "terminal_selection",
      secondaryText: s.startLineNumber === s.endLineNumber ? `L${s.startLineNumber}` : `L${s.startLineNumber}-${s.endLineNumber}`,
      payload: {
        case: "codeSelection",
        uri: r,
        range: s,
        filePath: i,
        fileName: i.split(/[/\\]/u).pop() ?? i
      }
    }
  };
}
function stw(t) {
  const e = t.typeaheadType;
  if (t$l(e)) return e.case === "cursor_skill" ? ntw(t, e) : ttw(t, e);
  if (e === "ui-element") return itw(t);
  if (e === "terminal_selection") return rtw(t);
  if (typeof e != "string" || !UZg.has(e)) return;
  const n = t.mentionName ?? "",
    i = Zew(e, n, t.text);
  if (i.length === 0 && n.length === 0) return;
  const r = t.storedKey || `lexical:${e}:${n || i}`,
    s = {
      id: r,
      uuid: r,
      label: i || n,
      rawText: n || i,
      mentionType: e,
      mentionTypeRaw: e
    };
  if (e === "file") {
    const o = etw(t);
    if (o === void 0) return;
    const a = FZg(n || t.text);
    a !== void 0 ? (s.mentionType = "code", s.payload = {
      case: "codeSelection",
      uri: o,
      range: {
        startLineNumber: a.startLineNumber,
        endLineNumber: a.endLineNumber
      }
    }) : s.payload = {
      case: "fileSelection",
      uri: o
    };
  } else e === "folder" ? s.payload = {
    case: "folderSelection",
    relativePath: n || `${i}/`
  } : e === "doc" && (s.payload = {
    case: "docSelection",
    docId: n || i,
    name: i || n
  });
  return {
    type: "mentionNode",
    attrs: s
  };
}
function BZg(t) {
  const e = [];
  for (const n of t) switch (n.type) {
    case "text":
      e.push({
        type: "text",
        text: n.text ?? ""
      });
      break;
    case "linebreak":
      e.push({
        type: "hardBreak"
      });
      break;
    case "mention":
      {
        const i = stw(n);
        if (i === void 0) return;
        e.push(i);
        break;
      }
    default:
      return;
  }
  return e;
}
function otw(t) {
  const e = [];
  for (const n of t) {
    if (n.type === "paragraph") {
      const r = BZg(n.children ?? []);
      if (r === void 0) return;
      e.push({
        type: "paragraph",
        content: r
      });
      continue;
    }
    const i = BZg([n]);
    if (i === void 0) return;
    e.push({
      type: "paragraph",
      content: i
    });
  }
  return e.length > 0 ? e : [{
    type: "paragraph",
    content: []
  }];
}
function atw(t) {
  if (t?.trimStart().startsWith("{") && lG(t) === void 0) try {
    const e = JSON.parse(t);
    if (!OZg(e)) return;
    const n = e.root,
      i = otw(n.children ?? []);
    return i === void 0 ? void 0 : JSON.stringify({
      type: "doc",
      content: i
    });
  } catch {
    return;
  }
}
var UZg,
  ltw = L({
    "projectClassicLexicalRichText.js"() {
      "use strict";

      E(), JR(), Sn(), N4e(), KI(), UZg = new Set(["file", "folder", "doc"]);
    }
  });
function ctw(t, e, n) {
  if (!n) return t ?? e;
  const i = n.replace(/\r?\n/g, " ").replace(/\s+/g, " ").trim() || "Subagent",
    r = Ezm(i),
    s = lG(t) ?? bts(e),
    o = s.content[0],
    a = o?.type === "paragraph" ? o : {
      type: "paragraph",
      content: []
    };
  a !== o && s.content.unshift(a);
  const l = a.content ?? (a.content = []);
  if (l[0]?.type === "mentionNode" && l[0].attrs?.uuid === r.attrs?.uuid) return JSON.stringify(s);
  l.unshift(r);
  const c = l[1];
  return c !== void 0 && (c.type !== "text" || typeof c.text != "string" || c.text.length > 0 && !/^\s/u.test(c.text)) && l.splice(1, 0, {
    type: "text",
    text: " "
  }), JSON.stringify(s);
}
var utw = L({
  "subagentPreviewMention.js"() {
    "use strict";

    E(), KI();
  }
});
function dtw(t) {
  return t.richText || (t.text ?? "");
}
function jZg(t) {
  return t.isSimulatedMsg === !0 && !DKt(t) && !Yus(t);
}
function htw(t) {
  return t.eventNotification === void 0 && XRn(t) === void 0 && !DKt(t) && !jZg(t) && (t.text ?? "").length <= Bki;
}
var $Zg = L({
  "composerHumanRowRoute.js"() {
    "use strict";

    E(), e7(), Bg();
  }
});
function ptw(t) {
  return t.isFindReveal || t.isSubagent && t.isSelected || t.disableResubmits && t.isSelected;
}
var mtw = L({
  "composerHumanRowBodyExpanded.js"() {
    "use strict";

    E();
  }
});
function ftw(t) {
  if (t.eventNotification !== void 0) return {
    kind: "subscription-event",
    event: t.eventNotification
  };
}
function gtw(t) {
  if (t.eventNotification !== void 0 || DKt(t)) return;
  const e = XRn(t);
  if (e !== void 0) return {
    action: e.action,
    ...(e.icon !== void 0 ? {
      icon: e.icon
    } : {}),
    ...(e.href !== void 0 ? {
      href: e.href
    } : {})
  };
}
function vtw(t, e) {
  const n = t?.name?.trim() || void 0;
  return t?.isProjectRoot === !0 && n !== void 0 ? `Sent by ${n}` : e ? "Sent by parent" : n !== void 0 ? `Sent by ${n}` : "Sent by another agent";
}
function _tw(t, e, n) {
  const i = n?.trim() || void 0,
    r = t.sentByAgentId?.trim() || void 0;
  if (r !== void 0 || t.subagentSpawnTaskToolCallId !== void 0) {
    const o = r ?? i,
      a = o !== void 0 ? e.agentSender(o) : void 0;
    return {
      kind: "agent",
      label: vtw(a, r === void 0 || r === i)
    };
  }
  const s = e.senderAttributionEnabled() ? t.senderAttributionLabel : void 0;
  return s !== void 0 ? {
    kind: "user",
    label: s
  } : t.sentByVoiceCall === !0 ? {
    kind: "voice",
    label: "Sent by voice call"
  } : void 0;
}
function btw(t) {
  if (t === void 0 || t.grouping?.hasEventNotification === !0 || !qgl(t)) return !1;
  const e = JPe(t);
  return DKt(e) ? !0 : XRn(e) === void 0;
}
function ytw(t) {
  let e = -1;
  for (let n = t.length - 1; n >= 0; n -= 1) {
    const i = t[n];
    if (i?.grouping?.toolFormerTool === St.TODO_WRITE && i.grouping.toolFormerStatus === "completed") {
      e = n;
      break;
    }
  }
  if (e !== -1) for (let n = e; n >= 0; n -= 1) {
    const i = t[n];
    if (btw(i)) return i?.bubbleId;
  }
}
function Stw(t, e, n) {
  const i = t.fullConversationHeadersOnly,
    r = t.conversationMap,
    s = ws(() => {
      const a = Jc(i),
        l = Jc(r);
      for (let c = e - 1; c >= 0; c -= 1) {
        const u = a[c];
        if (u.grouping?.toolFormerTool === St.TODO_WRITE && u.grouping.toolFormerStatus === "completed") return u.bubbleId;
        const d = l[u.bubbleId];
        if (d?.capabilityType === lo.TOOL_FORMER && d.toolFormerData?.tool === St.TODO_WRITE && d.toolFormerData.status === "completed") return u.bubbleId;
      }
    });
  if (s === void 0) return [];
  const o = n(s);
  return o?.capabilityType === lo.TOOL_FORMER && o.toolFormerData?.tool === St.TODO_WRITE && o.toolFormerData.status === "completed" ? o.toolFormerData.result?.finalTodos ?? [] : [];
}
function HZg(t, e, n) {
  const i = t.filter(c => c.status === "in_progress"),
    r = t.findIndex(c => c.status === "in_progress"),
    s = t.findIndex(c => c.status === "pending"),
    a = n ? t.length - 8 : Math.min(Math.max((r !== -1 ? r : s) - 1, 0), Math.max(t.length - 8, 0)),
    l = t.length <= 9 ? t : t.slice(Math.max(a, 0), Math.max(a, 0) + 8);
  return {
    allCompleted: n,
    completedCount: e,
    displayTodos: l,
    inProgressTodo: i[i.length - 1],
    progress: e / t.length,
    remainingCount: t.length - l.length,
    totalCount: t.length
  };
}
function ktw(t) {
  const e = t.current.filter(s => s.status !== "cancelled");
  if (e.length === 0) return;
  const n = e.filter(s => s.status === "completed").length;
  if (n === e.length) return t.ownsFinishedTodoList ? HZg(e, n, !0) : void 0;
  const r = t.before.filter(s => s.status !== "cancelled" && s.status !== "completed");
  if (!(r.length === 0 || !t.isGeneratingAndLast && !r.some(s => t.current.some(o => o.id === s.id && o.status === "completed")))) return HZg(e, n, !1);
}
function WZg(t, e) {
  const n = dtw(t);
  if (!n) return e;
  if (lG(n) !== void 0) return n;
  const i = atw(n);
  return i !== void 0 ? i : rIs(n) ? rIs(e) ? "" : e : n;
}
function GZg(t) {
  const e = t.text ?? "";
  return rIs(e) ? "" : e;
}
function wtw(t) {
  const e = WZg(t, GZg(t));
  return lG(e) !== void 0 ? e : void 0;
}