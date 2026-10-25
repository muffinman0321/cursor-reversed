async function nXs(t) {
  const {
      storageService: e,
      logService: n,
      updateMessage: i,
      logPrefix: r,
      messagePrefix: s,
      extraConversationStates: o,
      isComposerLoaded: a,
      readListedChatIds: l
    } = t,
    c = t.compaction ?? "full";
  n.info(`[${r}] Starting GC...`);
  try {
    await e.flush();
  } catch {}
  const u = await tiI(e, n, g => {
    i(`${s}: ${g.phase}` + (g.total > 0 ? ` (${g.current.toLocaleString()}/${g.total.toLocaleString()})` : ""));
  }, {
    extraConversationStates: o,
    cacheBlobReads: !0,
    isComposerLoaded: a,
    readListedChatIds: l
  });
  i(`${s}: Compacting storage...`);
  const d = Date.now();
  n.info(`[${r}] Compacting global storage (${c})...`), await e.optimize(-1, c === "reclaim" ? {
    incrementalPages: XnI
  } : void 0);
  const h = ((Date.now() - d) / 1e3).toFixed(1);
  n.info(`[${r}] Compaction complete in ${h}s`);
  const f = `GC complete in ${((u.elapsedMs + (Date.now() - d)) / 1e3).toFixed(1)}s (GC: ${(u.elapsedMs / 1e3).toFixed(1)}s, compact: ${h}s): ${u.totalBlobs.toLocaleString()} total, ${u.liveBlobs.toLocaleString()} live, ${u.deletedBlobs.toLocaleString()} deleted` + (u.deletedMessageRows > 0 ? `, ${u.deletedMessageRows.toLocaleString()} unlisted message row${u.deletedMessageRows === 1 ? "" : "s"} deleted` : "") + (u.deletedRootlessMessageRows > 0 ? `, ${u.deletedRootlessMessageRows.toLocaleString()} message row${u.deletedRootlessMessageRows === 1 ? "" : "s"} of deleted chats deleted` : "") + (u.waitingRootlessMessageRows > 0 ? `, ${u.waitingRootlessMessageRows.toLocaleString()} message row${u.waitingRootlessMessageRows === 1 ? "" : "s"} of deleted chats kept until a cleanup at least a week after ${u.waitingRootlessMessageRows === 1 ? "it was" : "they were"} first seen` : "") + (u.errors > 0 ? ` (${u.errors} errors)` : "");
  return n.info(`[${r}] ${f}`), f;
}
async function tiI(t, e, n, i) {
  const r = Date.now();
  let s = 0;
  const o = (le, ce, ae) => {
      n?.({
        phase: le,
        current: ce,
        total: ae
      });
    },
    a = await eiI.take(t, (le, ce) => o("Enumerating blobs", le, ce));
  e.info(`[AgentKvGC] Found ${a.size} total blobs`);
  const l = new Set(),
    c = new UD(t, void 0),
    u = i?.cacheBlobReads === !0 ? QnI(c) : {
      getBlob: async (le, ce) => (await c.getBlob(le, ce)) ?? new Uint8Array(0)
    };
  function d(le) {
    le.length > 0 && l.add(av(le));
  }
  function h(le) {
    le.length > 0 && l.add(le.toLowerCase());
  }
  const p = Myf();
  async function f(le) {
    if (a.size !== 0) try {
      const ce = await fze(le, u, {
        markAndSweep: !0,
        sharedWalkRun: p,
        onIncompleteWalk: () => {
          s++;
        }
      });
      for (const ae of ce) d(ae);
    } catch (ce) {
      e.warn("[AgentKvGC] Error extracting referenced blob IDs:", ce), s++;
    }
  }
  async function g(le) {
    try {
      const ce = await t.cursorDiskKVGet(le),
        ae = ce ? dxb(ce) : void 0;
      if (ae) {
        const de = hxb(ae);
        de && (await f(de));
      }
    } catch (ce) {
      e.warn(`[AgentKvGC] Error processing ${le}:`, ce), s++;
    }
  }
  async function _(le, ce) {
    try {
      const ae = await t.cursorDiskKVGet(le);
      if (ae) {
        h(ae);
        const de = oie(ae),
          ue = await u.getBlob(Yp(), de);
        if (ue.length > 0) {
          const pe = mg.fromBinary(ue);
          await f(pe);
        }
      }
    } catch (ae) {
      e.warn(`[AgentKvGC] Error processing ${ce} ${le}:`, ae), s++;
    }
  }
  for (const le of i?.extraConversationStates ?? []) await f(le);
  o("Scanning composer data", 0, 0);
  const b = await t.cursorDiskKVGetPrefixKeys(tti),
    y = new Set(b.flatMap(le => {
      const ce = sTi(le)?.composerId;
      return ce === void 0 ? [] : [ce];
    })),
    S = new Map(),
    k = await t.cursorDiskKVGetPrefixKeys(hjn);
  e.info(`[AgentKvGC] Found ${k.length} composer data entries`);
  const w = new Set(),
    T = new Map();
  for (let le = 0; le < k.length; le++) {
    o("Scanning composer data", le + 1, k.length);
    const ce = k[le].slice(hjn.length);
    try {
      const ae = await t.cursorDiskKVGet(k[le]),
        de = ae ? dxb(ae) : void 0;
      if (ae && S.set(ce, oiI(de)), de) {
        const ue = Array.isArray(de.continuedLocallyFromBackgroundAgentBcIds) ? de.continuedLocallyFromBackgroundAgentBcIds : [];
        for (const fe of [de.createdFromBackgroundAgent?.bcId, ...ue]) typeof fe == "string" && fe.length > 0 && w.add(fe);
        const pe = hxb(de);
        pe && (await f(pe));
        const me = riI(de);
        if (ae && me !== void 0 && r - me >= VnI) {
          const fe = await siI(t, ce, de, y.has(ce)).catch(() => {});
          fe && T.set(ce, {
            composerId: ce,
            listed: fe,
            rootSha1: await u9t(ae),
            precondition: zts(de) && de.headerLog.generation !== void 0 ? VQa({
              rootKey: k[le],
              generation: de.headerLog.generation
            }) : void 0,
            unlistedKeys: []
          });
        }
      }
    } catch (ae) {
      e.warn(`[AgentKvGC] Error processing ${k[le]}:`, ae), s++;
    }
  }
  function I(le, ce) {
    const ae = uxb(le, ce),
      de = ae === void 0 ? void 0 : T.get(ae.composerId);
    return ae !== void 0 && de !== void 0 && !de.listed.has(ae.bubbleId) ? de : void 0;
  }
  const A = new Set(k.map(le => le.slice(hjn.length))),
    P = new Map();
  function M(le, ce) {
    const ae = uxb(le, ce);
    if (ae === void 0 || A.has(ae.composerId)) return !1;
    const de = P.get(ae.composerId);
    return de === void 0 ? P.set(ae.composerId, [le]) : de.push(le), !0;
  }
  o("Scanning bubbles", 0, 0);
  const N = await t.cursorDiskKVGetPrefixKeys(aKi);
  e.info(`[AgentKvGC] Found ${N.length} bubble entries`);
  for (let le = 0; le < N.length; le++) {
    le % 1e3 === 0 && o("Scanning bubbles", le, N.length);
    const ce = I(N[le], aKi);
    if (ce !== void 0) {
      ce.unlistedKeys.push(N[le]);
      continue;
    }
    M(N[le], aKi) || a.size > 0 && (await g(N[le]));
  }
  o("Scanning bubbles", N.length, N.length);
  const [O, U] = await Promise.all([t.cursorDiskKVGetPrefixKeys(gTi), t.cursorDiskKVGetPrefixKeys(kzt)]);
  for (const le of O) await _(le, "checkpoint");
  for (const le of U) {
    const ce = I(le, kzt);
    if (ce !== void 0) {
      ce.unlistedKeys.push(le);
      continue;
    }
    M(le, kzt) || (await _(le, "bubble checkpoint"));
  }
  o("Scanning cloud agents", 0, 0), e.info(`[AgentKvGC] Found ${w.size} cloud agent chats`);
  for (const le of w) {
    const ce = Zof(le);
    try {
      const ae = Jof(await t.cursorDiskKVGet(ce));
      if (!ae) continue;
      const {
        cloudAgentStateBlobId: de
      } = ae;
      if (d(de), de.length === 0) continue;
      const ue = await u.getBlob(Yp(), de);
      if (ue.length === 0) continue;
      const {
        conversationState: pe,
        ...me
      } = Aqe.fromBinary(ue);
      cxb(me, fe => {
        const be = av(fe);
        a.has(be) && h(be);
      }), pe && (await f(pe));
    } catch (ae) {
      e.warn(`[AgentKvGC] Error processing ${ce}:`, ae), s++;
    }
  }
  async function j(le) {
    const ce = hjn + le.composerId;
    let ae = 0;
    try {
      for (; ae < le.unlistedKeys.length; ae += tXs) {
        if (i?.isComposerLoaded?.(le.composerId) === !0) return le.unlistedKeys.slice(ae);
        const de = await t.cursorDiskKVGet(ce);
        if (de === void 0 || (await u9t(de)) !== le.rootSha1) return le.unlistedKeys.slice(ae);
        const ue = le.unlistedKeys.slice(ae, ae + tXs);
        if (!(await t.cursorDiskKVSetBatch(ue.map(pe => [pe, void 0]), le.precondition))) return le.unlistedKeys.slice(ae);
      }
      return [];
    } catch (de) {
      return e.warn(`[AgentKvGC] Error deleting unlisted message rows of ${le.composerId}:`, de), le.unlistedKeys.slice(ae);
    }
  }
  const $ = [...T.values()].filter(le => le.unlistedKeys.length > 0),
    H = $.reduce((le, ce) => le + ce.unlistedKeys.length, 0);
  let W = 0,
    z = 0;
  o("Deleting unlisted message rows", 0, H);
  for (const le of $) {
    const ce = await j(le);
    W += le.unlistedKeys.length - ce.length;
    for (const ae of ce) ae.startsWith(aKi) ? await g(ae) : await _(ae, "bubble checkpoint");
    z += le.unlistedKeys.length, o("Deleting unlisted message rows", z, H);
  }
  H > 0 && e.info(`[AgentKvGC] Deleted ${W} of ${H} unlisted message rows`);
  async function K(le, ce) {
    const ae = hjn + le;
    let de = 0;
    try {
      for (; de < ce.length; de += tXs) {
        if (i?.isComposerLoaded?.(le) === !0 || (await t.cursorDiskKVGet(ae)) !== void 0) return ce.slice(de);
        await t.cursorDiskKVSetBatch(ce.slice(de, de + tXs).map(ue => [ue, void 0]));
      }
      return [];
    } catch (ue) {
      return e.warn(`[AgentKvGC] Error deleting message rows of ${le}, which has no root:`, ue), ce.slice(de);
    }
  }
  let G = 0,
    Y = 0;
  const Q = [],
    X = await t.cursorDiskKVGet(wGc);
  if (P.size === 0) X !== void 0 && (await t.cursorDiskKVSetBatch([[wGc, void 0]]));else {
    let le;
    try {
      le = await i?.readListedChatIds?.();
    } catch (ce) {
      e.warn("[AgentKvGC] Keeping message rows whose chat has no root: the chat lists could not be read:", ce);
    }
    if (le === void 0) Q.push(...[...P.values()].flat());else {
      o("Deleting message rows of deleted chats", 0, P.size);
      const ce = niI(X),
        ae = new Map();
      let de = 0;
      for (const [ue, pe] of P) {
        if (o("Deleting message rows of deleted chats", de++, P.size), le.has(ue) || i?.isComposerLoaded?.(ue) === !0) {
          Q.push(...pe);
          continue;
        }
        const me = await u9t([...pe].sort().join(`
`)),
          fe = ce.get(ue),
          be = fe !== void 0 && fe.rows === me && fe.since <= r;
        if (be && r - fe.since >= KnI) {
          const ge = await K(ue, pe);
          G += pe.length - ge.length, Q.push(...ge);
          continue;
        }
        ae.set(ue, be ? fe : {
          since: r,
          rows: me
        }), Q.push(...pe), Y += pe.length;
      }
      o("Deleting message rows of deleted chats", P.size, P.size), iiI(ce, ae) || (await t.cursorDiskKVSetBatch([[wGc, ae.size === 0 ? void 0 : JSON.stringify(Object.fromEntries(ae))]])), e.info(`[AgentKvGC] Deleted ${G} message rows whose chat has no root; ${Y} more wait out their week`);
    }
  }
  for (const le of Q) le.startsWith(aKi) ? a.size > 0 && (await g(le)) : await _(le, "bubble checkpoint");
  if (e.info(`[AgentKvGC] Found ${l.size} live blobs out of ${a.size} total`), s > 0) return e.warn(`[AgentKvGC] Skipping deletion: reachability walk hit ${s} errors, so unmarked blobs may still be live`), {
    totalBlobs: a.size,
    liveBlobs: l.size,
    deletedBlobs: 0,
    deletedMessageRows: W,
    deletedRootlessMessageRows: G,
    waitingRootlessMessageRows: Y,
    elapsedMs: Date.now() - r,
    errors: s
  };
  const ee = nCk(b, S);
  if (ee.length > 0) {
    e.info(`[AgentKvGC] Deleting ${ee.length} stale header log rows`);
    const le = [],
      ce = new Map();
    for (const ae of ee) {
      const de = sTi(ae)?.composerId;
      de === void 0 || !S.has(de) ? le.push(ae) : ce.set(de, [...(ce.get(de) ?? []), ae]);
    }
    le.length > 0 && (await t.cursorDiskKVSetBatch(le.map(ae => [ae, void 0])));
    for (const [ae, de] of ce) {
      const ue = S.get(ae);
      ue?.kind === "chunked" && ue.log.generation !== void 0 && (await t.cursorDiskKVSetBatch(de.map(pe => [pe, void 0]), VQa({
        rootKey: hjn + ae,
        generation: ue.log.generation
      })));
    }
  }
  o("Deleting orphans", 0, a.size);
  const te = 100;
  let ie = 0,
    re = 0,
    se = Date.now();
  for (let le = 0; le < a.sliceCount; le++) {
    const ce = a.idsOf(le),
      ae = ce.filter(de => !l.has(de));
    for (let de = 0; de < ae.length; de += te) {
      const ue = ae.slice(de, de + te);
      await Promise.all(ue.map(pe => t.cursorDiskKVClearPrefix(`${nxn}${pe}`)));
    }
    ie += ae.length, re += ce.length, o("Deleting orphans", re, a.size), Date.now() - se >= ZnI && (await pd(0), se = Date.now());
  }
  const oe = Date.now() - r;
  return e.info(`[AgentKvGC] Complete: deleted ${ie} orphans in ${oe}ms (${s} errors)`), {
    totalBlobs: a.size,
    liveBlobs: l.size,
    deletedBlobs: ie,
    deletedMessageRows: W,
    deletedRootlessMessageRows: G,
    waitingRootlessMessageRows: Y,
    elapsedMs: oe,
    errors: s
  };
}
async function iXs(t, e) {
  const n = new Set(await e());
  for (const r of await t.collectionQuery(m$)) {
    const s = JSON.parse(r).composerId;
    if (typeof s != "string") throw new Error("A chat header row names no chat");
    n.add(s);
  }
  const i = t.get(Lni, -1);
  if (i !== void 0) {
    const r = yZa(i);
    if (r === null) throw new Error("The chat header blob cannot be read");
    for (const s of r.allComposers) typeof s.composerId == "string" && n.add(s.composerId);
  }
  return n;
}
function niI(t) {
  const e = new Map();
  if (t === void 0) return e;
  let n;
  try {
    n = JSON.parse(t);
  } catch {
    return e;
  }
  if (typeof n == "object" && n !== null) for (const [i, r] of Object.entries(n)) {
    const {
      since: s,
      rows: o
    } = r ?? {};
    typeof s == "number" && Number.isFinite(s) && typeof o == "string" && e.set(i, {
      since: s,
      rows: o
    });
  }
  return e;
}
function iiI(t, e) {
  if (t.size !== e.size) return !1;
  for (const [n, i] of t) {
    const r = e.get(n);
    if (r?.since !== i.since || r.rows !== i.rows) return !1;
  }
  return !0;
}
function cxb(t, e) {
  if (t instanceof Uint8Array) {
    e(t);
    return;
  }
  if (!(typeof t != "object" || t === null)) for (const n of Array.isArray(t) ? t : Object.values(t)) cxb(n, e);
}
var hjn = "composerData:";
function uxb(t, e) {
  if (!t.startsWith(e)) return;
  const n = t.indexOf(":", e.length);
  if (!(n <= e.length || n === t.length - 1)) return {
    composerId: t.slice(e.length, n),
    bubbleId: t.slice(n + 1)
  };
}
function riI(t) {
  const e = [t.lastUpdatedAt, t.conversationCheckpointLastUpdatedAt, t.createdAt].filter(n => typeof n == "number" && Number.isFinite(n) && n > 0);
  return e.length === 0 ? void 0 : Math.max(...e);
}
async function siI(t, e, n, i) {
  if (zts(n)) {
    const s = await kVm(t, e, n.headerLog);
    return s.damage.length === 0 ? new Set(s.headers.map(o => o.bubbleId)) : void 0;
  }
  if (i || typeof n._v != "number" || n._v < 2 || !Array.isArray(n.fullConversationHeadersOnly)) return;
  const r = new Set();
  for (const s of n.fullConversationHeadersOnly) {
    const o = typeof s == "object" && s !== null ? s.bubbleId : void 0;
    if (typeof o != "string") return;
    r.add(o);
  }
  return r;
}
function dxb(t) {
  try {
    const e = JSON.parse(t);
    return typeof e == "object" && e !== null ? e : void 0;
  } catch {
    return;
  }
}
function oiI(t) {
  return zts(t) ? {
    kind: "chunked",
    log: t.headerLog
  } : {
    kind: "inline"
  };
}
function hxb(t) {
  try {
    const e = t.conversationState;
    if (!e || typeof e != "string" || e.length === 0) return;
    const n = e.startsWith("~") ? P3(e.slice(1)).buffer : oie(e);
    return n.length === 0 ? void 0 : mg.fromBinary(n);
  } catch {
    return;
  }
}
cG(), E(), Xn(), Smn(), Gs();
var aiI = 64 * 1024 * 1024,
  liI = 1e6,
  pxb = "rewrite";
