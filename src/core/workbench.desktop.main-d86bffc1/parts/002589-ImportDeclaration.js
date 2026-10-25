import { useCallback as LVn, useEffect as miS, useLayoutEffect as bca, useMemo as Jim, useRef as etn, useState as PAt } from "./react-runtime/react/esm-index-production.js";
Ec(), upr(), CC(), Tg(), I(), mi();
import { jsx as erm } from "./react-runtime/react/esm-jsx-runtime-production.js";
function giS({
  events: e,
  onOpenUrl: t,
  onUrlContextMenu: n
}) {
  return erm("div", {
    style: {
      paddingInline: "var(--conversation-text-inset, 0px)"
    },
    children: erm(auu, {
      events: e.map(({
        source: i,
        headline: r,
        detail: s,
        url: o
      }) => ({
        source: i,
        headline: r,
        detail: s,
        onOpen: o !== void 0 ? () => t(o) : void 0,
        onContextMenu: o !== void 0 && n !== void 0 ? a => n(a, o) : void 0
      }))
    })
  });
}
Rit(), I(), ti(), zy(), a_(), Il(), Md(), Nu(), FBn(), I(), Il(), Qt(), LPh(), s$e(), lL(), iT(), uMo(), r2h();
var fiS = "use-browser.md";
function OOe(e, t) {
  const n = new Set(),
    i = [];
  for (const r of e) {
    const s = t(r);
    n.has(s) || (n.add(s), i.push(r));
  }
  return i;
}
var trm = "<open_subagent_context>",
  nrm = "</open_subagent_context>",
  irm = "<user_mentioned_subagent>",
  rrm = "</user_mentioned_subagent>",
  viS = 'The user has "@" mentioned the following subagent in their reply:';
