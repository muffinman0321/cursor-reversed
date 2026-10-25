var CcC = L({
    "git-action-submit-interception.js"() {
      "use strict";

      E(), Ozv();
    }
  }),
  KBe,
  gOs,
  EYe = L({
    "glass-lifecycle-service.js"() {
      "use strict";

      E(), Un(), kt(), jp(), jp(), KBe = Qn("glassLifecycleService"), gOs = class {
        constructor(t) {
          this._lifecycleService = t;
        }
        get vscodeService() {
          return this._lifecycleService;
        }
        get onBeforeShutdown() {
          return this._lifecycleService.onBeforeShutdown;
        }
        get onShutdownVeto() {
          return this._lifecycleService.onShutdownVeto;
        }
        get onBeforeShutdownError() {
          return this._lifecycleService.onBeforeShutdownError;
        }
        get onWillShutdown() {
          return this._lifecycleService.onWillShutdown;
        }
        get onDidShutdown() {
          return this._lifecycleService.onDidShutdown;
        }
      }, gOs = Ae([F(0, Cp)], gOs), Cn(KBe, gOs, 1);
    }
  }),
  zf = L({
    "use-solid-selector.react.js"() {
      "use strict";

      E(), p5();
    }
  });
import { c as Fzv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as f7i, useLayoutEffect as vOs, useMemo as TcC, useRef as nFn } from "./react-runtime/react/esm-index-production.js";
function Bzv() {
  const t = Fzv(2),
    e = nFn(EcC);
  let n;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = (...s) => {
    const o = s;
    return e.current(...o);
  }, t[0] = n) : n = t[0];
  const i = n;
  let r;
  return t[1] === Symbol.for("react.memo_cache_sentinel") ? (r = [i, e], t[1] = r) : r = t[1], r;
}
function EcC() {}
function hdc(t, e) {
  const n = Fzv(4);
  let i, r;
  n[0] !== e || n[1] !== t ? (i = () => {
    t.current = e;
  }, r = [t, e], n[0] = e, n[1] = t, n[2] = i, n[3] = r) : (i = n[2], r = n[3]), vOs(i, r);
}
function IcC(t, e, n) {
  const i = nFn(null),
    r = n?.promptInputRef ?? i,
    s = n?.shouldPersistEditorChange ?? !0,
    o = ji(t, KBe),
    l = zl(e.composerDataHandle, K => K?.data.editingBubbleId === void 0) && n?.disableVoice !== !0,
    c = !l,
    {
      isRecording: u,
      isProcessing: d,
      isActivating: h,
      hasContent: p,
      stream: f,
      recordingDuration: g,
      handleMicClick: _,
      handleMicHoldStart: b,
      handleMicHoldEnd: y,
      handleStopClick: S,
      handleCancelClick: k,
      handleEditorChange: w,
      stopVoice: T,
      voiceOwnerId: I
    } = Xxs(r, {
      enabled: l,
      ownerId: e.composerDataHandle.composerId,
      onSubmitRequested: n?.onVoiceSubmitRequested
    }),
    A = nFn(null),
    P = nFn(null),
    M = nFn(null),
    N = nFn({
      agentReference: e
    }),
    O = jo(s),
    U = f7i(() => {
      P.current !== null && (clearTimeout(P.current), P.current = null), M.current !== null && (clearTimeout(M.current), M.current = null);
    }, []),
    j = f7i(K => {
      U();
      const G = A.current;
      if (G) {
        A.current = null;
        const Y = typeof G.richText == "function" ? G.richText() : G.richText;
        Am(() => {
          K.agentReference.composerDataHandle.setData("text", G.text), K.agentReference.composerDataHandle.setData("richText", Y);
        });
      }
    }, [U]),
    $ = f7i(() => {
      j(N.current);
    }, [N, j]),
    H = f7i(() => {
      U(), A.current = null;
    }, [U]);
  vOs(() => () => {
    $();
  }, [$]), vOs(() => {
    const K = o.onBeforeShutdown(() => {
      $();
    });
    return () => K.dispose();
  }, [$, o]), vOs(() => {
    const K = N.current,
      G = K.agentReference.stableId !== e.stableId,
      Y = K.agentReference.composerDataHandle.composerId !== e.composerDataHandle.composerId;
    if (G) j(K);else if (Y) {
      const Q = A.current !== null;
      if (j({
        agentReference: e
      }), !Q) {
        const X = UB(e.composerDataHandle)?.editingQueueItemId !== void 0;
        if (O.current && !X) {
          const te = r.current?.getSubmitData(),
            ie = te?.text ?? "",
            re = te?.richText ?? ie;
          Am(() => {
            e.composerDataHandle.setData("text", ie), e.composerDataHandle.setData("richText", re);
          });
        }
      }
    }
    N.current = {
      agentReference: e
    };
  }, [e, j, r]);
  const W = f7i((K, G) => {
      const Y = N.current.agentReference,
        Q = UTe(Y.composerDataHandle.data) !== void 0;
      O.current && !Q && (A.current = {
        text: K,
        richText: G ?? K
      }, P.current !== null && clearTimeout(P.current), P.current = setTimeout($, Uzv), M.current === null && (M.current = setTimeout($, jzv))), w(K);
    }, [w, $]),
    z = TcC(() => ({
      isRecording: u,
      isProcessing: d,
      isActivating: h,
      hasContent: p,
      stream: f,
      recordingDuration: g,
      handleMicClick: _,
      handleMicHoldStart: b,
      handleMicHoldEnd: y,
      handleStopClick: S,
      handleCancelClick: k,
      handleEditorChange: W,
      voiceOwnerId: I,
      micDisabled: c
    }), [u, d, h, p, f, g, _, b, y, S, k, W, I, c]);
  return {
    promptInputRef: r,
    voiceState: z,
    voiceOwnerId: I,
    stopVoice: T,
    flushDraft: $,
    discardPendingDraft: H
  };
}
var Uzv,
  jzv,
  pdc = L({
    "use-agent-prompt-input.react.js"() {
      "use strict";

      E(), EYe(), Rt(), _i(), Bie(), pJ(), Yn(), zf(), Qxs(), Uzv = 300, jzv = 2e3;
    }
  });