async function mxb(t) {
  const e = await fxb(t);
  return e && gxb(t, e);
}
async function ciI(t) {
  await t.storageService.optimize(-1, {
    incrementalPages: liI,
    checkpointWal: !0
  });
  const e = await fxb(t),
    n = e && (await gxb(t, e));
  return n || (e && e.freeBytes > 0 ? `Checkpointed the WAL. ${Nke(e.freeBytes)} stays free inside state.vscdb.` : "Reclaimed unused SQLite pages and checkpointed the WAL.");
}
async function fxb({
  storageService: t,
  logService: e
}) {
  try {
    return await t.getVacuumState(-1);
  } catch (n) {
    e.warn("[FreeSpaceRewrite] Could not read the vacuum state", n);
    return;
  }
}
async function gxb({
  storageService: t,
  quickInputService: e,
  notificationService: n,
  logService: i
}, r) {
  if (r.autoVacuum === "full" || r.freeBytes < aiI) return;
  const s = Nke(r.freeBytes);
  if (r.diskShortfall) return `${s} is free inside state.vscdb, but rewriting it to give that back needs ${Nke(r.diskShortfall.neededBytes)} of free disk and ${Nke(r.diskShortfall.availableBytes)} is free.`;
  const o = r.autoVacuum === "none",
    a = {
      id: pxb,
      label: "Rewrite Now",
      detail: `Copies ${Nke(r.liveBytes)} into a new file${o ? " and lets later deletes shrink state.vscdb on their own" : ""}. Chats may not load until it finishes, and quitting Cursor cancels it.`
    };
  if ((await e.pick([a, {
    label: "Not Now",
    detail: "The free space stays inside state.vscdb"
  }], {
    placeHolder: `Give back ${s} of free space in state.vscdb?`
  }))?.id !== pxb) return;
  const c = Date.now(),
    u = () => `Rewriting state.vscdb to give back ${s} (${vxb(Date.now() - c)})`,
    d = n.notify({
      severity: ii.Info,
      message: u(),
      sticky: !0,
      progress: {
        infinite: !0
      }
    }),
    h = new JE();
  h.cancelAndSet(() => d.updateMessage(u()), 1e3);
  try {
    await t.optimize(-1);
  } catch (f) {
    return i.warn("[FreeSpaceRewrite] Rewriting state.vscdb failed", f), `Rewriting state.vscdb to give back ${s} failed: ${f instanceof Error ? f.message : String(f)}`;
  } finally {
    h.dispose(), d.close();
  }
  const p = vxb(Date.now() - c);
  return i.info(`[FreeSpaceRewrite] Rewrote state.vscdb in ${p}, giving back ${r.freeBytes} bytes`), `Gave back ${s} in ${p}.${o ? " Later deletes shrink state.vscdb without a rewrite." : ""}`;
}
function vxb(t) {
  const e = Math.floor(t / 1e3);
  return `${Math.floor(e / 60)}:${String(e % 60).padStart(2, "0")}`;
}
F4(), Zpe(), Hl(), C6l(), E();
function uiI(t, e) {
  const n = a => a?.trim().toLowerCase().replace(/\s+/g, "-") || void 0,
    i = n(t),
    r = e.find(a => a.id === "agent"),
    s = i ? e.find(a => n(a.id) === i || n(a.name) === i) : void 0,
    o = s ?? r;
  return {
    internalUnifiedMode: o?.id ?? "agent",
    unifiedModeLabel: o?.name ?? o?.id ?? "Agent",
    isValidRequestedMode: s !== void 0
  };
}
function diI(t, e) {
  const n = e?.trim().toLowerCase().replace(/\s+/g, "-");
  if (!n) return t;
  const i = t.toLowerCase(),
    r = `/${n}`,
    s = t[r.length];
  return i.startsWith(r) && (s === void 0 || s.trim() === "") ? t.slice(r.length).trimStart() : t;
}
E(), mVl();
function hiI(t, e, n) {
  t.emit({
    type: "newAgentRequested",
    payload: {
      initialMode: tEe(n) ?? "agent",
      pendingPrompt: {
        text: e,
        richText: void 0
      }
    }
  });
}
gct(), MRt(), iS(), UDf(), K9e(), ME(), Fze(), iAt(), t7(), C2(), ZEt(), E(), Lu(), Wze();
function _xb(t) {
  const e = t?.toolFormerData;
  return e?.tool === St.RUN_TERMINAL_COMMAND_V2 ? e : void 0;
}
function bxb(t) {
  const e = _xb(t);
  if (!e) return;
  const n = e.additionalData?.sessionId,
    i = e.additionalData?.status;
  if (n && (i === "running" || i === "loading") && !e.params?.isBackground) return n;
}
async function piI(t, e) {
  const n = Evl(t, St.RUN_TERMINAL_COMMAND_V2);
  if (n.length === 0) return [];
  const {
      bodies: i
    } = await e(n),
    r = [];
  for (const s of n) {
    const o = bxb(i.get(s));
    o && r.push({
      bubbleId: s,
      sessionId: o
    });
  }
  return r;
}
E(), Lu(), qAn(), ZEt(), Wze();
async function CGc(t, e, n) {
  const i = t.getComposerData(e);
  if (!i) return;
  const r = gi0(i.fullConversationHeadersOnly);
  if (r.length === 0) return;
  const s = await oYt(t, e, r),
    o = {
      updateComposerBubbleSetStore: t.updateComposerBubbleSetStore.bind(t),
      getComposerBubble: (a, l) => t.getComposerBubble(a, l) ?? s.bodies.get(l),
      getHandleIfLoaded: t.getHandleIfLoaded.bind(t)
    };
  for (let a = r.length - 1; a >= 0; a--) {
    const l = o.getComposerBubble(e, r[a]);
    if (!l) continue;
    const c = l.toolFormerData;
    if (!c || c.tool !== St.TASK_V2) continue;
    const u = c.additionalData?.composerData;
    if (!u?.composerId) continue;
    const d = xas(o, e, l.bubbleId, u.composerId, c.params?.model);
    await n(d, l);
  }
}
E(), Glt(), Xi(), S_(), vb(), zd(), g1();
function yxb(t, e) {
  t.emit({
    type: "bugbotPickWorkspaceAndRetryDeeplinkRequested",
    payload: e
  });
}
function Sxb(t) {
  const e = t?.repoOwner?.trim().toLowerCase(),
    n = t?.repoName?.trim().toLowerCase();
  if (!(!e || !n)) return `/${e}/${n}`;
}
function kxb(t, e) {
  for (const n of t) {
    const i = cg(n);
    if (i.length > 0 && i.endsWith(e)) return !0;
  }
  return !1;
}
function TGc(t, e) {
  if (t === void 0) return !1;
  const n = e.toLowerCase(),
    i = t.replace(/\.git$/i, "").toLowerCase();
  return i === n || i.endsWith(`/${n}`) || HPi(t)?.toLowerCase() === n;
}
var miI = 1e4,
  fiI = "No full commit provider registered";
