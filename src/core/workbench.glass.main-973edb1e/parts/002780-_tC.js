function _tC(t) {
  const {
    fileService: e,
    storeRoots: n,
    timeoutMs: i
  } = t;
  return r => {
    const s = DYw(r);
    if (s === void 0) return;
    const o = n[s.scope];
    if (o !== void 0) return Xd(GKw(e, st.joinPath(o, ...s.storePath.split("/")), s.storePath), i).then(a => a ?? u$v);
  };
}
var u$v,
  btC = L({
    "agent-store-children-reader.js"() {
      "use strict";

      E(), Xn(), Sn(), g5n(), mNs(), u$v = {
        kind: "failed",
        message: "Timed out loading context files"
      };
    }
  });
import { useCallback as M5n, useOptimistic as ytC, useRef as StC, useState as ktC, useTransition as wtC } from "./react-runtime/react/esm-index-production.js";
function d$v(t) {
  return `${p$v}:${t}`;
}
function Klc(t, e, n) {
  const i = t.get(d$v(e), qo.PROFILE);
  if (i === void 0 || i === "") return new Set(n);
  try {
    const r = JSON.parse(i);
    return new Set(Array.isArray(r) ? r.filter(s => typeof s == "string") : []);
  } catch {
    return new Set(n);
  }
}
function h$v(t, e, n) {
  t.store(d$v(e), JSON.stringify([...n].sort()), qo.PROFILE, qg.USER);
}
function CtC(t, e, n) {
  const i = new Set(t.paths),
    r = new Map(t.children);
  for (const s of e) {
    i.add(s);
    const o = n.get(s);
    o !== void 0 && r.set(s, o);
  }
  return {
    selectionKey: t.selectionKey,
    paths: i,
    children: r
  };
}
function TtC(t, e, n = [], i) {
  const [r, s] = ktC(() => ({
      selectionKey: e,
      paths: Klc(t, e, n),
      children: new Map()
    })),
    [o, a] = ytC(m$v, (_, b) => {
      const y = new Set(_);
      for (const S of b.add ?? []) y.add(S);
      return b.remove !== void 0 && y.delete(b.remove), y;
    });
  r.selectionKey !== e && s({
    selectionKey: e,
    paths: Klc(t, e, n),
    children: new Map()
  });
  const [, l] = wtC(),
    c = StC(void 0),
    u = M5n(() => {
      const _ = c.current;
      if (_ !== void 0 && _.selectionKey === e) return _;
      const b = {
        selectionKey: e,
        paths: new Set(Klc(t, e, n)),
        reads: new Map()
      };
      return c.current = b, b;
    }, [n, e, t]),
    d = M5n((_, b) => {
      const y = [];
      for (const S of b) {
        if (_.reads.has(S)) continue;
        const k = i?.(S);
        k !== void 0 && (_.reads.set(S, k), y.push(S));
      }
      return y;
    }, [i]),
    h = M5n(_ => {
      const b = u();
      b.reads.delete(_);
      const y = d(b, [_]),
        S = b.reads.get(_);
      l(() => {
        a({
          add: y
        }), s(k => {
          const w = new Map(k.children);
          return S === void 0 ? w.delete(_) : w.set(_, S), {
            selectionKey: k.selectionKey,
            paths: k.paths,
            children: w
          };
        });
      });
    }, [a, u, d]),
    p = M5n((_, b) => {
      for (const S of b) _.paths.add(S);
      const y = d(_, b);
      l(() => {
        a({
          add: y
        }), s(S => S.selectionKey === _.selectionKey ? CtC(S, b, _.reads) : S);
      });
    }, [a, d]),
    f = M5n(_ => {
      const b = u();
      if (!b.paths.has(_)) {
        p(b, [_]), h$v(t, e, b.paths);
        return;
      }
      b.paths.delete(_), b.reads.delete(_), l(() => a({
        remove: _
      })), h$v(t, e, b.paths), s(y => {
        const S = new Set(y.paths);
        S.delete(_);
        const k = new Map(y.children);
        return k.delete(_), {
          selectionKey: y.selectionKey,
          paths: S,
          children: k
        };
      });
    }, [a, u, p, e, t]),
    g = M5n(_ => {
      const b = u();
      _.every(y => b.paths.has(y)) || p(b, _);
    }, [u, p]);
  return {
    expandedPaths: r.paths,
    toggleExpandedPath: f,
    expandPaths: g,
    childrenByTreePath: r.children,
    pendingExpansionPaths: o,
    retryExpansion: h
  };
}
var p$v,
  m$v,
  EtC = L({
    "use-expanded-agent-store-paths.react.js"() {
      "use strict";

      E(), fu(), p$v = "cursor.glass.agentStore.expandedPaths.v1", m$v = new Set();
    }
  });