function srm(e, t, n) {
  const i = e.trim();
  if (!(!i.startsWith(t) || !i.endsWith(n))) return i.slice(t.length, i.length - n.length);
}
function orm(e, t, n) {
  return srm(e, t, n) !== void 0;
}
function _iS(e) {
  return orm(e, trm, nrm) || orm(e, irm, rrm);
}
function biS(e, t) {
  const n = e.trim(),
    i = t.replace(/\r?\n/g, " ").replace(/\s+/g, " ").trim();
  return [`agent_id=${n}`, `agent_name=${i}`];
}
function yca(e) {
  if (e?.length) for (const t of e) {
    const n = srm(t, trm, nrm);
    if (n === void 0) continue;
    const r = n.split(`
`).map(s => s.trim()).find(s => s.startsWith("agent_name="))?.slice(11).replace(/\r?\n/g, " ").replace(/\s+/g, " ").trim();
    return r && r.length > 0 ? r : void 0;
  }
}
function yiS(e, t) {
  return [irm, viS, ...biS(e, t), rrm].join(`
`);
}
function SiS(e, t, n, i) {
  const r = PI(e ?? zS()),
    s = [],
    o = [],
    a = [],
    c = [],
    l = [],
    u = [],
    h = [],
    p = [];
  let g = !1;
  for (const f of t) {
    const v = Vtt(f.slashSubject);
    switch (f.type) {
      case "skill":
        {
          const b = RNh(f.content);
          if (b !== void 0) {
            o.push({
              filename: f.name,
              content: void 0,
              ...(v !== void 0 ? {
                slashSubject: v
              } : {}),
              parameters: {
                pluginCapability: b
              }
            });
            break;
          }
          if (d6n(f.content)) break;
          s.push({
            filename: gMo(f.id),
            ...(v !== void 0 ? {
              slashSubject: v
            } : {})
          });
          break;
        }
      case "command":
        {
          const b = i2h(f);
          if (!b) break;
          o.push({
            filename: b,
            content: f.content || void 0,
            ...(v !== void 0 ? {
              slashSubject: v
            } : {})
          });
          break;
        }
      case "subagent":
        {
          const b = i2h(f);
          if (!b) break;
          a.push({
            name: b,
            uuid: f.id,
            ...(v !== void 0 ? {
              slashSubject: v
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
          const b = f.type;
          break;
        }
    }
  }
  for (const f of n) {
    const v = f.payload;
    if (f.type === "subagent") {
      p.push(yiS(f.uuid, f.label));
      continue;
    }
    if (f.type === "branch" && v?.case === "branch") {
      const b = v.content.trim();
      o.push({
        filename: v.commandFilename,
        ...(b.length > 0 ? {
          content: b
        } : {})
      });
      continue;
    }
    if (v?.case === "pastChatSelection") {
      const b = v.transcriptUri === void 0 ? void 0 : MPh(v.transcriptUri);
      b !== void 0 ? u.push({
        uri: b.toJSON(),
        uuid: f.uuid
      }) : l.push({
        composerId: v.agentId,
        name: v.name
      });
      continue;
    }
    if (v?.case === "fileSelection") {
      const b = MPh(v.uri);
      b !== void 0 && u.push({
        uri: b.toJSON(),
        uuid: f.uuid
      });
      continue;
    }
    if (v?.case === "folderSelection") {
      h.push({
        relativePath: v.relativePath,
        uuid: f.uuid
      });
      continue;
    }
    if (f.type === "browser") {
      if (tI_(f.payload)) {
        g = !0, o.push({
          filename: fiS
        });
        continue;
      }
      nI_(f.payload) && c.push({
        browserId: f.payload.browserId,
        url: f.payload.url,
        pageTitle: f.payload.pageTitle,
        uuid: f.uuid
      });
    }
  }
  return r.cursorRules = OOe(s, f => f.filename), r.cursorCommands = OOe(o, f => f.filename), r.subagentSelections = OOe(a, f => f.name), r.browserSelections = OOe(c, f => f.browserId), r.composers = OOe([...(r.composers ?? []), ...l], f => f.composerId), r.fileSelections = OOe([...(r.fileSelections ?? []), ...u], f => Ae.from(f.uri).toString()), r.folderSelections = OOe([...(r.folderSelections ?? []), ...h], f => f.relativePath), r.extraContext = OOe((r.extraContext ?? []).filter(f => !_iS(f)), f => f), p.length > 0 && (r.extraContext = OOe([...r.extraContext, ...p], f => f)), i?.extraContext && i.extraContext.length > 0 && (r.extraContext = OOe([...r.extraContext, ...i.extraContext], f => f)), {
    context: r,
    hasBrowserMention: g
  };
}
uu(), qm(), I(), ti(), Nu(), uu();
function kiS(e, t, n) {
  return e.composerDataService.getToolFormer(t)?.getBubbleData(n.bubbleId)?.tool === ct.DELETE_FILE;
}
function wiS(e, t, n) {
  const r = e.composerDataService.getToolFormer(t)?.getBubbleData(n.bubbleId);
  if (r?.tool !== ct.EDIT_FILE && r?.tool !== ct.EDIT_FILE_V2) return !1;
  const s = r.result;
  return s?.afterContentId !== void 0 && s.afterContentId !== "" ? !0 : r.status === "completed" && r.additionalData?.precomputedDiff !== void 0;
}
function CiS(e) {
  const t = e.grouping;
  return t === void 0 ? !1 : t.toolFormerTool === ct.DELETE_FILE ? !0 : t.toolFormerTool === ct.EDIT_FILE || t.toolFormerTool === ct.EDIT_FILE_V2 || t.toolCallCase === "editToolCall" ? t.editLinesAdded !== void 0 || t.editLinesRemoved !== void 0 || t.editIsNewFile === !0 : !1;
}
function TiS(e, t, n) {
  const i = e.composerDataService.getComposerData(t);
  if (i === void 0) return !1;
  const r = e.composerDataService.getComposerBubbleIndex(t, n);
  if (r === -1) return !1;
  for (let s = r + 1; s < i.fullConversationHeadersOnly.length; s++) {
    const o = i.fullConversationHeadersOnly[s],
      a = e.composerDataService.getComposerBubble(t, o.bubbleId);
    if (!a) {
      if (CiS(o)) return !0;
      continue;
    }
    if (kiS(e, t, a) || wiS(e, t, a)) return !0;
    if (a.type === kr.AI) {
      const c = a.codeBlocks?.filter(l => !l.unregistered);
      if (c?.length && c.some(u => e.composerCodeBlockService.getComposerCodeBlock(t, u.uri, u.codeblockId)?.isNotApplied !== !0)) return !0;
    }
  }
  return !1;
}
function EiS(e, t, n) {
  return e.composerDataService.getComposerBubble(t, n)?.checkpointId !== void 0;
}
function IiS(e, t, n, i) {
  const r = e.composerDataService.getComposerData(t);
  if (r === void 0 || !i || !EiS(e, t, n) || !(yr(() => r.fullConversationHeadersOnly.length > 2) || !r.chatGenerationUUID)) return !1;
  const o = r.currentBubbleId,
    a = o ? e.composerDataService.getComposerBubbleIndex(t, o) : -1,
    c = e.composerDataService.getComposerBubbleIndex(t, n);
  return a === -1 || c !== a;
}
If(), DOh(), Tg(), h9(), I(), wI(), Qt(), s$e(), SF();
var xiS = new Set(["file", "folder", "doc"]);
function Sca(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function arm(e) {
  if (!Sca(e)) return !1;
  const t = e.root;
  return Sca(t) && Array.isArray(t.children);
}
function pwr(e) {
  try {
    return arm(JSON.parse(e));
  } catch {
    return !1;
  }
}
function ttn(e) {
  return e.startsWith("@") ? e.slice(1) : e;
}
function AiS(e, t, n) {
  const i = ttn((n ?? "").trim());
  if (i.length > 0) return e === "folder" ? i.replace(/\/$/u, "") : i;
  const r = ttn(t.trim());
  return e === "folder" ? r.replace(/\/$/u, "") : r;
}
function RiS(e) {
  if (!(!xyi(e) || typeof e.path != "string" || e.path.length === 0)) try {
    return Ae.revive(e);
  } catch {
    return;
  }
}
function crm(e) {
  if (!e) return;
  const t = e.trim(),
    n = /\((\d+)(?:\s*-\s*(\d+))?\)\s*$/.exec(t),
    i = /:(\d+)(?:\s*-\s*(\d+))?\s*$/.exec(t),
    r = n ?? i;
  if (!r) return;
  const s = Number(r[1]),
    o = r[2] ? Number(r[2]) : s;
  if (!(!Number.isFinite(s) || !Number.isFinite(o) || s <= 0 || o <= 0)) return {
    startLineNumber: Math.min(s, o),
    endLineNumber: Math.max(s, o)
  };
}
function kca(e) {
  return e.replace(/\s*\((\d+)(?:\s*-\s*(\d+))?\)\s*$/u, "").replace(/:(\d+)(?:\s*-\s*(\d+))?\s*$/u, "").trim();
}
function wca(e) {
  const t = e.trim();
  if (t.length !== 0) {
    if (igt(t, !0)) return ape(Ae.file(eMe(t)));
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(t)) try {
      return ape(Ae.parse(t));
    } catch {
      return;
    }
    if (t.startsWith("/")) return ape(Ae.file(t));
    if (t.includes("/")) return {
      scheme: "file",
      path: t
    };
  }
}
function MiS(e) {
  const t = e.metadata?.selection,
    n = RiS(t?.selectionWithoutUuid?.uri ?? t?.uri);
  if (n !== void 0) return ape(n);
  const i = e.storedKey;
  if (i?.startsWith("file:")) try {
    return ape(Ae.parse(i.substring(5)));
  } catch {}
  const r = kca(ttn((e.text ?? "").trim())),
    s = kca(ttn((e.mentionName ?? "").trim()));
  return wca(r) ?? wca(s);
}
function DiS(e, t) {
  if (t.case !== "cursor_command") return;
  const n = (e.text ?? "").trim().replace(/^\/+/u, ""),
    i = typeof t.filename == "string" ? t.filename.trim().replace(/\.(?:md|mcp|txt)$/iu, "") : "",
    r = (e.mentionName ?? "").trim().replace(/^\/+/u, ""),
    s = n || i || r;
  if (s.length !== 0) return {
    type: "commandNode",
    attrs: {
      id: e.storedKey || s,
      name: s,
      content: typeof t.content == "string" ? t.content : ""
    }
  };
}
function PiS(e, t) {
  const n = (e.text ?? "").trim().replace(/^\/+/u, "") || (e.mentionName ?? "").trim().replace(/^\/+/u, "");
  return n.length === 0 ? void 0 : {
    type: "commandNode",
    attrs: {
      id: `skill-${(typeof t.filename == "string" ? t.filename.trim() : "") || n}`,
      name: n,
      content: "",
      type: "skill"
    }
  };
}
function LiS(e) {
  const t = e.metadata?.uiElementData;
  if (t === void 0) return;
  const n = (e.text ?? "").trim(),
    i = e.mentionName ?? "",
    r = typeof t.element == "string" ? t.element : "",
    s = typeof t.xpath == "string" ? t.xpath : "",
    o = typeof t.textContent == "string" ? t.textContent : "",
    a = typeof t.extra == "string" ? t.extra : "";
  if (n.length === 0 && r.length === 0) return;
  const c = e.storedKey || `lexical:ui-element:${n || r}`;
  return {
    type: "mentionNode",
    attrs: {
      id: c,
      uuid: c,
      label: n || `<${r}>`,
      rawText: i,
      mentionType: "file",
      mentionTypeRaw: "ui-element",
      secondaryText: typeof t.component == "string" && t.component.length > 0 ? t.component : r,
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
function NiS(e) {
  const t = ttn((e.mentionName ?? "").trim()).replace(/\s*\(\d+(?:\s*-\s*\d+)?\)$/u, ""),
    n = ttn((e.text ?? "").trim());
  if (!/:\d+(?:-\d+)?$/u.test(n)) return;
  const i = kca(n),
    r = wca(i),
    s = crm(n);
  if (t.length === 0 || r === void 0 || s === void 0) return;
  const o = e.storedKey || `lexical:terminal_selection:${n}`;
  return {
    type: "mentionNode",
    attrs: {
      id: o,
      uuid: o,
      label: t,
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
function OiS(e) {
  const t = e.typeaheadType;
  if (Sca(t)) return t.case === "cursor_skill" ? PiS(e, t) : DiS(e, t);
  if (t === "ui-element") return LiS(e);
  if (t === "terminal_selection") return NiS(e);
  if (typeof t != "string" || !xiS.has(t)) return;
  const n = e.mentionName ?? "",
    i = AiS(t, n, e.text);
  if (i.length === 0 && n.length === 0) return;
  const r = e.storedKey || `lexical:${t}:${n || i}`,
    s = {
      id: r,
      uuid: r,
      label: i || n,
      rawText: n || i,
      mentionType: t,
      mentionTypeRaw: t
    };
  if (t === "file") {
    const o = MiS(e);
    if (o === void 0) return;
    const a = crm(n || e.text);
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
  } else t === "folder" ? s.payload = {
    case: "folderSelection",
    relativePath: n || `${i}/`
  } : t === "doc" && (s.payload = {
    case: "docSelection",
    docId: n || i,
    name: i || n
  });
  return {
    type: "mentionNode",
    attrs: s
  };
}
function lrm(e) {
  const t = [];
  for (const n of e) switch (n.type) {
    case "text":
      t.push({
        type: "text",
        text: n.text ?? ""
      });
      break;
    case "linebreak":
      t.push({
        type: "hardBreak"
      });
      break;
    case "mention":
      {
        const i = OiS(n);
        if (i === void 0) return;
        t.push(i);
        break;
      }
    default:
      return;
  }
  return t;
}
function FiS(e) {
  const t = [];
  for (const n of e) {
    if (n.type === "paragraph") {
      const r = lrm(n.children ?? []);
      if (r === void 0) return;
      t.push({
        type: "paragraph",
        content: r
      });
      continue;
    }
    const i = lrm([n]);
    if (i === void 0) return;
    t.push({
      type: "paragraph",
      content: i
    });
  }
  return t.length > 0 ? t : [{
    type: "paragraph",
    content: []
  }];
}
function BiS(e) {
  if (e?.trimStart().startsWith("{") && Tte(e) === void 0) try {
    const t = JSON.parse(e);
    if (!arm(t)) return;
    const n = t.root,
      i = FiS(n.children ?? []);
    return i === void 0 ? void 0 : JSON.stringify({
      type: "doc",
      content: i
    });
  } catch {
    return;
  }
}
SF(), I(), SF();
function UiS(e, t, n) {
  if (!n) return e ?? t;
  const i = n.replace(/\r?\n/g, " ").replace(/\s+/g, " ").trim() || "Subagent",
    r = zYd(i),
    s = Tte(e) ?? Hzi(t),
    o = s.content[0],
    a = o?.type === "paragraph" ? o : {
      type: "paragraph",
      content: []
    };
  a !== o && s.content.unshift(a);
  const c = a.content ?? (a.content = []);
  if (c[0]?.type === "mentionNode" && c[0].attrs?.uuid === r.attrs?.uuid) return JSON.stringify(s);
  c.unshift(r);
  const l = c[1];
  return l !== void 0 && (l.type !== "text" || typeof l.text != "string" || l.text.length > 0 && !/^\s/u.test(l.text)) && c.splice(1, 0, {
    type: "text",
    text: " "
  }), JSON.stringify(s);
}
I(), h9(), Tg();
function $iS(e) {
  return e.richText || (e.text ?? "");
}
function urm(e) {
  return e.isSimulatedMsg === !0 && !K1t(e) && !LMo(e);
}
function HiS(e) {
  return e.eventNotification === void 0 && Xzt(e) === void 0 && !K1t(e) && !urm(e) && (e.text ?? "").length <= tLn;
}
Dit(), I();
function WiS(e) {
  return e.isFindReveal || e.isSubagent && e.isSelected || e.disableResubmits && e.isSelected;
}
function GiS(e) {
  if (e.eventNotification !== void 0) return {
    kind: "subscription-event",
    event: e.eventNotification
  };
}
function jiS(e) {
  if (e.eventNotification !== void 0 || K1t(e)) return;
  const t = Xzt(e);
  if (t !== void 0) return {
    action: t.action,
    ...(t.icon !== void 0 ? {
      icon: t.icon
    } : {}),
    ...(t.href !== void 0 ? {
      href: t.href
    } : {})
  };
}
function ViS(e, t) {
  const n = e?.name?.trim() || void 0;
  return e?.isProjectRoot === !0 && n !== void 0 ? `Sent by ${n}` : t ? "Sent by parent" : n !== void 0 ? `Sent by ${n}` : "Sent by another agent";
}
function qiS(e, t, n) {
  const i = n?.trim() || void 0,
    r = e.sentByAgentId?.trim() || void 0;
  if (r !== void 0 || e.subagentSpawnTaskToolCallId !== void 0) {
    const o = r ?? i,
      a = o !== void 0 ? t.agentSender(o) : void 0;
    return {
      kind: "agent",
      label: ViS(a, r === void 0 || r === i)
    };
  }
  const s = t.senderAttributionEnabled() ? e.senderAttributionLabel : void 0;
  return s !== void 0 ? {
    kind: "user",
    label: s
  } : e.sentByVoiceCall === !0 ? {
    kind: "voice",
    label: "Sent by voice call"
  } : void 0;
}
function ziS(e) {
  if (e === void 0 || e.grouping?.hasEventNotification === !0 || !YMo(e)) return !1;
  const t = BNe(e);
  return K1t(t) ? !0 : Xzt(t) === void 0;
}
function KiS(e) {
  let t = -1;
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const i = e[n];
    if (i?.grouping?.toolFormerTool === ct.TODO_WRITE && i.grouping.toolFormerStatus === "completed") {
      t = n;
      break;
    }
  }
  if (t !== -1) for (let n = t; n >= 0; n -= 1) {
    const i = e[n];
    if (ziS(i)) return i?.bubbleId;
  }
}
function YiS(e, t, n) {
  const i = e.fullConversationHeadersOnly,
    r = e.conversationMap,
    s = yr(() => {
      const a = xl(i),
        c = xl(r);
      for (let l = t - 1; l >= 0; l -= 1) {
        const u = a[l];
        if (u.grouping?.toolFormerTool === ct.TODO_WRITE && u.grouping.toolFormerStatus === "completed") return u.bubbleId;
        const h = c[u.bubbleId];
        if (h?.capabilityType === fs.TOOL_FORMER && h.toolFormerData?.tool === ct.TODO_WRITE && h.toolFormerData.status === "completed") return u.bubbleId;
      }
    });
  if (s === void 0) return [];
  const o = n(s);
  return o?.capabilityType === fs.TOOL_FORMER && o.toolFormerData?.tool === ct.TODO_WRITE && o.toolFormerData.status === "completed" ? o.toolFormerData.result?.finalTodos ?? [] : [];
}
function drm(e, t, n) {
  const i = e.filter(l => l.status === "in_progress"),
    r = e.findIndex(l => l.status === "in_progress"),
    s = e.findIndex(l => l.status === "pending"),
    a = n ? e.length - 8 : Math.min(Math.max((r !== -1 ? r : s) - 1, 0), Math.max(e.length - 8, 0)),
    c = e.length <= 9 ? e : e.slice(Math.max(a, 0), Math.max(a, 0) + 8);
  return {
    allCompleted: n,
    completedCount: t,
    displayTodos: c,
    inProgressTodo: i[i.length - 1],
    progress: t / e.length,
    remainingCount: e.length - c.length,
    totalCount: e.length
  };
}
function XiS(e) {
  const t = e.current.filter(s => s.status !== "cancelled");
  if (t.length === 0) return;
  const n = t.filter(s => s.status === "completed").length;
  if (n === t.length) return e.ownsFinishedTodoList ? drm(t, n, !0) : void 0;
  const r = e.before.filter(s => s.status !== "cancelled" && s.status !== "completed");
  if (!(r.length === 0 || !e.isGeneratingAndLast && !r.some(s => e.current.some(o => o.id === s.id && o.status === "completed")))) return drm(t, n, !1);
}
function hrm(e, t) {
  const n = $iS(e);
  if (!n) return t;
  if (Tte(n) !== void 0) return n;
  const i = BiS(n);
  return i !== void 0 ? i : pwr(n) ? pwr(t) ? "" : t : n;
}
function prm(e) {
  const t = e.text ?? "";
  return pwr(t) ? "" : t;
}
function ZiS(e) {
  const t = hrm(e, prm(e));
  return Tte(t) !== void 0 ? t : void 0;
}
function QiS(e) {
  const {
      bubble: t,
      subagentPreviewName: n
    } = e,
    i = t.text ?? "",
    r = dzi(i),
    s = i.length > tLn;
  if (!(r.trim() !== "" && !s || n !== void 0 && !s)) return {
    body: {
      kind: "placeholder",
      text: s ? "Message is too long to display" : e.imageCount > 0 ? `${e.imageCount} ${e.imageCount === 1 ? "Image" : "Images"}` : e.videoCount > 0 ? `${e.videoCount} ${e.videoCount === 1 ? "Video" : "Videos"}` : e.terminalSelectionCount > 0 ? "Using terminal selections" : "Empty message..."
    }
  };
  const c = hrm(t, r),
    l = n === void 0 ? c : UiS(c, r, n);
  if (Tte(l) !== void 0) return {
    body: {
      kind: "tiptap",
      content: l
    }
  };
  if (l.trim() === "" || pwr(l)) return {
    body: {
      kind: "placeholder",
      text: "Empty message..."
    }
  };
  const u = qim(l, e.slack);
  return {
    body: {
      kind: "plain",
      text: zim(u),
      parts: u
    }
  };
}
var Cca = {
  dimmed: !1,
  pointerEventsNone: !1,
  hiddenSimulated: !1,
  humanMessageStyle: void 0,
  isSticky: !1,
  stickyExempt: !1,
  isBeingEdited: !1,
  isSelected: !1,
  disableResubmits: !0,
  cloudReadonlyStandalone: !1,
  clickAction: "none",
  isPlanMode: !1,
  slackDisplay: void 0,
  simulatedAction: void 0,
  body: {
    kind: "placeholder",
    text: ""
  },
  bodyExpanded: !1,
  images: [],
  videos: [],
  slackThreads: [],
  senderAttribution: void 0,
  showStopButton: !1,
  showRestoreButton: !1,
  stopKeybinding: void 0,
  showCheckedOutChip: !1,
  showGlassPromptContextMenu: !1,
  todoAdjacentLayout: !1,
  todoSummary: void 0,
  planExecution: void 0
};
function JiS(e) {
  const {
      runtime: t,
      bubbleId: n
    } = e,
    i = t.messageContext,
    r = t.composerDataHandle(),
    s = i.currentComposer(),
    o = t.getBubble(n),
    a = t.getBubbleIndex(n),
    c = NOh(s, i.projectHumanBubbleLane?.()),
    l = i.enableStickyHumanMessages?.() === !0,
    u = {
      bubbleId: n,
      serverBubbleId: o?.serverBubbleId,
      messageIndex: a,
      location: i.location(),
      hideHumanMessages: i.hideHumanMessages() === !0,
      stickyEnabled: l,
      isStandalone: t.isStandalone(),
      inProjectBubbleLane: c,
      filledBubble: c && !l && t.projectFilledBubbleEnabled(),
      isSubagent: i.isSubagent?.() ?? (s.subagentInfo !== void 0 && s.isBestOfNSubcomposer !== !0)
    };
  if (o === void 0 || o.isPlaceholder === !0) return {
    ...u,
    ...Cca,
    state: o?.failedToLoad === !0 ? "failed" : "placeholder"
  };
  if (o.failedToLoad === !0) return {
    ...u,
    ...Cca,
    state: "failed"
  };
  const h = i.isEditingBubbleId?.(n) ?? s.editingBubbleId === n,
    p = s.subagentInfo?.subagentTypeName,
    g = p === "bugbot" || p === "security-review",
    f = t.agentReference(),
    v = f?.header?.source,
    b = v === "cloud",
    y = b && t.cloudAgentResubmitGateEnabled() && Sko(o) !== void 0,
    w = b ? !y : v === "claude-code",
    E = GiS(o),
    x = E === void 0 ? jiS(o) : void 0;
  if (g && x === void 0) return {
    ...u,
    ...Cca,
    state: "suppressed",
    isBeingEdited: h
  };
  const A = ynS(() => s, n, i.isSelectedBubbleId),
    M = znS({
      overrideIsGeneratingAndLast: void 0,
      bubbleId: n,
      isActiveGeneratingHumanBubbleId: i.isActiveGeneratingHumanBubbleId,
      fallback: () => s.status === "generating" && (i.isLastHumanBubbleId?.(n) ?? t.isLastHumanBubble(n))
    }),
    D = !h && t.isExecutionBlockedByReview(n),
    L = i.afterMinCurrentEditBubbleIdx() !== -1 && i.afterMinCurrentEditBubbleIdx() <= a,
    O = o.isOptimistic === !0 && (Qzi(o) || o.isPendingInterrupt === !0),
    F = o.context?.selectedImages ?? [],
    H = (o.context?.selectedVideos ?? []).map(Re => ({
      id: Re.uuid,
      name: Re.filename,
      path: Re.path,
      loadedAt: Re.loadedAt
    })),
    B = o.context?.terminalSelections?.length ?? 0,
    G = yca(o.context?.extraContext),
    j = [];
  let q = 0;
  for (const Re of o.capabilityContexts ?? []) if (Re.data.case === "slackIntegration") {
    const Ne = (Re.data.value?.thread ?? "").split(`
`);
    j.push({
      key: `slack-thread-${q}`,
      lines: Ne.map((Ke, qe) => ({
        key: `slack-line-${q}-${qe}`,
        text: Ke
      }))
    }), q += 1;
  }
  t.checkpointRevision();
  const z = yr(() => TiS(t.checkpointReadServices, r, n)),
    Y = IiS(t.checkpointReadServices, r, n, z),
    Z = s.createdFromBackgroundAgent?.bcId !== void 0 || t.resolvedBcId() !== void 0,
    X = M && !c,
    K = i.isCurrentBubbleId?.(n) ?? s.currentBubbleId === n,
    Q = K1t(o),
    te = Q ? o.checkpointId !== void 0 && !K && !M : Y && !M,
    ee = x === void 0 && !u.isSubagent && (X || te) && !Z,
    ne = s.currentBubbleId ? t.getBubbleIndex(s.currentBubbleId) : -1,
    oe = ne !== -1 && a > ne,
    ce = x !== void 0 || h ? "none" : w ? "select" : u.isSubagent ? "expand" : oe ? "revert-after-checkout" : "edit",
    le = w && u.isStandalone,
    ue = WiS({
      isSubagent: u.isSubagent,
      isSelected: A,
      disableResubmits: w,
      isFindReveal: i.isFindRevealBubbleId?.(n) === !0
    }),
    de = s.todos ?? [],
    pe = de.some(Re => Re.status !== "cancelled") && de.every(Re => Re.status === "completed" || Re.status === "cancelled");
  s.fullConversationHeadersOnly.length, s.subagentInfo?.conversationLengthAtSpawn;
  const fe = pe && yr(() => KiS(Y1t({
      fullConversationHeadersOnly: xl(s.fullConversationHeadersOnly),
      subagentInfo: s.subagentInfo
    })) === n),
    me = XiS({
      before: pe ? [] : YiS(s, a, t.getBubble),
      current: de,
      isGeneratingAndLast: M,
      ownsFinishedTodoList: fe
    }),
    Ce = t.isGlass && KMo({
      composer: s
    }) === "enabled",
    ye = me !== void 0,
    ke = Ce ? void 0 : me;
  return {
    ...u,
    state: "visible",
    hiddenSimulated: E === void 0 && x === void 0 && urm(o),
    slackDisplay: E,
    simulatedAction: x,
    dimmed: x === void 0 && (O || D || L),
    pointerEventsNone: x === void 0 && D,
    humanMessageStyle: x === void 0 ? i.humanMessageStyle() : void 0,
    isSticky: i.isStickyHumanBubbleId?.(n) ?? !1,
    stickyExempt: gA_(o),
    isBeingEdited: x === void 0 && h,
    isSelected: A,
    disableResubmits: w,
    cloudReadonlyStandalone: le,
    clickAction: ce,
    isPlanMode: o.unifiedMode === P8e.PLAN,
    ...QiS({
      bubble: o,
      subagentPreviewName: G,
      imageCount: F.length,
      videoCount: H.length,
      terminalSelectionCount: B,
      slack: f?.backgroundComposerData?.externalSourceMetadata?.slack
    }),
    bodyExpanded: ue,
    images: F,
    videos: H,
    slackThreads: j,
    senderAttribution: qiS(o, t, s.subagentInfo?.parentComposerId?.trim() || t.parentAgentId()),
    showStopButton: ee && X,
    showRestoreButton: ee && te,
    stopKeybinding: t.cancelStepKeybindingLabel(),
    showCheckedOutChip: !Q && !u.isSubagent && !Y && K,
    showGlassPromptContextMenu: u.isStandalone && t.isGlass,
    todoAdjacentLayout: ye,
    todoSummary: ke,
    planExecution: Q ? {
      executionLabel: _kh({
        inParallel: o.simulatedMsgReason === Jp.BUILD_IN_PARALLEL
      }),
      explicitPlanTitle: o.planTitle,
      planUri: o.planUri,
      todos: s.todos ?? [],
      isCheckedOutToThisBubble: K
    } : void 0
  };
}
I();
function erS(e, t) {
  return e.shiftKey || t?.isCollapsed === !1;
}
I(), mi(), gH();
import { jsx as trS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function nrS(e, t) {
  const n = y7t(e.payload);
  return n?.case !== "pastChatSelection" || gTe(n.agentId) === void 0 ? t : {
    ...t,
    action: {
      kind: "openChat",
      agentId: n.agentId
    }
  };
}
function irS(e, t) {
  return e.action.kind === "openChat" ? trS(aaa, {
    agentId: e.action.agentId,
    children: t
  }) : t;
}
I();
import { jsx as rrS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function srS({
  label: e,
  link: t,
  openSlackUserMention: n
}) {
  const i = r => {
    r.preventDefault(), r.stopPropagation(), n(t);
  };
  return rrS("a", {
    className: "glass-l1v4ol glass-1hl2dhg glass-1ypdohk",
    "data-slack-mention": "",
    href: t.webUrl,
    title: "Open in Slack",
    onClick: i,
    children: e
  });
}
I();
import { useMemo as orS } from "./react-runtime/react/esm-index-production.js";
Jhe(), I(), mi(), xo(), hm();
import { useCallback as cI, useEffect as bat, useId as arS, useMemo as EQ, useRef as ntn, useState as Tca } from "./react-runtime/react/esm-index-production.js";
I(), mi();
import { c as itn } from "./react-runtime/react/esm-compiler-runtime-production.js";
ro();
import { useEffect as crS, useRef as NVn } from "./react-runtime/react/esm-index-production.js";
I(), YG(), I(), m9();
var lrS = "openIde",
  mkC = `glass.${lrS}`,
  urS = "newAgentFromKeyboard",
  gkC = `glass.${urS}`,
  drS = "openWorkspace",
  fkC = `glass.${drS}`,
  hrS = "togglePanel",
  vkC = `glass.${hrS}`,
  prS = "enterEditorPanelFullscreen",
  _kC = `glass.${prS}`,
  mrS = "exitEditorPanelFullscreen",
  bkC = `glass.${mrS}`,
  grS = "toggleSidebarFromKeyboard",
  ykC = `glass.${grS}`,
  frS = "openPalette",
  SkC = `glass.${frS}`,
  vrS = "openFilePrioritizedPalette",
  kkC = `glass.${vrS}`,
  _rS = "openAgentPrioritizedPalette",
  wkC = `glass.${_rS}`,
  brS = "openBrowserTab",
  CkC = `glass.${brS}`,
  yrS = "toggleTerminal",
  TkC = `glass.${yrS}`,
  SrS = "openFilesTab",
  EkC = `glass.${SrS}`,
  krS = "toggleFileTreeSidebar",
  IkC = `glass.${krS}`,
  wrS = "filesNavigateBack",
  xkC = `glass.${wrS}`,
  CrS = "filesNavigateForward",
  AkC = `glass.${CrS}`,
  TrS = "toggleTileFullscreen",
  RkC = `glass.${TrS}`,
  ErS = "closeGlassCustomize",
  MkC = `glass.${ErS}`,
  IrS = "closeGlassAutomations",
  DkC = `glass.${IrS}`,
  xrS = "openProjectSelector",
  PkC = `glass.${xrS}`,
  ArS = "openInstanceSelector",
  LkC = `glass.${ArS}`,
  RrS = "openBranchSelector",
  NkC = `glass.${RrS}`,
  MrS = "newTab",
  OkC = `glass.${MrS}`,
  DrS = "newProjectSubagent",
  FkC = `glass.${DrS}`,
  PrS = "showOutputChannelTab",
  BkC = `glass.${PrS}`,
  LrS = "hideChatFind",
  UkC = `glass.${LrS}`,
  NrS = "nextChatFindMatch",
  $kC = `glass.${NrS}`,
  OrS = "previousChatFindMatch",
  HkC = `glass.${OrS}`,
  FrS = "hideFileGoToLine",
  WkC = `glass.${FrS}`,
  BrS = "hideMarkdownPreviewFind",
  GkC = `glass.${BrS}`,
  UrS = "nextMarkdownPreviewFindMatch",
  jkC = `glass.${UrS}`,
  $rS = "previousMarkdownPreviewFindMatch",
  VkC = `glass.${$rS}`,
  HrS = "showPlanFind",
  qkC = `glass.${HrS}`,
  WrS = "hidePlanFind",
  zkC = `glass.${WrS}`,
  GrS = "nextPlanFindMatch",
  KkC = `glass.${GrS}`,
  jrS = "previousPlanFindMatch",
  YkC = `glass.${jrS}`,
  VrS = "showProjectNotesFind",
  XkC = `glass.${VrS}`,
  qrS = "hideBrowserFind",
  ZkC = `glass.${qrS}`,
  zrS = "nextBrowserFindMatch",
  QkC = `glass.${zrS}`,
  KrS = "previousBrowserFindMatch",
  JkC = `glass.${KrS}`,
  YrS = "buildPlan",
  ewC = `glass.${YrS}`,
  XrS = "openPlanBuildMenu",
  twC = `glass.${XrS}`,
  ZrS = "openActionMenu",
  nwC = `glass.${ZrS}`,
  QrS = "changeToPlan",
  iwC = `glass.${QrS}`,
  JrS = "changeToAgent",
  rwC = `glass.${JrS}`,
  esS = "changeToDebug",
  swC = `glass.${esS}`,
  tsS = "settings",
  owC = `glass.${tsS}`,
  nsS = "closeGlassSettings",
  awC = `glass.${nsS}`,
  isS = "openActionsPalette",
  cwC = `glass.${isS}`,
  rsS = "cyclePaletteFilterNext",
  lwC = `glass.${rsS}`,
  ssS = "cyclePaletteFilterPrev",
  uwC = `glass.${ssS}`,
  osS = "keybindingHelp",
  dwC = `glass.${osS}`,
  asS = "remoteSshOpenConfigFile",
  hwC = `glass.${asS}`,
  csS = "resetAllOverrides",
  pwC = `glass.${csS}`,
  lsS = "focusInput",
  mwC = `glass.${lsS}`,
  usS = "debugTrayProceed",
  gwC = `glass.${usS}`,
  dsS = "debugTrayMarkFixed",
  fwC = `glass.${dsS}`,
  hsS = "branchMismatchTrayUseCurrent",
  vwC = `glass.${hsS}`,
  psS = "branchMismatchTrayCheckout",
  _wC = `glass.${psS}`,
  msS = "branchMismatchTrayCancel",
  bwC = `glass.${msS}`,
  gsS = "branchMismatchTrayViewChanges",
  ywC = `glass.${gsS}`,
  fsS = "planTrayBuild",
  SwC = `glass.${fsS}`,
  vsS = "planTrayView",
  kwC = `glass.${vsS}`,
  _sS = "switchModeTrayAccept",
  wwC = `glass.${_sS}`,
  bsS = "questionnaireTrayContinueOrSubmit",
  CwC = `glass.${bsS}`,
  ysS = "pluginTrayPrimaryAction",
  TwC = `glass.${ysS}`,
  SsS = "pluginTrayPrimaryActionEmptyWorkspace",
  EwC = `glass.${SsS}`,
  ksS = "queueRowEdit",
  IwC = `glass.${ksS}`,
  wsS = "queueRowSend",
  xwC = `glass.${wsS}`,
  CsS = "queueRowRemove",
  AwC = `glass.${CsS}`,
  TsS = "archiveActiveAgent",
  RwC = `glass.${TsS}`,
  EsS = "abortChat",
  mrm = `glass.${EsS}`,
  IsS = "openModelPicker",
  MwC = `glass.${IsS}`,
  xsS = "cycleModelParameter",
  DwC = `glass.${xsS}`,
  AsS = "toggleAgentPin",
  PwC = `glass.${AsS}`,
  RsS = "splitTileHorizontalFromKeyboard",
  LwC = `glass.${RsS}`,
  MsS = "splitTileVerticalFromKeyboard",
  NwC = `glass.${MsS}`,
  DsS = "removeTileFromTilesetFromKeyboard",
  OwC = `glass.${DsS}`,
  PsS = "openActiveAgentInNewWindow",
  FwC = `glass.${PsS}`,
  LsS = "refreshDiffTab",
  BwC = `glass.${LsS}`,
  NsS = "editPullRequestTitle",
  UwC = `glass.${NsS}`,
  OsS = "collapseOrExpandAllDiffFiles",
  $wC = `glass.${OsS}`,
  FsS = "toggleDesignMode",
  HwC = `glass.${FsS}`,
  BsS = "canvas.zoomIn",
  WwC = `glass.${BsS}`,
  UsS = "canvas.zoomOut",
  GwC = `glass.${UsS}`,
  $sS = "canvas.resetZoom",
  jwC = `glass.${$sS}`,
  HsS = "openWorkspaceSearch",
  VwC = `glass.${HsS}`,
  WsS = "getActiveFileTabUri",
  qwC = `glass.${WsS}`,
  GsS = "addProjectItemToGlassComposer",
  zwC = `glass.${GsS}`,
  jsS = "askSelectionInGlassSideChat",
  KwC = `glass.${jsS}`,
  VsS = "createSideChat",
  YwC = `glass.${VsS}`,
  qsS = "openExistingSideChat",
  XwC = `glass.${qsS}`,
  zsS = "newAgentWithContext",
  ZwC = `glass.${zsS}`,
  KsS = "approvePendingShellTool",
  QwC = `glass.${KsS}`,
  YsS = "approvePendingShellToolAllowlist",
  JwC = `glass.${YsS}`,
  XsS = "agentNavigateBack",
  eCC = `glass.${XsS}`,
  ZsS = "agentNavigateForward",
  tCC = `glass.${ZsS}`,
  QsS = "holdToTalk",
  JsS = `glass.${QsS}`,
  eoS = "toggleDevPerformanceBar",
  nCC = `glass.${eoS}`,
  toS = "showStorageBreakdown",
  iCC = `glass.${toS}`;
I(), Ct();
import { c as noS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import "./react-runtime/react/esm-index-production.js";
I(), Mn(), nt(), ao();
var Eca = vn("glassKeybindingService"),
  Ica = class {
    constructor(e) {
      this._keybindingService = e;
    }
    get vscodeService() {
      return this._keybindingService;
    }
    get inChordMode() {
      return this._keybindingService.inChordMode;
    }
    get inKeybindingHoldMode() {
      return this._keybindingService.inKeybindingHoldMode;
    }
    get onDidUpdateKeybindings() {
      return this._keybindingService.onDidUpdateKeybindings;
    }
    get onDidDispatchKeybinding() {
      return this._keybindingService.onDidDispatchKeybinding;
    }
    resolveKeybinding(e) {
      return this._keybindingService.resolveKeybinding(e);
    }
    resolveKeyboardEvent(e) {
      return this._keybindingService.resolveKeyboardEvent(e);
    }
    dispatchEventWithContext(e, t) {
      return this._keybindingService.dispatchEventWithContext(e, t);
    }
    mightDispatch(e) {
      return this._keybindingService.mightDispatch(e);
    }
    softDispatch(e, t, n, i) {
      return this._keybindingService.softDispatch(e, t, n, i);
    }
    enableKeybindingHoldMode(e) {
      return this._keybindingService.enableKeybindingHoldMode(e);
    }
    resetKeybindingHoldMode() {
      this._keybindingService.resetKeybindingHoldMode();
    }
    lookupDefaultKeybindingItems(e) {
      return this._keybindingService.lookupDefaultKeybindingItems(e);
    }
    lookupKeybinding(e, t, n) {
      return this._keybindingService.lookupKeybinding(e, t, n);
    }
  };
Ica = re([C(0, Yr)], Ica), un(Eca, Ica, 1), I(), Jt(), jg(), ro(), ii(), Ct(), Xre(), we(), qn(), Rss(), wd(), sf(), Mn(), nt(), ob(), Id(), T8(), q$o(), I(), nt();
var grm = Zu("promptInputFocusRegistry"),
  ioS = {
    setFocused(e) {},
    setCursorInList(e) {},
    dispose() {}
  };
jI(), I(), gn(), Ct(), we(), L1(), Z4n();