async function giI(t) {
  const {
      folders: e,
      repoOwner: n,
      repoName: i,
      git: r,
      logError: s
    } = t,
    o = `${n}/${i}`.toLowerCase();
  if (e.length > 0) try {
    await r.waitForGitContextProvider(miI);
  } catch (a) {
    s("[composer] Timed out waiting for the git context provider before Bugbot workspace lookup", a);
  }
  for (const a of e) {
    const l = a.uri.scheme === "file" ? a.uri.fsPath : a.uri.path;
    try {
      const c = await r.getGitUpstreamURL(l);
      if (TGc(c, o)) return a;
    } catch (c) {
      if (c instanceof Error && c.message === fiI) {
        s("[composer] Git context provider was not registered during Bugbot workspace lookup", c);
        return;
      }
    }
  }
}
function viI(t, e, n) {
  return TGc(n, `${t.trim()}/${e.trim()}`);
}
function _iI(t, e) {
  const n = Sxb(e);
  if (!n) return;
  let i;
  for (const r of t) {
    if (!(r.source === "cloud" && r.subagentParentId === void 0)) continue;
    const o = Fk(r.trackedGitRepos.value);
    kxb(o, n) && (i === void 0 || r.lastUpdatedAt.value > i.lastUpdatedAt.value) && (i = r);
  }
  return i?.environment.value;
}
function wxb(t, e, n) {
  const i = Sxb(e);
  if (i) {
    const r = t.findMaterializedLocalWorkspace((o, a) => kxb(a, i));
    if (r) return r;
    const s = _iI(n, e);
    if (s) return s;
  }
  return t.getFallbackWorkspaceIdentifier();
}
async function Cxb(t, e, n, i) {
  const r = t.get(ep),
    s = t.get(Ni);
  if (!e) {
    const l = await n(r);
    return i && (await Promise.resolve(i(l))), l;
  }
  const o = t.get(i0);
  let a;
  try {
    a = await o.createWorkspaceReference(e, Oc.Uri | Oc.Composer);
    const c = await a.object.instantiationService.invokeFunction(u => n(u.get(ep)));
    return i && (await Promise.resolve(i(c))), c;
  } catch (l) {
    s.warn("[bugbot deeplink] Failed to route Bugbot deeplink into Glass workspace", l);
    const c = await n(r);
    return i && (await Promise.resolve(i(c))), c;
  } finally {
    a?.dispose();
  }
}
glt(), yZl(), AJ(), E(), jx(), Sn(), mAn();
async function biI(t, e, n) {
  const {
      fileDialogService: i,
      notificationService: r,
      pathService: s
    } = n,
    o = Iat(e),
    a = await Txb(o, {
      fileDialogService: i,
      pathService: s
    });
  if (a) {
    await t(a);
    try {
      const l = await s.userHome({
          preferLocal: !0
        }),
        c = tbe(a.fsPath, l.fsPath);
      r.info(`Chat exported to ${c}`);
    } catch {
      r.info("Chat exported");
    }
  }
}
async function Txb(t, e) {
  const {
      fileDialogService: n,
      pathService: i
    } = e,
    s = `cursor_chat_${yiI(Iat(t))}.json`,
    o = await i.userHome({
      preferLocal: !0
    }),
    a = st.joinPath(o, "Downloads"),
    l = st.joinPath(a, s);
  return n.showSaveDialog({
    saveLabel: "Export",
    title: "Export Chat",
    defaultUri: l,
    filters: [{
      name: "Cursor Chat",
      extensions: ["json"]
    }]
  });
}
function yiI(t) {
  return t.toLowerCase().replace(/[^a-z0-9]/g, "_").replace(/_+/g, "_").substring(0, 32).replace(/^_+|_+$/g, "") || "chat";
}
Bg(), AF(), qOn(), p0v(), Pie(), E(), vs(), og(), Lu(), wu(), Ja(), er(), bs(), OE(), x$(), E();
var Hsn = (t => (t.ASK_EVERY_TIME = "ask_every_time", t.USE_ALLOWLIST = "use_allowlist", t.SMART_AUTO = "smart_auto", t.RUN_EVERYTHING = "run_everything", t))(Hsn || {});
j_v(), Hl(), ME(), C2(), q1v(), Pie();
function SiI(t) {
  switch (t) {
    case Hsn.ASK_EVERY_TIME:
      return "Ask Every Time";
    case Hsn.USE_ALLOWLIST:
      return "Allowlist";
    case Hsn.SMART_AUTO:
      return "Auto";
    case Hsn.RUN_EVERYTHING:
      return "Run Everything";
    default:
      return t;
  }
}
function kiI(t, e) {
  if (t === Hsn.USE_ALLOWLIST) return uyl(e);
}
async function rXs(t, e, n) {
  const i = t.get(no),
    r = t.get(Pr),
    s = t.get(TX),
    o = t.get(hk),
    a = t.get(Uy),
    l = t.get(r0),
    c = t.get(yi),
    u = t.get(ia),
    d = n ?? i.getHandleIfLoaded(i.resolveComposerIdToSelected(i.selectedComposerId));
  if (!d) return;
  const h = i.getComposerCapability(d, lo.TOOL_FORMER);
  if (!h) return;
  const p = h.getPendingUserDecisionGroup()(),
    f = W1v(p);
  if (!f) return;
  if (f.clientSideTool !== St.RUN_TERMINAL_COMMAND_V2) {
    if (!H1v(f.clientSideTool)) return;
    const P = e === "skip" ? "skip" : e === "allowlist" ? "allowlist" : "run";
    B_v({
      composerDataHandle: d,
      composerDataService: i,
      toolCallHumanReviewService: s,
      reactiveStorageService: u
    }).onApprovalDecision(f.toolCallId, P), a.focus(d.composerId, !0);
    return;
  }
  const g = f,
    _ = h.getBubbleIdByToolCallId(g.toolCallId);
  if (!_) return;
  const b = s.getTerminalReviewModelForBubble(d, _);
  if (!b) return;
  const y = b.getHumanReviewData();
  if (y?.status !== fv.REQUESTED) return;
  const S = () => a.focus(d.composerId, !0);
  if (e === "skip") {
    b.setSelectedOption(EA.SKIP);
    return;
  }
  if (e === "run") {
    b.setSelectedOption(EA.RUN), S();
    return;
  }
  if ((y.candidatesForAllowlist ?? []).length === 0) return;
  const w = o.getComposerFullAutoRun(d.composerId),
    T = o.getComposerAutoRun(d.composerId),
    I = u.applicationUserPersistentStorage.composerState.useLegacyTerminalTool ?? !1,
    A = Lh(c, "sandboxSupported") === !0 && r.checkFeatureGate("composer_sandbox_settings_visible", {
      disableExposureLog: !0
    }) && !I && kR().sandboxingControls?.sandboxing !== "disabled";
  if (!w) {
    if (!T) {
      if (!r.checkFeatureGate("allowlist_in_ask_every_time_mode", {
        disableExposureLog: !1
      }) || (await eps({
        prettyDialogService: l
      })) === "cancelled") return;
      const M = Hsn.USE_ALLOWLIST,
        N = kiI(M, A),
        O = SiI(M),
        U = A ? "Enable Sandboxing" : `Enable ${O}`;
      if (N && (await l.openDialog({
        title: U,
        primaryButton: {
          id: "continue",
          label: "Continue"
        },
        cancelButton: {
          id: "cancel",
          label: "Cancel"
        },
        dialogIcon: yt.info,
        dialogIconColor: "var(--cursor-text-secondary)",
        message: N
      })) === "cancel" || !(b.getHumanReviewData()?.status === fv.REQUESTED)) return;
      o.setComposerAutoRun(!0), o.setComposerFullAutoRun(!1), o.setComposerSmartModeAutoRun(!1), A && gg(c, "sandboxAutoRunSettingEnabled", !0), b.setSelectedOption(EA.ALLOWLIST_COMMANDS), S();
      return;
    }
    b.setSelectedOption(EA.ALLOWLIST_COMMANDS), S();
  }
}
LC();
var lKi = "navigation",
  Exb = class extends ln {
    constructor() {
      super({
        id: KGt,
        title: {
          value: "Open Chat",
          original: "Open Chat"
        }
      });
    }
    async run(t, e, n) {
      if (t.get(cs).isGlass) {
        if (e !== void 0) return;
        await t.get(sr).executeCommand(mle);
        return;
      }
      const r = t.get(ep),
        s = t.get(Uy),
        o = t.get(no),
        a = t.get(hk),
        l = t.get(Slt),
        c = t.get(XS),
        u = t.get(RA),
        d = t.get(zle),
        h = t.get(uy),
        p = t.get(sr),
        f = t.get(Zr);
      if (c.bcIdForThisWindow()) {
        if (c.isFocused()) c.hideAndBlur();else {
          const j = h.getActiveInstance()?.hasFocus ?? !1;
          c.insertSelectionIntoBackgroundComposerFollowUp({
            origin: j ? "terminal" : "editor"
          }), c.showAndFocus();
        }
        return;
      }
      let _ = o.selectedComposerId;
      const b = U => o.getComposerDataIfLoaded(U) ?? o.allComposersData.allComposers.find(j => j.composerId === U),
        y = b(_);
      if (y && qV(y)) {
        const U = o.selectedComposerIds.filter(G => G !== _),
          j = new Set(U),
          $ = o.getLastFocusedComposerIds().filter(G => j.has(G)),
          H = U.filter(G => !$.includes(G)),
          W = [...$, ...H],
          z = W.find(G => {
            if (s.getComposerLocation(G) !== "pane") return !1;
            const Y = b(G);
            return Y ? !qV(Y) : !1;
          }),
          K = W.find(G => {
            const Y = b(G);
            return Y ? !qV(Y) : !1;
          });
        _ = z ?? K ?? _;
      }
      const S = o.getHandleIfLoaded(_) ?? (await o.getComposerHandleById(_));
      if (!S) {
        await p.executeCommand(Q2e);
        return;
      }
      const k = a.getComposerUnifiedMode(_),
        w = r.isComposerConversationEmpty(_),
        T = s.isFocused(_);
      e !== void 0 && e !== k && s.isFocused(o.selectedComposerId) && (n = {
        neverClose: !0
      });
      const A = o.getComposerData(S),
        P = !!A?.createdFromBackgroundAgent?.bcId && A.createdFromBackgroundAgent.shouldStreamMessages,
        M = u.data.backgroundComposerFollowUpInputBoxDelegate;
      if (P && M.isFocused()) {
        u.focusBackgroundComposerFollowUp();
        return;
      }
      if (P && s.isShowing(_)) {
        u.focusBackgroundComposerFollowUp();
        return;
      }
      if (s.isFocused(_) && n?.neverClose !== !0) {
        try {
          f.trackEvent("composer.close_chat_sidebar", {
            source: "keyboard_shortcut"
          });
        } catch {}
        s.getComposerLocation(_) === "editor" ? await d.hideChatEditorGroup() : s.hideAndBlur(_);
        return;
      } else if (s.isPrevBubbleFocused(_)) if (e && k !== e) o.updateComposerData(S, {
        unifiedMode: e
      });else {
        s.focus(_, !0), o.updateComposerDataSetStore(S, U => U("editingBubbleId", void 0)), l.checkoutToLatest(S);
        return;
      }
      const N = s.getDefaultLocation();
      if (e === "background" && k !== "background" && !w) {
        await r.createComposer({
          openInNewTab: !0,
          insertSelection: !0,
          view: N
        });
        return;
      }
      if (e === "debug" && !w) {
        const U = await r.createComposer({
          openInNewTab: !0,
          insertSelection: !0,
          view: N
        });
        if (U?.composerId) {
          const j = o.getHandleIfLoaded(U.composerId);
          j && a.setComposerUnifiedMode(j, "debug");
        }
        return;
      }
      if (e === "debug" && w) {
        await r.openComposer(_, {
          insertSelection: !0,
          view: N
        });
        const U = o.getHandleIfLoaded(_);
        U && a.setComposerUnifiedMode(U, "debug");
        return;
      }
      const O = !s.isShowing(_) && o.selectedComposerIds.includes(_) && (A?.context?.selections?.length ?? 0) + (A?.context?.terminalSelections?.length ?? 0) > 0;
      await r.openComposer(_, {
        insertSelection: !O,
        ...(T ? {
          unifiedMode: e
        } : {}),
        view: N
      });
    }
  };