import { c as xcC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as AcC, useSyncExternalStore as RcC } from "./react-runtime/react/esm-index-production.js";
function e1e(t) {
  const e = xcC(31),
    {
      allowCachedGitRepoProjects: n,
      cloudEnvService: i,
      includeGitRepoProjects: r,
      onGitRepoProjectsRefreshError: s
    } = t;
  let o;
  e[0] !== i.data ? (o = $ => {
    const H = i.data.onChange($);
    return () => H.dispose();
  }, e[0] = i.data, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== i.data.value ? (l = () => i.data.value, e[2] = i.data.value, e[3] = l) : l = e[3];
  const u = RcC(a, l),
    d = u.gitRepoAuthEpoch;
  let h, p;
  e[4] !== i || e[5] !== d || e[6] !== r || e[7] !== s ? (h = () => {
    r && i.data.value.gitRepoAuthEpoch === d && i.refreshGitRepoEnvironmentTemplates().catch($ => s?.($));
  }, p = [i, d, r, s], e[4] = i, e[5] = d, e[6] = r, e[7] = s, e[8] = h, e[9] = p) : (h = e[8], p = e[9]), AcC(h, p);
  const f = u.hasFetchedGitRepoEnvironmentTemplates && u.gitRepoFetchedAuthEpoch !== null && u.gitRepoFetchedAuthEpoch === u.gitRepoAuthEpoch,
    g = u.gitRepoFetchFailedAuthEpoch === u.gitRepoAuthEpoch;
  let _;
  e[10] !== u.githubConnected || e[11] !== u.lastError || e[12] !== g ? (_ = g && u.lastError?.toLowerCase().includes("unauthenticated") === !0 ? !1 : u.githubConnected, e[10] = u.githubConnected, e[11] = u.lastError, e[12] = g, e[13] = _) : _ = e[13];
  const b = _,
    y = u.githubRepos.length > 0,
    S = f || n === !0 && r === !0 && b !== !1 && y;
  let k;
  e[14] !== u || e[15] !== S ? (k = pMe(u, {
    includeGitRepoProjects: S
  }), e[14] = u, e[15] = S, e[16] = k) : k = e[16];
  const w = k,
    T = f;
  let I;
  e[17] !== u || e[18] !== T ? (I = pMe(u, {
    includeGitRepoProjects: T
  }), e[17] = u, e[18] = T, e[19] = I) : I = e[19];
  const A = I,
    P = !u.hasFetchedInitial,
    M = r === !0 && !f && !g,
    N = u.hasFetchedCoreEnvironments === !1;
  let O;
  e[20] !== i ? (O = () => {
    i.refresh();
  }, e[20] = i, e[21] = O) : O = e[21];
  const U = O;
  let j;
  return e[22] !== w || e[23] !== u.gitRepoCatalogIncomplete || e[24] !== b || e[25] !== P || e[26] !== N || e[27] !== M || e[28] !== U || e[29] !== A ? (j = {
    cloudProjects: w,
    resolvedCloudProjects: A,
    githubConnected: b,
    isLoading: P,
    isLoadingGitRepoProjects: M,
    gitRepoCatalogIncomplete: u.gitRepoCatalogIncomplete,
    isLoadingCoreEnvironments: N,
    refresh: U
  }, e[22] = w, e[23] = u.gitRepoCatalogIncomplete, e[24] = b, e[25] = P, e[26] = N, e[27] = M, e[28] = U, e[29] = A, e[30] = j) : j = e[30], j;
}
var t1e = L({
  "use-cloud-projects.react.js"() {
    "use strict";

    E(), n7();
  }
});
import { c as PcC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as McC, useEffectEvent as DcC } from "./react-runtime/react/esm-index-production.js";
function $zv(t) {
  const e = PcC(9),
    {
      composerId: n,
      onShouldForceText: i
    } = t,
    r = Qe(Xb);
  let s;
  e[0] !== i ? (s = c => {
    i?.(c);
  }, e[0] = i, e[1] = s) : s = e[1];
  const o = DcC(s);
  let a;
  e[2] !== r || e[3] !== n || e[4] !== o ? (a = () => {
    if (!n) return;
    const c = r.onShouldForceText(u => {
      u.composerId === n && o(u);
    });
    return () => c.dispose();
  }, e[2] = r, e[3] = n, e[4] = o, e[5] = a) : a = e[5];
  let l;
  e[6] !== r || e[7] !== n ? (l = [r, n], e[6] = r, e[7] = n, e[8] = l) : l = e[8], McC(a, l);
}
var Hzv = L({
  "use-composer-force-text-sync.react.js"() {
    "use strict";

    E(), iS(), Yn();
  }
});
import { c as NcC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function _fR(t) {
  return t;
}
function bfR(t) {
  return t;
}
function Wzv(t) {
  const e = Ndt.get(t);
  return e !== void 0 && (Ndt.delete(t), Ndt.set(t, e)), e;
}
function Gzv(t) {
  let e = Wzv(t);
  if (e === void 0) for (e = new Map(), Ndt.set(t, e); Ndt.size > qzv;) {
    const n = Ndt.keys().next().value;
    if (n === void 0) break;
    Ndt.delete(n);
  }
  return e;
}
function mdc(t, e) {
  const n = Wzv(t);
  if (n === void 0) return zzv;
  const i = new Set(e.map(r => r.uuid));
  return new Map([...n].filter(([r]) => i.has(r)));
}
function LcC(t, e, n, i) {
  const r = i === void 0 ? koe(e) : void 0,
    s = i ?? (r ? st.file(r) : void 0);
  s !== void 0 && fdc.set(e, s);
  const o = n ?? {
    id: `cloud-document:${xi()}`,
    label: e.name,
    rawText: e.name,
    type: "file"
  };
  return Gzv(t).set(o.id, e), o;
}
function OcC(t, e) {
  return [...mdc(t, e).values()];
}
function FcC(t, e) {
  return [...mdc(t, e)].flatMap(([n, i]) => {
    const r = fdc.get(i);
    return r === void 0 ? [] : [{
      uuid: n,
      uri: r.toJSON()
    }];
  });
}
function BcC(t, e) {
  const n = t,
    i = mdc(n, e);
  return Ndt.delete(n), i;
}
function UcC(t, e) {
  if (e.size === 0) return;
  const n = Gzv(t);
  for (const [i, r] of e) n.set(i, r);
}
function jcC(t) {
  const e = NcC(16);
  let n;
  e[0] !== t ? (n = (p, f, g) => LcC(t, p, f, g), e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t ? (r = p => OcC(t, p), e[2] = t, e[3] = r) : r = e[3];
  const s = r;
  let o;
  e[4] !== t ? (o = p => FcC(t, p), e[4] = t, e[5] = o) : o = e[5];
  const a = o;
  let l;
  e[6] !== t ? (l = p => BcC(t, p), e[6] = t, e[7] = l) : l = e[7];
  const c = l;
  let u;
  e[8] !== t ? (u = p => UcC(t, p), e[8] = t, e[9] = u) : u = e[9];
  const d = u;
  let h;
  return e[10] !== c || e[11] !== s || e[12] !== a || e[13] !== i || e[14] !== d ? (h = {
    registerCloudDocumentFile: i,
    getCloudDocumentFiles: s,
    getLocalDocumentFileSelections: a,
    clearCloudDocumentFiles: c,
    restoreCloudDocumentFiles: d
  }, e[10] = c, e[11] = s, e[12] = a, e[13] = i, e[14] = d, e[15] = h) : h = e[15], h;
}
var qzv,
  Ndt,
  fdc,
  zzv,
  $cC = L({
    "use-cloud-document-attachments.react.js"() {
      "use strict";

      E(), Sn(), ta(), dO(), qzv = 64, Ndt = new Map(), fdc = new WeakMap(), zzv = new Map();
    }
  });
function HcC(t) {
  const e = t.options?.onAuthoritativePartial,
    n = t.getAdditionalMentionItems;
  if (e === void 0 || n === void 0) return t.options;
  const i = new Map();
  return {
    ...t.options,
    onAuthoritativePartial: (r, s) => {
      const o = n(r, t.query, t.cancellationToken, t.options, s).then(void 0, () => {}),
        a = s.flatMap(c => {
          const u = i.get(c);
          return u === void 0 ? [] : [u];
        }),
        l = Promise.all(a).then(async () => {
          const c = await o;
          c === void 0 || t.cancellationToken.isCancellationRequested || e(c, s);
        });
      for (const c of s) i.set(c, l);
    }
  };
}
var WcC = L({
  "enrichAuthoritativeMentionPartial.js"() {
    "use strict";

    E();
  }
});
function GcC(t, e) {
  gdc.set(t, e);
}
async function qcC(t) {
  const {
      run: e,
      query: n,
      cancellationToken: i,
      options: r,
      agentId: s,
      agentKind: o,
      metricsService: a
    } = t,
    l = r?.strategy ?? "full",
    c = t.now ?? (() => performance.now()),
    u = c(),
    d = new Pt(),
    h = k => {
      if (!d.isDisposed) {
        d.dispose();
        try {
          aJk({
            strategy: l,
            queryKind: n.trim().length > 0 ? "typed" : "empty",
            settle: k,
            durationMs: c() - u,
            agentKind: o,
            metricsService: a
          });
        } catch {}
      }
    },
    p = () => gdc.get(s) === !1,
    f = () => h({
      kind: "cancelled"
    });
  d.add($l(() => h({
    kind: p() ? "cancelled" : "timeout"
  }), bfl)), d.add(i.onCancellationRequested(f));
  const g = i === Qs.None || i === Qs.Cancelled;
  l === "fast" && !g && (g7i.set(i, f), d.add(On(() => {
    g7i.get(i) === f && g7i.delete(i);
  })));
  const _ = () => {
      l === "full" && g7i.get(i)?.();
    },
    b = r?.onAuthoritativePartial,
    y = b === void 0 ? r : {
      ...r,
      onAuthoritativePartial: (k, w) => {
        _(), b(k, w);
      }
    };
  let S;
  try {
    S = await e(y);
  } catch (k) {
    throw _(), h({
      kind: p() ? "cancelled" : "error"
    }), k;
  }
  return _(), i.isCancellationRequested || p() ? (h({
    kind: "cancelled"
  }), S) : (h({
    kind: "items",
    hasDataItem: S.some(k => zcw(k.type))
  }), S);
}
var g7i,
  gdc,
  Vzv = L({
    "mention-request-metrics.js"() {
      "use strict";

      E(), Xn(), fo(), Ve(), lzl(), Tus(), g7i = new WeakMap(), gdc = new Map();
    }
  });
import { c as zcC } from "./react-runtime/react/esm-compiler-runtime-production.js";
async function VcC(t, e, n, i, r) {
  const s = HcC({
      options: r,
      query: n,
      cancellationToken: i,
      getAdditionalMentionItems: e
    }),
    o = (await t.deref()?.getMentionItems(n, i, s)) ?? [];
  return e ? [...(await e(o, n, i, r))] : o;
}
function KcC(t) {
  const e = zcC(8),
    {
      agentEnvironment: n,
      getAdditionalMentionItems: i,
      agentId: r,
      agentKind: s,
      metricsService: o
    } = t;
  let a;
  e: {
    if (n === void 0) {
      a = void 0;
      break e;
    }
    let l;
    e[0] !== n ? (l = new WeakRef(n), e[0] = n, e[1] = l) : l = e[1];
    const c = l;
    let u;
    e[2] !== r || e[3] !== s || e[4] !== c || e[5] !== i || e[6] !== o ? (u = (d, h, p) => qcC({
      run: f => VcC(c, i, d, h, f),
      query: d,
      cancellationToken: h,
      options: p,
      agentId: r,
      agentKind: s,
      metricsService: o
    }), e[2] = r, e[3] = s, e[4] = c, e[5] = i, e[6] = o, e[7] = u) : u = e[7], a = u;
  }
  return a;
}
var YcC = L({
    "use-environment-mention-source.react.js"() {
      "use strict";

      E(), WcC(), Vzv();
    }
  }),
  XcC = L({
    "use-mentions.react.js"() {
      "use strict";

      E(), Nuv();
    }
  });
import { c as QcC } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Kzv(t) {
  const e = QcC(54),
    {
      workspace: n,
      agentReference: i,
      promptInputRef: r,
      agentWorkspace: s,
      agentEnvironment: o,
      shouldPersistEditorChange: a,
      disableVoice: l,
      supportsLocalFilePicker: c,
      cloudAgentMode: u,
      getAdditionalMentionItems: d
    } = t,
    [h, p] = Bzv();
  let f;
  e[0] !== l || e[1] !== r || e[2] !== h || e[3] !== a ? (f = {
    promptInputRef: r,
    shouldPersistEditorChange: a,
    onVoiceSubmitRequested: h,
    disableVoice: l
  }, e[0] = l, e[1] = r, e[2] = h, e[3] = a, e[4] = f) : f = e[4];
  const {
      promptInputRef: g,
      voiceState: _,
      voiceOwnerId: b,
      stopVoice: y,
      flushDraft: S,
      discardPendingDraft: k
    } = IcC(n, i, f),
    w = u ? void 0 : g;
  let T;
  e[5] !== s || e[6] !== a || e[7] !== w ? (T = {
    shouldPersistImages: a,
    agentWorkspace: s,
    oversizeVideoMentionPromptInputRef: w
  }, e[5] = s, e[6] = a, e[7] = w, e[8] = T) : T = e[8];
  const I = Yuv(i, n, T),
    A = jcC(i.composerDataHandle.composerId),
    P = zu(o?.slashMenuItems ?? Yzv),
    M = zu(o?.mcpServers ?? Xzv),
    N = jo(o),
    O = ji(n, Mh),
    U = i.header.id;
  let j;
  e[9] !== i.header.source ? (j = _fl(i.header.source), e[9] = i.header.source, e[10] = j) : j = e[10];
  const $ = j;
  let H;
  e[11] !== o || e[12] !== U || e[13] !== $ || e[14] !== d || e[15] !== O ? (H = {
    agentEnvironment: o,
    getAdditionalMentionItems: d,
    agentId: U,
    agentKind: $,
    metricsService: O
  }, e[11] = o, e[12] = U, e[13] = $, e[14] = d, e[15] = O, e[16] = H) : H = e[16];
  const W = KcC(H),
    {
      mentionItems: z,
      isMentionItemsLoading: K,
      handleMentionQueryChange: G
    } = Duv(W);
  let Y;
  e[17] !== N ? (Y = async be => {
    const ge = be.payload;
    if (ge?.case !== "pastChatSelection") return;
    const _e = ge.transcriptUri ?? (wc(ge.agentId) ? void 0 : await N.current?.resolvePastChatTranscript?.(ge.agentId));
    if (_e !== void 0) return N.current?.resolvePastChatFirstPrompt(_e);
  }, e[17] = N, e[18] = Y) : Y = e[18];
  const Q = Y;
  let X;
  e[19] !== N ? (X = (be, ge) => {
    N.current?.applySelectionSideEffects(be, ge);
  }, e[19] = N, e[20] = X) : X = e[20];
  const ee = X;
  let te;
  e[21] !== N ? (te = (be, ge) => {
    N.current?.applySkillSelectionSideEffects(be, ge);
  }, e[21] = N, e[22] = te) : te = e[22];
  const ie = te;
  let re;
  e[23] !== N ? (re = (be, ge) => {
    N.current?.toggleMcpServer(be, ge);
  }, e[23] = N, e[24] = re) : re = e[24];
  const se = re;
  let oe;
  e[25] !== N ? (oe = be => N.current?.connectMcpServer?.(be), e[25] = N, e[26] = oe) : oe = e[26];
  const le = oe;
  let ce;
  e[27] !== N ? (ce = be => N.current?.runMcpServerAttentionAction?.(be), e[27] = N, e[28] = ce) : ce = e[28];
  const ae = ce,
    de = c ? "attachments" : u ? "cloud-files" : "image",
    ue = jo(I.replaceAnnotatedPromptImage);
  let pe;
  e[29] !== ue ? (pe = async be => {
    await ue.current(be.image.id, {
      bytes: be.bytes
    });
  }, e[29] = ue, e[30] = pe) : pe = e[30];
  const me = pe;
  let fe;
  return e[31] !== ee || e[32] !== ie || e[33] !== A || e[34] !== le || e[35] !== k || e[36] !== S || e[37] !== G || e[38] !== me || e[39] !== K || e[40] !== M || e[41] !== z || e[42] !== de || e[43] !== I || e[44] !== g || e[45] !== Q || e[46] !== ae || e[47] !== P || e[48] !== y || e[49] !== p || e[50] !== se || e[51] !== b || e[52] !== _ ? (fe = {
    promptInputRef: g,
    submitFromVoiceRef: p,
    voiceState: _,
    voiceOwnerId: b,
    stopVoice: y,
    flushDraft: S,
    discardPendingDraft: k,
    handleSaveImageDrawing: me,
    ...I,
    ...A,
    mentionItems: z,
    resolvePastChatFirstPrompt: Q,
    isMentionItemsLoading: K,
    handleMentionQueryChange: G,
    plusMenuFilePickerMode: de,
    slashMenuItems: P,
    mcpServers: M,
    applySelectionSideEffects: ee,
    applySkillSelectionSideEffects: ie,
    toggleMCPServer: se,
    connectMCPServer: le,
    runMCPServerAttentionAction: ae
  }, e[31] = ee, e[32] = ie, e[33] = A, e[34] = le, e[35] = k, e[36] = S, e[37] = G, e[38] = me, e[39] = K, e[40] = M, e[41] = z, e[42] = de, e[43] = I, e[44] = g, e[45] = Q, e[46] = ae, e[47] = P, e[48] = y, e[49] = p, e[50] = se, e[51] = b, e[52] = _, e[53] = fe) : fe = e[53], fe;
}
var Yzv,
  Xzv,
  Qzv = L({
    "use-composer-prompt-runtime.react.js"() {
      "use strict";

      E(), Rt(), mp(), Tus(), Ug(), rp(), pdc(), $cC(), YcC(), XcC(), lVl(), kd(), Yn(), Yzv = new aa([]), Xzv = new aa([]);
    }
  });
function ZcC(t) {
  const e = new Set(),
    n = [];
  for (const i of t) {
    const r = i.actionName.trim().toLowerCase();
    e.has(r) || (e.add(r), n.push(i));
  }
  return n;
}
var JcC = L({
  "compute-target-action-dedupe.js"() {
    "use strict";

    E();
  }
});
import { c as Zzv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Jzv(t) {
  return t ? t.repoUrls && t.repoUrls.length > 0 ? t.repoUrls.map(EM) : ru(t) || m5(t) || z$(t) || p7(t) ? [] : VV(t) ? [EM(t.url)] : [EM(t.repoUrl)] : [];
}
function euC(t, e) {
  const n = new Set(Jzv(t).filter(r => r.length > 0));
  if (n.size !== 1) return !1;
  const [i] = [...n];
  return v1l(e).has(i);
}
function eVv(t) {
  if (!ru(t)) return t.usePrivateWorker === !0 ? "worker" : "cloud";
  const e = c_(t.remoteAuthority);
  switch (e.type) {
    case "local":
      return "local";
    case "remote-ssh":
      return e.host;
    case "remote-wsl":
      return e.host;
    case "dev-container":
      return e.name;
    case "background-agent":
      return "cloud";
    default:
      return e;
  }
}
function tVv(t) {
  return t.trim().toLowerCase() === "cloud";
}
function tuC(t) {
  return t.trim().toLowerCase() === "worker";
}
function nuC(t) {
  if (!ru(t)) return t.usePrivateWorker === !0 ? "server" : "cloud";
  const e = c_(t.remoteAuthority);
  switch (e.type) {
    case "local":
      return "laptop";
    case "remote-ssh":
    case "remote-wsl":
    case "dev-container":
      return "server";
    case "background-agent":
      return "cloud";
    default:
      return e;
  }
}
function vdc(t) {
  return ru(t) ? `ws:${t.id.id}` : m5(t) ? `cloud-private-workspace:${t.cloudTargetKey}` : z$(t) ? `cloud-repo-less-pool:${t.cloudTargetKey}` : p7(t) ? `cloud-no-repo:${t.cloudTargetKey}` : VV(t) ? `cloud-git:${t.url}:${t.usePrivateWorker === !0 ? "worker" : "cloud"}` : `cloud-repo:${t.id}:${t.usePrivateWorker === !0 ? "worker" : "cloud"}`;
}
function nVv(t, e) {
  const n = e.trim().toLowerCase();
  return tuC(n) ? !ru(t) && t.usePrivateWorker === !0 : n === "cloud" ? ru(t) ? c_(t.remoteAuthority).type === "background-agent" : !0 : n !== "local" || !ru(t) ? !1 : c_(t.remoteAuthority).type === "local";
}
function _dc(t, e) {
  return cut(t, e) ? !ru(t) && !ru(e) ? t.usePrivateWorker === !0 ? e.usePrivateWorker === !0 : e.usePrivateWorker !== !0 : !0 : !1;
}
function iVv(t, e, n) {
  const i = Jzv(t);
  if (i.length === 0) return [];
  const r = new Set(i),
    s = [],
    o = new Set();
  for (const l of n) {
    if (!lS(l)) continue;
    const c = l.repoUrls ?? [];
    if (!c.some(p => r.has(EM(p)))) continue;
    const d = {
      type: "workspace",
      id: l.workspaceIdentifier,
      displayName: RF(l.workspaceIdentifier),
      repoUrls: c,
      remoteAuthority: l.remoteAuthority
    };
    if (_dc(d, t)) continue;
    const h = vdc(d);
    o.has(h) || (o.add(h), s.push(d));
  }
  const a = t.repoUrls ?? [];
  if (hAn(a)) {
    const l = UAt({
      repoUrls: a,
      cloudProjects: e
    });
    return l !== void 0 && !_dc(l, t) && s.push({
      ...l,
      startTargetSelection: "repos"
    }), s;
  }
  for (const l of Q5f(e, r)) {
    const c = WBl(l);
    if (_dc(c, t)) continue;
    const u = vdc(c);
    o.has(u) || (o.add(u), s.push(c));
  }
  return s;
}
function iuC(t, e, n) {
  const i = iVv(t, e, n);
  return ZcC(i.map(r => ({
    target: r,
    actionName: eVv(r),
    actionIcon: nuC(r)
  }))).filter(r => !nVv(t, r.actionName));
}
function bdc(t, e, n) {
  if (!t || nVv(t, "cloud")) return;
  const r = iVv(t, e, n).filter(s => tVv(eVv(s)));
  return r.find(s => !ru(s)) ?? r[0];
}
function rVv(t) {
  const e = Zzv(7),
    {
      selectedTarget: n,
      cloudProjects: i,
      recentProjects: r
    } = t;
  let s;
  e[0] !== i || e[1] !== r || e[2] !== n ? (s = bdc(n, i, r), e[0] = i, e[1] = r, e[2] = n, e[3] = s) : s = e[3];
  const o = s,
    a = o !== void 0;
  let l;
  return e[4] !== o || e[5] !== a ? (l = {
    canRunCurrentWorkspaceInCloud: a,
    runInCloudTarget: o
  }, e[4] = o, e[5] = a, e[6] = l) : l = e[6], l;
}
function sVv(t) {
  const e = Zzv(25),
    {
      selectedTarget: n,
      cloudProjects: i,
      recentProjects: r,
      setSelectedTarget: s,
      addSessionRecentTarget: o,
      addSessionRecentWorkspaceProject: a,
      onTargetAction: l,
      onActionComplete: c
    } = t;
  let u;
  e[0] !== i || e[1] !== r || e[2] !== n ? (u = {
    selectedTarget: n,
    cloudProjects: i,
    recentProjects: r
  }, e[0] = i, e[1] = r, e[2] = n, e[3] = u) : u = e[3];
  const {
    canRunCurrentWorkspaceInCloud: d
  } = rVv(u);
  let h;
  e: {
    if (!n) {
      let b;
      e[4] === Symbol.for("react.memo_cache_sentinel") ? (b = [], e[4] = b) : b = e[4], h = b;
      break e;
    }
    let g;
    if (e[5] !== o || e[6] !== a || e[7] !== d || e[8] !== i || e[9] !== c || e[10] !== l || e[11] !== r || e[12] !== n || e[13] !== s) {
      let b;
      e[15] !== d ? (b = k => d ? !0 : !tVv(k.actionName), e[15] = d, e[16] = b) : b = e[16];
      const y = iuC(n, i, r).filter(b);
      let S;
      e[17] !== o || e[18] !== a || e[19] !== c || e[20] !== l || e[21] !== s ? (S = k => {
        const {
          target: w,
          actionName: T,
          actionIcon: I
        } = k;
        return {
          id: `action-compute-sibling-${vdc(w).replace(/[^a-zA-Z0-9_-]/g, "_")}`,
          name: T,
          description: "Switch where this agent runs",
          tooltip: "Switch where this agent runs",
          type: "action",
          sectionTitle: "Open",
          leadingIcon: I,
          onAction: () => {
            l ? l(w) : (s(w), ru(w) && a ? a(w.id) : o(w)), c?.();
          }
        };
      }, e[17] = o, e[18] = a, e[19] = c, e[20] = l, e[21] = s, e[22] = S) : S = e[22], g = y.map(S), e[5] = o, e[6] = a, e[7] = d, e[8] = i, e[9] = c, e[10] = l, e[11] = r, e[12] = n, e[13] = s, e[14] = g;
    } else g = e[14];
    h = g;
  }
  const p = h;
  let f;
  return e[23] !== p ? (f = {
    additionalActions: p
  }, e[23] = p, e[24] = f) : f = e[24], f;
}
var v7i = L({
  "use-compute-target-items.react.js"() {
    "use strict";

    E(), S_(), n7(), fV(), O_(), qG(), bT(), JcC(), UE(), mm();
  }
});
function oVv(t) {
  return t.checkFeatureGate(_Os, {
    disableExposureLog: !0
  });
}
function ruC() {
  return ydc;
}
function suC(t) {
  return ydc && oVv(t);
}
var _Os,
  ydc,
  aVv = L({
    "glass-floating-panels.js"() {
      "use strict";

      E(), Ri(), _Os = "glass_floating_panels", ydc = vr;
    }
  });
function pre() {
  return _l(_Os);
}
function ouC() {
  return yb(_Os, !0);
}
function Ldt() {
  return pre() && ruC();
}
var Tce = L({
    "use-glass-floating-panels.react.js"() {
      "use strict";

      E(), aVv(), pu();
    }
  }),
  Q2t,
  bOs,
  Sdc,
  yOs,
  ntn = L({
    "glass-scm-service.js"() {
      "use strict";

      E(), Un(), kt(), gL(), Q2t = Qn("glassSCMService"), bOs = class {
        constructor(t) {
          this._scmService = t;
        }
        get vscodeService() {
          return this._scmService;
        }
        get onDidAddRepository() {
          return this._scmService.onDidAddRepository;
        }
        get onDidRemoveRepository() {
          return this._scmService.onDidRemoveRepository;
        }
        get repositories() {
          return this._scmService.repositories;
        }
        getRepository(t) {
          return typeof t == "string" ? this._scmService.getRepository(t) : this._scmService.getRepository(t);
        }
      }, bOs = Ae([F(0, OC)], bOs), Cn(Q2t, bOs, 1), Sdc = Qn("glassSCMViewService"), yOs = class {
        constructor(t) {
          this._scmViewService = t;
        }
        get vscodeService() {
          return this._scmViewService;
        }
        get activeRepository() {
          return this._scmViewService.activeRepository;
        }
        pinActiveRepository(t) {
          this._scmViewService.pinActiveRepository(t);
        }
      }, yOs = Ae([F(0, XPe)], yOs), Cn(Sdc, yOs, 1);
    }
  }),
  _Ee,
  SOs,
  YDe = L({
    "glass-language-service.js"() {
      "use strict";

      E(), Vp(), Un(), kt(), _Ee = Qn("glassLanguageService"), SOs = class {
        constructor(t) {
          this._languageService = t;
        }
        get vscodeService() {
          return this._languageService;
        }
        get languageIdCodec() {
          return this._languageService.languageIdCodec;
        }
        isRegisteredLanguageId(t) {
          return this._languageService.isRegisteredLanguageId(t);
        }
        getLanguageName(t) {
          return this._languageService.getLanguageName(t);
        }
        getLanguageIdByLanguageName(t) {
          return this._languageService.getLanguageIdByLanguageName(t);
        }
        guessLanguageIdByFilepathOrFirstLine(t, e) {
          return this._languageService.guessLanguageIdByFilepathOrFirstLine(t, e);
        }
        createById(t) {
          return this._languageService.createById(t);
        }
      }, SOs = Ae([F(0, Dh)], SOs), Cn(_Ee, SOs, 1);
    }
  }),
  YBe,
  kOs,
  Odt = L({
    "glass-uri-identity-service.js"() {
      "use strict";

      E(), Un(), kt(), zp(), YBe = Qn("glassUriIdentityService"), kOs = class {
        constructor(t) {
          this._uriIdentityService = t;
        }
        get vscodeService() {
          return this._uriIdentityService;
        }
        get extUri() {
          return this._uriIdentityService.extUri;
        }
        asCanonicalUri(t) {
          return this._uriIdentityService.asCanonicalUri(t);
        }
      }, kOs = Ae([F(0, rh)], kOs), Cn(YBe, kOs, 1);
    }
  });
function auC(t) {
  if (t instanceof Error) return t.message;
  if (typeof t == "string") return t;
}
function lVv(t) {
  const e = t.gitRoot?.trim();
  if (e) return {
    kind: "present",
    root: e
  };
  if (t.error !== void 0) {
    const n = auC(t.error)?.trim();
    return n ? wIl(n) ? {
      kind: "missing"
    } : dJf(n) ? {
      kind: "unavailable",
      message: n
    } : {
      kind: "error",
      message: n
    } : {
      kind: "error",
      message: "Failed to determine git repository"
    };
  }
  return {
    kind: "missing"
  };
}
var cVv = L({
  "glass-diff-git-root.js"() {
    "use strict";

    E(), gJf();
  }
});
function uVv(t) {
  const e = t.replace(/\\/g, "/"),
    n = hVv.exec(e),
    i = n ? e.slice(n[0].length) : e,
    r = i.startsWith("/") ? i : `/${i}`;
  return {
    drive: n?.[1]?.toLowerCase(),
    rest: (r.replace(/\/+$/, "") || "/").toLowerCase()
  };
}
function dVv(t, e) {
  const n = uVv(t),
    i = uVv(e);
  if (n.drive !== void 0 && i.drive !== void 0 && n.drive !== i.drive) return !1;
  if (n.rest === i.rest) return !0;
  const r = n.rest === "/" ? "/" : `${n.rest}/`;
  return i.rest.startsWith(r);
}
var hVv,
  luC = L({
    "glass-diff-windows-path.js"() {
      "use strict";

      E(), hVv = /^\/?([a-z]):(?=\/|$)/i;
    }
  });
function cuC(t, e = wdc) {
  switch (t) {
    case "wysiwyg-markdown":
      return Z2t;
    case "heavy-preview":
      return Cdc;
    case "plain":
      return e;
    default:
      return t;
  }
}
var kdc,
  Z2t,
  wdc,
  Cdc,
  pVv,
  wOs = L({
    "glass-editor-constants.js"() {
      "use strict";

      E(), kdc = {
        lineNumbers: "on",
        glyphMargin: !1,
        folding: !0,
        minimap: {
          enabled: !1
        },
        wordWrap: "off",
        automaticLayout: !1,
        padding: {
          top: 6,
          bottom: 6
        }
      }, Z2t = 50 * 1024 * 1024, wdc = 10 * 1024 * 1024, Cdc = 150 * 1024, pVv = {
        ".mdx": "markdown",
        ".erb": "erb",
        ".rhtml": "erb"
      };
    }
  });
function uuC(t) {
  return t.fileCount > xdc || t.additions + t.deletions > Idc;
}
function COs(t, e) {
  return t + e > gVv;
}
function Tdc(t) {
  return t !== void 0 && t > Edc;
}
function mVv(t) {
  return t !== void 0 && t > TOs;
}
function fVv(t) {
  return Tdc(t.byteSize) || COs(t.additions, t.deletions);
}
function duC(t) {
  return !t.isBinary && !fVv(t);
}
function _7i(t) {
  return t.precomputedDiff ? !1 : Art(t.originalContent, VWe) || Art(t.modifiedContent, VWe);
}