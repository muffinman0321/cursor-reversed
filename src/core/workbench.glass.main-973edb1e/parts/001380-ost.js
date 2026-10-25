function ost(t) {
  const e = CkS(222),
    {
      row: n,
      activityStepGap: i,
      activityGroupControl: r,
      workGroupControl: s,
      notificationControl: o,
      insetRow: a
    } = t,
    l = a === void 0 ? !0 : a,
    c = VI();
  let u;
  e[0] !== n.sourceIds[0] ? (u = (h, p) => Lgp(h, {
    ...p,
    messageId: n.sourceIds[0]
  }), e[0] = n.sourceIds[0], e[1] = u) : u = e[1];
  const d = u;
  switch (n.kind) {
    case "human":
      {
        const h = c.messageLayout === "opposed",
          p = n.entry.display;
        let f;
        e[2] !== c || e[3] !== p ? (f = p === void 0 ? void 0 : c.renderHumanRow?.(p), e[2] = c, e[3] = p, e[4] = f) : f = e[4];
        const g = f,
          _ = h ? n.humanBubbleConnections : void 0;
        let b;
        e[5] !== g || e[6] !== _?.above || e[7] !== _?.below || e[8] !== p?.presentation || e[9] !== h || e[10] !== n.entry.message ? (b = g == null ? aC(eSS, {
          connectedAbove: _?.above,
          connectedBelow: _?.below,
          hug: h,
          message: n.entry.message
        }) : p?.presentation === "bare" ? g : aC(aop, {
          connectedAbove: _?.above,
          connectedBelow: _?.below,
          hug: h,
          children: g
        }), e[5] = g, e[6] = _?.above, e[7] = _?.below, e[8] = p?.presentation, e[9] = h, e[10] = n.entry.message, e[11] = b) : b = e[11];
        const y = b;
        let S;
        e[12] !== h || e[13] !== d ? (S = d("agent-transcript-row-human", {
          inset: !1,
          opposedMessageHuman: h
        }), e[12] = h, e[13] = d, e[14] = S) : S = e[14];
        let k;
        e[15] !== h ? (k = h ? {
          "data-opposed-message-human": ""
        } : {}, e[15] = h, e[16] = k) : k = e[16];
        let w;
        return e[17] !== y || e[18] !== S || e[19] !== k ? (w = aC("div", {
          ...S,
          ...k,
          children: y
        }), e[17] = y, e[18] = S, e[19] = k, e[20] = w) : w = e[20], w;
      }
    case "subscriptionEvents":
      {
        const h = c.onSubscriptionEventOpen ?? c.onUrlClick,
          p = c.onLinkTargetContextMenu;
        let f;
        if (e[21] !== p || e[22] !== h || e[23] !== n.events) {
          let S;
          e[25] !== p || e[26] !== h ? (S = k => {
            const w = k.url,
              T = w !== void 0 && h !== void 0 ? () => h(w) : void 0;
            return {
              source: k.source,
              headline: k.headline,
              detail: k.detail,
              ...(T !== void 0 ? {
                onOpen: T
              } : {}),
              ...(w !== void 0 && p !== void 0 ? {
                onContextMenu: I => p(I.nativeEvent, {
                  kind: "url",
                  href: w,
                  open: T
                })
              } : {})
            };
          }, e[25] = p, e[26] = h, e[27] = S) : S = e[27], f = n.events.map(S), e[21] = p, e[22] = h, e[23] = n.events, e[24] = f;
        } else f = e[24];
        const g = f;
        let _;
        e[28] !== l || e[29] !== d ? (_ = d("agent-transcript-row-subscription-events", {
          inset: l
        }), e[28] = l, e[29] = d, e[30] = _) : _ = e[30];
        let b;
        e[31] !== g ? (b = aC(EAa, {
          events: g
        }), e[31] = g, e[32] = b) : b = e[32];
        let y;
        return e[33] !== _ || e[34] !== b ? (y = aC("div", {
          ..._,
          children: b
        }), e[33] = _, e[34] = b, e[35] = y) : y = e[35], y;
      }
    case "assistantMarkdown":
      {
        const h = c.messageLayout === "opposed";
        if (n.entry.loadFailed === !0) {
          let S;
          e[36] !== l || e[37] !== d ? (S = d("agent-transcript-row-markdown", {
            markdown: !0,
            inset: l
          }), e[36] = l, e[37] = d, e[38] = S) : S = e[38];
          let k;
          e[39] === Symbol.for("react.memo_cache_sentinel") ? (k = aC(DC, {
            action: "Unable to load this message"
          }), e[39] = k) : k = e[39];
          let w;
          return e[40] !== S ? (w = aC("div", {
            ...S,
            children: k
          }), e[40] = S, e[41] = w) : w = e[41], w;
        }
        let p;
        e[42] !== c.copyToClipboard || e[43] !== n.entry.isStreaming || e[44] !== n.entry.markdown ? (p = aC(E8r, {
          message: n.entry.markdown,
          copyText: c.copyToClipboard,
          isStreaming: n.entry.isStreaming,
          allowMermaid: !0
        }), e[42] = c.copyToClipboard, e[43] = n.entry.isStreaming, e[44] = n.entry.markdown, e[45] = p) : p = e[45];
        const f = p,
          g = h ? n.sentBubbleConnections : void 0,
          _ = g?.above === !0 && K5e.sentMessageBubbleConnectedAbove,
          b = g?.below === !0 && K5e.sentMessageBubbleConnectedBelow;
        let y;
        if (e[46] !== f || e[47] !== l || e[48] !== h || e[49] !== n.entry.isStreaming || e[50] !== n.entry.markdown || e[51] !== n.entry.reservedMinHeight || e[52] !== n.messageActions || e[53] !== d || e[54] !== g?.above || e[55] !== g?.below || e[56] !== _ || e[57] !== b) {
          const S = [K5e.sentMessageBubble, _, b],
            k = n.entry.isStreaming !== !0 && n.entry.markdown.trim().length === 0 ? n.entry.reservedMinHeight : void 0;
          let w;
          e[59] !== l || e[60] !== d || e[61] !== k ? (w = d("agent-transcript-row-markdown", {
            markdown: !0,
            inset: l,
            minHeight: k
          }), e[59] = l, e[60] = d, e[61] = k, e[62] = w) : w = e[62], y = aC("div", {
            ...w,
            children: h && n.messageActions !== void 0 && n.entry.markdown.trim().length > 0 ? wkS("div", {
              ...{
                0: {
                  className: "ui-78zum5 ui-uk3077 ui-vptqrk ui-euugli ui-1dgz34e ui-n6xul0 ui-1siixho ui-1vo6pt1"
                },
                1: {
                  className: "ui-78zum5 ui-uk3077 ui-vptqrk ui-euugli ui-1vo6pt1 ui-17k20vh"
                }
              }[(n.messageActions.isLatestMessage === !0) << 0],
              children: [aC("div", {
                "data-connected-above": g?.above === !0 ? "" : void 0,
                "data-connected-below": g?.below === !0 ? "" : void 0,
                "data-sent-message-bubble": "",
                ...yn(S, K5e.sentMessageBubbleInActionsLine),
                children: f
              }), aC("div", {
                className: "ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-4h82vs",
                children: aC(FSS, {
                  context: n.messageActions
                })
              })]
            }) : h ? aC("div", {
              "data-connected-above": g?.above === !0 ? "" : void 0,
              "data-connected-below": g?.below === !0 ? "" : void 0,
              "data-sent-message-bubble": "",
              ...yn(S),
              children: f
            }) : f
          }), e[46] = f, e[47] = l, e[48] = h, e[49] = n.entry.isStreaming, e[50] = n.entry.markdown, e[51] = n.entry.reservedMinHeight, e[52] = n.messageActions, e[53] = d, e[54] = g?.above, e[55] = g?.below, e[56] = _, e[57] = b, e[58] = y;
        } else y = e[58];
        return y;
      }
    case "activity":
      {
        const h = n.entry.lane !== "shell" && n.entry.step.type === "tool-call" && n.entry.step.approval?.status !== "pending" && n.entry.step.toolCallVm.case !== "createPlanToolCall";
        let p;
        e[63] !== i || e[64] !== l || e[65] !== d || e[66] !== h ? (p = d("agent-transcript-row-activity", {
          inset: l,
          toolContentGap: !0,
          cardOutdent: h,
          stepGap: i
        }), e[63] = i, e[64] = l, e[65] = d, e[66] = h, e[67] = p) : p = e[67];
        let f;
        e[68] !== n.entry ? (f = aC(dEa, {
          children: aC(UIa, {
            defaultExpanded: !1,
            entry: n.entry
          })
        }), e[68] = n.entry, e[69] = f) : f = e[69];
        let g;
        return e[70] !== p || e[71] !== f ? (g = aC("div", {
          ...p,
          children: f
        }), e[70] = p, e[71] = f, e[72] = g) : g = e[72], g;
      }
    case "activityGroup":
      {
        let h;
        e[73] !== l || e[74] !== d ? (h = d("agent-transcript-row-activity", {
          inset: l
        }), e[73] = l, e[74] = d, e[75] = h) : h = e[75];
        let p;
        e[76] !== r || e[77] !== i || e[78] !== n ? (p = aC(bpp, {
          control: r,
          row: n,
          stepGap: i
        }), e[76] = r, e[77] = i, e[78] = n, e[79] = p) : p = e[79];
        let f;
        return e[80] !== h || e[81] !== p ? (f = aC("div", {
          ...h,
          children: p
        }), e[80] = h, e[81] = p, e[82] = f) : f = e[82], f;
      }
    case "toolPlaceholder":
      {
        let h;
        e[83] !== i || e[84] !== l || e[85] !== d ? (h = d("agent-transcript-row-tool-placeholder", {
          inset: l,
          toolContentGap: !0,
          stepGap: i
        }), e[83] = i, e[84] = l, e[85] = d, e[86] = h) : h = e[86];
        let p;
        e[87] !== n.entry ? (p = aC(GUr, {
          entry: n.entry
        }), e[87] = n.entry, e[88] = p) : p = e[88];
        let f;
        return e[89] !== h || e[90] !== p ? (f = aC("div", {
          ...h,
          children: p
        }), e[89] = h, e[90] = p, e[91] = f) : f = e[91], f;
      }
    case "hostRow":
      {
        const h = l && n.entry.bubbleLane !== !0 && typeof n.entry.content == "string";
        let p;
        e[92] !== d || e[93] !== h ? (p = d("agent-transcript-row-host", {
          inset: h
        }), e[92] = d, e[93] = h, e[94] = p) : p = e[94];
        let f;
        return e[95] !== n.entry.content || e[96] !== n.entry.subtype || e[97] !== p ? (f = aC("div", {
          ...p,
          "data-host-row-subtype": n.entry.subtype,
          children: n.entry.content
        }), e[95] = n.entry.content, e[96] = n.entry.subtype, e[97] = p, e[98] = f) : f = e[98], f;
      }
    case "statusLine":
      {
        let h;
        e[99] !== l || e[100] !== d ? (h = d("agent-transcript-row-status-line", {
          inset: l
        }), e[99] = l, e[100] = d, e[101] = h) : h = e[101];
        const p = n.entry.isStreaming === !0;
        let f;
        e[102] !== n.entry.action || e[103] !== p ? (f = aC(DC, {
          action: n.entry.action,
          loading: p
        }), e[102] = n.entry.action, e[103] = p, e[104] = f) : f = e[104];
        let g;
        return e[105] !== h || e[106] !== f ? (g = aC("div", {
          ...h,
          children: f
        }), e[105] = h, e[106] = f, e[107] = g) : g = e[107], g;
      }
    case "tailStatus":
      {
        let h;
        e[108] !== d ? (h = d("agent-transcript-row-tail-status"), e[108] = d, e[109] = h) : h = e[109];
        let p;
        e[110] !== r || e[111] !== c.onBeforeTranscriptDisclosureChange || e[112] !== n.status || e[113] !== s ? (p = Ogp(n.status, {
          activityGroupControl: r,
          workGroupControl: s,
          onBeforeDisclosureChange: c.onBeforeTranscriptDisclosureChange
        }), e[110] = r, e[111] = c.onBeforeTranscriptDisclosureChange, e[112] = n.status, e[113] = s, e[114] = p) : p = e[114];
        let f;
        e[115] !== p ? (f = aC(h_i, {
          status: p
        }), e[115] = p, e[116] = f) : f = e[116];
        let g;
        return e[117] !== h || e[118] !== f ? (g = aC("div", {
          ...h,
          children: f
        }), e[117] = h, e[118] = f, e[119] = g) : g = e[119], g;
      }
    case "notification":
      {
        let h;
        e[120] !== c || e[121] !== n.entry.count || e[122] !== n.entry.sourceIds ? (h = n.entry.count === 1 ? c.renderNotificationLine?.({
          sourceIds: n.entry.sourceIds
        }) : void 0, e[120] = c, e[121] = n.entry.count, e[122] = n.entry.sourceIds, e[123] = h) : h = e[123];
        const p = h;
        let f;
        e[124] !== l || e[125] !== d ? (f = d("agent-transcript-row-notification", {
          inset: l
        }), e[124] = l, e[125] = d, e[126] = f) : f = e[126];
        let g;
        e[127] !== i || e[128] !== p ? (g = p === void 0 ? void 0 : aC("div", {
          ...Lgp("agent-transcript-row-activity", {
            inset: !1,
            toolContentGap: !0,
            stepGap: i
          }),
          children: aC(dEa, {
            children: p
          })
        }), e[127] = i, e[128] = p, e[129] = g) : g = e[129];
        let _;
        e[130] !== i || e[131] !== o || e[132] !== s ? (_ = T => aC(ost, {
          activityStepGap: i,
          insetRow: !1,
          row: T,
          workGroupControl: s,
          notificationControl: o
        }), e[130] = i, e[131] = o, e[132] = s, e[133] = _) : _ = e[133];
        let b;
        e[134] !== o || e[135] !== n ? (b = o ? o.isOpen(n) : void 0, e[134] = o, e[135] = n, e[136] = b) : b = e[136];
        let y;
        e[137] !== o || e[138] !== n ? (y = o ? T => o.onOpenChange(n, T) : void 0, e[137] = o, e[138] = n, e[139] = y) : y = e[139];
        let S;
        e[140] !== c || e[141] !== n.sourceIds ? (S = c.onNotificationNavigate && n.sourceIds.length > 0 ? T => c.onNotificationNavigate?.(n.sourceIds, T) : void 0, e[140] = c, e[141] = n.sourceIds, e[142] = S) : S = e[142];
        let k;
        e[143] !== n || e[144] !== g || e[145] !== _ || e[146] !== b || e[147] !== y || e[148] !== S ? (k = aC(nmp, {
          row: n,
          hostLine: g,
          renderRow: _,
          open: b,
          onOpenChange: y,
          onNavigate: S
        }), e[143] = n, e[144] = g, e[145] = _, e[146] = b, e[147] = y, e[148] = S, e[149] = k) : k = e[149];
        let w;
        return e[150] !== k || e[151] !== f ? (w = aC("div", {
          ...f,
          children: k
        }), e[150] = k, e[151] = f, e[152] = w) : w = e[152], w;
      }
    case "workGroup":
      {
        let h;
        e[153] !== d ? (h = d("agent-transcript-row-work-group"), e[153] = d, e[154] = h) : h = e[154];
        let p;
        e[155] !== i || e[156] !== o || e[157] !== s ? (p = w => aC(ost, {
          activityStepGap: i,
          insetRow: !1,
          row: w,
          workGroupControl: s,
          notificationControl: o
        }), e[155] = i, e[156] = o, e[157] = s, e[158] = p) : p = e[158];
        let f;
        e[159] !== n || e[160] !== s ? (f = s ? s.isOpen(n) : void 0, e[159] = n, e[160] = s, e[161] = f) : f = e[161];
        let g;
        e[162] !== n || e[163] !== s ? (g = s ? s.isLoading?.(n) ?? !1 : void 0, e[162] = n, e[163] = s, e[164] = g) : g = e[164];
        const _ = s?.childrenVirtualized;
        let b;
        e[165] !== n || e[166] !== s ? (b = s?.hasRenderableChildren?.(n), e[165] = n, e[166] = s, e[167] = b) : b = e[167];
        let y;
        e[168] !== n || e[169] !== s ? (y = s ? w => s.onOpenChange(n, w) : void 0, e[168] = n, e[169] = s, e[170] = y) : y = e[170];
        let S;
        e[171] !== n || e[172] !== p || e[173] !== f || e[174] !== g || e[175] !== _ || e[176] !== b || e[177] !== y ? (S = aC(Rgp, {
          row: n,
          renderRow: p,
          open: f,
          loading: g,
          childrenVirtualized: _,
          hasRenderableChildren: b,
          onOpenChange: y
        }), e[171] = n, e[172] = p, e[173] = f, e[174] = g, e[175] = _, e[176] = b, e[177] = y, e[178] = S) : S = e[178];
        let k;
        return e[179] !== S || e[180] !== h ? (k = aC("div", {
          ...h,
          children: S
        }), e[179] = S, e[180] = h, e[181] = k) : k = e[181], k;
      }
    case "workInProgressHeader":
      {
        let h;
        e[182] !== d ? (h = d("agent-transcript-row-work-in-progress"), e[182] = d, e[183] = h) : h = e[183];
        let p;
        e[184] !== n ? (p = aC(Pgp, {
          row: n
        }), e[184] = n, e[185] = p) : p = e[185];
        let f;
        return e[186] !== h || e[187] !== p ? (f = aC("div", {
          ...h,
          children: p
        }), e[186] = h, e[187] = p, e[188] = f) : f = e[188], f;
      }
    case "timeBoundary":
      {
        let h;
        e[189] !== d ? (h = d("agent-transcript-row-time-boundary", {
          inset: !1
        }), e[189] = d, e[190] = h) : h = e[190];
        let p;
        e[191] !== n ? (p = aC(Cgp, {
          row: n
        }), e[191] = n, e[192] = p) : p = e[192];
        let f;
        return e[193] !== h || e[194] !== p ? (f = aC("div", {
          ...h,
          children: p
        }), e[193] = h, e[194] = p, e[195] = f) : f = e[195], f;
      }
    case "unreadDivider":
      {
        let h;
        e[196] !== l || e[197] !== d ? (h = d("agent-transcript-row-unread-divider", {
          inset: l
        }), e[196] = l, e[197] = d, e[198] = h) : h = e[198];
        let p;
        e[199] === Symbol.for("react.memo_cache_sentinel") ? (p = aC(Egp, {}), e[199] = p) : p = e[199];
        let f;
        return e[200] !== h ? (f = aC("div", {
          ...h,
          children: p
        }), e[200] = h, e[201] = f) : f = e[201], f;
      }
    case "turnActions":
      {
        let h;
        e[202] !== d ? (h = d("agent-transcript-row-turn-actions", {
          minHeight: qjr
        }), e[202] = d, e[203] = h) : h = e[203];
        const p = n.isPending === !0 ? !0 : void 0;
        let f;
        e[204] !== r || e[205] !== c || e[206] !== n || e[207] !== s ? (f = n.isPending === !0 ? n.tailStatus === void 0 ? null : aC("div", {
          "data-slot": "turn-actions-tail-status",
          className: "ui-78zum5 ui-dt5ytf ui-l56j7k ui-t6xkjb ui-euugli",
          children: aC(h_i, {
            status: Ogp(n.tailStatus, {
              activityGroupControl: r,
              workGroupControl: s,
              onBeforeDisclosureChange: c.onBeforeTranscriptDisclosureChange
            })
          })
        }) : aC(ogp, {
          row: n
        }), e[204] = r, e[205] = c, e[206] = n, e[207] = s, e[208] = f) : f = e[208];
        let g;
        return e[209] !== h || e[210] !== p || e[211] !== f ? (g = aC("div", {
          ...h,
          "data-pending": p,
          children: f
        }), e[209] = h, e[210] = p, e[211] = f, e[212] = g) : g = e[212], g;
      }
    case "endOfTurnSummary":
      {
        let h;
        e[213] !== c || e[214] !== n.isPending || e[215] !== n.pairIndex || e[216] !== n.turnBubbleIds ? (h = n.isPending === !0 ? void 0 : c.renderEndOfTurnSummary?.({
          turnBubbleIds: n.turnBubbleIds,
          pairIndex: n.pairIndex
        }), e[213] = c, e[214] = n.isPending, e[215] = n.pairIndex, e[216] = n.turnBubbleIds, e[217] = h) : h = e[217];
        const p = h;
        let f;
        e[218] === Symbol.for("react.memo_cache_sentinel") ? (f = {
          minHeight: `${Gjr}px`
        }, e[218] = f) : f = e[218];
        const g = n.isPending === !0 ? !0 : void 0;
        let _;
        return e[219] !== p || e[220] !== g ? (_ = aC("div", {
          className: "agent-transcript-row agent-transcript-row-end-of-turn-summary",
          style: f,
          "data-pending": g,
          children: p
        }), e[219] = p, e[220] = g, e[221] = _) : _ = e[221], _;
      }
    default:
      {
        const h = n;
        throw new Error(`Unhandled transcript row kind: ${h}`);
      }
  }
}
var K5e,
  Fgp = L({
    "AgentTranscriptRow.js"() {
      "use strict";

      E(), Za(), yO(), Wvi(), gae(), rSS(), __i(), v8r(), smp(), GSS(), Sgp(), OUr(), xAa(), jIa(), CAa(), PAa(), Ngp(), mEa(), HIa(), U_i(), Zu(), K5e = {
        row: {
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        rowInset: {
          kg3NbH: "ui-198po50",
          $$css: !0
        },
        rowMarkdown: {
          kMwMTN: "ui-1heor9g",
          $$css: !0
        },
        humanOpposedMessage: {
          koQZXg: "ui-j2ki9f",
          $$css: !0
        },
        sentMessageBubbleConnectedAbove: {
          kIxVMA: "ui-1njmyyh",
          $$css: !0
        },
        sentMessageBubbleConnectedBelow: {
          kqGeR4: "ui-famn59",
          $$css: !0
        },
        sentMessageBubbleInActionsLine: {
          km5ZXQ: "ui-1yf7rl7",
          ks0D6T: "ui-8sagbx",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        sentMessageBubble: {
          kzqmXN: "ui-eq5yr9",
          kWkggS: "ui-1a2cwn6",
          kaIpWk: "ui-1nrqswy",
          kEafiO: "ui-uozvy8",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1aeic0j",
          kWqL5O: "ui-byklpi",
          kSWEuD: "ui-32b0ac",
          k26BEO: "ui-141kqco",
          kt9PQ7: "ui-vvgp0w",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-17fyfba",
          kZ1KPB: "ui-14p79jd",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-1arpupx",
          kGVxlE: "ui-e8b6fs",
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1jkygx",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-1o7kk3e",
          koQZXg: "ui-1wt8hlc",
          km5ZXQ: "ui-w8v1rk",
          $$css: !0
        },
        toolRowContentGap: {
          "--ui-collapsible-content-gap": "ui-1y2xu63",
          $$css: !0
        },
        toolRowCardOutdent: {
          "--ui-tool-call-card-outdent": "ui-ncnlsq",
          $$css: !0
        }
      };
    }
  });
function Bgp({
  rows: t,
  getTranscriptRow: e,
  getRoutedLabel: n
}) {
  for (let i = t.length - 1; i >= 0; i -= 1) {
    const r = e(t[i]);
    if (r === void 0 || r.kind !== "human" || Dne(r) || A_e(r)) continue;
    const s = r.sourceIds[0];
    if (s === void 0) return;
    const o = n(s);
    return o === void 0 || o.length === 0 ? void 0 : {
      anchorIndex: i,
      humanSourceId: s,
      label: o
    };
  }
}
function Ugp(t) {
  const e = new Map();
  for (const [n, i] of t) {
    const {
      routedModelLabel: r,
      ...s
    } = i;
    Object.keys(s).length !== 0 && e.set(n, s);
  }
  return e;
}
var TkS = L({
  "auto-routing-placement.js"() {
    "use strict";

    E(), kwe();
  }
});
function jgp({
  rows: t,
  anchor: e,
  footerStartIndex: n,
  getTranscriptRow: i,
  getHumanRowIds: r,
  getPairIndex: s
}) {
  const o = (d, h) => {
      const p = d === void 0 ? void 0 : i(d);
      return p !== void 0 && h.includes(p.kind);
    },
    a = (d, h) => {
      let p = d;
      for (; p - 1 > h && o(t[p - 1], ["endOfTurnSummary"]);) p -= 1;
      return p;
    };
  if (e === void 0) {
    const d = a(n, -1),
      h = t[d - 1] ?? t[d];
    return {
      insertIndex: d,
      pairIndex: h === void 0 ? 0 : s(h)
    };
  }
  const l = t.findIndex(d => {
    const h = r(d);
    return h !== void 0 && Hgp(e, h);
  });
  if (l === -1) return;
  const c = s(t[l]);
  let u = l + 1;
  for (; u < n && s(t[u]) === c;) u += 1;
  if (u < n) for (; u - 1 > l && o(t[u - 1], ["timeBoundary", "unreadDivider"]);) u -= 1;
  return {
    insertIndex: a(u, l),
    pairIndex: c
  };
}
function $gp({
  rows: t,
  cards: e,
  footerStartIndex: n,
  getTranscriptRow: i,
  getHumanRowIds: r,
  getPairIndex: s,
  createRow: o
}) {
  let a = n;
  for (const l of e) {
    const c = jgp({
      rows: t,
      anchor: l.anchor,
      footerStartIndex: a,
      getTranscriptRow: i,
      getHumanRowIds: r,
      getPairIndex: s
    });
    c !== void 0 && (t.splice(c.insertIndex, 0, o(l, c.pairIndex)), a += 1);
  }
}
function Hgp(t, e) {
  const n = [e.bubbleId, e.serverBubbleId];
  return n.includes(t.bubbleId) || t.serverBubbleId !== void 0 && n.includes(t.serverBubbleId);
}
var EkS = L({
  "host-card-placement.js"() {
    "use strict";

    E();
  }
});
function IkS(t, e) {
  const n = [];
  let i = 0;
  for (; i < t.length;) {
    const r = t[i];
    if (!r) {
      i += 1;
      continue;
    }
    if (!LAa(r)) {
      n.push(r), i += 1;
      continue;
    }
    const s = xkS(t, i, r.entry.taskKind, e);
    n.push(s.header), n.push(...s.visibleRows), i = s.nextIndex;
  }
  return n;
}
function xkS(t, e, n, i) {
  let r = !1,
    s = !1,
    o = -1,
    a = 0,
    l = e;
  for (; l < t.length && zjr(t[l], n);) {
    const b = l - e;
    let y = l + 1;
    for (; y < t.length && t[y]?.kind !== "human" && t[y]?.kind !== "notification" && !DkS(t[y]);) y += 1;
    const S = t.slice(l + 1, y);
    if (i && y >= t.length) {
      s = !0, S.some(Ggp) && (o = b + 1), l = y;
      break;
    }
    const k = S.findIndex(PkS),
      w = S.some(Ggp);
    if (k !== -1 && (a = b + 1), l = k === -1 ? y : l + 1 + k, w && (r = !0, !zjr(t[l], n))) break;
  }
  const c = t.slice(e, l);
  let u = c.length;
  if (!s && (r || n === "subagent")) {
    const b = QUr(c.slice(a));
    b !== -1 && (u = a + b);
  } else o !== -1 && (u = o);
  const h = c.slice(0, u),
    p = c.slice(u),
    f = AkS(h, n),
    g = f.filter(LAa);
  return {
    header: g.length === 1 ? RkS(g[0], f.slice(1)) : Wgp(g, f, n, "group"),
    visibleRows: p,
    nextIndex: l
  };
}
function AkS(t, e) {
  const n = [];
  let i = 0;
  for (; i < t.length;) {
    const r = t[i];
    if (!zjr(r, e)) {
      VUr(r) && n.push(r), i += 1;
      continue;
    }
    let s = i + 1;
    for (; s < t.length && zjr(t[s], e);) s += 1;
    const o = t.slice(i, s);
    n.push(o.length === 1 ? o[0] : Wgp(o, e === "subagent" ? o : [], e, "batch")), i = s;
  }
  return n;
}
function RkS(t, e) {
  const n = [...t.collapsedRows, ...e];
  return {
    ...t,
    collapsedRows: n,
    sourceIds: Swe([t, ...e])
  };
}
function Wgp(t, e, n, i) {
  const r = t.flatMap(o => [...o.entry.sourceIds]),
    s = `notification:${i}:${r[0]}`;
  return {
    kind: "notification",
    rowId: s,
    entry: {
      kind: "notification",
      id: s,
      sourceIds: r,
      action: "Finished",
      taskKind: n,
      navigable: !1,
      count: t.reduce((o, a) => o + a.entry.count, 0)
    },
    sourceIds: Swe([...t, ...e]),
    collapsedRows: e
  };
}
function LAa(t) {
  return t?.kind === "notification";
}
function Ggp(t) {
  return t.kind === "toolPlaceholder" ? !0 : t.kind === "activity" ? t.entry.step.type === "tool-call" : t.kind === "activityGroup" ? t.items.some(MkS) : !1;
}
function PkS(t) {
  return (t.kind === "activity" || t.kind === "toolPlaceholder") && YIa(t.entry);
}
function MkS(t) {
  return t.kind === "toolPlaceholder" || t.step.type === "tool-call";
}
function zjr(t, e) {
  return LAa(t) && t.entry.taskKind === e;
}
function DkS(t) {
  return t?.kind === "assistantMarkdown" && t.entry.standaloneInTurn === !0;
}
var NkS = L({
  "notification-grouping.js"() {
    "use strict";

    E(), kwe();
  }
});
function LkS(t) {
  let e;
  for (let n = 0; n < t.length; n += 1) {
    const i = t[n];
    if (!OkS(i)) {
      e?.push(i);
      continue;
    }
    e ?? (e = t.slice(0, n));
    let r = e.length;
    for (; r > 0 && !FkS(e[r - 1]);) r -= 1;
    e.splice(r, 0, i);
  }
  return e ?? t;
}
function OkS(t) {
  return t.kind === "human" && t.steer === !0 && t.hidden !== !0;
}
function FkS(t) {
  switch (t.kind) {
    case "human":
      return t.hidden !== !0;
    case "assistantMarkdown":
      return !0;
    case "activity":
    case "toolPlaceholder":
    case "hostRow":
    case "statusLine":
    case "notification":
      return !1;
    default:
      {
        const e = t;
        throw new Error(`Unhandled transcript entry kind: ${e}`);
      }
  }
}
var BkS = L({
  "steer-placement.js"() {
    "use strict";

    E();
  }
});
function OAa(t) {
  return t?.kind === "human" && t.entry.hidden !== !0 && t.entry.subscriptionEvent !== void 0;
}
function UkS(t) {
  const e = [];
  let n = 0;
  for (; n < t.length;) {
    const i = t[n];
    if (!OAa(i)) {
      i !== void 0 && e.push(i), n += 1;
      continue;
    }
    const r = [i],
      s = [i];
    let o = n + 1;
    for (; o < t.length;) {
      const h = t[o];
      if (OAa(h)) {
        r.push(h), s.push(h), o += 1;
        continue;
      }
      if (h?.kind === "human" && h.entry.hidden === !0) {
        r.push(h), o += 1;
        continue;
      }
      break;
    }
    if (s.length === 1) {
      e.push(...r), n = o;
      continue;
    }
    const [a, l, ...c] = s,
      u = {
        kind: "subscriptionEvents",
        rowId: `subscription-events:${a.entry.id}`,
        sourceIds: Swe(s),
        events: [a.entry.subscriptionEvent, l.entry.subscriptionEvent, ...c.map(h => h.entry.subscriptionEvent)]
      };
    let d = !1;
    for (const h of r) OAa(h) ? (e.push({
      ...h,
      entry: {
        ...h.entry,
        hidden: !0
      }
    }), d || (e.push(u), d = !0)) : e.push(h);
    n = o;
  }
  return e;
}
var jkS = L({
  "subscription-event-grouping.js"() {
    "use strict";

    E(), kwe();
  }
});
function FAa(t) {
  const e = Swe(t.workRows),
    n = BAa(e, t.runningTaskBySourceId),
    r = t.phase.kind === "active" || n.count > 0 ? qgp(t.workRows) : t.workRows;
  if (r.length === 0 || !r.every(upp)) return t.workRows;
  const s = cpp(t.workRows, t.staleProgressSourceIds),
    o = t.phase.kind === "completed" ? t.phase.finalAssistantRow : void 0,
    a = mSS(t.durationRows ?? t.workRows, t.completionSourceIds ?? o?.sourceIds, t.durationMetadataBySourceId),
    l = N_i(a),
    c = {
      kind: "workGroup",
      rowId: t.rowId,
      rows: r,
      sourceIds: e,
      turnHumanRowId: t.turnHumanRowId,
      presentation: "project",
      ...UAa(n),
      ...(s === void 0 ? {} : {
        progressStatus: s
      })
    };
  return t.phase.kind === "active" ? [{
    ...c,
    state: {
      kind: "active",
      ...(l === void 0 ? {} : {
        durationMs: l
      })
    }
  }] : [{
    ...c,
    state: {
      kind: "completed",
      ...(o === void 0 ? {} : {
        finalAssistantRowId: o.rowId
      }),
      ...(l === void 0 ? {} : {
        durationMs: l,
        spans: a
      })
    }
  }];
}
function qgp(t) {
  const e = t.length - 1,
    n = t[e];
  if (n?.kind !== "activityGroup" || exa(n)) return t;
  const i = t.slice();
  return i[e] = {
    ...n,
    isActiveTail: !0
  }, i;
}
function BAa(t, e) {
  if (e === void 0 || e.size === 0) return {
    count: 0
  };
  const n = new Set();
  let i;
  for (const r of t) {
    const s = e.get(r);
    s !== void 0 && (n.add(s.runId), s.status !== void 0 && (i = s.status));
  }
  return i === void 0 ? {
    count: n.size
  } : {
    count: n.size,
    latestStatus: i
  };
}
function UAa(t) {
  return t.count === 0 ? {} : {
    runningTaskCount: t.count,
    ...(t.latestStatus === void 0 ? {} : {
      runningTaskStatus: t.latestStatus
    })
  };
}
var $kS = L({
  "project-work-group.js"() {
    "use strict";

    E(), kwe(), L_i();
  }
});
function jAa(t) {
  return t.useProjectWorkGrouping === !0 || t.useProjectTranscriptPresentation === !0;
}
function zgp(t, e) {
  const n = [];
  let i = 0,
    r = 0,
    s,
    o = [],
    a = [];
  const l = jAa(e),
    c = e.useProjectTranscriptPresentation === !0,
    u = c ? e.turnFooters?.includeEndOfTurnSummary ? {
      includeEndOfTurnSummary: !0
    } : void 0 : e.turnFooters,
    d = !l && e.unfoldLatestTurn === !0,
    h = !l && e.hasRunningSubagentsInLastTurn === !0,
    p = e.restoredFromBubbleId;
  let f = !1;
  const g = HkS(t, l);
  for (g > 0 && (n.push(...WkS(t.slice(0, g), e, {
    isLast: g >= t.length,
    isGenerating: e.isConversationGenerating,
    hasRunningSubagents: h,
    continuesAbove: e.transcriptContinuesAbove === !0
  })), i = g); i < t.length;) {
    const _ = t[i];
    if (!_) {
      i += 1;
      continue;
    }
    if (_.kind !== "human") {
      n.push(_), i += 1;
      continue;
    }
    const b = l && XUr(_);
    !Dne(_) && !b && n.push(_), s === void 0 || !Dne(_) && !A_e(_) ? (s = _, o = [], a = []) : Dne(_) && a.push(..._.sourceIds);
    const y = b && !Dne(_) ? i : i + 1;
    let S = y;
    for (; S < t.length;) {
      const G = t[S];
      if (G?.kind === "human" && !(l && Xgp(G))) break;
      S += 1;
    }
    const k = t.slice(y, S);
    for (const G of k) G !== _ && G.kind === "human" && a.push(...G.sourceIds);
    const w = k.filter(G => !(l && Dne(G)));
    o.push(...w);
    const T = w.some(YUr),
      I = S >= t.length;
    p !== void 0 && (s.sourceIds[0] === p || _.sourceIds.includes(p) || Vjr(o).includes(p)) && (f = !0);
    const P = p !== void 0 && f,
      M = S < t.length ? t[S] : void 0,
      N = M !== void 0 && A_e(M),
      O = N || M !== void 0 && Dne(M),
      U = I || N,
      $ = !(l && u?.includeEndOfTurnSummary === !0 && U && Vjr(o).length === 0) && !T && (!I || e.isConversationGenerating === !1 && !h),
      H = ZkS(t, S),
      W = H < t.length || e.isConversationGenerating === !1 && !h,
      z = $ && W && t.slice(S, H).every(G => Dne(G) || ppp(G)),
      K = Kgp(_.rowId, w, {
        durationMetadataBySourceId: e.durationMetadataBySourceId,
        isCompletedTurn: $,
        trimSettledThinkingTail: z,
        isLastTurn: U,
        runningTaskBySourceId: e.runningTaskBySourceId,
        showWorkInProgressHeader: e.showWorkInProgressHeader === !0,
        unfoldLatestTurn: d,
        useProjectWorkGrouping: l,
        getWorkGroupExpansionOverride: e.getWorkGroupExpansionOverride,
        standaloneAssistantMarkdownSourceIds: e.standaloneAssistantMarkdownSourceIds,
        ...(l ? {
          staleProgressSourceIds: Ygp(k),
          reservesLiveGroupRow: !A_e(_)
        } : {})
      });
    n.push(...(c ? zkS(K, {
      humanBubbleId: s.sourceIds[0],
      isLastTurn: I,
      endsAtSteerOrHiddenBoundary: O,
      turnRows: w,
      durationMetadataBySourceId: e.durationMetadataBySourceId
    }) : K)), u && !O && ($ && !P ? n.push(...YkS({
      footers: u,
      humanBubbleId: s.sourceIds[0],
      continuationHumanBubbleIds: a,
      isLastTurn: I,
      pairIndex: r,
      turnHumanRowId: s.rowId,
      turnRows: o,
      durationMetadataBySourceId: e.durationMetadataBySourceId
    })) : I && n.push(...XkS({
      footers: u,
      humanBubbleId: s.sourceIds[0],
      pairIndex: r,
      turnHumanRowId: s.rowId,
      turnRows: o,
      hostsTailStatus: l
    }))), O || (r += 1), i = S;
  }
  return l ? hSS(n, e.durationMetadataBySourceId) : KkS(n);
}
function HkS(t, e) {
  if (t[0]?.kind === "human") return 0;
  const n = t.findIndex(i => i.kind === "human" && !(e && Xgp(i)));
  return n === -1 ? t.length : n;
}
function WkS(t, e, n) {
  const i = jAa(e),
    r = t.filter(l => !Dne(l)),
    s = !r.some(YUr) && (!n.isLast || !n.isGenerating && !n.hasRunningSubagents),
    o = Kgp("above", r, {
      durationMetadataBySourceId: e.durationMetadataBySourceId,
      isCompletedTurn: s,
      trimSettledThinkingTail: !1,
      isLastTurn: n.isLast,
      runningTaskBySourceId: e.runningTaskBySourceId,
      showWorkInProgressHeader: e.showWorkInProgressHeader === !0,
      unfoldLatestTurn: !i && e.unfoldLatestTurn === !0,
      useProjectWorkGrouping: i,
      getWorkGroupExpansionOverride: e.getWorkGroupExpansionOverride,
      standaloneAssistantMarkdownSourceIds: e.standaloneAssistantMarkdownSourceIds,
      turnStartLoaded: !1,
      ...(i ? {
        staleProgressSourceIds: Ygp(t),
        reservesLiveGroupRow: !1
      } : {})
    }),
    a = o[0];
  return !n.continuesAbove || a?.kind !== "workGroup" ? o : [GkS(a), ...o.slice(1)];
}
function GkS(t) {
  if (qkS(t)) return {
    ...t,
    state: {
      kind: "active"
    },
    continuesAbove: !0
  };
  const {
    durationMs: e,
    spans: n,
    ...i
  } = t.state;
  return {
    ...t,
    state: i,
    continuesAbove: !0
  };
}
function qkS(t) {
  return t.state.kind === "active";
}
function zkS(t, e) {
  if (e.endsAtSteerOrHiddenBoundary) return t;
  const n = new Map(),
    i = new Map(),
    r = new Set(),
    s = [];
  for (const a of e.turnRows) {
    a.kind === "assistantMarkdown" && i.set(a.rowId, [...s]);
    for (const l of a.sourceIds) r.has(l) || (r.add(l), s.push(l));
    a.kind === "assistantMarkdown" && n.set(a.rowId, [...s]);
  }
  let o = -1;
  if (e.isLastTurn) {
    for (let a = t.length - 1; a >= 0; a -= 1) if (t[a]?.kind === "assistantMarkdown") {
      o = a;
      break;
    }
  }
  return t.map((a, l) => {
    if (a.kind !== "assistantMarkdown") return a;
    const c = a.entry.sourceIds[0],
      u = n.get(a.rowId) ?? a.entry.sourceIds,
      d = Vgp(i.get(a.rowId) ?? [], a.entry.sourceIds, e.durationMetadataBySourceId);
    return {
      ...a,
      messageActions: {
        humanBubbleId: e.humanBubbleId,
        finalBubbleId: c,
        turnBubbleIds: u,
        isLastTurn: e.isLastTurn,
        ...(d === void 0 ? {} : {
          workDurationMs: d
        }),
        ...(l === o ? {
          isLatestMessage: !0
        } : {})
      }
    };
  });
}
function Vgp(t, e, n) {
  if (e.length !== 0) return Djr(t, e, n);
}
function VkS(t, e) {
  return Swe([...t.slice(0, e), ...t.slice(e + 1).filter(n => n.kind !== "notification")]);
}
function KkS(t) {
  const e = [];
  for (const n of t) {
    if (n.kind !== "workGroup" || n.rows.length !== 1) {
      e.push(n);
      continue;
    }
    const i = n.rows[0];
    if (i.kind === "activityGroup" && (i.sourceIds.length > 1 || i.items.length > 0 && i.items.every(Zrt))) {
      e.push(n);
      continue;
    }
    e.push(i);
  }
  return e;
}