import { c as $en } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Ylc, useRef as Xlc, useState as f$v } from "./react-runtime/react/esm-index-production.js";
function ItC(t) {
  return {
    status: "settled",
    paths: void 0,
    failure: `Agent store scopes did not resolve within ${t}ms`
  };
}
function Qlc() {
  const t = $en(5),
    {
      workspace: e
    } = ox(),
    n = Qe(iu),
    i = Qe(a_),
    r = Qe(J_);
  let s;
  return t[0] !== n || t[1] !== i || t[2] !== e || t[3] !== r ? (s = {
    storeWorkspace: e,
    commandService: n,
    fileService: i,
    workspaceContextService: r
  }, t[0] = n, t[1] = i, t[2] = e, t[3] = r, t[4] = s) : s = t[4], s;
}
function g$v() {
  const t = $en(3),
    e = Qlc(),
    n = ji(e.storeWorkspace, Zr);
  let i;
  return t[0] !== n || t[1] !== e ? (i = {
    ...e,
    analyticsService: n
  }, t[0] = n, t[1] = e, t[2] = i) : i = t[2], i;
}
function v$v(t) {
  const e = $en(23),
    {
      agentId: n,
      enabled: i,
      isDraftAgent: r,
      listingDepth: s,
      isProjectStore: o,
      pollIntervalMs: a,
      scope: l
    } = t,
    {
      commandService: c,
      fileService: u,
      storeWorkspace: d,
      workspaceContextService: h
    } = Qlc(),
    p = ji(d, Mh);
  let f;
  e[0] !== l ? (f = [l], e[0] = l, e[1] = f) : f = e[1];
  const g = f;
  let _;
  e[2] !== n || e[3] !== c || e[4] !== i || e[5] !== o || e[6] !== p || e[7] !== a || e[8] !== g ? (_ = {
    agentId: n,
    commandService: c,
    enabled: i,
    isProjectStore: o,
    metricsService: p,
    pollIntervalMs: a,
    scopes: g
  }, e[2] = n, e[3] = c, e[4] = i, e[5] = o, e[6] = p, e[7] = a, e[8] = g, e[9] = _) : _ = e[9];
  const b = _$v(_);
  let y;
  e[10] !== r || e[11] !== b || e[12] !== l || e[13] !== h ? (y = {
    isDraftAgent: r,
    probe: b,
    scope: l,
    workspaceContextService: h
  }, e[10] = r, e[11] = b, e[12] = l, e[13] = h, e[14] = y) : y = e[14];
  const S = zNs(y);
  let k;
  return e[15] !== c || e[16] !== i || e[17] !== u || e[18] !== s || e[19] !== a || e[20] !== S || e[21] !== l ? (k = {
    commandService: c,
    enabled: i,
    fileService: u,
    listingDepth: s,
    pollIntervalMs: a,
    root: S,
    scope: l
  }, e[15] = c, e[16] = i, e[17] = u, e[18] = s, e[19] = a, e[20] = S, e[21] = l, e[22] = k) : k = e[22], VNs(k);
}
function Zlc(t) {
  const e = $en(50),
    {
      agentId: n,
      enabled: i,
      isDraftAgent: r,
      isProjectStore: s,
      pollIntervalMs: o
    } = t,
    {
      commandService: a,
      fileService: l,
      storeWorkspace: c,
      workspaceContextService: u
    } = Qlc(),
    d = ji(c, Vu),
    h = ji(c, Mh);
  let p;
  e[0] !== n || e[1] !== a || e[2] !== i || e[3] !== s || e[4] !== h || e[5] !== o ? (p = {
    agentId: n,
    commandService: a,
    enabled: i,
    isProjectStore: s,
    metricsService: h,
    pollIntervalMs: o,
    scopes: bac
  }, e[0] = n, e[1] = a, e[2] = i, e[3] = s, e[4] = h, e[5] = o, e[6] = p) : p = e[6];
  const f = _$v(p);
  let g;
  e[7] !== r || e[8] !== f || e[9] !== u ? (g = {
    isDraftAgent: r,
    probe: f,
    scope: "agent",
    workspaceContextService: u
  }, e[7] = r, e[8] = f, e[9] = u, e[10] = g) : g = e[10];
  const _ = zNs(g);
  let b;
  e[11] !== r || e[12] !== f || e[13] !== u ? (b = {
    isDraftAgent: r,
    probe: f,
    scope: "user",
    workspaceContextService: u
  }, e[11] = r, e[12] = f, e[13] = u, e[14] = b) : b = e[14];
  const y = zNs(b);
  let S;
  e[15] !== r || e[16] !== f || e[17] !== u ? (S = {
    isDraftAgent: r,
    probe: f,
    scope: "team",
    workspaceContextService: u
  }, e[15] = r, e[16] = f, e[17] = u, e[18] = S) : S = e[18];
  const k = zNs(S);
  let w;
  e[19] !== _.storeRootUri || e[20] !== l || e[21] !== k.storeRootUri || e[22] !== y.storeRootUri ? (w = _tC({
    fileService: l,
    storeRoots: {
      agent: _.storeRootUri,
      user: y.storeRootUri,
      team: k.storeRootUri
    },
    timeoutMs: SBi
  }), e[19] = _.storeRootUri, e[20] = l, e[21] = k.storeRootUri, e[22] = y.storeRootUri, e[23] = w) : w = e[23];
  const I = TtC(d, n, y$v, w),
    {
      expandedPaths: A
    } = I;
  let P;
  e[24] !== _ || e[25] !== a || e[26] !== i || e[27] !== A || e[28] !== l || e[29] !== o ? (P = {
    commandService: a,
    enabled: i,
    expandedPaths: A,
    fileService: l,
    listingDepth: "levels",
    pollIntervalMs: o,
    root: _,
    scope: "agent"
  }, e[24] = _, e[25] = a, e[26] = i, e[27] = A, e[28] = l, e[29] = o, e[30] = P) : P = e[30];
  const M = VNs(P);
  let N;
  e[31] !== a || e[32] !== i || e[33] !== A || e[34] !== l || e[35] !== o || e[36] !== y ? (N = {
    commandService: a,
    enabled: i,
    expandedPaths: A,
    fileService: l,
    listingDepth: "levels",
    pollIntervalMs: o,
    root: y,
    scope: "user"
  }, e[31] = a, e[32] = i, e[33] = A, e[34] = l, e[35] = o, e[36] = y, e[37] = N) : N = e[37];
  const O = VNs(N);
  let U;
  e[38] !== a || e[39] !== i || e[40] !== A || e[41] !== l || e[42] !== o || e[43] !== k ? (U = {
    commandService: a,
    enabled: i,
    expandedPaths: A,
    fileService: l,
    listingDepth: "levels",
    pollIntervalMs: o,
    root: k,
    scope: "team"
  }, e[38] = a, e[39] = i, e[40] = A, e[41] = l, e[42] = o, e[43] = k, e[44] = U) : U = e[44];
  const j = VNs(U);
  let $;
  return e[45] !== M || e[46] !== I || e[47] !== j || e[48] !== O ? ($ = {
    agentStore: M,
    userStore: O,
    teamStore: j,
    expansion: I
  }, e[45] = M, e[46] = I, e[47] = j, e[48] = O, e[49] = $) : $ = e[49], $;
}
function zNs(t) {
  const e = $en(10),
    {
      isDraftAgent: n,
      probe: i,
      scope: r,
      workspaceContextService: s
    } = t;
  let o;
  e[0] !== n || e[1] !== i || e[2] !== r ? (o = P7v({
    probe: i,
    scope: r,
    isDraftAgent: n
  }), e[0] = n, e[1] = i, e[2] = r, e[3] = o) : o = e[3];
  const a = o,
    l = a.status === "ready" ? a.descriptor.path : void 0;
  let c;
  e[4] !== l || e[5] !== s ? (c = l === void 0 ? void 0 : s.resolveRelativePath(l), e[4] = l, e[5] = s, e[6] = c) : c = e[6];
  const u = c;
  let d;
  return e[7] !== a || e[8] !== u ? (d = {
    resolution: a,
    storeRootUri: u
  }, e[7] = a, e[8] = u, e[9] = d) : d = e[9], d;
}
function VNs(t) {
  const e = $en(28),
    {
      commandService: n,
      enabled: i,
      expandedPaths: r,
      fileService: s,
      listingDepth: o,
      pollIntervalMs: a,
      root: l,
      scope: c
    } = t,
    {
      resolution: u,
      storeRootUri: d
    } = l;
  let h;
  e[0] !== r || e[1] !== c ? (h = r === void 0 ? void 0 : NYw(r, c), e[0] = r, e[1] = c, e[2] = h) : h = e[2];
  const p = h,
    f = u.status === "ready" ? u.descriptor : void 0,
    g = f?.rootLinkPolicy ?? "reject",
    _ = f === void 0 ? void 0 : f.syncState ?? "synced",
    b = i && d !== void 0;
  let y;
  e[3] !== s || e[4] !== b || e[5] !== o || e[6] !== a || e[7] !== g || e[8] !== p || e[9] !== d ? (y = {
    depth: o,
    enabled: b,
    expandedPaths: p,
    fileService: s,
    pollIntervalMs: a,
    rootLinkPolicy: g,
    storeRootUri: d
  }, e[3] = s, e[4] = b, e[5] = o, e[6] = a, e[7] = g, e[8] = p, e[9] = d, e[10] = y) : y = e[10];
  const {
    listingState: S,
    poll: k,
    refresh: w
  } = k7v(y);
  let T;
  e[11] !== _ ? (T = {
    reported: _,
    pending: !1
  }, e[11] = _, e[12] = T) : T = e[12];
  const [I, A] = f$v(T);
  if (I.reported !== _) {
    const U = (I.reported === "opening" || I.reported === "sync-failed") && _ === "synced";
    A({
      reported: _,
      pending: I.pending || U
    });
  }
  let P, M;
  e[13] !== k || e[14] !== w || e[15] !== I.pending ? (P = () => {
    if (!I.pending) return;
    let U = !1;
    return k().then(j => {
      U || (j === "failed" && w(), A(xtC));
    }), () => {
      U = !0;
    };
  }, M = [k, w, I.pending], e[13] = k, e[14] = w, e[15] = I.pending, e[16] = P, e[17] = M) : (P = e[16], M = e[17]), Ylc(P, M);
  const N = I.pending && _ === "synced" ? "opening" : _;
  let O;
  return e[18] !== n || e[19] !== s || e[20] !== b || e[21] !== S || e[22] !== k || e[23] !== u || e[24] !== g || e[25] !== d || e[26] !== N ? (O = {
    resolution: u,
    listingState: S,
    listingActive: b,
    rootLinkPolicy: g,
    storeCommandService: n,
    storeFileService: s,
    storeRootUri: d,
    syncState: N,
    relist: k
  }, e[18] = n, e[19] = s, e[20] = b, e[21] = S, e[22] = k, e[23] = u, e[24] = g, e[25] = d, e[26] = N, e[27] = O) : O = e[27], O;
}
function xtC(t) {
  return t.pending ? {
    ...t,
    pending: !1
  } : t;
}
function _$v(t) {
  const e = $en(21),
    {
      agentId: n,
      commandService: i,
      enabled: r,
      isProjectStore: s,
      metricsService: o,
      pollIntervalMs: a,
      scopes: l
    } = t,
    c = a === void 0 ? b$v : a;
  let u;
  e[0] !== n ? (u = () => ({
    agentId: n,
    probe: Jlc,
    retryMs: void 0
  }), e[0] = n, e[1] = u) : u = e[1];
  const [d, h] = f$v(u),
    p = Xlc(0),
    f = Xlc(void 0),
    g = Nic(),
    _ = jo(g),
    b = jo(c);
  let y;
  e[2] !== n || e[3] !== i || e[4] !== r || e[5] !== _ || e[6] !== s || e[7] !== o || e[8] !== b || e[9] !== l ? (y = O => {
    if (!r || O?.force !== !0 && f.current !== void 0) return;
    const U = p.current = p.current + 1;
    f.current = U;
    const j = _.current;
    Aul(i, {
      agentId: n,
      mount: "peer",
      isProjectStore: s === !0,
      awaitInitialRound: !1
    }).then($ => (o.increment({
      stat: D7v,
      tags: {
        outcome: $.kind
      }
    }), $.kind === "timed-out" ? ItC($.afterMs) : {
      status: "settled",
      paths: $.kind === "settled" ? xYw($.paths, j) : void 0,
      failure: $.kind === "failed" ? Gg($.error) : void 0
    })).then($ => {
      f.current === U && (f.current = void 0), U === p.current && h(H => {
        const W = H.agentId === n,
          z = W && JSON.stringify(H.probe) === JSON.stringify($),
          K = PYw({
            transitional: RYw($, l),
            previousRetryMs: W ? H.retryMs : void 0,
            pollIntervalMs: b.current
          });
        return z && H.retryMs === K ? H : {
          agentId: n,
          probe: z ? H.probe : $,
          retryMs: K
        };
      });
    });
  }, e[2] = n, e[3] = i, e[4] = r, e[5] = _, e[6] = s, e[7] = o, e[8] = b, e[9] = l, e[10] = y) : y = e[10];
  const S = y,
    k = Xlc(g);
  let w, T;
  e[11] !== g || e[12] !== S ? (w = () => {
    const O = g && !k.current;
    k.current = g, O && S({
      force: !0
    });
  }, T = [g, S], e[11] = g, e[12] = S, e[13] = w, e[14] = T) : (w = e[13], T = e[14]), Ylc(w, T);
  let I, A;
  e[15] !== r || e[16] !== S ? (I = () => {
    if (p.current = p.current + 1, !!r) return S({
      force: !0
    }), () => {
      p.current = p.current + 1;
    };
  }, A = [r, S], e[15] = r, e[16] = S, e[17] = I, e[18] = A) : (I = e[17], A = e[18]), Ylc(I, A);
  const P = d.agentId === n ? d : void 0;
  let M;
  return e[19] !== S ? (M = () => S(), e[19] = S, e[20] = M) : M = e[20], RDe(M, r ? Math.min(P?.retryMs ?? c, c) : null), P?.probe ?? Jlc;
}
var b$v,
  y$v,
  Jlc,
  KNs = L({
    "use-project-agent-store-scope.react.js"() {
      "use strict";

      E(), Rt(), nT(), vv(), Sd(), Bbe(), Ss(), rp(), Lic(), PDe(), Yn(), r6(), Dp(), btC(), mNs(), fu(), gac(), EtC(), b$v = 4e3, y$v = [pNs("agent"), pNs("user")], Jlc = {
        status: "probing"
      };
    }
  }),
  ecc = {};
