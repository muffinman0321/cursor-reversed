function rVt(e) {
  const {
      mentions: t,
      format: n = "inline-with-colon",
      baseText: i = "",
      prefix: r = "",
      separator: s = " ",
      suffix: o = ""
    } = e,
    a = [];
  if (t.length === 0) i && a.push({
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
        for (let c = 0; c < t.length; c++) c > 0 && a.push({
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
          text: t[c].text ?? t[c].display,
          mentionName: t[c].mentionName,
          typeaheadType: t[c].typeaheadType,
          storedKey: t[c].storedKey,
          ...(t[c].uuid && {
            uuid: t[c].uuid
          }),
          ...(t[c].metadata && {
            metadata: t[c].metadata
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
        for (let c = 0; c < t.length; c++) c > 0 && a.push({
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
          text: t[c].text ?? t[c].display,
          mentionName: t[c].mentionName,
          typeaheadType: t[c].typeaheadType,
          storedKey: t[c].storedKey,
          ...(t[c].uuid && {
            uuid: t[c].uuid
          }),
          ...(t[c].metadata && {
            metadata: t[c].metadata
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
        for (let c = 0; c < t.length; c++) c > 0 && a.push({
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
          text: t[c].text ?? t[c].display,
          mentionName: t[c].mentionName,
          typeaheadType: t[c].typeaheadType,
          storedKey: t[c].storedKey,
          ...(t[c].uuid && {
            uuid: t[c].uuid
          }),
          ...(t[c].metadata && {
            metadata: t[c].metadata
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
        for (let c = 0; c < t.length; c++) c > 0 && s && a.push({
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
          text: t[c].display,
          mentionName: t[c].mentionName,
          typeaheadType: t[c].typeaheadType,
          storedKey: t[c].storedKey,
          ...(t[c].uuid && {
            uuid: t[c].uuid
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
function ETe(e, t) {
  let n;
  try {
    n = e ? JSON.parse(e) : null;
  } catch {
    n = null;
  }
  if (!n || !n.root || !n.root.children) {
    const r = rVt({
      mentions: t,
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
      }, s.root.children.push(o)), Array.isArray(o.children) || (o.children = []), Ugo(o), JSON.stringify(s);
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
  for (let r = 0; r < t.length; r++) r > 0 && i.children.push({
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
    text: t[r].text ?? t[r].display,
    mentionName: t[r].mentionName,
    typeaheadType: t[r].typeaheadType,
    storedKey: t[r].storedKey,
    ...(t[r].uuid && {
      uuid: t[r].uuid
    }),
    ...(t[r].metadata && {
      metadata: t[r].metadata
    })
  });
  return Ugo(i), JSON.stringify(n);
}
var OKi,
  Noe,
  $Ct,
  MJd,
  $go,
  DJd,
  CC = W({
    "utils.js"() {
      "use strict";

      I(), ti(), Jt(), xo(), qn(), Qt(), xD(), tr(), lo(), r7e(), Nu(), uu(), aEi(), iT(), PKi(), GLe(), wF(), OKi = "composer-keep-all-no-inline-diffs-toast-shown", Noe = e => Di ? `\u2318${e}` : `^${e}`, $Ct = async (e, t, n) => {
        if (eCn(t, {
          filePathOrUri: e,
          selection: n?.selection
        })) return;
        let i;
        typeof e == "string" ? i = t.workspaceContextService.resolveRelativePath(e) : i = e, n?.selection && (i = q3(i, {
          startLineNumber: n.selection.startLineNumber,
          startColumn: n.selection.startColumn ?? 1,
          endLineNumber: n.selection.endLineNumber ?? n.selection.startLineNumber,
          endColumn: n.selection.endColumn ?? n.selection.startColumn ?? 1
        }));
        const r = i.with({
          fragment: "",
          query: ""
        });
        if (!(await t.fileService.exists(r))) return;
        const o = n?.openToSide ?? !1,
          a = n?.preserveFocus ?? !0;
        if (n?.preferNeighboringGroup) if (o) {
          MJd(i, t, n.openToSide);
          return;
        } else {
          const c = Bgo(t.editorGroupService);
          if (c) {
            const u = t.editorGroupService.activeGroup;
            c.focus(), await t.openerService.open(i, {
              openToSide: !1,
              editorOptions: {
                revealIfVisible: !1,
                revealIfOpened: !1,
                source: SR.USER,
                preserveFocus: a
              },
              fromUserGesture: !0
            }), a && u.focus();
            return;
          }
          if (t.editorService.activeEditor?.typeId === sN) {
            t.openerService.open(i, {
              openToSide: !0,
              editorOptions: {
                revealIfVisible: !0,
                revealIfOpened: !0,
                source: SR.USER,
                preserveFocus: a
              },
              fromUserGesture: !0
            });
            return;
          }
        }
        if (!o) {
          const c = t.editorService.activeEditorPane?.group ?? t.editorGroupService.activeGroup,
            l = t.editorGroupService.mainPart.getGroups(1),
            u = c ? [c, ...l.filter(p => p.id !== c.id)] : l,
            h = oDe(u);
          if (h && c && h.id !== c.id) {
            h.focus(), await t.openerService.open(i, {
              openToSide: !1,
              editorOptions: {
                revealIfVisible: !0,
                revealIfOpened: !0,
                source: SR.USER,
                preserveFocus: a
              },
              fromUserGesture: !0
            }), a && c.focus();
            return;
          }
        }
        t.openerService.open(i, {
          openToSide: o,
          editorOptions: {
            revealIfVisible: !0,
            revealIfOpened: !0,
            source: SR.USER,
            preserveFocus: a
          },
          fromUserGesture: !0
        });
      }, MJd = async (e, t, n = !0, i) => {
        if (eCn(t, {
          filePathOrUri: e,
          selection: i
        })) return;
        let r;
        if (typeof e == "string") {
          const a = e.trim();
          if (!a) return;
          r = t.workspaceContextService.resolveRelativePath(a);
        } else r = e;
        i && (r = q3(r, {
          startLineNumber: i.startLineNumber,
          startColumn: i.startColumn ?? 1,
          endLineNumber: i.endLineNumber ?? i.startLineNumber,
          endColumn: i.endColumn ?? i.startColumn ?? 1
        }));
        const s = r.with({
          fragment: "",
          query: ""
        });
        if (await t.fileService.exists(s)) if (n) {
          const a = Bgo(t.editorGroupService);
          if (a) {
            const c = t.editorGroupService.activeGroup;
            a.focus(), await t.openerService.open(r, {
              openToSide: !1,
              editorOptions: {
                revealIfVisible: !1,
                revealIfOpened: !1,
                source: SR.USER,
                preserveFocus: !0
              },
              fromUserGesture: !0
            }), c.focus();
            return;
          }
          t.openerService.open(r, {
            openToSide: !0,
            editorOptions: {
              revealIfVisible: !0,
              revealIfOpened: !0,
              source: SR.USER,
              preserveFocus: !0
            },
            fromUserGesture: !0
          });
        } else t.openerService.open(r, {
          openToSide: !1,
          editorOptions: {
            revealIfVisible: !0,
            revealIfOpened: !0,
            source: SR.USER,
            preserveFocus: !0
          },
          fromUserGesture: !0
        });
      }, $go = (e, t, n) => {
        if (n?.preferNeighboringGroup) {
          DJd(e, t, n);
          return;
        }
        const i = e.uri.path ?? "",
          r = {
            startLineNumber: e.range.selectionStartLineNumber,
            startColumn: 1,
            endLineNumber: e.range.positionLineNumber,
            endColumn: 1
          };
        if (eCn(t, {
          filePathOrUri: i,
          selection: r
        })) return;
        const s = t.workspaceContextService.resolveRelativePath(i);
        if (!s) return;
        const o = q3(s, r),
          a = t.editorService.activeEditorPane?.group ?? t.editorGroupService.activeGroup,
          c = t.editorGroupService.mainPart.getGroups(1),
          l = a ? [a, ...c.filter(p => p.id !== a.id)] : c,
          u = oDe(l),
          h = n?.preserveFocus;
        if (!n?.openToSide && u && a && u.id !== a.id) {
          u.focus(), t.openerService.open(o, {
            openToSide: !1,
            editorOptions: {
              revealIfVisible: !0,
              revealIfOpened: !0,
              source: SR.USER,
              preserveFocus: h
            },
            fromUserGesture: !0,
            ...n
          }).finally(() => {
            h && a.focus();
          });
          return;
        }
        t.openerService.open(o, {
          openToSide: !1,
          editorOptions: {
            revealIfVisible: !0,
            revealIfOpened: !0,
            source: SR.USER,
            preserveFocus: h
          },
          fromUserGesture: !0,
          ...n
        });
      }, DJd = async (e, t, n) => {
        const i = e.uri.path ?? "",
          r = {
            startLineNumber: e.range.selectionStartLineNumber,
            startColumn: 1,
            endLineNumber: e.range.positionLineNumber,
            endColumn: 1
          };
        if (eCn(t, {
          filePathOrUri: i,
          selection: r
        })) return;
        const s = t.workspaceContextService.resolveRelativePath(i);
        if (!s) return;
        const o = q3(s, r);
        if ((n?.preferNeighboringGroup ?? !0) && !n?.openToSide) {
          const c = Bgo(t.editorGroupService);
          if (c) {
            const l = t.editorGroupService.activeGroup;
            c.focus(), await t.openerService.open(o, {
              ...n,
              openToSide: !1,
              editorOptions: {
                revealIfVisible: !1,
                revealIfOpened: !1,
                source: SR.USER,
                preserveFocus: n?.editorOptions?.preserveFocus,
                ...n?.editorOptions
              },
              fromUserGesture: !0
            }), n?.editorOptions?.preserveFocus && l.focus();
            return;
          }
        }
        t.openerService.open(o, {
          ...n,
          editorOptions: {
            revealIfVisible: !0,
            revealIfOpened: !0,
            source: SR.USER,
            ...n?.editorOptions
          },
          openToSide: n?.openToSide,
          fromUserGesture: !0
        });
      };
    }
  });
function PJd(e) {
  return `composerData:${e}`;
}
async function LJd(e, t, n) {
  const i = YYv(e),
    r = [1e3, 5e3, 1e4, 2e4];
  let s = 0;
  const o = async () => {
    try {
      await t.cursorDiskKVSet(PJd(e.composerId), i);
    } catch (a) {
      if (s < r.length) return n?.warn(`[composer] Failed to migrate composer data (attempt ${s + 1}), retrying in ${r[s] / 1e3}s`, a), await new Promise(c => setTimeout(c, r[s])), s++, o();
      n?.error("[composer] Failed to migrate composer data after all retries", a);
    }
  };
  await o().catch(a => {
    n?.error("[composer] Unexpected error during migration retry", a);
  });
}
function jYv(e, t) {
  let n = e.hasMigratedMultipleComposers ?? !1,
    i;
  if (!n && "selectedComposerId" in e) i = {
    ...e,
    selectedComposerIds: [e.selectedComposerId],
    lastFocusedComposerIds: [e.selectedComposerId]
  };else {
    i = e;
    const l = i.allComposers[0];
    i.selectedComposerIds.length === 0 && l && (i.selectedComposerIds = [l.composerId]), (!i.lastFocusedComposerIds || i.lastFocusedComposerIds.length === 0) && l && (i.lastFocusedComposerIds = [l.composerId]);
  }
  let r = i.hasMigratedComposerData ?? !1,
    s = i.allComposers;
  const o = [],
    a = t.logService;
  r || (s = s.map(l => l.type === "head" ? l.isWorktree === void 0 ? {
    ...l,
    isWorktree: !1
  } : l : (o.push(LJd(l, t.storageService, a)), xhe(l))), r = !0), s = RJd(s).map(HYv).map(l => {
    let u = l;
    return l.isWorktree === void 0 && (u = {
      ...u,
      isWorktree: !1
    }), l.authoredPlan === void 0 && (u = {
      ...u,
      authoredPlan: void 0
    }), u;
  });
  let c = i.selectedComposerIds || [];
  if (c.length === 0 || FJd) {
    const l = zn(),
      u = t.modelConfigService.getModelConfig("composer"),
      h = Q5(u, l);
    t.isGlass && (h.isEphemeral = !0), o.push(LJd(h, t.storageService, a)), c = [l], s = [xhe(h), ...s];
  }
  return i = {
    allComposers: s,
    selectedComposerIds: c,
    lastFocusedComposerIds: i.lastFocusedComposerIds || [],
    hasMigratedComposerData: r,
    hasMigratedMultipleComposers: !0
  }, [i, Promise.allSettled(o).then(() => {})];
}
function VYv(e, t) {
  return AYv(BKi(e), t);
}
function FKi(e, t) {
  e.type === kr.AI && (e.text = e.text.replace(/^[\r\n]+/, ""));
  const n = e.codeBlocks?.map(u => u.unregistered ? u : {
    ...u,
    uri: Ae.revive(u.uri)
  });
  let i;
  try {
    i = "toolFormerData" in e && e.toolFormerData !== void 0 && e.toolFormerData.tool !== void 0 ? pQd(hQd(e.toolFormerData, t), t) : void 0;
  } catch (u) {
    t?.error("[composer] Error parsing toolFormerData", u);
  }
  const r = e.type === kr.HUMAN ? {
    ...zS(),
    ...(e.context ? qgs(e.context) : {})
  } : void 0;
  let s;
  if (e.todos) try {
    s = e.todos.map(u => typeof u == "string" ? Dx.fromJsonString(u) : new Dx(u));
  } catch (u) {
    t?.error("[composer] Error deserializing todos", u), s = void 0;
  }
  let o;
  if (e.conversationSummary) try {
    typeof e.conversationSummary == "string" ? o = Eoe.fromJsonString(e.conversationSummary) : o = new Eoe(e.conversationSummary);
  } catch (u) {
    t?.error("[composer] Error deserializing conversationSummary", u), o = void 0;
  }
  const a = e.thinking !== void 0;
  let c;
  if (e.serviceStatusUpdate) try {
    typeof e.serviceStatusUpdate == "string" ? c = WGt.fromJsonString(e.serviceStatusUpdate) : c = new WGt(e.serviceStatusUpdate);
  } catch (u) {
    t?.error("[composer] Error deserializing serviceStatusUpdate", u), c = void 0;
  }
  let l;
  if (e.errorDetails) try {
    l = {
      ...e.errorDetails
    }, e.errorDetails.error !== void 0 && typeof e.errorDetails.error == "string" ? l.error = Mb.fromJsonString(e.errorDetails.error) : l.error = void 0;
  } catch (u) {
    t?.error("[composer] Error deserializing errorDetails.error", u), l = e.errorDetails;
  }
  return {
    ...Ef(),
    ...e,
    codeBlocks: n,
    toolFormerData: i,
    context: r,
    todos: s,
    conversationSummary: o,
    capabilityType: a ? fs.THINKING : e.capabilityType,
    serviceStatusUpdate: c,
    errorDetails: l
  };
}
function qYv(e) {
  return BKi(JSON.parse(e));
}
function zYv(e) {
  if (e._v === rKi) return BKi(e);
}
function Hgo(e) {
  const t = {
    ...e
  };
  return delete t.agentBackend, delete t.applyAgentBackendTypeRestrictions, delete t.restrictAgentModeSwitching, delete t.agentBackendData, t;
}
function BKi(e, t) {
  const n = e.modelConfig ?? {
      modelName: "default",
      maxMode: !1
    },
    i = e.promptContextOverview,
    r = e.canvasTray,
    s = {
      ...Q5(n, e.composerId),
      ...Hgo(e),
      modelConfig: e.modelConfig ?? n,
      workspaceIdentifier: GCe(e.workspaceIdentifier)
    };
  if (s.promptContextUsageTree === void 0 && i !== void 0 && (s.promptContextUsageTree = i), s.activeCanvas === void 0 && r !== void 0 && r.canvases !== void 0 && r.canvases.length > 0) {
    const c = Math.min(Math.max(0, r.currentIndex ?? 0), r.canvases.length - 1);
    s.activeCanvas = r.canvases[c], s.canvasPillCollapsed === void 0 && r.collapsedToPill === !0 && (s.canvasPillCollapsed = !0);
  }
  if (delete s.canvasTray, "_v" in e || (s._v = 0), s.unifiedMode === void 0 && (s.isAgentic ? s.unifiedMode = "agent" : s.unifiedMode = s.forceMode ?? "edit"), s.forceMode = s.unifiedMode === "chat" ? "chat" : "edit", s.isAgentic = s.unifiedMode === "agent", s.context = {
    ...zS(),
    ...qgs(e.context)
  }, s.speculativeSummarizationEncryptionKey) {
    if (typeof s.speculativeSummarizationEncryptionKey == "string") try {
      const c = iN(s.speculativeSummarizationEncryptionKey);
      s.speculativeSummarizationEncryptionKey = new Uint8Array(c.buffer), s.speculativeSummarizationEncryptionKey.byteLength === 0 && (t?.error("[composer] speculativeSummarizationEncryptionKey is empty, regenerating"), s.speculativeSummarizationEncryptionKey = crypto.getRandomValues(new Uint8Array(32)));
    } catch (c) {
      t?.error("[composer] Error deserializing speculativeSummarizationEncryptionKey", c), s.speculativeSummarizationEncryptionKey = crypto.getRandomValues(new Uint8Array(32));
    } else s.speculativeSummarizationEncryptionKey instanceof Uint8Array ? s.speculativeSummarizationEncryptionKey.byteLength === 0 && (t?.error("[composer] speculativeSummarizationEncryptionKey is empty, regenerating"), s.speculativeSummarizationEncryptionKey = crypto.getRandomValues(new Uint8Array(32))) : (t?.error("[composer] speculativeSummarizationEncryptionKey is not a Uint8Array (regenerating). Its type is: ", typeof s.speculativeSummarizationEncryptionKey), s.speculativeSummarizationEncryptionKey = crypto.getRandomValues(new Uint8Array(32)));
  } else s.speculativeSummarizationEncryptionKey = crypto.getRandomValues(new Uint8Array(32));
  if (s.blobEncryptionKey) {
    if (typeof s.blobEncryptionKey == "string") try {
      const c = iN(s.blobEncryptionKey);
      s.blobEncryptionKey = new Uint8Array(c.buffer), s.blobEncryptionKey.byteLength !== 32 && (t?.error(`[composer] blobEncryptionKey has invalid length ${s.blobEncryptionKey.byteLength}, regenerating`), s.blobEncryptionKey = crypto.getRandomValues(new Uint8Array(32)));
    } catch (c) {
      t?.error("[composer] Error deserializing blobEncryptionKey", c), s.blobEncryptionKey = crypto.getRandomValues(new Uint8Array(32));
    } else s.blobEncryptionKey instanceof Uint8Array ? s.blobEncryptionKey.byteLength !== 32 && (t?.error(`[composer] blobEncryptionKey has invalid length ${s.blobEncryptionKey.byteLength}, regenerating`), s.blobEncryptionKey = crypto.getRandomValues(new Uint8Array(32))) : (t?.error("[composer] blobEncryptionKey is not a Uint8Array (regenerating). Its type is: ", typeof s.blobEncryptionKey), s.blobEncryptionKey = crypto.getRandomValues(new Uint8Array(32)));
  } else s.blobEncryptionKey = crypto.getRandomValues(new Uint8Array(32));
  s.fullConversationHeadersOnly = s.fullConversationHeadersOnly ?? [], s._v < 6 ? s.codeBlockData = Object.fromEntries(Object.entries(e.codeBlockData).map(([c, l]) => [c, l.map(u => {
    u.version === 0 && u.originalModelLines !== void 0 && (s.originalModelLines[c] = u.originalModelLines);
    let h = u.status;
    h === "generating" ? h = "aborted" : h === "applying" && (h = "cancelled");
    const p = Ae.revive(u.uri);
    return {
      ...u,
      uri: p,
      status: h
    };
  })])) : s.codeBlockData = Object.fromEntries(Object.entries(e.codeBlockData).map(([c, l]) => [c, Object.fromEntries(Object.entries(l).map(([u, h]) => {
    let p = h.status;
    p === "generating" ? p = "aborted" : p === "applying" && (p = "cancelled");
    const g = Ae.revive(h.uri);
    return [u, {
      ...h,
      uri: g,
      status: p
    }];
  }))])), s.newlyCreatedFiles = (s.newlyCreatedFiles || []).map(c => ({
    ...c,
    uri: Ae.revive(c.uri)
  })), s.newlyCreatedFolders = (s.newlyCreatedFolders || []).map(c => ({
    ...c,
    uri: Ae.revive(c.uri)
  })), s.gitCheckpoint && (s.gitCheckpoint.inlineDiffNewlyCreatedResources.files = s.gitCheckpoint.inlineDiffNewlyCreatedResources.files.map(c => Ae.revive(c)), s.gitCheckpoint.inlineDiffNewlyCreatedResources.folders = s.gitCheckpoint.inlineDiffNewlyCreatedResources.folders.map(c => Ae.revive(c)));
  let o = s.status;
  o === "generating" && (o = "aborted", s.unfinishedRunAt = s.unfinishedRunAt ?? s.lastUpdatedAt ?? s.createdAt), s.status = o;
  for (const c of s.fullConversationHeadersOnly ?? []) c.grouping !== void 0 && (c.grouping = wXd(c.grouping));
  const a = s.manualSummarization;
  if (a !== void 0) {
    const c = (s.fullConversationHeadersOnly ?? []).find(l => l.bubbleId === a.bubbleId);
    c?.grouping?.capabilityType === fs.SUMMARIZATION && c.grouping.summarizationAborted !== !0 && (c.grouping = {
      ...c.grouping,
      summarizationAborted: !0
    });
  }
  if (s.manualSummarization = void 0, (s.localWorktreeSetupState?.status === "setting-up" || s.localWorktreeSetupState?.status === "running-script") && (s.localWorktreeSetupState = void 0), s.hasLoaded = !1, s.allAttachedFileCodeChunksUris ? s.allAttachedFileCodeChunksUris = new Set(Array.isArray(s.allAttachedFileCodeChunksUris) ? s.allAttachedFileCodeChunksUris : []) : s.allAttachedFileCodeChunksUris = new Set(), typeof s.conversationState == "string") try {
    const c = s.conversationState,
      l = c.startsWith("~") ? iN(c.slice(1)).buffer : Hq(c);
    s.conversationState = ig.fromBinary(l);
  } catch (c) {
    t?.error("[composer] Failed to deserialize conversationState:", c), s.conversationState = new ig();
  } else s.conversationState = new ig();
  return s;
}
function KYv(e) {
  Jm(e, {
    tags: {
      client_error_type: "composer_capability_dispose_failure",
      force_upload: "forced"
    }
  });
}
function UKi(e) {
  const t = CKi(e.capabilities);
  for (const n of t) KYv(n);
}
function NJd(e) {
  const {
      fullConversationHeadersOnly: t,
      createdFromBackgroundAgent: n
    } = e,
    i = !!n?.shouldStreamMessages,
    r = i && e.agentSessionId !== void 0 ? n?.kickoffMessageId : void 0,
    s = r !== void 0 ? t.findIndex(o => o.bubbleId === r || o.serverBubbleId === r) : -1;
  return (o, a) => {
    if (PCt(o)) return !1;
    if (!i) return !0;
    const c = o.serverBubbleId !== void 0 && o.serverBubbleId.length > 0;
    return r !== void 0 ? s !== -1 && a <= s || c : c || TFn(o);
  };
}
function Wgo(e, t, n) {
  const {
    applied: i,
    appliedDiffs: r,
    composerId: s,
    name: o,
    text: a,
    richText: c,
    fullConversationHeadersOnly: l,
    status: u,
    lastReadAtMs: h,
    lastUpdatedAt: p,
    conversationCheckpointLastUpdatedAt: g,
    createdAt: f,
    codeBlockData: v,
    hasChangedContext: b,
    browserChipManuallyDisabled: y,
    browserChipManuallyEnabled: w,
    capabilities: E,
    unifiedMode: x,
    activeCustomMode: A,
    committedCustomMode: M,
    pendingExitedCustomMode: D,
    browserConnection: L,
    originalFileStates: O,
    newlyCreatedFiles: F,
    newlyCreatedFolders: H,
    latestConversationSummary: B,
    dontShowSummarizeForLongChats: G,
    tokenCount: j,
    chatGenerationUUID: q,
    latestChatGenerationUUID: z,
    latestEventId: Y,
    latestCheckpointId: Z,
    currentBubbleId: X,
    editingBubbleId: K,
    selectedBubbleId: Q,
    usageData: te,
    contextUsagePercent: ee,
    contextTokensUsed: ne,
    contextTokenLimit: oe,
    promptTokenBreakdown: ce,
    promptContextUsageTree: le,
    allAttachedFileCodeChunksUris: ue,
    modelConfig: de,
    todos: pe,
    gitHubPromptDismissed: fe,
    createdFromBackgroundAgent: me,
    continuedLocallyFromBackgroundAgentBcIds: Ce,
    createdFromLocalScheduledTask: ye,
    gitCheckpoint: ke,
    subtitle: Re,
    totalLinesAdded: Ne,
    totalLinesRemoved: Ke,
    filesChangedCount: qe,
    linesChangedCheckpointAt: je,
    isDraft: it,
    draftTarget: Ge,
    firstTodoWriteBubble: Xe,
    gitWorktree: Be,
    worktreeStartedReadOnly: dt,
    reservedWorktree: et,
    plan: Qe,
    isSpec: lt,
    isProject: xe,
    projectIcon: rt,
    projectAppearance: Ue,
    projectConversationModel: mt,
    isSpecSubagentDone: at,
    isBestOfNSubcomposer: Je,
    isBestOfNParent: ht,
    selectedSubComposerId: Ot,
    initialBestOfNAgentRequestId: Tt,
    subagentInfo: Wt,
    subComposerIds: Ht,
    subagentComposerIds: Pt,
    speculativeSummarizationEncryptionKey: Kt,
    blobEncryptionKey: gt,
    isNAL: st,
    glassDiffPreferViewCurrentGitState: tt,
    startedAsNewProject: St,
    firstProjectOnboarding: kt,
    trackedGitRepos: bt,
    prUrl: Bt,
    workspaceIdentifier: Xt,
    conversationState: tn,
    hasCorruptedCheckpoints: ln,
    agentApprovalModeOverride: an,
    interactiveChildInboxLastPresentedKey: pn,
    hasInteractiveChildInboxActivity: In,
    queueItems: Nn,
    pluginFlowState: Ln,
    shareId: Ni,
    shareUrl: Hi,
    shareVisibility: Qn,
    _v: Bn
  } = e;
  let Ti = e.context;
  const cr = Object.fromEntries(Object.entries(v).map(([Er, so]) => [Er, Object.fromEntries(Object.entries(so).map(([ss, ra]) => {
      let Vo = ra.status;
      return Vo === "generating" ? Vo = "aborted" : Vo === "applying" && (Vo = "cancelled"), [ss, {
        ...ra,
        status: Vo
      }];
    }))])),
    _r = !!me?.shouldStreamMessages,
    Qr = u === "generating" && !_r ? "aborted" : u,
    Dr = eKi(e),
    si = e.manualSummarization,
    Pr = u === "generating" && si !== void 0 && e.generatingBubbleIds?.includes(si.bubbleId) === !0 ? si : void 0;
  Ti = {
    ...Ti,
    terminalFiles: void 0
  };
  const Tr = t ? Object.fromEntries(Object.entries(O ?? {}).map(([Er, so]) => {
    const ss = t.get(Er);
    if (ss) {
      const {
        content: ra,
        ...Vo
      } = so;
      return [Er, {
        ...Vo,
        contentKey: ss
      }];
    }
    return [Er, so];
  })) : O;
  return {
    ...Q5(de ?? {
      modelName: "default",
      maxMode: !1
    }),
    applied: i,
    appliedDiffs: r,
    composerId: s,
    name: o,
    text: a,
    richText: c,
    fullConversationHeadersOnly: n ? [] : l.filter(NJd(e)),
    headerLog: n,
    status: Qr,
    lastReadAtMs: h,
    unfinishedRunAt: Dr,
    manualSummarization: Pr,
    lastUpdatedAt: p,
    conversationCheckpointLastUpdatedAt: g,
    createdAt: f,
    context: Ti,
    codeBlockData: cr,
    hasChangedContext: b,
    browserChipManuallyDisabled: y,
    browserChipManuallyEnabled: w,
    capabilities: E,
    unifiedMode: x,
    activeCustomMode: A ?? null,
    committedCustomMode: M ?? null,
    pendingExitedCustomMode: D ?? null,
    browserConnection: L,
    originalFileStates: Tr,
    newlyCreatedFiles: F,
    newlyCreatedFolders: H,
    latestConversationSummary: B,
    dontShowSummarizeForLongChats: G,
    tokenCount: j,
    chatGenerationUUID: q,
    latestChatGenerationUUID: z,
    latestEventId: Y,
    latestCheckpointId: Z,
    currentBubbleId: X,
    editingBubbleId: K,
    selectedBubbleId: Q,
    forceMode: x === "agent" ? "edit" : x,
    isAgentic: x === "agent",
    usageData: te,
    contextUsagePercent: ee,
    contextTokensUsed: ne,
    contextTokenLimit: oe,
    promptTokenBreakdown: ce,
    promptContextUsageTree: le,
    allAttachedFileCodeChunksUris: Array.from(ue || new Set()),
    todos: pe,
    gitHubPromptDismissed: fe,
    createdFromBackgroundAgent: me,
    continuedLocallyFromBackgroundAgentBcIds: Ce,
    createdFromLocalScheduledTask: ye,
    gitCheckpoint: ke,
    subtitle: Re,
    totalLinesAdded: Ne,
    totalLinesRemoved: Ke,
    filesChangedCount: qe,
    linesChangedCheckpointAt: je,
    isDraft: it,
    draftTarget: Ge,
    firstTodoWriteBubble: Xe,
    gitWorktree: Be,
    worktreeStartedReadOnly: dt,
    reservedWorktree: et,
    plan: Qe,
    isSpec: lt,
    isProject: xe,
    projectIcon: rt,
    projectAppearance: Ue,
    projectConversationModel: mt,
    isSpecSubagentDone: at,
    isBestOfNSubcomposer: Je,
    isBestOfNParent: ht,
    selectedSubComposerId: Ot,
    initialBestOfNAgentRequestId: Tt,
    subagentInfo: Wt,
    subComposerIds: Ht,
    subagentComposerIds: Pt,
    speculativeSummarizationEncryptionKey: Kt ? vx(Ai.wrap(Kt)) : void 0,
    blobEncryptionKey: gt ? vx(Ai.wrap(gt)) : void 0,
    isNAL: st,
    glassDiffPreferViewCurrentGitState: tt,
    startedAsNewProject: St,
    firstProjectOnboarding: kt,
    trackedGitRepos: bt,
    prUrl: Bt,
    workspaceIdentifier: Xt,
    conversationState: "~" + vx(Ai.wrap(TTe(tn).toBinary())),
    hasCorruptedCheckpoints: ln,
    agentApprovalModeOverride: an,
    interactiveChildInboxLastPresentedKey: pn,
    hasInteractiveChildInboxActivity: In,
    queueItems: Nn,
    pluginFlowState: Ln,
    shareId: Ni,
    shareUrl: Hi,
    shareVisibility: Qn,
    activeCanvas: jue(e.activeCanvas),
    canvasPillCollapsed: e.canvasPillCollapsed ?? !1,
    _v: Bn
  };
}
function YYv(e) {
  return Ggo(Wgo(e));
}
function XYv(e) {
  return e instanceof TypeError && /bigint/i.test(e.message);
}
function ZYv(e, t) {
  if (typeof t != "bigint") return t;
  qgo.has(e) || (qgo.add(e), Efe("BigInt in composer root during persist", {
    level: "warning",
    tags: {
      client_error_type: "bigint_serialization_root"
    },
    extra: {
      key: e
    }
  }));
  const n = Number(t);
  return Number.isSafeInteger(n) ? n : t.toString();
}
function Ggo(e) {
  try {
    return JSON.stringify(e);
  } catch (t) {
    if (!XYv(t)) throw t;
    return JSON.stringify(e, ZYv);
  }
}
function QYv(e) {
  const t = bYs;
  if (e.selectedComposerIds.length <= t) return;
  const n = e.lastFocusedComposerIds || [];
  e.selectedComposerIds = e.selectedComposerIds.sort((i, r) => {
    const s = n.indexOf(i),
      o = n.indexOf(r);
    return s !== -1 && o !== -1 ? s - o : s !== -1 ? -1 : o !== -1 ? 1 : 0;
  }).slice(0, t);
}