function oxn(t) {
  const {
      mentions: e,
      format: n = "inline-with-colon",
      baseText: i = "",
      prefix: r = "",
      separator: s = " ",
      suffix: o = ""
    } = t,
    a = [];
  if (e.length === 0) i && a.push({
    type: "text",
    version: 1,
    detail: 0,
    format: 0,
    mode: "normal",
    style: "",
    text: i
  });else switch (n) {
    case "inline-with-colon":
      {
        a.push({
          type: "text",
          version: 1,
          detail: 0,
          format: 0,
          mode: "normal",
          style: "",
          text: "For "
        });
        for (let l = 0; l < e.length; l++) l > 0 && a.push({
          type: "text",
          version: 1,
          detail: 0,
          format: 0,
          mode: "normal",
          style: "",
          text: " "
        }), a.push({
          type: "mention",
          version: 1,
          detail: 0,
          format: 0,
          mode: "segmented",
          style: "",
          text: e[l].text ?? e[l].display,
          mentionName: e[l].mentionName,
          typeaheadType: e[l].typeaheadType,
          storedKey: e[l].storedKey,
          ...(e[l].uuid && {
            uuid: e[l].uuid
          }),
          ...(e[l].metadata && {
            metadata: e[l].metadata
          })
        });
        a.push({
          type: "text",
          version: 1,
          detail: 0,
          format: 0,
          mode: "normal",
          style: "",
          text: `:

`
        }), i && a.push({
          type: "text",
          version: 1,
          detail: 0,
          format: 0,
          mode: "normal",
          style: "",
          text: i
        });
        break;
      }
    case "inline":
      {
        for (let l = 0; l < e.length; l++) l > 0 && a.push({
          type: "text",
          version: 1,
          detail: 0,
          format: 0,
          mode: "normal",
          style: "",
          text: " "
        }), a.push({
          type: "mention",
          version: 1,
          detail: 0,
          format: 0,
          mode: "segmented",
          style: "",
          text: e[l].text ?? e[l].display,
          mentionName: e[l].mentionName,
          typeaheadType: e[l].typeaheadType,
          storedKey: e[l].storedKey,
          ...(e[l].uuid && {
            uuid: e[l].uuid
          }),
          ...(e[l].metadata && {
            metadata: e[l].metadata
          })
        });
        i && a.push({
          type: "text",
          version: 1,
          detail: 0,
          format: 0,
          mode: "normal",
          style: "",
          text: " " + i
        });
        break;
      }
    case "append":
      {
        i && a.push({
          type: "text",
          version: 1,
          detail: 0,
          format: 0,
          mode: "normal",
          style: "",
          text: i + " "
        });
        for (let l = 0; l < e.length; l++) l > 0 && a.push({
          type: "text",
          version: 1,
          detail: 0,
          format: 0,
          mode: "normal",
          style: "",
          text: " "
        }), a.push({
          type: "mention",
          version: 1,
          detail: 0,
          format: 0,
          mode: "segmented",
          style: "",
          text: e[l].text ?? e[l].display,
          mentionName: e[l].mentionName,
          typeaheadType: e[l].typeaheadType,
          storedKey: e[l].storedKey,
          ...(e[l].uuid && {
            uuid: e[l].uuid
          }),
          ...(e[l].metadata && {
            metadata: e[l].metadata
          })
        });
        break;
      }
    case "custom":
      {
        r && a.push({
          type: "text",
          version: 1,
          detail: 0,
          format: 0,
          mode: "normal",
          style: "",
          text: r
        });
        for (let l = 0; l < e.length; l++) l > 0 && s && a.push({
          type: "text",
          version: 1,
          detail: 0,
          format: 0,
          mode: "normal",
          style: "",
          text: s
        }), a.push({
          type: "mention",
          version: 1,
          detail: 0,
          format: 0,
          mode: "segmented",
          style: "",
          text: e[l].display,
          mentionName: e[l].mentionName,
          typeaheadType: e[l].typeaheadType,
          storedKey: e[l].storedKey,
          ...(e[l].uuid && {
            uuid: e[l].uuid
          })
        });
        o && a.push({
          type: "text",
          version: 1,
          detail: 0,
          format: 0,
          mode: "normal",
          style: "",
          text: o
        }), i && a.push({
          type: "text",
          version: 1,
          detail: 0,
          format: 0,
          mode: "normal",
          style: "",
          text: i
        });
        break;
      }
  }
  return JSON.stringify({
    root: {
      type: "root",
      version: 1,
      children: [{
        type: "paragraph",
        version: 1,
        format: "",
        indent: 0,
        direction: "ltr",
        children: a
      }],
      format: "",
      indent: 0,
      direction: "ltr"
    }
  });
}
function WFe(t, e) {
  let n;
  try {
    n = t ? JSON.parse(t) : null;
  } catch {
    n = null;
  }
  if (!n || !n.root || !n.root.children) {
    const r = oxn({
      mentions: e,
      format: "inline"
    });
    try {
      const s = JSON.parse(r);
      let o = s?.root?.children?.find(a => a.type === "paragraph");
      return o || (o = {
        type: "paragraph",
        version: 1,
        format: "",
        indent: 0,
        direction: "ltr",
        children: []
      }, s.root.children.push(o)), Array.isArray(o.children) || (o.children = []), GZa(o), JSON.stringify(s);
    } catch {
      return r;
    }
  }
  let i = n.root.children.reverse().find(r => r.type === "paragraph");
  if (n.root.children.reverse(), i || (i = {
    type: "paragraph",
    version: 1,
    format: "",
    indent: 0,
    direction: "ltr",
    children: []
  }, n.root.children.push(i)), Array.isArray(i.children) || (i.children = []), i.children.length > 0) {
    const r = i.children[i.children.length - 1];
    r && r.type === "text" && r.text && !r.text.endsWith(" ") ? r.text += " " : (!r || r.type !== "text") && i.children.push({
      type: "text",
      version: 1,
      detail: 0,
      format: 0,
      mode: "normal",
      style: "",
      text: " "
    });
  }
  for (let r = 0; r < e.length; r++) r > 0 && i.children.push({
    type: "text",
    version: 1,
    detail: 0,
    format: 0,
    mode: "normal",
    style: "",
    text: " "
  }), i.children.push({
    type: "mention",
    version: 1,
    detail: 0,
    format: 0,
    mode: "segmented",
    style: "",
    text: e[r].text ?? e[r].display,
    mentionName: e[r].mentionName,
    typeaheadType: e[r].typeaheadType,
    storedKey: e[r].storedKey,
    ...(e[r].uuid && {
      uuid: e[r].uuid
    }),
    ...(e[r].metadata && {
      metadata: e[r].metadata
    })
  });
  return GZa(i), JSON.stringify(n);
}
function dXm(t, e) {
  const n = e + ":" + t,
    i = yTi.get(n);
  if (i !== void 0) return i;
  let r = !0;
  try {
    const s = e === "uri" ? st.parse(t) : st.file(t);
    hX(s) && (r = !1);
  } catch {}
  return r && nat(t) && (r = !1), yTi.size >= mXm && yTi.clear(), yTi.set(n, r), r;
}
function GEk(t) {
  if (t.isNAL) {
    const n = t.conversationState?.fileStatesV2 || {};
    return Object.keys(n).some(i => dXm(i, "filePath"));
  }
  return Object.keys(t.codeBlockData || {}).some(n => {
    if (!dXm(n, "uri")) return !1;
    const i = t.codeBlockData[n];
    return Object.values(i || {}).some(r => !r.isNotApplied);
  });
}
function qEk(t) {
  return t.startsWith("bc-");
}
function zEk(t, e) {
  const n = [t],
    i = new Set();
  for (let r = 0; r < n.length; r++) {
    const s = n[r];
    if (s && !i.has(s.composerId)) {
      if (i.add(s.composerId), GEk(s)) return !0;
      for (const o of s.subagentComposerIds ?? []) {
        if (i.has(o) || qEk(o)) continue;
        const a = e(o);
        a === void 0 || a.createdFromBackgroundAgent?.bcId !== void 0 || n.push(a);
      }
    }
  }
  return !1;
}
var yns,
  gbe,
  Czt,
  hXm,
  qZa,
  pXm,
  yTi,
  mXm,
  LC = L({
    "utils.js"() {
      "use strict";

      E(), _i(), qn(), ba(), Ri(), Sn(), dB(), Gs(), kc(), tat(), ju(), Lu(), $na(), BT(), vTi(), Fqe(), BB(), yns = "composer-keep-all-no-inline-diffs-toast-shown", gbe = t => vr ? `\u2318${t}` : `^${t}`, Czt = async (t, e, n) => {
        if (Nui(e, {
          filePathOrUri: t,
          selection: n?.selection
        })) return;
        let i;
        typeof t == "string" ? i = e.workspaceContextService.resolveRelativePath(t) : i = t, n?.selection && (i = PZ(i, {
          startLineNumber: n.selection.startLineNumber,
          startColumn: n.selection.startColumn ?? 1,
          endLineNumber: n.selection.endLineNumber ?? n.selection.startLineNumber,
          endColumn: n.selection.endColumn ?? n.selection.startColumn ?? 1
        }));
        const r = i.with({
          fragment: "",
          query: ""
        });
        if (!(await e.fileService.exists(r))) return;
        const o = n?.openToSide ?? !1,
          a = n?.preserveFocus ?? !0;
        if (n?.preferNeighboringGroup) if (o) {
          hXm(i, e, n.openToSide);
          return;
        } else {
          const l = WZa(e.editorGroupService);
          if (l) {
            const u = e.editorGroupService.activeGroup;
            l.focus(), await e.openerService.open(i, {
              openToSide: !1,
              editorOptions: {
                revealIfVisible: !1,
                revealIfOpened: !1,
                source: pO.USER,
                preserveFocus: a
              },
              fromUserGesture: !0
            }), a && u.focus();
            return;
          }
          if (e.editorService.activeEditor?.typeId === iF) {
            e.openerService.open(i, {
              openToSide: !0,
              editorOptions: {
                revealIfVisible: !0,
                revealIfOpened: !0,
                source: pO.USER,
                preserveFocus: a
              },
              fromUserGesture: !0
            });
            return;
          }
        }
        if (!o) {
          const l = e.editorService.activeEditorPane?.group ?? e.editorGroupService.activeGroup,
            c = e.editorGroupService.mainPart.getGroups(1),
            u = l ? [l, ...c.filter(h => h.id !== l.id)] : c,
            d = hSt(u);
          if (d && l && d.id !== l.id) {
            d.focus(), await e.openerService.open(i, {
              openToSide: !1,
              editorOptions: {
                revealIfVisible: !0,
                revealIfOpened: !0,
                source: pO.USER,
                preserveFocus: a
              },
              fromUserGesture: !0
            }), a && l.focus();
            return;
          }
        }
        e.openerService.open(i, {
          openToSide: o,
          editorOptions: {
            revealIfVisible: !0,
            revealIfOpened: !0,
            source: pO.USER,
            preserveFocus: a
          },
          fromUserGesture: !0
        });
      }, hXm = async (t, e, n = !0, i) => {
        if (Nui(e, {
          filePathOrUri: t,
          selection: i
        })) return;
        let r;
        if (typeof t == "string") {
          const a = t.trim();
          if (!a) return;
          r = e.workspaceContextService.resolveRelativePath(a);
        } else r = t;
        i && (r = PZ(r, {
          startLineNumber: i.startLineNumber,
          startColumn: i.startColumn ?? 1,
          endLineNumber: i.endLineNumber ?? i.startLineNumber,
          endColumn: i.endColumn ?? i.startColumn ?? 1
        }));
        const s = r.with({
          fragment: "",
          query: ""
        });
        if (await e.fileService.exists(s)) if (n) {
          const a = WZa(e.editorGroupService);
          if (a) {
            const l = e.editorGroupService.activeGroup;
            a.focus(), await e.openerService.open(r, {
              openToSide: !1,
              editorOptions: {
                revealIfVisible: !1,
                revealIfOpened: !1,
                source: pO.USER,
                preserveFocus: !0
              },
              fromUserGesture: !0
            }), l.focus();
            return;
          }
          e.openerService.open(r, {
            openToSide: !0,
            editorOptions: {
              revealIfVisible: !0,
              revealIfOpened: !0,
              source: pO.USER,
              preserveFocus: !0
            },
            fromUserGesture: !0
          });
        } else e.openerService.open(r, {
          openToSide: !1,
          editorOptions: {
            revealIfVisible: !0,
            revealIfOpened: !0,
            source: pO.USER,
            preserveFocus: !0
          },
          fromUserGesture: !0
        });
      }, qZa = (t, e, n) => {
        if (n?.preferNeighboringGroup) {
          pXm(t, e, n);
          return;
        }
        const i = t.uri.path ?? "",
          r = {
            startLineNumber: t.range.selectionStartLineNumber,
            startColumn: 1,
            endLineNumber: t.range.positionLineNumber,
            endColumn: 1
          };
        if (Nui(e, {
          filePathOrUri: i,
          selection: r
        })) return;
        const s = e.workspaceContextService.resolveRelativePath(i);
        if (!s) return;
        const o = PZ(s, r),
          a = e.editorService.activeEditorPane?.group ?? e.editorGroupService.activeGroup,
          l = e.editorGroupService.mainPart.getGroups(1),
          c = a ? [a, ...l.filter(h => h.id !== a.id)] : l,
          u = hSt(c),
          d = n?.preserveFocus;
        if (!n?.openToSide && u && a && u.id !== a.id) {
          u.focus(), e.openerService.open(o, {
            openToSide: !1,
            editorOptions: {
              revealIfVisible: !0,
              revealIfOpened: !0,
              source: pO.USER,
              preserveFocus: d
            },
            fromUserGesture: !0,
            ...n
          }).finally(() => {
            d && a.focus();
          });
          return;
        }
        e.openerService.open(o, {
          openToSide: !1,
          editorOptions: {
            revealIfVisible: !0,
            revealIfOpened: !0,
            source: pO.USER,
            preserveFocus: d
          },
          fromUserGesture: !0,
          ...n
        });
      }, pXm = async (t, e, n) => {
        const i = t.uri.path ?? "",
          r = {
            startLineNumber: t.range.selectionStartLineNumber,
            startColumn: 1,
            endLineNumber: t.range.positionLineNumber,
            endColumn: 1
          };
        if (Nui(e, {
          filePathOrUri: i,
          selection: r
        })) return;
        const s = e.workspaceContextService.resolveRelativePath(i);
        if (!s) return;
        const o = PZ(s, r);
        if ((n?.preferNeighboringGroup ?? !0) && !n?.openToSide) {
          const l = WZa(e.editorGroupService);
          if (l) {
            const c = e.editorGroupService.activeGroup;
            l.focus(), await e.openerService.open(o, {
              ...n,
              openToSide: !1,
              editorOptions: {
                revealIfVisible: !1,
                revealIfOpened: !1,
                source: pO.USER,
                preserveFocus: n?.editorOptions?.preserveFocus,
                ...n?.editorOptions
              },
              fromUserGesture: !0
            }), n?.editorOptions?.preserveFocus && c.focus();
            return;
          }
        }
        e.openerService.open(o, {
          ...n,
          editorOptions: {
            revealIfVisible: !0,
            revealIfOpened: !0,
            source: pO.USER,
            ...n?.editorOptions
          },
          openToSide: n?.openToSide,
          fromUserGesture: !0
        });
      }, yTi = new Map(), mXm = 2e4;
    }
  });