Ae([la(KGt)], Exb.prototype, "run", null), us.registerCommand("deeplink.prompt.prefill", async (t, e) => {
  const n = t.get(ep),
    i = t.get(Uy),
    r = t.get(r0),
    s = t.get(Zr),
    o = t.get(Xb),
    a = t.get(hk),
    l = t.get(ES),
    u = t.get(cs).isGlass ? t.get(nTe) : void 0,
    d = crypto.randomUUID(),
    {
      internalUnifiedMode: h,
      unifiedModeLabel: p,
      isValidRequestedMode: f
    } = uiI(e.mode, a.getAllModes()),
    g = f ? diI(e.text ?? "", e.mode) : e.text ?? "",
    _ = g.trim().length > 0,
    b = g.length,
    y = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(g)).then(I => Array.from(new Uint8Array(I)).map(A => A.toString(16).padStart(2, "0")).join(""));
  s.trackEvent("deeplink.opened", {
    type: "prompt",
    correlationId: d,
    promptLength: b,
    promptHash: y
  });
  const S = [{
    message: h === "agent" ? "This will create a new chat with the following prompt:" : `This will create a new chat in ${p} mode with the following prompt:`
  }, {
    message: g,
    className: Vci
  }];
  if (_ && S.push({
    message: "Review this external prompt carefully before proceeding",
    type: "callout",
    icon: yt.warningTwo,
    iconColor: "var(--vscode-editorWarning-foreground)"
  }), (await r.openDialog({
    title: h === "agent" ? "Create chat with prompt" : `Create ${p} chat with prompt`,
    message: S,
    width: "min(520px, calc(100vw - 64px))",
    dialogClass: "pretty-dialog-modal--no-top-margin",
    dialogParentClass: "pretty-dialog-parent--center",
    primaryButton: {
      id: "create",
      label: "Create Chat"
    },
    cancelButton: {
      id: "cancel",
      label: "Cancel"
    }
  })) !== "create") {
    s.trackEvent("deeplink.declined", {
      type: "prompt",
      correlationId: d,
      promptHash: y
    });
    return;
  }
  if (s.trackEvent("deeplink.accepted", {
    type: "prompt",
    correlationId: d,
    promptHash: y
  }), u) {
    hiI(u, g, h);
    return;
  }
  const w = await n.createComposer({
    unifiedMode: h,
    partialState: {
      unifiedMode: h,
      text: g,
      richText: g,
      analyticsMetadata: {
        source: "deeplink",
        correlationId: d,
        promptHash: y
      }
    },
    openInNewTab: !0
  });
  if (!w) {
    l.error("[composer] Failed to create composer for deeplink prefill");
    return;
  }
  const T = w.composerId;
  o.fireShouldForceText({
    composerId: T
  }), await i.showAndFocus(T);
}), us.registerCommand("workbench.action.chat.open", async (t, e) => {
  const n = t.get(ep),
    i = t.get(Uy),
    r = t.get(Xb),
    s = t.get(ES),
    o = typeof e == "string" ? e : e?.query,
    a = await n.createComposer({
      partialState: o ? {
        text: o,
        richText: o
      } : void 0,
      openInNewTab: !0
    });
  if (!a) {
    s.error("[composer] Failed to create composer for workbench.action.chat.open");
    return;
  }
  const l = a.composerId;
  o && r.fireShouldForceText({
    composerId: l
  }), await i.showAndFocus(l);
}), Ht(Exb);
var Ixb = class extends ln {
  constructor() {
    super({
      id: S8a,
      title: {
        value: "Developer: Test Chat Open with Prompt",
        original: "Developer: Test Chat Open with Prompt"
      },
      category: Zi.Developer,
      f1: !0,
      precondition: ft.or(ch, Sm)
    });
  }
  async run(t) {
    const e = t.get(sr),
      i = await t.get(Pl).input({
        prompt: "Enter a test prompt to send to chat.open",
        placeHolder: 'e.g., "Help me refactor this code"',
        value: "This is a test prompt from workbench.action.chat.open"
      });
    i && (await e.executeCommand(uQp, {
      query: i
    }));
  }
};
Ae([la(S8a)], Ixb.prototype, "run", null), Ht(Ixb);