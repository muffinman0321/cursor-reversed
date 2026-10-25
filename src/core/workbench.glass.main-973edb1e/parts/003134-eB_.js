async function* eB_(t) {
  const e = (await UET(t)).filter(n => !n.name.startsWith(".")).sort((n, i) => yat(n.name, i.name));
  for (const n of e.filter(FET)) {
    const i = await new Promise((r, s) => n.file(r, s)).catch(() => {});
    i !== void 0 && (yield i);
  }
  for (const n of e.filter(J9_)) yield* eB_(n);
}
async function jET(t, e) {
  const n = [];
  for (const i of t) for await (const r of eB_(i)) {
    if (n.length === e) return {
      files: n,
      truncated: !0
    };
    n.push(r);
  }
  return {
    files: n,
    truncated: !1
  };
}
function XBn(t, e) {
  const n = e === "unsupported_type";
  t.notify({
    id: n ? lm.cloudUnsupportedAttachmentRejected : lm.cloudNonImageAttachmentRejected,
    severity: ii.Warning,
    priority: $S.URGENT,
    message: n ? Y9_ : K9_,
    toastDurationMs: i2c,
    closeNotificationOnToastDismiss: !0
  });
}
function JUs(t, e) {
  t.notify({
    id: lm.cloudFolderTruncated,
    severity: ii.Warning,
    priority: $S.URGENT,
    message: AET(e),
    toastDurationMs: i2c,
    closeNotificationOnToastDismiss: !0
  });
}
var QBn = L({
  "glass-cloud-prompt-attachment-guard.js"() {
    "use strict";

    E(), eAn(), Axt(), X9_(), yRt(), xc(), dy();
  }
});
import { c as $ET } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ejs(t, e) {
  const n = $ET(34),
    i = e.cloudAgentMode ?? !1,
    r = e.includeNativeLinkDrops ?? !1,
    s = Qe(QS),
    o = Qe(Zr),
    a = e.fileTreeWorkspace,
    l = Np(a, oXe),
    c = Np(a, a_),
    u = Np(a, J_),
    d = jxs(a, e.agentId);
  let h;
  n[0] !== d || n[1] !== e ? (h = {
    ...e,
    importResource: d
  }, n[0] = d, n[1] = e, n[2] = h) : h = n[2];
  const {
    handleFileDrop: p,
    handleFileDropFromNativeEvent: f
  } = cuv(t, h);
  let g;
  n[3] !== o || n[4] !== s || n[5] !== c || n[6] !== l || n[7] !== f || n[8] !== e.includeConversionImageAttachments || n[9] !== e.includeVideoAttachments || n[10] !== e.onCloudFolderTruncated || n[11] !== e.onCloudImageFilesSelected || n[12] !== e.onNonImageAttachmentRejected || n[13] !== e.registerCloudDocumentFile || n[14] !== u ? (g = {
    analyticsService: o,
    browserViewStore: s,
    fileService: c,
    fileTreeService: l,
    handleFileDropFromNativeEvent: f,
    includeConversionImageAttachments: e.includeConversionImageAttachments,
    includeVideoAttachments: e.includeVideoAttachments,
    onCloudFolderTruncated: e.onCloudFolderTruncated,
    onCloudImageFilesSelected: e.onCloudImageFilesSelected,
    onNonImageAttachmentRejected: e.onNonImageAttachmentRejected,
    registerCloudDocumentFile: e.registerCloudDocumentFile,
    workspaceContextService: u
  }, n[3] = o, n[4] = s, n[5] = c, n[6] = l, n[7] = f, n[8] = e.includeConversionImageAttachments, n[9] = e.includeVideoAttachments, n[10] = e.onCloudFolderTruncated, n[11] = e.onCloudImageFilesSelected, n[12] = e.onNonImageAttachmentRejected, n[13] = e.registerCloudDocumentFile, n[14] = u, n[15] = g) : g = n[15];
  const _ = jo(g);
  let b;
  n[16] !== _ || n[17] !== t ? (b = (M, N) => {
    const {
        analyticsService: O,
        onCloudImageFilesSelected: U,
        onNonImageAttachmentRejected: j,
        registerCloudDocumentFile: $
      } = _.current,
      H = t.current?.editor;
    if (!H || !$) return !1;
    const W = Array.from(M);
    if (W.length === 0) return !1;
    const z = W.filter(GET),
      {
        eligibleDocuments: K,
        rejectedFiles: G,
        unsupportedFiles: Y
      } = Z9_(W);
    z.length > 0 && U?.(z, N);
    for (const Q of K) mOn(O, Q, {
      method: N
    }), LGe(H, $(Q));
    K.length > 0 && t.current?.focus();
    for (const Q of G) mOn(O, Q, {
      method: N,
      outcome: "rejected",
      rejectReason: "too_large"
    });
    for (const Q of Y) mOn(O, Q, {
      method: N,
      outcome: "rejected",
      rejectReason: "unsupported_type"
    });
    return G.length > 0 && j?.("too_large"), Y.length > 0 && j?.("unsupported_type"), !0;
  }, n[16] = _, n[17] = t, n[18] = b) : b = n[18];
  const y = b;
  let S;
  n[19] !== y ? (S = M => y(M, "select"), n[19] = y, n[20] = S) : S = n[20];
  const k = S;
  let w;
  n[21] !== y || n[22] !== i || n[23] !== r || n[24] !== _ || n[25] !== t ? (w = async M => {
    const N = t.current?.editor;
    if (!N) return;
    const {
        browserViewStore: O,
        fileService: U,
        fileTreeService: j,
        handleFileDropFromNativeEvent: $,
        includeConversionImageAttachments: H,
        includeVideoAttachments: W,
        onCloudFolderTruncated: z,
        registerCloudDocumentFile: K,
        workspaceContextService: G
      } = _.current,
      Y = Q3.getInstance().getValidatedData([nG]);
    if (Y) {
      const X = LET(Y.payload, O);
      if (X) {
        LGe(N, X), t.current?.focus();
        return;
      }
    }
    const Q = Q3.getInstance().getValidatedData([Cwe]);
    if (Q && j && U && G) {
      const X = j.resolveUriFromPath(Q.payload.filePath);
      if (X) {
        (await G5i(N, [X], U, te => G.getWorkspaceFolder(te) ? G.asRelativePath(te) : void 0, {
          includeConversionImageAttachments: H,
          includeVideoAttachments: W
        })) > 0 && t.current?.focus();
        return;
      }
    }
    if (r && M.dataTransfer !== null) {
      const X = PET(M.dataTransfer);
      if (X.length > 0) {
        for (const ee of X) {
          const te = MET(ee);
          te !== void 0 && LGe(N, te);
        }
        t.current?.focus();
        return;
      }
    }
    if (i && K) {
      const {
          files: X,
          folders: ee
        } = BET(M.dataTransfer),
        te = X.filter(WET);
      if (te.length > 0 || ee.length > 0) {
        const {
          files: ie,
          truncated: re
        } = await jET(ee, ZUs);
        if (_.current.registerCloudDocumentFile !== K) return;
        y([...te, ...ie], "drop") && re && z?.(ee.map(HET));
        return;
      }
    }
    await $(M);
  }, n[21] = y, n[22] = i, n[23] = r, n[24] = _, n[25] = t, n[26] = w) : w = n[26];
  const T = w;
  let I;
  n[27] !== T ? (I = M => void T(M.nativeEvent), n[27] = T, n[28] = I) : I = n[28];
  const A = I;
  let P;
  return n[29] !== k || n[30] !== p || n[31] !== A || n[32] !== T ? (P = {
    handleFileDrop: A,
    handleFileDropFromNativeEvent: T,
    handleResourceFileDrop: p,
    handleCloudFileSelect: k
  }, n[29] = k, n[30] = p, n[31] = A, n[32] = T, n[33] = P) : P = n[33], P;
}
function HET(t) {
  return t.name;
}
function WET(t) {
  return !Hut(t);
}
function GET(t) {
  return Hut(t);
}
var tjs = L({
  "use-glass-prompt-drop-mentions.react.js"() {
    "use strict";

    E(), Rt(), D$(), Ss(), unn(), X9_(), vv(), Sd(), eVl(), OET(), QBn(), yRt(), $xs(), Yn();
  }
});
import { c as qET } from "./react-runtime/react/esm-compiler-runtime-production.js";
function tB_() {
  const t = qET(2),
    e = jh(LG);
  let n;
  t[0] !== e?.isWeeklyUsageLimitClearing ? (n = () => e?.isWeeklyUsageLimitClearing === !0, t[0] = e?.isWeeklyUsageLimitClearing, t[1] = n) : n = t[1];
  const i = n;
  return Lp(e?.onDidChangeWeeklyUsageLimitClearing, i);
}
var nB_ = L({
  "use-unified-sku-weekly-limit-clearing.react.js"() {
    "use strict";

    E(), LV(), w_(), Yn();
  }
});
import { c as zET } from "./react-runtime/react/esm-compiler-runtime-production.js";
function VET({
  stage: t,
  weeklyLimitClearing: e,
  group: n,
  killSwitch: i,
  isEnterprise: r
}) {
  return XEi(t) ? !e : raf({
    group: n,
    killSwitch: i,
    isEnterprise: r,
    stage: t
  });
}
function r2c() {
  const t = zET(6),
    e = Qe(v$),
    n = Qe(ts),
    i = dJt(Mpe, "group"),
    r = _l("limit_hit_ui_kill_switch"),
    s = zl(e, YET),
    o = zl(n, KET),
    a = tB_();
  let l;
  return t[0] !== o || t[1] !== i || t[2] !== r || t[3] !== s || t[4] !== a ? (l = VET({
    stage: s,
    weeklyLimitClearing: a,
    group: i,
    killSwitch: r,
    isEnterprise: o
  }), t[0] = o, t[1] = i, t[2] = r, t[3] = s, t[4] = a, t[5] = l) : l = t[5], l;
}
function KET(t) {
  return t.reactiveMembershipType() === Ur.ENTERPRISE;
}
function YET(t) {
  return t.status()?.stage;
}
var s2c = L({
  "use-glass-usage-lock.react.js"() {
    "use strict";

    E(), Hm(), Ebe(), pG(), Rs(), y7(), pu(), Yn(), zf(), nB_();
  }
});
import { c as XET } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as QET, useRef as ZET, useState as iB_ } from "./react-runtime/react/esm-index-production.js";
function JET(t) {
  return t === "browser" || t === "file";
}
function rB_(t) {
  if (!t) return !1;
  const e = t.types,
    n = Q3.getInstance().getValidatedData([nG]),
    i = Q3.getInstance().getValidatedData([Cwe]);
  return n !== null && JET(n.payload.kind) || i !== null || e.includes("Files") || e.includes(woe.EDITORS) || e.includes(woe.FILES) || e.includes("ResourceURLs");
}
function eIT(t) {
  const e = t.relatedTarget;
  return e !== null && Ut.document.contains(e) ? !1 : t.clientX <= 0 || t.clientY <= 0 || t.clientX >= Ut.innerWidth || t.clientY >= Ut.innerHeight;
}
function sB_(t, e) {
  const n = XET(14),
    [i, r] = iB_(!1),
    [s, o] = iB_(null),
    a = ZET(!1);
  let l;
  n[0] === Symbol.for("react.memo_cache_sentinel") ? (l = w => {
    o(w);
  }, n[0] = l) : l = n[0];
  const c = l;
  let u;
  n[1] === Symbol.for("react.memo_cache_sentinel") ? (u = w => {
    a.current !== w && (a.current = w, r(w));
  }, n[1] = u) : u = n[1];
  const d = u;
  let h;
  n[2] === Symbol.for("react.memo_cache_sentinel") ? (h = () => {
    d(!1);
  }, n[2] = h) : h = n[2];
  const p = h;
  let f, g;
  n[3] !== s ? (f = () => {
    if (!s) return;
    const w = P => {
        if (!rB_(P.dataTransfer)) return;
        const M = P.target,
          N = M !== null && s.contains(M);
        d(N);
      },
      T = P => {
        eIT(P) && p();
      },
      I = () => p(),
      A = () => p();
    return Ut.document.addEventListener("dragover", w, !0), Ut.document.addEventListener("dragleave", T, !0), Ut.document.addEventListener("drop", I, !0), Ut.document.addEventListener("dragend", A, !0), () => {
      Ut.document.removeEventListener("dragover", w, !0), Ut.document.removeEventListener("dragleave", T, !0), Ut.document.removeEventListener("drop", I, !0), Ut.document.removeEventListener("dragend", A, !0);
    };
  }, g = [s, p, d], n[3] = s, n[4] = f, n[5] = g) : (f = n[4], g = n[5]), QET(f, g);
  const _ = tIT;
  let b;
  n[6] !== e || n[7] !== t ? (b = w => {
    w.preventDefault(), p(), t(Array.from(w.dataTransfer.files), w), e?.();
  }, n[6] = e, n[7] = t, n[8] = b) : b = n[8];
  const y = b;
  let S;
  n[9] !== y ? (S = {
    ref: c,
    onDragOver: _,
    onDrop: y
  }, n[9] = y, n[10] = S) : S = n[10];
  let k;
  return n[11] !== i || n[12] !== S ? (k = {
    isDragging: i,
    containerProps: S
  }, n[11] = i, n[12] = S, n[13] = k) : k = n[13], k;
}
function tIT(t) {
  const e = Q3.getInstance().getValidatedData([nG]);
  rB_(t.dataTransfer) && (t.preventDefault(), t.dataTransfer && (t.dataTransfer.dropEffect = e !== null ? "move" : "copy"));
}
var oB_ = L({
  "use-pane-drop.react.js"() {
    "use strict";

    E(), Rt(), Ns(), dO();
  }
});
function nIT(t) {
  const {
      layout: e,
      focusedTab: n,
      sectionOptions: i
    } = t,
    r = {
      editorPanelWidth: e.editorPanelVisible ? e.editorPanelWidth : 0,
      editorPanelFullscreen: e.editorPanelFullscreen
    };
  if (e.editorPanelDisallowed) return {
    ...r,
    projectAppVisibility: "disallowed"
  };
  if (!e.editorPanelVisible) return {
    ...r,
    projectAppVisibility: e.editorPanelAutoHidden ? "auto_hidden" : "hidden_by_user"
  };
  if (n === void 0) return {
    ...r,
    projectAppVisibility: "unknown"
  };
  if (n.kind !== "project") return {
    ...r,
    projectAppVisibility: "panel_other_app"
  };
  const s = K3s(n.section),
    o = s === "context",
    a = i.notesDocument === !0,
    l = o ? "context" : a ? n.notesViewMode : "legacy_notes";
  return {
    ...r,
    projectAppVisibility: "open",
    projectAppSection: s,
    projectAppView: l
  };
}
function iIT(t) {
  return t.focusedTabKind === null ? {
    kind: "none"
  } : t.focusedTabKind === Ot.Context ? {
    kind: "project",
    section: t.focusedProjectAppSection,
    notesViewMode: t.notesViewMode
  } : {
    kind: "other"
  };
}
var rIT = L({
  "project-app-visibility.js"() {
    "use strict";

    E(), p5n(), l_();
  }
});
import { c as sIT } from "./react-runtime/react/esm-compiler-runtime-production.js";
function oIT(t) {
  const e = sIT(5),
    n = JS(),
    i = Np(t, dh),
    r = Np(t, Vu),
    s = Z3s();
  let o;
  return e[0] !== n || e[1] !== s || e[2] !== r || e[3] !== i ? (o = a => nIT({
    layout: n.getSnapshot(),
    focusedTab: i === void 0 || r === void 0 ? void 0 : iIT({
      focusedTabKind: i.getFocusedEditorPanelTabKind(),
      focusedProjectAppSection: i.getFocusedProjectAppSection(),
      notesViewMode: yBv(r, a)
    }),
    sectionOptions: s
  }), e[0] = n, e[1] = s, e[2] = r, e[3] = i, e[4] = o) : o = e[4], o;
}
var aIT = L({
  "use-project-app-visibility.react.js"() {
    "use strict";

    E(), SBv(), J3s(), fu(), a3(), rIT(), F0(), Yn();
  }
});
function ZBn(t, e) {
  e.length > 0 && t.push({
    kind: "text",
    text: e
  });
}
function lIT(t, e) {
  const n = e.replace(/\s+/g, " ");
  n.length > 0 && t.push({
    kind: "command",
    text: n
  });
}
function aB_(t, e) {
  const n = e.replace(/\s+/g, " ");
  n.length > 0 && t.push({
    kind: "mention",
    text: n
  });
}
function cIT(t) {
  const e = typeof t.attrs?.rawText == "string" ? t.attrs.rawText : void 0,
    n = typeof t.attrs?.label == "string" ? t.attrs.label : void 0,
    i = typeof t.attrs?.uuid == "string" ? t.attrs.uuid : void 0;
  return n ?? e ?? i ?? "item";
}
function lB_(t) {
  const e = t.trim();
  return e.length === 0 ? "@item" : e.startsWith("@") ? e : `@${e}`;
}
function cB_(t, e) {
  switch (t.type) {
    case "text":
      ZBn(e, t.text ?? "");
      return;
    case "hardBreak":
      ZBn(e, " ");
      return;
    case "mention":
    case "mentionNode":
      aB_(e, lB_(cIT(t)));
      return;
    case "commandNode":
      {
        const n = typeof t.attrs?.name == "string" ? t.attrs.name : void 0;
        lIT(e, n ? `/${n}` : "/");
        return;
      }
    default:
      for (const n of t.content ?? []) cB_(n, e);
  }
}
function uIT(t) {
  if (t.typeaheadType === "ui-element" || t.typeaheadType === "browser-changes") {
    const n = (t.text ?? t.mentionName ?? "").match(/<\s*([a-zA-Z0-9-]+)/);
    return n ? `<${n[1]}>` : "element";
  }
  return t.text ?? t.mentionName ?? "item";
}
function uB_(t, e) {
  switch (t.type) {
    case "text":
      ZBn(e, t.text ?? "");
      return;
    case "linebreak":
      ZBn(e, " ");
      return;
    case "mention":
      aB_(e, lB_(uIT(t)));
      return;
    default:
      for (const n of t.children ?? []) uB_(n, e);
  }
}
function dB_(t) {
  const e = [];
  for (const o of t) if (o.kind === "text") {
    const a = o.text.replace(/\s+/g, " "),
      l = e.at(-1);
    l && l.kind === "text" ? e[e.length - 1] = {
      kind: "text",
      text: (l.text + a).replace(/\s+/g, " ")
    } : e.push({
      kind: "text",
      text: a
    });
  } else e.push(o);
  const n = e[0];
  n && n.kind === "text" && (e[0] = {
    kind: "text",
    text: n.text.replace(/^\s+/, "")
  });
  const i = e.length - 1,
    r = e[i];
  r && r.kind === "text" && (e[i] = {
    kind: "text",
    text: r.text.replace(/\s+$/, "")
  });
  const s = e.filter(o => o.text.length > 0);
  return s.length > 0 ? s : void 0;
}
function dIT(t) {
  const e = lG(t);
  if (!e) {
    if (!t) return;
    try {
      const r = JSON.parse(t).root?.children;
      if (!Array.isArray(r)) return;
      const s = [];
      for (const o of r) {
        const a = s.length;
        for (const l of o.children ?? []) uB_(l, s);
        s.length > a && ZBn(s, " ");
      }
      return dB_(s);
    } catch {
      return;
    }
  }
  const n = [];
  for (const i of e.content) {
    const r = n.length;
    cB_(i, n), n.length > r && ZBn(n, " ");
  }
  return dB_(n);
}
var hIT = L({
  "queue-rich-text-preview.js"() {
    "use strict";

    E(), KI();
  }
});
function pIT(t, e) {
  return e ? {
    onRemove: () => {},
    onSubmitItem: () => {},
    onSteerItem: () => {},
    onMoveItemToNewChat: () => {},
    onEditItem: () => {},
    onClearAll: () => {},
    onReorder: () => {},
    onStartMultitasking: () => {}
  } : t;
}
var mIT = L({
  "queued-message-mutation-lock.js"() {
    "use strict";

    E();
  }
});
async function fIT({
  item: t,
  createSideChat: e,
  removeFromQueue: n
}) {
  let i;
  const r = () => (i ??= n(t.id), i);
  if (!(await e(t.query, {
    creationMethod: "queue_move",
    modelOverride: t.modelOverride,
    maxModeOverride: t.maxModeOverride,
    initialRichText: t.richText,
    submitContext: t.contextOverride,
    onCreationSettled: o => {
      o.kind === "succeeded" && r().catch(() => {});
    }
  }))) throw new Error("side chat creation was refused");
  await r();
}
var gIT = L({
  "move-queued-item-to-side-chat.js"() {
    "use strict";

    E();
  }
});
import { c as vIT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as hB_, useRef as pB_, useState as njs } from "./react-runtime/react/esm-index-production.js";
function _IT(t) {
  return t === 0 ? "" : t === 1 ? " [image]" : ` [${t} images]`;
}
function mB_(t) {
  const e = xvf(t.simulatedMsgReason, t.simulatedMessageMetadata)?.action,
    n = t.richText ? dIT(t.richText) : void 0,
    i = n?.map(h => h.text).join("") ?? t.query.trim(),
    s = (t.contextOverride?.selectedImages ?? []).map(h => h.path),
    o = (t.contextOverride?.selectedVideos ?? []).map(h => ({
      path: h.path,
      mimeType: h.mimeType
    })),
    a = s.length > 0 && !i ? _IT(s.length) : "",
    c = n !== void 0 && n.length > 0 && (e === void 0 || Yus({
      type: qr.HUMAN,
      isSimulatedMsg: !0,
      simulatedMsgReason: t.simulatedMsgReason,
      richText: t.richText
    })),
    u = c ? i : e ?? (i || a.trim()),
    d = c ? [...n] : [{
      kind: "text",
      text: u
    }];
  return {
    id: t.id,
    label: u,
    segments: d,
    imagePaths: s,
    videos: o
  };
}
function bIT(t, e) {
  return t.id === e.id && t.label === e.label && t.segments.length === e.segments.length && t.segments.every((n, i) => n.kind === e.segments[i].kind && n.text === e.segments[i].text) && t.imagePaths.length === e.imagePaths.length && t.imagePaths.every((n, i) => n === e.imagePaths[i]) && t.videos.length === e.videos.length && t.videos.every((n, i) => n.path === e.videos[i].path && n.mimeType === e.videos[i].mimeType);
}
function fB_(t, e) {
  return t.length === e.length && t.every((n, i) => bIT(n, e[i])) ? t : e;
}
function gB_(t) {
  return (t?.data.queueItems ?? []).filter(YFe).map(mB_);
}
function vB_(t) {
  t.notify({
    severity: ii.Error,
    message: D("glassQueuedMessageRemoveFailed", "Failed to remove queued message."),
    id: lm.queuedMessageRemoveFailed
  });
}
function yIT(t) {
  t.notify({
    severity: ii.Error,
    message: D("glassQueuedMessageSendFailed", "Failed to send queued message."),
    id: lm.queuedMessageSendFailed
  });
}
function o2c(t) {
  const e = vIT(67),
    {
      agentReference: n,
      onQueueItemEditRequested: i,
      createSideChat: r
    } = t,
    s = Qe(Zr),
    o = Qe(el),
    a = Qe(Lc),
    l = Qe(Vu),
    c = n ? n.composerDataHandle : void 0,
    u = JJv(n?.header.id ?? ""),
    h = Pme(dW) === "steer",
    f = Pme(xAe) === "steer",
    g = _7("steerQueuedMessagesNuxDismissed") ?? !1,
    _ = JBe();
  let b;
  e[0] !== n || e[1] !== s || e[2] !== _ || e[3] !== l ? (b = () => {
    s.trackEvent("composer.steer_queue_nux.action", {
      surface: "glass",
      action: "open_settings",
      queuedItemCount: n?.getQueueItems().filter(YFe).length ?? 0
    }), gg(l, "steerQueuedMessagesNuxDismissed", !0), _({
      openTab: "chat",
      idToScrollTo: tYt
    });
  }, e[0] = n, e[1] = s, e[2] = _, e[3] = l, e[4] = b) : b = e[4];
  const y = b;
  let S;
  e[5] !== n || e[6] !== s || e[7] !== l ? (S = () => {
    s.trackEvent("composer.steer_queue_nux.action", {
      surface: "glass",
      action: "keep_queuing",
      queuedItemCount: n?.getQueueItems().filter(YFe).length ?? 0
    }), gg(l, "steerQueuedMessagesNuxDismissed", !0);
  }, e[5] = n, e[6] = s, e[7] = l, e[8] = S) : S = e[8];
  const k = S;
  let w;
  e[9] !== c ? (w = () => gB_(c), e[9] = c, e[10] = w) : w = e[10];
  const [T, I] = njs(w),
    [A, P] = njs(c);
  A !== c && (P(c), I(gB_(c)));
  const [M, N] = njs(!1),
    [O, U] = njs(void 0),
    j = pB_(void 0);
  let $;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? ($ = Re => {
    j.current = Re, U(Re);
  }, e[11] = $) : $ = e[11];
  const H = $,
    W = pB_(!1),
    z = O !== void 0;
  let K, G;
  e[12] !== n || e[13] !== c ? (K = () => {
    if (!c) {
      I(wIT), W.current = !1, H(void 0);
      return;
    }
    const Re = Mx(Me => (jn(() => {
      const Fe = c.data,
        we = (Fe.queueItems ?? []).filter(kIT),
        $e = we.map(mB_);
      I(Pe => fB_(Pe, $e)), N(n?.isQueueSteeringAvailable() ?? !1);
      const Le = j.current;
      if (!Le) return;
      const qe = we.some(Pe => Pe.id === Le);
      ((Fe.fullConversationHeadersOnly ?? []).some(Pe => Pe.bubbleId === Le) || !qe) && (W.current = !1, H(void 0));
    }), Me));
    return () => Re();
  }, G = [n, c, H], e[12] = n, e[13] = c, e[14] = K, e[15] = G) : (K = e[14], G = e[15]), hB_(K, G);
  const Y = n;
  let Q, X;
  e[16] !== n ? (Q = () => {
    if (!n) {
      N(!1);
      return;
    }
    const Re = () => N(n.isQueueSteeringAvailable());
    Re();
    const Me = [n.header.status.onChange(Re), n.header.lastUpdatedAt.onChange(Re)];
    return () => {
      for (const Fe of Me) Fe.dispose();
    };
  }, X = [n], e[16] = n, e[17] = Q, e[18] = X) : (Q = e[17], X = e[18]), hB_(Q, X);
  let ee;
  e[19] !== o || e[20] !== Y ? (ee = Re => {
    Y && (j.current === Re && (W.current = !1, H(void 0)), Y.removeFromQueue(Re).catch(Me => {
      vB_(o), console.error("[useQueuedMessages] removeFromQueue failed:", Me);
    }));
  }, e[19] = o, e[20] = Y, e[21] = ee) : ee = e[21];
  const te = u$(ee);
  let ie;
  e[22] !== Y ? (ie = Re => {
    Y?.submitQueueItemNow(Re);
  }, e[22] = Y, e[23] = ie) : ie = e[23];
  const re = ie;
  let se;
  e[24] !== o || e[25] !== Y ? (se = Re => {
    (async () => {
      if (!Y) return;
      let Me;
      try {
        Me = await Y.promoteQueueItemToSteer(Re);
      } catch (Fe) {
        const we = Fe;
        yIT(o), console.error("[useQueuedMessages] promoteQueueItemToSteer failed:", we);
        return;
      }
      if (!Me) try {
        await Y.submitQueueItemNow(Re);
      } catch (Fe) {
        console.error("[useQueuedMessages] submitQueueItemNow after refused steer failed:", Fe);
      }
    })();
  }, e[24] = o, e[25] = Y, e[26] = se) : se = e[26];
  const oe = se,
    le = Y?.header.source === "local" && r !== void 0;
  let ce;
  e[27] !== r || e[28] !== a || e[29] !== o || e[30] !== Y ? (ce = Re => {
    (async () => {
      if (!Y || Y.header.source !== "local" || r === void 0) return;
      const Me = Y.getQueueItems().find(Fe => Fe.id === Re);
      if (Me) try {
        await fIT({
          item: Me,
          createSideChat: r,
          removeFromQueue: Fe => Y.removeFromQueue(Fe)
        });
      } catch (Fe) {
        const we = Fe;
        o.notify({
          severity: ii.Error,
          message: D("glassQueuedMessageMoveToNewChatFailed", "Failed to move the queued message to a side chat."),
          id: lm.queuedMessageMoveToNewChatFailed
        }), a.error("[useQueuedMessages] move to side chat failed:", we);
      }
    })();
  }, e[27] = r, e[28] = a, e[29] = o, e[30] = Y, e[31] = ce) : ce = e[31];
  const ae = ce;
  let de;
  e[32] !== i || e[33] !== Y ? (de = Re => {
    if (!Y) return;
    const Me = Y.getQueueItems().find(Fe => Fe.id === Re);
    Me && i?.(Me);
  }, e[32] = i, e[33] = Y, e[34] = de) : de = e[34];
  const ue = de;
  let pe;
  e[35] !== o || e[36] !== Y ? (pe = () => {
    Y && (async () => {
      const Me = (await Promise.allSettled(Y.getQueueItems().map(Fe => Y.removeFromQueue(Fe.id)))).find(SIT);
      Me && (vB_(o), console.error("[useQueuedMessages] removeFromQueue failed during clear all:", Me.reason));
    })();
  }, e[35] = o, e[36] = Y, e[37] = pe) : pe = e[37];
  const me = pe;
  let fe;
  e[38] !== Y ? (fe = (Re, Me, Fe) => {
    Y?.reorderQueue(Re, Me, Fe);
  }, e[38] = Y, e[39] = fe) : fe = e[39];
  const be = fe;
  let ge;
  e[40] !== s || e[41] !== o || e[42] !== Y ? (ge = () => {
    if (!Y || W.current) return;
    _Fi({
      agentReference: Y,
      analyticsService: s,
      entrypoint: "queue_tray"
    });
    const Re = Y.getQueueItems()[0]?.id;
    W.current = Re !== void 0, H(Re), f1w({
      agentReference: Y,
      submitEventCtx: {
        entry: "click",
        source: "queue"
      }
    }).catch(Me => {
      W.current = !1, H(void 0), o.notify({
        severity: ii.Error,
        message: D("glassQueuedMessageStartMultitaskingFailed", "Failed to start multitasking."),
        id: lm.queuedMessageMultitaskFailed
      }), console.error("[useQueuedMessages] start multitasking submit failed:", Me);
    });
  }, e[40] = s, e[41] = o, e[42] = Y, e[43] = ge) : ge = e[43];
  const _e = u$(ge);
  let Ee;
  e[44] !== u || e[45] !== me || e[46] !== ue || e[47] !== ae || e[48] !== te || e[49] !== be || e[50] !== _e || e[51] !== oe || e[52] !== re ? (Ee = pIT({
    onRemove: te,
    onSubmitItem: re,
    onSteerItem: oe,
    onMoveItemToNewChat: ae,
    onEditItem: ue,
    onClearAll: me,
    onReorder: be,
    onStartMultitasking: _e
  }, u), e[44] = u, e[45] = me, e[46] = ue, e[47] = ae, e[48] = te, e[49] = be, e[50] = _e, e[51] = oe, e[52] = re, e[53] = Ee) : Ee = e[53];
  const ye = Ee,
    Te = T.length > 0,
    Ce = M && !h && !g;
  let De;
  return e[54] !== le || e[55] !== M || e[56] !== u || e[57] !== z || e[58] !== T || e[59] !== ye || e[60] !== k || e[61] !== y || e[62] !== f || e[63] !== g || e[64] !== Te || e[65] !== Ce ? (De = {
    items: T,
    hasItems: Te,
    isStartingMultitasking: z,
    canSteer: M,
    isLocked: u,
    steerEnabled: f,
    steerNuxVisible: Ce,
    steerNuxDismissed: g,
    onOpenSteerSettings: y,
    onDismissSteerNux: k,
    canMoveItemToNewChat: le,
    ...ye
  }, e[54] = le, e[55] = M, e[56] = u, e[57] = z, e[58] = T, e[59] = ye, e[60] = k, e[61] = y, e[62] = f, e[63] = g, e[64] = Te, e[65] = Ce, e[66] = De) : De = e[66], De;
}
function SIT(t) {
  return t.status === "rejected";
}
function kIT(t) {
  return YFe(t);
}
function wIT(t) {
  return fB_(t, []);
}
var a2c = L({
  "use-queued-messages.react.js"() {
    "use strict";

    E(), TP(), Rt(), _i(), ju(), ba(), Lt(), wu(), e7(), UO(), v4e(), IRt(), Ss(), Cu(), xc(), dy(), fu(), hIT(), mIT(), gIT(), kDe(), uee(), n5s(), e7e(), Yn();
  }
});
import { c as _B_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
function CIT(t, e) {
  return t?.set(e), On(() => {
    try {
      t?.value === e && t.set(void 0);
    } finally {
      e.dispose();
    }
  });
}
function bB_(t, e, n) {
  const i = t.add(new ei()),
    r = s => {
      if (i.clear(), s === void 0) return;
      const o = new Pt();
      i.value = o, n(s, o);
    };
  t.add(e.onChange(s => {
    try {
      r(s);
    } catch (o) {
      Sr(o);
    }
  })), r(e.value);
}
function l2c(t, e, n) {
  const i = _B_(6);
  let r;
  i[0] !== t || i[1] !== e ? (r = o => bB_(o, t, e), i[0] = t, i[1] = e, i[2] = r) : r = i[2];
  let s;
  i[3] !== n || i[4] !== t ? (s = [t, ...n], i[3] = n, i[4] = t, i[5] = s) : s = i[5], cx(r, s);
}
function c2c(t, e, n) {
  const i = _B_(6);
  let r;
  i[0] !== t || i[1] !== e ? (r = o => bB_(o, t, e), i[0] = t, i[1] = e, i[2] = r) : r = i[2];
  let s;
  i[3] !== n || i[4] !== t ? (s = [t, ...n], i[3] = n, i[4] = t, i[5] = s) : s = i[5], P6n(r, s);
}
var NHi = L({
  "use-reactive-effect.react.js"() {
    "use strict";

    E(), bi(), Ve(), WA();
  }
});
function JBn(t) {
  return t.source !== "draft" && !bVt(t);
}
function e7n(t) {
  if (jf(t) || bVt(t) || y1(t)) return !1;
  switch (t.source) {
    case "local":
    case "cloud":
      return !0;
    case "draft":
    case "claude-code":
      return !1;
    default:
      return t.source;
  }
}
function TIT(t, e, n) {
  return !e || LHi(t, n).pin;
}
function ijs(t) {
  return yB_({
    id: t.id,
    sharedProjectRootId: t.sharedProjectRootId?.value,
    isOwnedByDifferentTeamMember: t.isOwnedByDifferentTeamMember,
    nameLocked: t.nameLocked?.value
  });
}
function yB_({
  id: t,
  sharedProjectRootId: e,
  isOwnedByDifferentTeamMember: n,
  nameLocked: i
}) {
  return i !== void 0 ? i : e === void 0 || e.length === 0 ? !1 : e !== t || n === !0;
}
function EIT({
  sharedProjectRootId: t,
  isOwnedByDifferentTeamMember: e,
  appearanceLocked: n
}) {
  return n !== void 0 ? n : t !== void 0 && t.length > 0 && e === !0;
}
function IIT(t) {
  return SB_({
    id: t.id,
    sharedProjectRootId: t.sharedProjectRootId?.value,
    isOwnedByDifferentTeamMember: t.isOwnedByDifferentTeamMember
  });
}
function SB_({
  id: t,
  sharedProjectRootId: e,
  isOwnedByDifferentTeamMember: n
}) {
  return e !== void 0 && e !== "" && e !== t && n !== !0;
}
function u2c(t, e) {
  return t.source === "draft" ? {
    label: "Discard",
    icon: "x"
  } : e && SB_(t) ? {
    label: "Leave Project",
    icon: "arrow-square-from-left"
  } : {
    label: "Archive",
    icon: "archive"
  };
}
function xIT(t, e) {
  const n = e?.interactiveProjectParentHeader;
  if (n === void 0 || y1(t)) return !1;
  const i = t.subagentParentId?.trim();
  return (i === void 0 || i.length === 0 || i === n.id) && jf(n);
}
function LHi(t, e) {
  const n = hWg({
      header: t,
      subagentInfoParentComposerId: e?.subagentInfoParentComposerId
    }),
    i = !jf(t) || e?.projectPinningEnabled === !0,
    r = !n || y1(t),
    s = !n || xIT(t, e),
    o = s && JBn(t);
  switch (t.source) {
    case "claude-code":
      return {
        pin: i,
        archive: !0,
        rename: !1,
        markReadUnread: !1,
        copyChat: !1,
        exportChat: !1,
        forkChat: !1,
        shareChat: !1
      };
    case "draft":
      return {
        pin: !n && i,
        archive: r,
        rename: JBn(t),
        markReadUnread: !n,
        copyChat: !1,
        exportChat: !1,
        forkChat: !1,
        shareChat: !1
      };
    case "local":
      return {
        pin: !n && i,
        archive: r,
        rename: o,
        markReadUnread: s,
        copyChat: !0,
        exportChat: !0,
        forkChat: e7n(t),
        shareChat: !0
      };
    case "cloud":
      return {
        pin: !n && i,
        archive: r,
        rename: o && !ijs(t),
        markReadUnread: s,
        copyChat: !0,
        exportChat: !0,
        forkChat: e7n(t),
        shareChat: !1
      };
    default:
      return t.source;
  }
}
var rjs,
  d1e = L({
    "agent-session-capabilities.js"() {
      "use strict";

      E(), pAn(), put(), RR(), Fb(), rjs = 255;
    }
  });
function kB_(t, e) {
  if (OHi.get(t) !== e) {
    if (e === void 0) {
      OHi.delete(t);
      return;
    }
    OHi.set(t, e);
    for (const n of [...sjs]) n();
  }
}
function AIT(t) {
  return OHi.get(t);
}
function RIT(t) {
  return sjs.add(t), () => {
    sjs.delete(t);
  };
}
var OHi,
  sjs,
  wB_ = L({
    "conversation-scroll-state.js"() {
      "use strict";

      E(), OHi = new Map(), sjs = new Set();
    }
  });
function PIT(t) {
  if (t.isProjectParentTranscript) return t.glassProjectsEnabled ? "send-message" : void 0;
  if (t.displayedConversationId) return "assistant-message";
}
function MIT(t) {
  const e = t.grouping;
  return t.isDisplayOnly !== !0 && e?.isRenderable === !0 && e.simulatedMessageMetadataSuppressUIDisplay !== !0 && e.simulatedMsgReason !== Ou.BACKGROUND_TASK_COMPLETION;
}
function DIT(t, e) {
  return t[g4], ws(() => NIT(Jc(t), CB_[e]));
}
function NIT(t, e) {
  let n,
    i,
    r = 0;
  const s = [],
    o = [],
    a = [],
    l = t.length;
  for (let c = 0; c < l; c++) {
    const u = t[c],
      d = u.grouping,
      h = MIT(u),
      p = u.type === qr.HUMAN || u.type === qr.AI,
      f = d?.hasSentMessage === !0 || PQa(d),
      g = h && p && f,
      _ = u.type === qr.AI && h && e(d),
      b = g ? u.startedAtMs : void 0;
    _ && s.push({
      bubbleId: u.bubbleId,
      atMs: b
    }), g && (o.push(u.bubbleId), n = u.bubbleId, b !== void 0 && b > (i ?? -1 / 0) && (i = b), u.type === qr.HUMAN && d?.isSimulatedMsg !== !0 || (r += 1, a.push(u.bubbleId)));
  }
  return {
    latestMessageBubbleId: n,
    latestMessageAtMs: i,
    anchors: s,
    messageBubbleIds: o,
    incomingMessageCount: r,
    incomingMessageBubbleIds: a
  };
}
function LIT(t) {
  const {
    incomingMessageBubbleIds: e,
    messageBubbleIds: n,
    cursorBubbleId: i
  } = t;
  if (i === void 0) return 0;
  const r = n.indexOf(i);
  if (r === -1) return 0;
  const s = new Set(n.slice(r + 1));
  let o = 0;
  for (const a of e) s.has(a) && (o += 1);
  return o;
}
function OIT(t, e) {
  if (e !== void 0) return t.find(n => n.atMs !== void 0 && n.atMs > e)?.bubbleId;
}
function FIT(t, e) {
  if (e === void 0) return 0;
  const n = t.findIndex(i => i.bubbleId === e);
  return n === -1 ? 0 : t.length - n;
}
function BIT(t, e) {
  return t !== void 0 && e === "above" ? `unread-divider:${t}` : void 0;
}
function UIT(t, e) {
  return t === "above" && (e === "within" || e === "below");
}
var CB_,
  TB_ = L({
    "conversation-unread.js"() {
      "use strict";

      E(), _i(), D1(), Su(), ju(), Vg(), CB_ = {
        "send-message": t => t?.hasSentMessage === !0,
        "assistant-message": t => PQa(t)
      };
    }
  });
function EB_(t) {
  return IB_(t) === "editor-tab";
}
function IB_(t) {
  return !t.hasTabPersistenceService || t.parentIsSideChat || t.parentSource === "draft" ? "open-as-agent" : "editor-tab";
}
function xB_(t) {
  return t.parentIsSideChat || t.parentSource === "draft" ? !1 : t.conversationPanesActive === !0 || t.showProjectConversationTabs || t.tilesetsActive;
}
function jIT(t) {
  return t.editorPanelFullscreen && t.ownerAgentId === t.stripAgentId;
}
function $IT(t) {
  const e = t.ownerAgentId?.trim(),
    n = t.stripAgentId.trim();
  return e !== void 0 && e.length > 0 && n.length > 0 && e === n;
}
function HIT(t) {
  const e = t.agentId?.trim(),
    n = t.ownerAgentId?.trim();
  return t.isSideChatTab && e !== void 0 && e.length > 0 && n !== void 0 && n.length > 0 && e !== n && !t.isArchived && !t.isDurableSideChat;
}
var ojs = L({
  "fullscreen-subagent-expand.js"() {
    "use strict";

    E();
  }
});
function AB_(t) {
  return t.current?.getDropTargetElement() ?? null;
}
var RB_ = L({
  "glass-prompt-input-drop-target.js"() {
    "use strict";

    E();
  }
});
function WIT(t, e) {
  return e?.length === t.length && t.every((n, i) => n.windowId === e[i].windowId && n.src === e[i].src && n.width === e[i].width && n.height === e[i].height && n.caption === e[i].caption);
}