function fXm(t) {
  return `composerData:${t}`;
}
async function gXm(t, e, n) {
  const i = ZEk(t),
    r = [1e3, 5e3, 1e4, 2e4];
  let s = 0;
  const o = async () => {
    try {
      await e.cursorDiskKVSet(fXm(t.composerId), i);
    } catch (a) {
      if (s < r.length) return n?.warn(`[composer] Failed to migrate composer data (attempt ${s + 1}), retrying in ${r[s] / 1e3}s`, a), await new Promise(l => setTimeout(l, r[s])), s++, o();
      n?.error("[composer] Failed to migrate composer data after all retries", a);
    }
  };
  await o().catch(a => {
    n?.error("[composer] Unexpected error during migration retry", a);
  });
}
function VEk(t, e) {
  let n = t.hasMigratedMultipleComposers ?? !1,
    i;
  if (!n && "selectedComposerId" in t) i = {
    ...t,
    selectedComposerIds: [t.selectedComposerId],
    lastFocusedComposerIds: [t.selectedComposerId]
  };else {
    i = t;
    const c = i.allComposers[0];
    i.selectedComposerIds.length === 0 && c && (i.selectedComposerIds = [c.composerId]), (!i.lastFocusedComposerIds || i.lastFocusedComposerIds.length === 0) && c && (i.lastFocusedComposerIds = [c.composerId]);
  }
  let r = i.hasMigratedComposerData ?? !1,
    s = i.allComposers;
  const o = [],
    a = e.logService;
  r || (s = s.map(c => c.type === "head" ? c.isWorktree === void 0 ? {
    ...c,
    isWorktree: !1
  } : c : (o.push(gXm(c, e.storageService, a)), _Ce(c))), r = !0), s = uXm(s).map($Ek).map(c => {
    let u = c;
    return c.isWorktree === void 0 && (u = {
      ...u,
      isWorktree: !1
    }), c.authoredPlan === void 0 && (u = {
      ...u,
      authoredPlan: void 0
    }), u;
  });
  let l = i.selectedComposerIds || [];
  if (l.length === 0 || bXm) {
    const c = xi(),
      u = e.modelConfigService.getModelConfig("composer"),
      d = wF(u, c);
    e.isGlass && (d.isEphemeral = !0), o.push(gXm(d, e.storageService, a)), l = [c], s = [_Ce(d), ...s];
  }
  return i = {
    allComposers: s,
    selectedComposerIds: l,
    lastFocusedComposerIds: i.lastFocusedComposerIds || [],
    hasMigratedComposerData: r,
    hasMigratedMultipleComposers: !0
  }, [i, Promise.allSettled(o).then(() => {})];
}
function KEk(t, e) {
  return REk(kns(t), e);
}
function Sns(t, e) {
  t.type === qr.AI && (t.text = t.text.replace(/^[\r\n]+/, ""));
  const n = t.codeBlocks?.map(u => u.unregistered ? u : {
    ...u,
    uri: st.revive(u.uri)
  });
  let i;
  try {
    i = "toolFormerData" in t && t.toolFormerData !== void 0 && t.toolFormerData.tool !== void 0 ? GKm(WKm(t.toolFormerData, e), e) : void 0;
  } catch (u) {
    e?.error("[composer] Error parsing toolFormerData", u);
  }
  const r = t.type === qr.HUMAN ? {
    ...Ly(),
    ...(t.context ? tia(t.context) : {})
  } : void 0;
  let s;
  if (t.todos) try {
    s = t.todos.map(u => typeof u == "string" ? lM.fromJsonString(u) : new lM(u));
  } catch (u) {
    e?.error("[composer] Error deserializing todos", u), s = void 0;
  }
  let o;
  if (t.conversationSummary) try {
    typeof t.conversationSummary == "string" ? o = Tve.fromJsonString(t.conversationSummary) : o = new Tve(t.conversationSummary);
  } catch (u) {
    e?.error("[composer] Error deserializing conversationSummary", u), o = void 0;
  }
  const a = t.thinking !== void 0;
  let l;
  if (t.serviceStatusUpdate) try {
    typeof t.serviceStatusUpdate == "string" ? l = avn.fromJsonString(t.serviceStatusUpdate) : l = new avn(t.serviceStatusUpdate);
  } catch (u) {
    e?.error("[composer] Error deserializing serviceStatusUpdate", u), l = void 0;
  }
  let c;
  if (t.errorDetails) try {
    c = {
      ...t.errorDetails
    }, t.errorDetails.error !== void 0 && typeof t.errorDetails.error == "string" ? c.error = Mb.fromJsonString(t.errorDetails.error) : c.error = void 0;
  } catch (u) {
    e?.error("[composer] Error deserializing errorDetails.error", u), c = t.errorDetails;
  }
  return {
    ...Q_(),
    ...t,
    codeBlocks: n,
    toolFormerData: i,
    context: r,
    todos: s,
    conversationSummary: o,
    capabilityType: a ? lo.THINKING : t.capabilityType,
    serviceStatusUpdate: l,
    errorDetails: c
  };
}
function YEk(t) {
  return kns(JSON.parse(t));
}
function XEk(t) {
  if (t._v === jts) return kns(t);
}
function zZa(t) {
  const e = {
    ...t
  };
  return delete e.agentBackend, delete e.applyAgentBackendTypeRestrictions, delete e.restrictAgentModeSwitching, delete e.agentBackendData, e;
}
function kns(t, e) {
  const n = t.modelConfig ?? {
      modelName: "default",
      maxMode: !1
    },
    i = t.promptContextOverview,
    r = t.canvasTray,
    s = {
      ...wF(n, t.composerId),
      ...zZa(t),
      modelConfig: t.modelConfig ?? n,
      workspaceIdentifier: Y9(t.workspaceIdentifier)
    };
  if (s.promptContextUsageTree === void 0 && i !== void 0 && (s.promptContextUsageTree = i), s.activeCanvas === void 0 && r !== void 0 && r.canvases !== void 0 && r.canvases.length > 0) {
    const l = Math.min(Math.max(0, r.currentIndex ?? 0), r.canvases.length - 1);
    s.activeCanvas = r.canvases[l], s.canvasPillCollapsed === void 0 && r.collapsedToPill === !0 && (s.canvasPillCollapsed = !0);
  }
  if (delete s.canvasTray, "_v" in t || (s._v = 0), s.unifiedMode === void 0 && (s.isAgentic ? s.unifiedMode = "agent" : s.unifiedMode = s.forceMode ?? "edit"), s.forceMode = s.unifiedMode === "chat" ? "chat" : "edit", s.isAgentic = s.unifiedMode === "agent", s.context = {
    ...Ly(),
    ...tia(t.context)
  }, s.speculativeSummarizationEncryptionKey) {
    if (typeof s.speculativeSummarizationEncryptionKey == "string") try {
      const l = P3(s.speculativeSummarizationEncryptionKey);
      s.speculativeSummarizationEncryptionKey = new Uint8Array(l.buffer), s.speculativeSummarizationEncryptionKey.byteLength === 0 && (e?.error("[composer] speculativeSummarizationEncryptionKey is empty, regenerating"), s.speculativeSummarizationEncryptionKey = crypto.getRandomValues(new Uint8Array(32)));
    } catch (l) {
      e?.error("[composer] Error deserializing speculativeSummarizationEncryptionKey", l), s.speculativeSummarizationEncryptionKey = crypto.getRandomValues(new Uint8Array(32));
    } else s.speculativeSummarizationEncryptionKey instanceof Uint8Array ? s.speculativeSummarizationEncryptionKey.byteLength === 0 && (e?.error("[composer] speculativeSummarizationEncryptionKey is empty, regenerating"), s.speculativeSummarizationEncryptionKey = crypto.getRandomValues(new Uint8Array(32))) : (e?.error("[composer] speculativeSummarizationEncryptionKey is not a Uint8Array (regenerating). Its type is: ", typeof s.speculativeSummarizationEncryptionKey), s.speculativeSummarizationEncryptionKey = crypto.getRandomValues(new Uint8Array(32)));
  } else s.speculativeSummarizationEncryptionKey = crypto.getRandomValues(new Uint8Array(32));
  if (s.blobEncryptionKey) {
    if (typeof s.blobEncryptionKey == "string") try {
      const l = P3(s.blobEncryptionKey);
      s.blobEncryptionKey = new Uint8Array(l.buffer), s.blobEncryptionKey.byteLength !== 32 && (e?.error(`[composer] blobEncryptionKey has invalid length ${s.blobEncryptionKey.byteLength}, regenerating`), s.blobEncryptionKey = crypto.getRandomValues(new Uint8Array(32)));
    } catch (l) {
      e?.error("[composer] Error deserializing blobEncryptionKey", l), s.blobEncryptionKey = crypto.getRandomValues(new Uint8Array(32));
    } else s.blobEncryptionKey instanceof Uint8Array ? s.blobEncryptionKey.byteLength !== 32 && (e?.error(`[composer] blobEncryptionKey has invalid length ${s.blobEncryptionKey.byteLength}, regenerating`), s.blobEncryptionKey = crypto.getRandomValues(new Uint8Array(32))) : (e?.error("[composer] blobEncryptionKey is not a Uint8Array (regenerating). Its type is: ", typeof s.blobEncryptionKey), s.blobEncryptionKey = crypto.getRandomValues(new Uint8Array(32)));
  } else s.blobEncryptionKey = crypto.getRandomValues(new Uint8Array(32));
  s.fullConversationHeadersOnly = s.fullConversationHeadersOnly ?? [], s._v < 6 ? s.codeBlockData = Object.fromEntries(Object.entries(t.codeBlockData).map(([l, c]) => [l, c.map(u => {
    u.version === 0 && u.originalModelLines !== void 0 && (s.originalModelLines[l] = u.originalModelLines);
    let d = u.status;
    d === "generating" ? d = "aborted" : d === "applying" && (d = "cancelled");
    const h = st.revive(u.uri);
    return {
      ...u,
      uri: h,
      status: d
    };
  })])) : s.codeBlockData = Object.fromEntries(Object.entries(t.codeBlockData).map(([l, c]) => [l, Object.fromEntries(Object.entries(c).map(([u, d]) => {
    let h = d.status;
    h === "generating" ? h = "aborted" : h === "applying" && (h = "cancelled");
    const p = st.revive(d.uri);
    return [u, {
      ...d,
      uri: p,
      status: h
    }];
  }))])), s.newlyCreatedFiles = (s.newlyCreatedFiles || []).map(l => ({
    ...l,
    uri: st.revive(l.uri)
  })), s.newlyCreatedFolders = (s.newlyCreatedFolders || []).map(l => ({
    ...l,
    uri: st.revive(l.uri)
  })), s.gitCheckpoint && (s.gitCheckpoint.inlineDiffNewlyCreatedResources.files = s.gitCheckpoint.inlineDiffNewlyCreatedResources.files.map(l => st.revive(l)), s.gitCheckpoint.inlineDiffNewlyCreatedResources.folders = s.gitCheckpoint.inlineDiffNewlyCreatedResources.folders.map(l => st.revive(l)));
  let o = s.status;
  o === "generating" && (o = "aborted", s.unfinishedRunAt = s.unfinishedRunAt ?? s.lastUpdatedAt ?? s.createdAt), s.status = o;
  for (const l of s.fullConversationHeadersOnly ?? []) l.grouping !== void 0 && (l.grouping = nVm(l.grouping));
  const a = s.manualSummarization;
  if (a !== void 0) {
    const l = (s.fullConversationHeadersOnly ?? []).find(c => c.bubbleId === a.bubbleId);
    l?.grouping?.capabilityType === lo.SUMMARIZATION && l.grouping.summarizationAborted !== !0 && (l.grouping = {
      ...l.grouping,
      summarizationAborted: !0
    });
  }
  if (s.manualSummarization = void 0, (s.localWorktreeSetupState?.status === "setting-up" || s.localWorktreeSetupState?.status === "running-script") && (s.localWorktreeSetupState = void 0), s.hasLoaded = !1, s.allAttachedFileCodeChunksUris ? s.allAttachedFileCodeChunksUris = new Set(Array.isArray(s.allAttachedFileCodeChunksUris) ? s.allAttachedFileCodeChunksUris : []) : s.allAttachedFileCodeChunksUris = new Set(), typeof s.conversationState == "string") try {
    const l = s.conversationState,
      c = l.startsWith("~") ? P3(l.slice(1)).buffer : oie(l);
    s.conversationState = mg.fromBinary(c);
  } catch (l) {
    e?.error("[composer] Failed to deserialize conversationState:", l), s.conversationState = new mg();
  } else s.conversationState = new mg();
  return s;
}
function QEk(t) {
  mv(t, {
    tags: {
      client_error_type: "composer_capability_dispose_failure",
      force_upload: "forced"
    }
  });
}
function wns(t) {
  const e = lns(t.capabilities);
  for (const n of e) QEk(n);
}
function vXm(t) {
  const {
      fullConversationHeadersOnly: e,
      createdFromBackgroundAgent: n
    } = t,
    i = !!n?.shouldStreamMessages,
    r = i && t.agentSessionId !== void 0 ? n?.kickoffMessageId : void 0,
    s = r !== void 0 ? e.findIndex(o => o.bubbleId === r || o.serverBubbleId === r) : -1;
  return (o, a) => {
    if (gzt(o)) return !1;
    if (!i) return !0;
    const l = o.serverBubbleId !== void 0 && o.serverBubbleId.length > 0;
    return r !== void 0 ? s !== -1 && a <= s || l : l || eTi(o);
  };
}
function VZa(t, e, n) {
  const {
    applied: i,
    appliedDiffs: r,
    composerId: s,
    name: o,
    text: a,
    richText: l,
    fullConversationHeadersOnly: c,
    status: u,
    lastReadAtMs: d,
    lastUpdatedAt: h,
    conversationCheckpointLastUpdatedAt: p,
    createdAt: f,
    codeBlockData: g,
    hasChangedContext: _,
    browserChipManuallyDisabled: b,
    browserChipManuallyEnabled: y,
    capabilities: S,
    unifiedMode: k,
    activeCustomMode: w,
    committedCustomMode: T,
    pendingExitedCustomMode: I,
    browserConnection: A,
    originalFileStates: P,
    newlyCreatedFiles: M,
    newlyCreatedFolders: N,
    latestConversationSummary: O,
    dontShowSummarizeForLongChats: U,
    tokenCount: j,
    chatGenerationUUID: $,
    latestChatGenerationUUID: H,
    latestEventId: W,
    latestCheckpointId: z,
    currentBubbleId: K,
    editingBubbleId: G,
    selectedBubbleId: Y,
    usageData: Q,
    contextUsagePercent: X,
    contextTokensUsed: ee,
    contextTokenLimit: te,
    promptTokenBreakdown: ie,
    promptContextUsageTree: re,
    allAttachedFileCodeChunksUris: se,
    modelConfig: oe,
    todos: le,
    gitHubPromptDismissed: ce,
    createdFromBackgroundAgent: ae,
    continuedLocallyFromBackgroundAgentBcIds: de,
    createdFromLocalScheduledTask: ue,
    gitCheckpoint: pe,
    subtitle: me,
    totalLinesAdded: fe,
    totalLinesRemoved: be,
    filesChangedCount: ge,
    linesChangedCheckpointAt: _e,
    isDraft: Ee,
    draftTarget: ye,
    firstTodoWriteBubble: Te,
    gitWorktree: Ce,
    worktreeStartedReadOnly: De,
    reservedWorktree: Re,
    plan: Me,
    isSpec: Fe,
    isProject: we,
    projectIcon: $e,
    projectAppearance: Le,
    projectConversationModel: qe,
    isSpecSubagentDone: Ue,
    isBestOfNSubcomposer: Pe,
    isBestOfNParent: Oe,
    selectedSubComposerId: Je,
    initialBestOfNAgentRequestId: it,
    subagentInfo: rt,
    subComposerIds: Ke,
    subagentComposerIds: nt,
    speculativeSummarizationEncryptionKey: ze,
    blobEncryptionKey: ct,
    isNAL: ht,
    glassDiffPreferViewCurrentGitState: xe,
    startedAsNewProject: lt,
    firstProjectOnboarding: He,
    trackedGitRepos: Ne,
    prUrl: tt,
    workspaceIdentifier: ot,
    conversationState: gt,
    hasCorruptedCheckpoints: pt,
    agentApprovalModeOverride: mt,
    interactiveChildInboxLastPresentedKey: bt,
    hasInteractiveChildInboxActivity: It,
    queueItems: Et,
    pluginFlowState: Tt,
    shareId: Gt,
    shareUrl: jt,
    shareVisibility: Ft,
    _v: Wt
  } = t;
  let nn = t.context;
  const tn = Object.fromEntries(Object.entries(g).map(([Vn, Ti]) => [Vn, Object.fromEntries(Object.entries(Ti).map(([hi, Ai]) => {
      let Ci = Ai.status;
      return Ci === "generating" ? Ci = "aborted" : Ci === "applying" && (Ci = "cancelled"), [hi, {
        ...Ai,
        status: Ci
      }];
    }))])),
    gn = !!ae?.shouldStreamMessages,
    Tn = u === "generating" && !gn ? "aborted" : u,
    In = Lts(t),
    en = t.manualSummarization,
    wn = u === "generating" && en !== void 0 && t.generatingBubbleIds?.includes(en.bubbleId) === !0 ? en : void 0;
  nn = {
    ...nn,
    terminalFiles: void 0
  };
  const fn = e ? Object.fromEntries(Object.entries(P ?? {}).map(([Vn, Ti]) => {
    const hi = e.get(Vn);
    if (hi) {
      const {
        content: Ai,
        ...Ci
      } = Ti;
      return [Vn, {
        ...Ci,
        contentKey: hi
      }];
    }
    return [Vn, Ti];
  })) : P;
  return {
    ...wF(oe ?? {
      modelName: "default",
      maxMode: !1
    }),
    applied: i,
    appliedDiffs: r,
    composerId: s,
    name: o,
    text: a,
    richText: l,
    fullConversationHeadersOnly: n ? [] : c.filter(vXm(t)),
    headerLog: n,
    status: Tn,
    lastReadAtMs: d,
    unfinishedRunAt: In,
    manualSummarization: wn,
    lastUpdatedAt: h,
    conversationCheckpointLastUpdatedAt: p,
    createdAt: f,
    context: nn,
    codeBlockData: tn,
    hasChangedContext: _,
    browserChipManuallyDisabled: b,
    browserChipManuallyEnabled: y,
    capabilities: S,
    unifiedMode: k,
    activeCustomMode: w ?? null,
    committedCustomMode: T ?? null,
    pendingExitedCustomMode: I ?? null,
    browserConnection: A,
    originalFileStates: fn,
    newlyCreatedFiles: M,
    newlyCreatedFolders: N,
    latestConversationSummary: O,
    dontShowSummarizeForLongChats: U,
    tokenCount: j,
    chatGenerationUUID: $,
    latestChatGenerationUUID: H,
    latestEventId: W,
    latestCheckpointId: z,
    currentBubbleId: K,
    editingBubbleId: G,
    selectedBubbleId: Y,
    forceMode: k === "agent" ? "edit" : k,
    isAgentic: k === "agent",
    usageData: Q,
    contextUsagePercent: X,
    contextTokensUsed: ee,
    contextTokenLimit: te,
    promptTokenBreakdown: ie,
    promptContextUsageTree: re,
    allAttachedFileCodeChunksUris: Array.from(se || new Set()),
    todos: le,
    gitHubPromptDismissed: ce,
    createdFromBackgroundAgent: ae,
    continuedLocallyFromBackgroundAgentBcIds: de,
    createdFromLocalScheduledTask: ue,
    gitCheckpoint: pe,
    subtitle: me,
    totalLinesAdded: fe,
    totalLinesRemoved: be,
    filesChangedCount: ge,
    linesChangedCheckpointAt: _e,
    isDraft: Ee,
    draftTarget: ye,
    firstTodoWriteBubble: Te,
    gitWorktree: Ce,
    worktreeStartedReadOnly: De,
    reservedWorktree: Re,
    plan: Me,
    isSpec: Fe,
    isProject: we,
    projectIcon: $e,
    projectAppearance: Le,
    projectConversationModel: qe,
    isSpecSubagentDone: Ue,
    isBestOfNSubcomposer: Pe,
    isBestOfNParent: Oe,
    selectedSubComposerId: Je,
    initialBestOfNAgentRequestId: it,
    subagentInfo: rt,
    subComposerIds: Ke,
    subagentComposerIds: nt,
    speculativeSummarizationEncryptionKey: ze ? e2(Ar.wrap(ze)) : void 0,
    blobEncryptionKey: ct ? e2(Ar.wrap(ct)) : void 0,
    isNAL: ht,
    glassDiffPreferViewCurrentGitState: xe,
    startedAsNewProject: lt,
    firstProjectOnboarding: He,
    trackedGitRepos: Ne,
    prUrl: tt,
    workspaceIdentifier: ot,
    conversationState: "~" + e2(Ar.wrap(HFe(gt).toBinary())),
    hasCorruptedCheckpoints: pt,
    agentApprovalModeOverride: mt,
    interactiveChildInboxLastPresentedKey: bt,
    hasInteractiveChildInboxActivity: It,
    queueItems: Et,
    pluginFlowState: Tt,
    shareId: Gt,
    shareUrl: jt,
    shareVisibility: Ft,
    activeCanvas: vhe(t.activeCanvas),
    canvasPillCollapsed: t.canvasPillCollapsed ?? !1,
    _v: Wt
  };
}
function ZEk(t) {
  return KZa(VZa(t));
}
function JEk(t) {
  return t instanceof TypeError && /bigint/i.test(t.message);
}
function eIk(t, e) {
  if (typeof e != "bigint") return e;
  QZa.has(t) || (QZa.add(t), Jxe("BigInt in composer root during persist", {
    level: "warning",
    tags: {
      client_error_type: "bigint_serialization_root"
    },
    extra: {
      key: t
    }
  }));
  const n = Number(e);
  return Number.isSafeInteger(n) ? n : e.toString();
}
function KZa(t) {
  try {
    return JSON.stringify(t);
  } catch (e) {
    if (!JEk(e)) throw e;
    return JSON.stringify(t, eIk);
  }
}
function tIk(t) {
  const e = X7a;
  if (t.selectedComposerIds.length <= e) return;
  const n = t.lastFocusedComposerIds || [];
  t.selectedComposerIds = t.selectedComposerIds.sort((i, r) => {
    const s = n.indexOf(i),
      o = n.indexOf(r);
    return s !== -1 && o !== -1 ? s - o : s !== -1 ? -1 : o !== -1 ? 1 : 0;
  }).slice(0, e);
}