fa(ecc, {
  ProjectNotesReader: () => MtC,
  ProjectTabContent: () => FtC
});
import { c as D5n } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as S$v, useRef as k$v, useState as AtC } from "./react-runtime/react/esm-index-production.js";
import { jsx as Cce } from "./react-runtime/react/esm-jsx-runtime-production.js";
async function RtC(t, e, n) {
  const i = await t.readFile(e.resource, {
    limits: tcc
  }, n).then(r => ({
    kind: "ready",
    text: r.value.toString()
  }), r => ({
    kind: "error",
    message: Gg(r)
  }));
  return {
    ...e,
    content: i
  };
}
function PtC(t) {
  const e = D5n(18),
    {
      enabled: n,
      entry: i,
      fileService: r
    } = t,
    [s, o] = AtC();
  let a;
  e[0] !== i?.resource ? (a = i?.resource.toString(), e[0] = i?.resource, e[1] = a) : a = e[1];
  const l = a,
    c = i?.signature,
    u = k$v(void 0);
  let d;
  e[2] !== n || e[3] !== i || e[4] !== l || e[5] !== c || e[6] !== r ? (d = () => {
    if (!n || i === void 0) {
      u.current = void 0;
      return;
    }
    const g = `${l}:${c}`;
    if (u.current === g) return;
    u.current = g;
    const _ = new Al();
    let b = !1;
    return RtC(r, i, _.token).then(y => {
      !b && u.current === g && o(S => FKw(S, y));
    }), () => {
      b = !0, _.dispose(!0);
    };
  }, e[2] = n, e[3] = i, e[4] = l, e[5] = c, e[6] = r, e[7] = d) : d = e[7];
  let h;
  e[8] !== n || e[9] !== l || e[10] !== c || e[11] !== r ? (h = [n, l, c, r], e[8] = n, e[9] = l, e[10] = c, e[11] = r, e[12] = h) : h = e[12], S$v(d, h);
  let p;
  e[13] !== l || e[14] !== s ? (p = s?.resource.toString() === l ? s : void 0, e[13] = l, e[14] = s, e[15] = p) : p = e[15];
  let f;
  return e[16] !== p ? (f = {
    visibleFile: p
  }, e[16] = p, e[17] = f) : f = e[17], f;
}
function MtC(t) {
  const e = D5n(29),
    {
      enabled: n,
      readKey: i
    } = t,
    r = Qe(B2t),
    {
      storeWorkspace: s
    } = g$v(),
    o = ji(s, Mh),
    a = c$v();
  let l;
  e[0] !== n || e[1] !== i || e[2] !== a ? (l = {
    ...i,
    scope: "agent",
    enabled: n,
    listingDepth: "root",
    pollIntervalMs: a
  }, e[0] = n, e[1] = i, e[2] = a, e[3] = l) : l = e[3];
  const c = v$v(l);
  let u;
  e[4] !== n || e[5] !== o || e[6] !== i.agentId || e[7] !== i.isProjectStore || e[8] !== c ? (u = {
    agentId: i.agentId,
    store: c,
    enabled: n,
    isProjectStore: i.isProjectStore,
    metricsService: o
  }, e[4] = n, e[5] = o, e[6] = i.agentId, e[7] = i.isProjectStore, e[8] = c, e[9] = u) : u = e[9], htC(u);
  let d;
  e[10] !== n || e[11] !== o || e[12] !== c.relist || e[13] !== c.storeFileService || e[14] !== c.storeRootUri ? (d = {
    enabled: n,
    fileService: c.storeFileService,
    metricsService: o,
    relist: c.relist,
    storeRootUri: c.storeRootUri
  }, e[10] = n, e[11] = o, e[12] = c.relist, e[13] = c.storeFileService, e[14] = c.storeRootUri, e[15] = d) : d = e[15], VeC(d);
  let h;
  e[16] !== c.listingState || e[17] !== c.syncState ? (h = WNs(c.listingState, c.syncState), e[16] = c.listingState, e[17] = c.syncState, e[18] = h) : h = e[18];
  const p = h,
    f = p.kind === "found" ? p.entry : void 0;
  let g;
  e[19] !== n || e[20] !== c.storeFileService || e[21] !== f ? (g = {
    enabled: n,
    entry: f,
    fileService: c.storeFileService
  }, e[19] = n, e[20] = c.storeFileService, e[21] = f, e[22] = g) : g = e[22];
  const _ = PtC(g);
  let b, y;
  return e[23] !== r || e[24] !== i || e[25] !== c || e[26] !== _.visibleFile ? (b = () => {
    r.publish(i, {
      store: c,
      visibleFile: _.visibleFile
    });
  }, y = [r, i, c, _.visibleFile], e[23] = r, e[24] = i, e[25] = c, e[26] = _.visibleFile, e[27] = b, e[28] = y) : (b = e[27], y = e[28]), S$v(b, y), null;
}
function DtC(t) {
  const e = D5n(5);
  let n;
  e[0] !== t.header.subagentParentId ? (n = t.header.subagentParentId?.trim(), e[0] = t.header.subagentParentId, e[1] = n) : n = e[1];
  const i = n;
  let r;
  return e[2] !== t.header || e[3] !== i ? (r = jf(t.header) || i === "" ? void 0 : i, e[2] = t.header, e[3] = i, e[4] = r) : r = e[4], LKw(r);
}
async function NtC(t, e, n) {
  let i;
  try {
    i = await t.readFile(e, {
      limits: tcc
    });
  } catch (o) {
    if (aM(o) === Ude.FILE_TOO_LARGE) return "too-large";
    throw o;
  }
  const r = i.value.toString(),
    s = n(r);
  if (s === r) return "unchanged";
  try {
    return await t.writeFile(e, Ar.fromString(s), {
      mtime: i.mtime,
      etag: i.etag
    }), "written";
  } catch (o) {
    if (aM(o) === Ude.FILE_MODIFIED_SINCE) return "conflict";
    throw o;
  }
}
function LtC(t) {
  const e = D5n(20),
    {
      file: n,
      fileService: i
    } = t,
    {
      picks: r,
      setPick: s
    } = meC();
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = Promise.resolve(), e[0] = o) : o = e[0];
  const a = k$v(o),
    l = n?.resource,
    c = n?.content.text;
  let u;
  e[1] !== l ? (u = l?.toString(), e[1] = l, e[2] = u) : u = e[2];
  const {
    text: d,
    showUntilRead: h
  } = ueC(u, c);
  let p;
  e: {
    if (l === void 0 || c === void 0) {
      p = void 0;
      break e;
    }
    let _;
    e[3] !== i || e[4] !== l || e[5] !== h ? (_ = async (T, I) => {
      const A = () => NtC(i, l, T),
        P = a.current.then(async () => {
          const M = await A();
          return M === "conflict" && I.retryOnConflict ? A() : M;
        });
      return a.current = P.catch(OtC), I.optimistic ? h(T, I.retryOnConflict, P) : P;
    }, e[3] = i, e[4] = l, e[5] = h, e[6] = _) : _ = e[6];
    const b = _;
    let y, S, k;
    e[7] !== b ? (y = T => b(I => YSk(I, T), {
      retryOnConflict: !0,
      optimistic: !0
    }), S = T => b(I => ZSk(I, T), {
      retryOnConflict: T.taskId !== void 0,
      optimistic: !0
    }), k = T => b(I => ekk(I, T), {
      retryOnConflict: !0,
      optimistic: !0
    }), e[7] = b, e[8] = y, e[9] = S, e[10] = k) : (y = e[8], S = e[9], k = e[10]);
    let w;
    e[11] !== r || e[12] !== s || e[13] !== y || e[14] !== S || e[15] !== k ? (w = {
      picks: r,
      setPick: s,
      setStatusAppearance: y,
      moveTask: S,
      reorderStatus: k
    }, e[11] = r, e[12] = s, e[13] = y, e[14] = S, e[15] = k, e[16] = w) : w = e[16], p = w;
  }
  const f = p;
  let g;
  return e[17] !== f || e[18] !== d ? (g = {
    editor: f,
    text: d
  }, e[17] = f, e[18] = d, e[19] = g) : g = e[19], g;
}
function OtC() {}
function FtC(t) {
  const e = D5n(41),
    {
      isActive: n,
      ...i
    } = t,
    {
      resolvedAgentReference: r,
      workspace: s
    } = _f(),
    {
      notesDocument: o
    } = Z3s();
  yb(BIn, n);
  const a = K3s(i.section),
    l = DtC(r),
    c = l?.header;
  let u;
  e[0] !== r.header || e[1] !== c ? (u = mls({
    header: r.header,
    parentHeader: c
  }), e[0] = r.header, e[1] = c, e[2] = u) : u = e[2];
  const d = u,
    h = c$v(),
    p = ji(s, Mh),
    f = r.header.source === "draft";
  let g;
  e[3] !== d || e[4] !== r.header.id || e[5] !== f ? (g = {
    agentId: r.header.id,
    isDraftAgent: f,
    isProjectStore: d
  }, e[3] = d, e[4] = r.header.id, e[5] = f, e[6] = g) : g = e[6];
  const _ = g;
  let b;
  e[7] !== n ? (b = {
    enabled: n
  }, e[7] = n, e[8] = b) : b = e[8];
  const y = GNs(_, b);
  let S;
  e[9] !== _ ? (S = {
    ..._,
    scope: "agent",
    enabled: !1,
    listingDepth: "root"
  }, e[9] = _, e[10] = S) : S = e[10];
  const k = v$v(S),
    w = y.read?.store ?? k,
    T = r.header.source === "draft";
  let I;
  e[11] !== n || e[12] !== d || e[13] !== r.header.id || e[14] !== h || e[15] !== T ? (I = {
    agentId: r.header.id,
    isDraftAgent: T,
    enabled: n,
    pollIntervalMs: h,
    isProjectStore: d
  }, e[11] = n, e[12] = d, e[13] = r.header.id, e[14] = h, e[15] = T, e[16] = I) : I = e[16];
  const {
      agentStore: A,
      expansion: P,
      teamStore: M,
      userStore: N
    } = Zlc(I),
    {
      listingState: O,
      resolution: U,
      storeFileService: j,
      syncState: $
    } = w,
    H = WNs(O, $),
    W = DeC({
      resolution: U,
      tasksFile: H,
      visibleFile: y.read?.visibleFile
    });
  etC({
    agentId: r.header.id,
    bodyState: W,
    enabled: n && a === "notes",
    listingState: O,
    metricsService: p,
    resolution: U,
    syncState: $
  });
  const z = nNs(a === "notes" && W.kind === "loading", C$v),
    {
      editor: K,
      text: G
    } = LtC({
      file: W.kind === "ready" ? W.file : void 0,
      fileService: j
    });
  if (y.error !== void 0) throw y.error;
  let Y;
  e[17] !== G || e[18] !== o ? (Y = o && G !== void 0 ? Yot(G) : void 0, e[17] = G, e[18] = o, e[19] = Y) : Y = e[19];
  const Q = Y;
  if (a === "context") {
    const re = o ? "column" : "page";
    let se;
    return e[20] !== A || e[21] !== P || e[22] !== r.header.id || e[23] !== re || e[24] !== M || e[25] !== N ? (se = Cce(U7v, {
      agentStore: A,
      agentId: r.header.id,
      expansion: P,
      teamStore: M,
      userStore: N,
      width: re
    }), e[20] = A, e[21] = P, e[22] = r.header.id, e[23] = re, e[24] = M, e[25] = N, e[26] = se) : se = e[26], se;
  }
  if (W.kind === "ready" && Q?.format === "document") {
    let re;
    e[27] !== Q || e[28] !== n || e[29] !== r ? (re = Cce(GJw, {
      document: Q,
      isActive: n,
      projectAgentReference: r
    }), e[27] = Q, e[28] = n, e[29] = r, e[30] = re) : re = e[30];
    let se;
    e[31] !== n || e[32] !== r.header.id || e[33] !== re ? (se = Cce(reC, {
      agentId: r.header.id,
      isActive: n,
      children: re
    }), e[31] = n, e[32] = r.header.id, e[33] = re, e[34] = se) : se = e[34];
    let oe;
    return e[35] !== K || e[36] !== se ? (oe = Cce(wac, {
      value: K,
      children: se
    }), e[35] = K, e[36] = se, e[37] = oe) : oe = e[37], Cce(yXw, {
      projectAgentReference: r,
      sourceDocumentUri: W.file.resource,
      children: oe
    });
  }
  const X = function () {
      switch (W.kind) {
        case "absent":
          return Cce(Fac, {});
        case "loading":
          return z ? Cce(IXw, {}) : null;
        case "unavailable":
          return Cce(xXw, {
            message: W.message
          });
        case "ready":
          {
            const {
              remainder: se,
              tldr: oe
            } = mKw(W.file.content.text);
            return oe === void 0 && !se ? Cce(Fac, {}) : Cce(CeC, {
              tasks: Cce(weC, {
                tldr: oe === void 0 ? void 0 : Cce(w$v, {
                  markdown: oe,
                  projectParent: l,
                  sourceDocumentUri: W.file.resource
                }),
                children: se ? Cce(w$v, {
                  markdown: se,
                  projectParent: l,
                  sourceDocumentUri: W.file.resource
                }) : null
              })
            });
          }
        default:
          return W;
      }
    },
    ee = $Vw,
    te = X();
  let ie;
  return e[38] !== ee || e[39] !== te ? (ie = Cce(ee, {
    children: te
  }), e[38] = ee, e[39] = te, e[40] = ie) : ie = e[40], ie;
}
function w$v(t) {
  const e = D5n(12),
    {
      markdown: n,
      projectParent: i,
      sourceDocumentUri: r
    } = t,
    {
      resolvedAgentReference: s
    } = _f(),
    o = Qe(_n);
  let a;
  e[0] !== i || e[1] !== s ? (a = jf(s.header) ? s : i, e[0] = i, e[1] = s, e[2] = a) : a = e[2];
  const l = a,
    c = l?.header.id ?? s.header.id;
  let u;
  e[3] !== o || e[4] !== n || e[5] !== l || e[6] !== r || e[7] !== c ? (u = Cce(OBv, {
    agentReference: l,
    hostAgentId: c,
    instantiationService: o,
    markdown: n,
    normalized: !1,
    size: "md",
    sourceDocumentUri: r
  }), e[3] = o, e[4] = n, e[5] = l, e[6] = r, e[7] = c, e[8] = u) : u = e[8];
  let d;
  return e[9] !== r || e[10] !== u ? (d = Cce(AeC, {
    notesLinkRestyleEnabled: !0,
    sourceDocumentUri: r,
    children: u
  }), e[9] = r, e[10] = u, e[11] = d) : d = e[11], d;
}
var C$v,
  tcc,
  T$v = L({
    "project-tab-content.react.js"() {
      "use strict";

      E(), zo(), fo(), za(), nT(), kt(), vv(), gBi(), FBv(), rp(), vBi(), pu(), OKw(), ZB(), Yn(), Fb(), g5n(), Sac(), Xg(), Cac(), EBi(), qJw(), seC(), deC(), feC(), PeC(), NBi(), P5n(), o8v(), p5n(), Xoc(), J3s(), KeC(), ntC(), ptC(), vtC(), Ulc(), Ajv(), KNs(), C$v = 500, tcc = {
        size: _A.MB
      };
    }
  });
import { c as ncc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { lazy as BtC, Suspense as UtC, useState as jtC } from "./react-runtime/react/esm-index-production.js";
import { jsx as Wme } from "./react-runtime/react/esm-jsx-runtime-production.js";
function $tC(t) {
  const e = ncc(44),
    {
      children: n,
      section: i,
      tab: r
    } = t,
    {
      groupId: s,
      manager: o,
      tabId: a
    } = r,
    {
      resolvedAgentReference: l,
      workspace: c
    } = _f(),
    {
      notesDocument: u
    } = Z3s();
  let d;
  e[0] !== i ? (d = K3s(i), e[0] = i, e[1] = d) : d = e[1];
  const h = d,
    {
      mode: p,
      modes: f,
      pickMode: g
    } = kBv(l.header.id),
    _ = h === "context" ? "context" : p,
    b = Qe(Zr),
    y = Qe(Mh);
  let S;
  e[2] !== y || e[3] !== h ? (S = {
    metricsService: y,
    section: h
  }, e[2] = y, e[3] = h, e[4] = S) : S = e[4];
  const k = hKw(S);
  let w;
  e[5] !== b || e[6] !== k || e[7] !== s || e[8] !== o || e[9] !== h || e[10] !== a ? (w = ee => {
    const te = o.getTab({
      groupId: s,
      tabId: a
    });
    h === ee || te?.kind !== Ot.Context || (b.trackEvent("glass.projects.app_section_changed", {
      fromSection: h,
      toSection: ee
    }), k({
      fromSection: h,
      toSection: ee
    }), o.replace({
      groupId: s,
      tabId: a,
      kind: Ot.Context,
      props: {
        ...te.props,
        section: ee
      }
    }));
  }, e[5] = b, e[6] = k, e[7] = s, e[8] = o, e[9] = h, e[10] = a, e[11] = w) : w = e[11];
  const T = w;
  let I;
  e[12] !== T || e[13] !== h ? (I = () => {
    T(h === "context" ? "notes" : "context");
  }, e[12] = T, e[13] = h, e[14] = I) : I = e[14];
  const A = I,
    P = ji(c, iu);
  let M;
  e[15] !== P ? (M = () => {
    P.executeCommand(V$l);
  }, e[15] = P, e[16] = M) : M = e[16];
  const N = M;
  let O;
  e[17] !== T || e[18] !== g ? (O = ee => {
    g(ee), T(ee === "context" ? "context" : "notes");
  }, e[17] = T, e[18] = g, e[19] = O) : O = e[19];
  const U = O,
    j = u ? "full" : "page",
    $ = !(u && _ === "board"),
    [H, W] = jtC(null),
    z = u ? _ : h;
  let K;
  e[20] !== A || e[21] !== N || e[22] !== U || e[23] !== f || e[24] !== u || e[25] !== h || e[26] !== _ ? (K = u ? Wme(YVw, {
    findSlotRef: W,
    modes: f,
    onFindRequested: _ === "context" ? void 0 : N,
    onValueChange: U,
    value: _
  }) : Wme(nKw, {
    onToggle: A,
    pressed: h === "context"
  }), e[20] = A, e[21] = N, e[22] = U, e[23] = f, e[24] = u, e[25] = h, e[26] = _, e[27] = K) : K = e[27];
  let G;
  e[28] !== u || e[29] !== l ? (G = u ? Wme(VVw, {
    projectAgentReference: l
  }) : Wme(UVw, {
    projectAgentReference: l
  }), e[28] = u, e[29] = l, e[30] = G) : G = e[30];
  let Y;
  e[31] !== G || e[32] !== K || e[33] !== j ? (Y = Wme(jVw, {
    actions: K,
    title: G,
    width: j
  }), e[31] = G, e[32] = K, e[33] = j, e[34] = Y) : Y = e[34];
  let Q;
  e[35] !== n || e[36] !== H ? (Q = Wme(Joc, {
    value: H,
    children: n
  }), e[35] = n, e[36] = H, e[37] = Q) : Q = e[37];
  let X;
  return e[38] !== $ || e[39] !== Y || e[40] !== Q || e[41] !== z || e[42] !== j ? (X = Wme(FVw, {
    children: Wme(WVw, {
      contentKey: z,
      scrollbarGutter: $,
      scrollResetKey: E$v,
      toolbar: Y,
      width: j,
      children: Q
    })
  }), e[38] = $, e[39] = Y, e[40] = Q, e[41] = z, e[42] = j, e[43] = X) : X = e[43], X;
}
function HtC(t) {
  const e = ncc(20),
    {
      section: n
    } = t,
    {
      groupId: i,
      isActive: r,
      manager: s,
      tabId: o
    } = o$(),
    a = _f();
  let l;
  e[0] !== i || e[1] !== r || e[2] !== s || e[3] !== a || e[4] !== n || e[5] !== o ? (l = k => Wme(WtC, {
    isActive: k && r,
    panel: a,
    section: n,
    tab: {
      groupId: i,
      manager: s,
      tabId: o
    }
  }), e[0] = i, e[1] = r, e[2] = s, e[3] = a, e[4] = n, e[5] = o, e[6] = l) : l = e[6];
  const c = l;
  let u;
  e[7] !== s.groups || e[8] !== o ? (u = () => [...s.groups.values()].some(k => k.hasTab(o)), e[7] = s.groups, e[8] = o, e[9] = u) : u = e[9];
  const d = u,
    {
      id: h,
      subagentParentId: p
    } = a.resolvedAgentReference.header;
  let f;
  e[10] !== p ? (f = p?.trim(), e[10] = p, e[11] = f) : f = e[11];
  const g = f;
  let _;
  e[12] !== h || e[13] !== g ? (_ = g ? [h, g] : [h], e[12] = h, e[13] = g, e[14] = _) : _ = e[14];
  const b = _,
    y = `${h}:${o}`;
  let S;
  return e[15] !== d || e[16] !== b || e[17] !== c || e[18] !== y ? (S = Wme(AVw, {
    isOpen: d,
    keepKey: y,
    ownerIds: b,
    render: c
  }), e[15] = d, e[16] = b, e[17] = c, e[18] = y, e[19] = S) : S = e[19], S;
}
function WtC(t) {
  const e = ncc(13),
    {
      isActive: n,
      panel: i,
      section: r,
      tab: s
    } = t;
  gVw(i.workspace, Oc.Editor);
  let o;
  e[0] !== n || e[1] !== r ? (o = Wme(UtC, {
    fallback: null,
    children: Wme(I$v, {
      isActive: n,
      section: r
    })
  }), e[0] = n, e[1] = r, e[2] = o) : o = e[2];
  let a;
  e[3] !== r || e[4] !== o || e[5] !== s ? (a = Wme($tC, {
    section: r,
    tab: s,
    children: o
  }), e[3] = r, e[4] = o, e[5] = s, e[6] = a) : a = e[6];
  let l;
  e[7] !== n || e[8] !== a ? (l = Wme(iOi, {
    value: n,
    children: a
  }), e[7] = n, e[8] = a, e[9] = l) : l = e[9];
  let c;
  return e[10] !== i || e[11] !== l ? (c = Wme(Aen, {
    value: i,
    children: l
  }), e[10] = i, e[11] = l, e[12] = c) : c = e[12], c;
}
var E$v,
  icc,
  rcc,
  I$v,
  x$v,
  GtC = L({
    "project-tab-shell.react.js"() {
      "use strict";

      E(), Rt(), Ss(), rp(), R9l(), zd(), o6(), Bm(), Yn(), Dp(), l_(), Xg(), aBv(), QVw(), _Bv(), wBv(), iKw(), p5n(), Xoc(), J3s(), pKw(), E$v = "notes-only-pinned", rcc = () => (icc ??= Promise.resolve().then(() => (T$v(), ecc)).then(t => t.ProjectTabContent).catch(t => {
        throw icc = void 0, t;
      }), icc), I$v = BtC(async () => ({
        default: await rcc()
      })), x$v = Object.assign(HtC, {
        preload: rcc
      });
    }
  }),
  A$v,
  qtC = L({
    "side-chat-tab-content.schema.js"() {
      "use strict";

      E(), Ng(), A$v = {
        agentId: Ge.string(),
        ownerAgentId: Ge.string().optional(),
        label: Ge.string().optional()
      };
    }
  });
import { c as ztC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as VtC } from "./react-runtime/react/esm-index-production.js";
import { jsx as KtC } from "./react-runtime/react/esm-jsx-runtime-production.js";