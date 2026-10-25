function dWi(t) {
  const e = V$_(13),
    {
      title: n,
      body: i,
      actionLabel: r,
      onAction: s,
      actionDisabled: o
    } = t,
    a = i ?? Q$_;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = Rin("div", {
    className: "glass-h8yej3 glass-hjk10j glass-6ikm8r glass-10wlt62 glass-1dcy8l4 glass-1upd4za",
    children: Rin("img", {
      alt: "",
      src: Y$_,
      className: "glass-1lliihq glass-h8yej3 glass-5yr21d glass-l1xv1r glass-47corl"
    })
  }), e[0] = l) : l = e[0];
  const c = n ?? X$_;
  let u;
  e[1] !== c ? (u = Rin(Jt, {
    color: "primary",
    size: "md",
    weight: "regular",
    children: c
  }), e[1] = c, e[2] = u) : u = e[2];
  let d;
  e[3] !== a ? (d = Rin(Jt, {
    as: "p",
    color: "secondary",
    size: "sm",
    children: a
  }), e[3] = a, e[4] = d) : d = e[4];
  let h;
  e[5] !== o || e[6] !== r || e[7] !== s ? (h = r !== void 0 ? Rin("div", {
    className: "glass-78zum5 glass-6wyluh",
    children: Rin(Fn, {
      align: "center",
      tone: "monochrome",
      disabled: o,
      onClick: s,
      rootStyle: kMc.actionButton,
      size: "lg",
      variant: "primary",
      children: r
    })
  }) : null, e[5] = o, e[6] = r, e[7] = s, e[8] = h) : h = e[8];
  let p;
  return e[9] !== u || e[10] !== d || e[11] !== h ? (p = K$_("div", {
    className: "glass-78zum5 glass-dt5ytf",
    children: [l, K$_("div", {
      className: "glass-78zum5 glass-dt5ytf glass-137clkk glass-uve7l6 glass-1yxiud8 glass-1rgtt3y glass-yab65l",
      children: [u, d, h]
    })]
  }), e[9] = u, e[10] = d, e[11] = h, e[12] = p) : p = e[12], p;
}
var Y$_,
  X$_,
  Q$_,
  kMc,
  C$s = L({
    "agent-demos-setup-tooltip-content.react.js"() {
      "use strict";

      E(), Rt(), Yi(), Y$_ = Gp.asBrowserUri("vs/glass/browser/media/cloud-environment-setup.png").toString(!0), X$_ = "Help Agents Ship Better Code", Q$_ = "Give cloud agents a machine to install, run, test, and demo your code.", kMc = {
        actionButton: {
          kzqmXN: "glass-h8yej3",
          $$css: !0
        },
        previewCardContent: {
          kLKAdn: "glass-exx8yu",
          kwRFfy: "glass-yri2b",
          kGO01o: "glass-18d9i69",
          kZCmMZ: "glass-1c1uobl",
          $$css: !0
        }
      };
    }
  });
import { c as Z$_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Kht, jsxs as wMc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function $OT(t) {
  const e = Z$_(30),
    {
      bannerType: n,
      formattedCancellationDate: i,
      isPrimaryActionPending: r,
      onDismiss: s,
      onPrimaryAction: o
    } = t;
  let a;
  e[0] !== n || e[1] !== i ? (a = VCl(n, i), e[0] = n, e[1] = i, e[2] = a) : a = e[2];
  const {
    actionLabel: l,
    dismissLabel: c,
    title: u,
    subtitle: d,
    leadingIcon: h,
    leadingIconColor: p
  } = a;
  let f;
  e[3] !== h || e[4] !== p ? (f = Kht(gi.BannerLeading, {
    children: Kht($t, {
      "aria-hidden": !0,
      color: p,
      name: h,
      size: "lg"
    })
  }), e[3] = h, e[4] = p, e[5] = f) : f = e[5];
  let g;
  e[6] !== u ? (g = Kht(gi.BannerTitle, {
    truncate: !0,
    children: u
  }), e[6] = u, e[7] = g) : g = e[7];
  let _;
  e[8] !== d ? (_ = Kht(gi.BannerDescription, {
    truncate: !0,
    children: d
  }), e[8] = d, e[9] = _) : _ = e[9];
  let b;
  e[10] !== g || e[11] !== _ ? (b = wMc(gi.BannerContent, {
    children: [g, _]
  }), e[10] = g, e[11] = _, e[12] = b) : b = e[12];
  let y;
  e[13] !== o ? (y = I => {
    I.stopPropagation(), o();
  }, e[13] = o, e[14] = y) : y = e[14];
  let S;
  e[15] !== r ? (S = r ? Kht(Ig, {
    "aria-hidden": !0,
    indeterminate: !0,
    size: "xs",
    variant: "ring"
  }) : null, e[15] = r, e[16] = S) : S = e[16];
  let k;
  e[17] !== l || e[18] !== r || e[19] !== y || e[20] !== S ? (k = Kht(gi.BannerActions, {
    children: wMc(Fn, {
      disabled: r,
      variant: "primary",
      onClick: y,
      children: [S, l]
    })
  }), e[17] = l, e[18] = r, e[19] = y, e[20] = S, e[21] = k) : k = e[21];
  let w;
  e[22] !== c || e[23] !== s ? (w = Kht(gi.BannerCloseButton, {
    "aria-label": c,
    onClick: s
  }), e[22] = c, e[23] = s, e[24] = w) : w = e[24];
  let T;
  return e[25] !== f || e[26] !== b || e[27] !== k || e[28] !== w ? (T = Kht(gi.Root, {
    "data-component": "billing-status-tray",
    children: wMc(gi.Banner, {
      children: [f, b, k, w]
    })
  }), e[25] = f, e[26] = b, e[27] = k, e[28] = w, e[29] = T) : T = e[29], T;
}
function HOT(t) {
  const e = Z$_(19),
    {
      activeBannerType: n,
      dismissActiveBanner: i,
      formattedCancellationDate: r,
      isPrimaryActionPending: s,
      performPrimaryAction: o
    } = uDt().billingStatus;
  let a;
  e[0] !== n ? (a = n === null ? [] : [n], e[0] = n, e[1] = a) : a = e[1];
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = [], e[2] = l) : l = e[2];
  let c;
  e[3] !== t || e[4] !== a ? (c = {
    edgeIds: a,
    prefix: "billing-status",
    scopeKey: t,
    stableIds: l
  }, e[3] = t, e[4] = a, e[5] = c) : c = e[5];
  const u = tE(c);
  let d;
  if (e[6] !== n || e[7] !== i || e[8] !== u || e[9] !== r || e[10] !== s || e[11] !== o) {
    let h;
    e[13] !== n || e[14] !== i || e[15] !== r || e[16] !== s || e[17] !== o ? (h = n === null ? null : Kht($OT, {
      bannerType: n,
      formattedCancellationDate: r,
      isPrimaryActionPending: s,
      onDismiss: i,
      onPrimaryAction: o
    }), e[13] = n, e[14] = i, e[15] = r, e[16] = s, e[17] = o, e[18] = h) : h = e[18], d = WOT({
      announcement: n === null ? void 0 : VCl(n, r).title,
      available: n !== null,
      content: h,
      eventKey: u,
      onDismiss: i
    }), e[6] = n, e[7] = i, e[8] = u, e[9] = r, e[10] = s, e[11] = o, e[12] = d;
  } else d = e[12];
  return d;
}
function WOT({
  announcement: t,
  available: e,
  content: n,
  eventKey: i,
  onDismiss: r
}) {
  return {
    actions: {
      cancel: {
        run: r
      }
    },
    announcement: t,
    available: e,
    content: n,
    eventKey: i,
    id: "billing-status",
    presentation: {
      type: "informative"
    }
  };
}
var GOT = L({
  "billing-status-tray.react.js"() {
    "use strict";

    E(), Rt(), nMi(), AXe(), tQ();
  }
});
import { c as qOT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as J$_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function zOT(t) {
  const e = qOT(20),
    {
      onClick: n,
      pendingCount: i,
      isUntold: r
    } = t;
  if (i === 0 && !r) return null;
  let s, o, a, l, c, u, d, h;
  e[0] !== n || e[1] !== i ? (a = Qwt({
    count: i === 0 ? void 0 : i,
    label: i === 0 ? "Secrets" : "Secret",
    pluralLabel: "Secrets"
  }), o = i === 0 ? "Tell the agent the app secrets are set" : `Add app secrets (${i})`, s = eXe, l = o, c = "glass-app-secrets-request-pill", e[10] === Symbol.for("react.memo_cache_sentinel") ? (u = J$_($rt, {
    variant: "needs-attention"
  }), e[10] = u) : u = e[10], d = n, h = Gnn(a.count), e[0] = n, e[1] = i, e[2] = s, e[3] = o, e[4] = a, e[5] = l, e[6] = c, e[7] = u, e[8] = d, e[9] = h) : (s = e[2], o = e[3], a = e[4], l = e[5], c = e[6], u = e[7], d = e[8], h = e[9]);
  let p;
  return e[11] !== s || e[12] !== o || e[13] !== a.label || e[14] !== l || e[15] !== c || e[16] !== u || e[17] !== d || e[18] !== h ? (p = J$_(s, {
    "aria-label": l,
    "data-component": c,
    leadingContent: u,
    onClick: d,
    supplemental: h,
    title: o,
    children: a.label
  }), e[11] = s, e[12] = o, e[13] = a.label, e[14] = l, e[15] = c, e[16] = u, e[17] = d, e[18] = h, e[19] = p) : p = e[19], p;
}
var VOT = L({
  "app-secrets-request-collapsed-pill.react.js"() {
    "use strict";

    E(), Rt(), NMt(), tXe();
  }
});
function KOT(t) {
  const e = t.grouping;
  return e?.toolCallCase !== void 0 && (e.toolCallCase !== "mcpToolCall" || e.mcpToolName !== void 0 && e.mcpToolName !== Ces);
}
function YOT(t) {
  const e = t.grouping;
  return e?.toolCallCase === "mcpToolCall" && e.mcpToolName === Ces;
}
function XOT(t, e) {
  const n = [];
  for (const i of t.fullConversationHeadersOnly) !YOT(i) || e?.has(i.bubbleId) === !0 || t.conversationMap[i.bubbleId] === void 0 && n.push(i.bubbleId);
  return n;
}
function QOT(t, e) {
  const n = [],
    {
      conversationMap: i,
      fullConversationHeadersOnly: r
    } = t;
  for (const s of r) {
    if (KOT(s)) continue;
    const o = i[s.bubbleId];
    if (o === void 0) {
      const l = e?.get(s.bubbleId);
      l !== void 0 && n.push(...l);
      continue;
    }
    const a = [];
    for (const l of m3s(o)) {
      const c = ryk(l);
      c !== null && a.push(c);
    }
    e?.set(s.bubbleId, a), n.push(...a);
  }
  return n;
}
function ZOT(t, e) {
  if (t?.kind !== "listed") return;
  const n = Lf_(t);
  if (n === void 0 || !n.published || n.slug === "") return;
  const i = t.proposals.find(r => r.slug === n.slug)?.projectDir;
  if (!(i === void 0 || wes(i) !== e)) return n.title !== "" ? n.title : n.slug;
}
function JOT(t) {
  return {
    text: dyk(t),
    simulatedMsgReason: Ou.USER_QUICK_ACTION,
    simulatedMessageMetadata: {
      title: BHm
    }
  };
}
var CMc,
  eH_ = L({
    "app-secrets-request-model.js"() {
      "use strict";

      E(), zo(), Su(), Uf_(), Y5v(), CMc = "app-secrets-request";
    }
  });
import { c as e6T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as t6T } from "./react-runtime/react/esm-index-production.js";
import { jsx as tH_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function n6T(t) {
  const e = e6T(34),
    {
      active: n,
      card: i,
      appName: r,
      values: s,
      onValueChange: o,
      onSave: a,
      onTell: l,
      onDiscard: c,
      onCollapse: u
    } = t,
    d = t6T(null),
    h = i.submission.kind === "saving",
    p = n && !h;
  let f;
  e[0] !== p ? (f = {
    enabled: p,
    targetRef: d
  }, e[0] = p, e[1] = f) : f = e[1], ESi(u, f);
  let g;
  e[2] !== u || e[3] !== c ? (g = () => {
    c(), u();
  }, e[2] = u, e[3] = c, e[4] = g) : g = e[4];
  const _ = g;
  let b;
  e[5] !== i.submission.kind || e[6] !== i.submission.names ? (b = i.submission.kind === "refused" ? i.submission.names : [], e[5] = i.submission.kind, e[6] = i.submission.names, e[7] = b) : b = e[7];
  const y = b;
  let S;
  if (e[8] !== i.rows || e[9] !== y) {
    let M;
    e[11] !== y ? (M = N => ({
      name: N.name,
      reason: N.reason,
      state: N.state,
      refused: y.includes(N.name)
    }), e[11] = y, e[12] = M) : M = e[12], S = i.rows.map(M), e[8] = i.rows, e[9] = y, e[10] = S;
  } else S = e[10];
  const k = S;
  let w;
  e[13] !== i.submission.isTelling || e[14] !== i.submission.kind || e[15] !== l ? (w = i.submission.kind === "untold" ? {
    isTelling: i.submission.isTelling,
    onTell: l
  } : void 0, e[13] = i.submission.isTelling, e[14] = i.submission.kind, e[15] = l, e[16] = w) : w = e[16];
  const T = w;
  let I;
  if (e[17] !== i.projectDir || e[18] !== i.rows || e[19] !== s) {
    I = {};
    for (const M of i.rows) {
      const N = s[bCi(i.projectDir, M.name)];
      N !== void 0 && (I[M.name] = N);
    }
    e[17] = i.projectDir, e[18] = i.rows, e[19] = s, e[20] = I;
  } else I = e[20];
  const A = i.submission.kind === "refused" ? i.submission.message : void 0;
  let P;
  return e[21] !== r || e[22] !== i.projectDir || e[23] !== i.unpublished || e[24] !== _ || e[25] !== h || e[26] !== u || e[27] !== a || e[28] !== o || e[29] !== k || e[30] !== A || e[31] !== T || e[32] !== I ? (P = tH_("div", {
    "data-component": "glass-app-secrets-request-tray",
    ref: d,
    children: tH_(h9k, {
      appName: r,
      errorMessage: A,
      isSaving: h,
      onCollapse: u,
      onNotNow: _,
      onSave: a,
      onValueChange: o,
      projectDir: i.projectDir,
      rows: k,
      unpublished: i.unpublished,
      untold: T,
      values: I
    })
  }), e[21] = r, e[22] = i.projectDir, e[23] = i.unpublished, e[24] = _, e[25] = h, e[26] = u, e[27] = a, e[28] = o, e[29] = k, e[30] = A, e[31] = T, e[32] = I, e[33] = P) : P = e[33], P;
}
var i6T = L({
  "app-secrets-request-tray.react.js"() {
    "use strict";

    E(), lp(), Rt(), zo();
  }
});
function Yht({
  bcId: t,
  projectDir: e
}) {
  return `${t}\0${e}`;
}
var TMc,
  nH_,
  T$s,
  iH_ = L({
    "glass-app-secrets-request-service.js"() {
      "use strict";

      E(), zo(), Ve(), Un(), kt(), P2s(), Cu(), TMc = gl("glassAppSecretsRequestService"), nH_ = class {
        constructor(t, e) {
          this._resolve = t, this._onResolved = e, this._folders = new Map(), this._byFolder = new Map();
        }
        appOf(t) {
          const e = Yht(t);
          this._folders.set(e, t);
          let n = this._byFolder.get(e);
          return n === void 0 && (n = this._resolve(t).then(i => (i.kind === "refused" ? this._byFolder.delete(e) : this._onResolved(t), i), i => {
            throw this._byFolder.delete(e), i;
          }), this._byFolder.set(e, n)), n;
        }
        heldAppOf(t) {
          return this._byFolder.get(Yht(t));
        }
        knownFolders() {
          return [...this._folders.values()];
        }
        knows(t) {
          return this._folders.has(Yht(t));
        }
        forget(t) {
          this._byFolder.delete(Yht(t));
        }
      }, T$s = class extends at {
        constructor(t, e) {
          super();
          const n = (p, f) => p.unpublishedSlugs?.includes(f) === !0 || p.ownerSlugs?.includes(f) === !1,
            i = p => {
              const f = t.getRunState(p.bcId);
              if (f.kind !== "listed") return;
              const g = f.proposals.find(_ => (_.status === "pending" || _.status === "published") && wes(_.projectDir) === p.projectDir);
              if (!(g === void 0 || g.status === "pending" && g.kind === "create" || n(f, g.slug))) return {
                slug: g.slug,
                apex: g.apex
              };
            },
            r = async (p, f) => {
              if ("bcId" in f) return f.bcId === p.bcId && f.projectDir === p.projectDir ? "mine" : "not_mine";
              if (!("appId" in f)) {
                if (t.getRunState(p.bcId).kind !== "listed") return "undecided";
                const _ = i(p);
                return _?.slug === f.slug && _.apex === f.apex ? "mine" : "not_mine";
              }
              const g = await d.heldAppOf(p)?.catch(() => {});
              return g?.kind !== "resolved" ? "undecided" : g.appId === f.appId ? "mine" : "not_mine";
            },
            s = new Map(),
            o = new Map(),
            a = new Set(),
            l = (p, f) => {
              const g = Yht(p),
                _ = r(p, f.target).then(async y => {
                  const S = o.get(f);
                  if (y === "undecided") {
                    S === void 0 ? o.set(f, new Set([g])) : S.add(g);
                    return;
                  }
                  S?.delete(g), S?.size === 0 && o.delete(f), y === "mine" && (a.delete(f), this._store.isDisposed || (await this.controller.noteWritten(p, f)));
                }),
                b = s.get(g) ?? new Set();
              b.add(_), s.set(g, b), _.finally(() => {
                b.delete(_);
              });
            },
            c = async p => {
              await Promise.all(s.get(Yht(p)) ?? []);
            },
            u = p => {
              const f = Yht(p);
              for (const [g, _] of o) _.has(f) && l(p, g);
            },
            d = new nH_(p => t.resolveDraftApp(p), u),
            h = new Map();
          this.controller = myk({
            list: async p => {
              const f = Yht(p);
              h.has(f) || h.set(f, i(p));
              const g = !d.knows(p),
                _ = d.appOf(p);
              if (g) for (const S of a) l(p, S);
              const b = await _;
              if (await c(p), b.kind === "refused") return e.error("[app-secrets] Resolving the folder's app was refused", b.message), {
                kind: "unreachable"
              };
              const y = await t.listAppSecrets({
                appId: b.appId
              });
              return y.kind === "refused" ? (e.error("[app-secrets] Listing the app's secrets was refused", y.message), d.forget(p), {
                kind: "unreachable"
              }) : {
                kind: "listed",
                secrets: y.secrets
              };
            },
            save: async ({
              bcId: p,
              projectDir: f
            }, g) => {
              const _ = await t.setAppSecrets({
                bcId: p,
                projectDir: f,
                secrets: g
              });
              if (_.kind === "listed") {
                const {
                  secrets: b,
                  refused: y,
                  applyNeeded: S
                } = _;
                return {
                  kind: "saved",
                  secrets: b,
                  refused: y,
                  applyNeeded: S
                };
              }
              return {
                kind: "refused",
                message: _.message,
                names: _.refusedNames
              };
            },
            onError: (p, f) => {
              e.error(`[app-secrets] ${p}`, f);
            }
          }), this._register(t.onDidWriteAppSecrets(p => {
            a.add(p);
            for (const f of d.knownFolders()) l(f, p);
          })), this._register(t.onDidChangeRun(p => {
            const f = t.getRunState(p);
            if (f.kind === "listed") for (const g of d.knownFolders()) {
              if (g.bcId !== p) continue;
              u(g);
              const _ = Yht(g),
                b = h.get(_),
                y = i(g);
              y !== void 0 ? (h.set(_, y), b !== void 0 && (b.slug !== y.slug || b.apex !== y.apex) && (d.forget(g), this.controller.noteUnpublished(g)), this.controller.notePublished(g)) : b !== void 0 && n(f, b.slug) && (h.set(_, void 0), d.forget(g), this.controller.noteUnpublished(g));
            }
          })), this._register({
            dispose: () => this.controller.dispose()
          });
        }
      }, T$s = Ae([F(0, OJt), F(1, Lc)], T$s), Cn(TMc, T$s, 1, 1);
    }
  });
import { c as EMc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as IMc, useState as rH_, useSyncExternalStore as r6T } from "./react-runtime/react/esm-index-production.js";
function sH_(t) {
  return t.data;
}
function s6T(t, e) {
  const n = EMc(9),
    [i] = rH_(a6T),
    r = e === void 0 ? void 0 : t?.composerDataHandle;
  let s;
  n[0] !== i ? (s = p => {
    if (p === void 0) return xMc;
    const f = QOT(sH_(p), i.cache);
    return f.length === 0 ? xMc : ayk(f);
  }, n[0] = i, n[1] = s) : s = n[1];
  const o = s;
  let a;
  n[2] !== i ? (a = p => {
    if (p === void 0) return AMc;
    const f = XOT(sH_(p), i.cache);
    return f.length === 0 ? AMc : f;
  }, n[2] = i, n[3] = a) : a = n[3];
  const l = a,
    c = O2(r, o),
    u = O2(r, l);
  let d, h;
  return n[4] !== t || n[5] !== i || n[6] !== u ? (d = () => {
    if (t === void 0) return;
    const p = u.filter(f => !i.requested.has(f));
    if (p.length !== 0) {
      for (const f of p) i.requested.add(f);
      t.ensureConversationBodies(p).catch(o6T);
    }
  }, h = [t, i, u], n[4] = t, n[5] = i, n[6] = u, n[7] = d, n[8] = h) : (d = n[7], h = n[8]), IMc(d, h), c;
}
function o6T() {}
function a6T() {
  return {
    cache: new Map(),
    requested: new Set()
  };
}
function l6T(t) {
  const e = EMc(5);
  let n;
  e[0] !== t ? (n = JSON.stringify(t), e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t || e[3] !== i ? (r = {
    signature: i,
    groups: t
  }, e[2] = t, e[3] = i, e[4] = r) : r = e[4];
  const [s, o] = rH_(r);
  return s.signature !== i ? (o({
    signature: i,
    groups: t
  }), t) : s.groups;
}
function c6T(t) {
  const e = EMc(40),
    {
      agentReference: n,
      bcId: i,
      services: r
    } = t,
    {
      modelConfigService: s
    } = r,
    {
      controller: o
    } = Qe(TMc),
    a = l6T(s6T(n, i));
  let l;
  e[0] !== n || e[1] !== s ? (l = async (O, U) => {
    if (n === void 0) return !1;
    const j = JOT({
      ...U,
      projectDir: O.projectDir
    });
    return await n.submitMessage(j.text, {
      modelConfig: QX(n.composerDataHandle, s),
      simulatedMsgReason: j.simulatedMsgReason,
      simulatedMessageMetadata: j.simulatedMessageMetadata
    }), !0;
  }, e[0] = n, e[1] = s, e[2] = l) : l = e[2];
  const c = su(l);
  let u, d;
  e[3] !== i || e[4] !== o || e[5] !== c ? (u = () => {
    if (i !== void 0) return o.attachRun(i, c);
  }, d = [i, o, c], e[3] = i, e[4] = o, e[5] = c, e[6] = u, e[7] = d) : (u = e[6], d = e[7]), IMc(u, d);
  let h, p;
  e[8] !== i || e[9] !== o || e[10] !== a ? (h = () => {
    i !== void 0 && o.setGroups(i, a);
  }, p = [i, o, a], e[8] = i, e[9] = o, e[10] = a, e[11] = h, e[12] = p) : (h = e[11], p = e[12]), IMc(h, p);
  const f = r6T(o.subscribe, o.getSnapshot, o.getSnapshot);
  let g;
  e[13] !== i || e[14] !== a || e[15] !== f ? (g = f.view({
    bcId: i,
    groups: a
  }), e[13] = i, e[14] = a, e[15] = f, e[16] = g) : g = e[16];
  const {
      card: _,
      values: b
    } = g,
    y = _.kind === "card" ? _.projectDir : void 0;
  let S;
  e[17] !== i || e[18] !== y || e[19] !== o ? (S = (O, U) => {
    i !== void 0 && y !== void 0 && o.setValue({
      bcId: i,
      projectDir: y
    }, O, U);
  }, e[17] = i, e[18] = y, e[19] = o, e[20] = S) : S = e[20];
  const k = S;
  let w;
  e[21] !== i || e[22] !== y || e[23] !== o ? (w = () => {
    i !== void 0 && y !== void 0 && o.discard({
      bcId: i,
      projectDir: y
    });
  }, e[21] = i, e[22] = y, e[23] = o, e[24] = w) : w = e[24];
  const T = w;
  let I;
  e[25] !== i || e[26] !== _ || e[27] !== o ? (I = () => _.kind === "card" && i !== void 0 ? o.save(i, _) : Promise.resolve(), e[25] = i, e[26] = _, e[27] = o, e[28] = I) : I = e[28];
  const A = I;
  let P;
  e[29] !== i || e[30] !== y || e[31] !== o ? (P = () => i !== void 0 && y !== void 0 ? o.tell({
    bcId: i,
    projectDir: y
  }) : Promise.resolve(), e[29] = i, e[30] = y, e[31] = o, e[32] = P) : P = e[32];
  const M = P;
  let N;
  return e[33] !== _ || e[34] !== T || e[35] !== A || e[36] !== M || e[37] !== k || e[38] !== b ? (N = {
    card: _,
    values: b,
    onValueChange: k,
    onSave: A,
    onDiscard: T,
    onTell: M
  }, e[33] = _, e[34] = T, e[35] = A, e[36] = M, e[37] = k, e[38] = b, e[39] = N) : N = e[39], N;
}
var xMc,
  AMc,
  u6T = L({
    "use-app-secrets-request.react.js"() {
      "use strict";

      E(), zo(), Yn(), zf(), tOs(), iH_(), wce(), eH_(), xMc = [], AMc = [];
    }
  });
import { c as d6T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as oH_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function h6T(t) {
  const e = d6T(30),
    {
      agentReference: n,
      scopeKey: i,
      services: r
    } = t,
    {
      gatedBcId: s
    } = l1c(n);
  let o;
  e[0] !== n || e[1] !== s || e[2] !== r ? (o = {
    agentReference: n,
    bcId: s,
    services: r
  }, e[0] = n, e[1] = s, e[2] = r, e[3] = o) : o = e[3];
  const {
      card: a,
      values: l,
      onValueChange: c,
      onSave: u,
      onDiscard: d,
      onTell: h
    } = c6T(o),
    p = Hf_(s, n?.header.createdAt);
  let f;
  e[4] !== a.kind || e[5] !== a.projectDir || e[6] !== p ? (f = a.kind === "card" ? ZOT(p, a.projectDir) : void 0, e[4] = a.kind, e[5] = a.projectDir, e[6] = p, e[7] = f) : f = e[7];
  const g = f;
  let _;
  e[8] !== a.key || e[9] !== a.kind ? (_ = a.kind === "card" ? [a.key] : [], e[8] = a.key, e[9] = a.kind, e[10] = _) : _ = e[10];
  let b;
  e[11] !== i || e[12] !== _ ? (b = {
    prefix: CMc,
    scopeKey: i,
    stableIds: _
  }, e[11] = i, e[12] = _, e[13] = b) : b = e[13];
  const y = tE(b),
    S = a.kind === "card" ? a.pendingCount : 0,
    k = a.kind === "card" && a.submission.kind === "untold",
    w = a.kind === "card";
  let T;
  e[14] !== g || e[15] !== a || e[16] !== d || e[17] !== u || e[18] !== h || e[19] !== c || e[20] !== l ? (T = P => {
    const {
      active: M,
      close: N
    } = P;
    return a.kind === "card" ? oH_(n6T, {
      active: M,
      appName: g,
      card: a,
      onCollapse: N,
      onDiscard: d,
      onSave: () => void u(),
      onTell: () => void h(),
      onValueChange: c,
      values: l
    }) : null;
  }, e[14] = g, e[15] = a, e[16] = d, e[17] = u, e[18] = h, e[19] = c, e[20] = l, e[21] = T) : T = e[21];
  let I;
  e[22] !== k || e[23] !== S ? (I = {
    closeBehavior: {
      pill: P => {
        const {
          open: M
        } = P;
        return oH_(zOT, {
          isUntold: k,
          onClick: M,
          pendingCount: S
        });
      },
      type: "collapse"
    },
    keepMountedWhileDisplaced: !0,
    type: "blocking"
  }, e[22] = k, e[23] = S, e[24] = I) : I = e[24];
  let A;
  return e[25] !== y || e[26] !== w || e[27] !== T || e[28] !== I ? (A = {
    available: w,
    content: T,
    eventKey: y,
    id: CMc,
    presentation: I
  }, e[25] = y, e[26] = w, e[27] = T, e[28] = I, e[29] = A) : A = e[29], A;
}
var p6T = L({
  "use-app-secrets-request-followup-surface.react.js"() {
    "use strict";

    E(), tQ(), c1c(), VOT(), eH_(), i6T(), u6T(), a1c();
  }
});
import { c as aH_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as E$s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function m6T(t) {
  const e = aH_(14),
    {
      app: n,
      artifactCacheService: i,
      bcId: r,
      commandService: s,
      onOpen: o,
      previewTab: a
    } = t,
    l = YtT(s, a);
  let c;
  e[0] !== n.previewImageArtifactPath || e[1] !== i || e[2] !== r ? (c = {
    artifactCacheService: i,
    bcId: r,
    artifactPath: n.previewImageArtifactPath
  }, e[0] = n.previewImageArtifactPath, e[1] = i, e[2] = r, e[3] = c) : c = e[3];
  const u = f6T(c),
    d = o === void 0;
  let h;
  e[4] !== o || e[5] !== d ? (h = E$s(a9k, {
    disabled: d,
    onClick: o
  }), e[4] = o, e[5] = d, e[6] = h) : h = e[6];
  let p;
  e[7] !== u || e[8] !== l ? (p = l !== void 0 ? E$s(XtT, {
    src: l
  }) : u !== void 0 ? E$s(o9k, {
    src: u
  }) : void 0, e[7] = u, e[8] = l, e[9] = p) : p = e[9];
  let f;
  return e[10] !== n || e[11] !== h || e[12] !== p ? (f = E$s(s9k, {
    actions: h,
    thumbnail: p,
    view: n
  }), e[10] = n, e[11] = h, e[12] = p, e[13] = f) : f = e[13], f;
}
function f6T(t) {
  const e = aH_(3),
    {
      artifactCacheService: n,
      bcId: i,
      artifactPath: r
    } = t;
  let s;
  e[0] !== n || e[1] !== i ? (s = new W4(c => n === void 0 || i === void 0 ? Promise.reject(new Error("No run to resolve the preview image from.")) : n.resolveArtifactUrl(i, c)), e[0] = n, e[1] = i, e[2] = s) : s = e[2];
  const o = s,
    a = n === void 0 || i === void 0 ? void 0 : r,
    {
      resolvedUrl: l
    } = u6i(a, o);
  return a === void 0 ? void 0 : l;
}
var g6T = L({
  "apps-publish-banner.react.js"() {
    "use strict";

    E(), lp(), d6i(), Ug(), iTc();
  }
});
import { c as v6T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Xht } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _6T(t) {
  return whf(t).map((e, n) => ({
    value: e,
    label: qsl[e],
    ...(e === "unpublish" ? {
      destructive: !0,
      separatorBefore: n > 0
    } : {})
  }));
}
async function b6T(t, e) {
  switch (e) {
    case "visit":
      t.visit();
      return;
    case "copy-link":
      t.copyLink();
      return;
    case "settings":
      return;
    case "unpublish":
      {
        if (!(await t.confirmUnpublish())) return;
        const n = await t.unpublish();
        n.kind === "refused" && t.reportRefusal(n.message);
        return;
      }
  }
}
function y6T(t) {
  const e = v6T(24),
    {
      actions: n,
      app: i,
      expanded: r,
      model: s,
      onOpenDialog: o,
      onToggleBanner: a
    } = t;
  let l;
  e[0] !== i ? (l = _6T(i), e[0] = i, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e[2] !== n ? (u = h => void b6T(n, h), e[2] = n, e[3] = u) : u = e[3];
  const d = u;
  switch (s.kind) {
    case "open-app":
      {
        let h;
        e[4] !== s.changes || e[5] !== s.unseen ? (h = s.changes ? Xht(wos, {
          tone: "changes"
        }) : s.unseen ? Xht($rt, {
          variant: "done-unseen"
        }) : void 0, e[4] = s.changes, e[5] = s.unseen, e[6] = h) : h = e[6];
        let p;
        return e[7] !== r || e[8] !== d || e[9] !== c || e[10] !== a || e[11] !== h ? (p = Xht(e1c, {
          dropdownAriaLabel: "App actions",
          dropdownItems: c,
          expanded: r,
          label: "Open App",
          labelLeading: h,
          onDropdownSelect: d,
          onPrimaryClick: a
        }), e[7] = r, e[8] = d, e[9] = c, e[10] = a, e[11] = h, e[12] = p) : p = e[12], p;
      }
    case "publish":
      {
        let h;
        return e[13] !== o ? (h = Xht(qF, {
          onClick: o,
          children: "Publish"
        }), e[13] = o, e[14] = h) : h = e[14], h;
      }
    case "republish":
      {
        let h;
        e[15] === Symbol.for("react.memo_cache_sentinel") ? (h = Xht(wos, {
          tone: "changes"
        }), e[15] = h) : h = e[15];
        let p;
        return e[16] !== d || e[17] !== c || e[18] !== o ? (p = Xht(e1c, {
          dropdownAriaLabel: "App actions",
          dropdownItems: c,
          label: "Republish",
          labelLeading: h,
          onDropdownSelect: d,
          onPrimaryClick: o
        }), e[16] = d, e[17] = c, e[18] = o, e[19] = p) : p = e[19], p;
      }
    case "publishing":
      {
        let h;
        return e[20] === Symbol.for("react.memo_cache_sentinel") ? (h = Xht(qF, {
          disabled: !0,
          loading: !0,
          children: "Publishing\u2026"
        }), e[20] = h) : h = e[20], h;
      }
    case "failed":
      {
        let h;
        e[21] === Symbol.for("react.memo_cache_sentinel") ? (h = Xht(CAn, {
          tone: "failed",
          children: "Publish failed"
        }), e[21] = h) : h = e[21];
        let p;
        return e[22] !== o ? (p = Xht(qF, {
          onClick: o,
          children: h
        }), e[22] = o, e[23] = p) : p = e[23], p;
      }
  }
}
var S6T = L({
  "apps-publish-pill.react.js"() {
    "use strict";

    E(), lp(), Rt(), bre(), vf_();
  }
});
import { c as k6T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as w6T, useRef as C6T, useState as lH_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as RMc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function T6T(t, e) {
  return t !== void 0 && t.url !== "" ? t.url : e?.url;
}
function E6T(t) {
  const e = k6T(72),
    {
      agentReference: n,
      agentTurnActive: i,
      annotateTarget: r,
      artifactCacheService: s,
      browserSurfaceOpen: o,
      commandService: a,
      onScreen: l,
      scopeKey: c,
      services: u
    } = t,
    {
      gatedBcId: d,
      gatePending: h
    } = l1c(n),
    {
      app: p,
      settling: f,
      runScope: g
    } = Wf_(d, n?.header.createdAt);
  $f_(d, i);
  let _;
  e[0] !== n || e[1] !== p || e[2] !== d || e[3] !== u ? (_ = {
    agentReference: n,
    app: p,
    bcId: d,
    services: u
  }, e[0] = n, e[1] = p, e[2] = d, e[3] = u, e[4] = _) : _ = e[4];
  const b = Gf_(_),
    [y, S] = lH_(!1),
    k = n?.header.id;
  let w, T;
  e[5] !== r || e[6] !== p ? (w = r === void 0 ? void 0 : {
    browserId: r.browserId,
    url: r.url
  }, T = T6T(p, w), e[5] = r, e[6] = p, e[7] = w, e[8] = T) : (w = e[7], T = e[8]);
  const I = T,
    {
      analyticsService: A
    } = u;
  let P;
  e[9] !== k || e[10] !== A || e[11] !== p || e[12] !== a || e[13] !== I ? (P = I === void 0 ? void 0 : () => {
    const _e = p === void 0 ? void 0 : Thf(p);
    _e !== void 0 && _e !== "publishing" && A.trackEvent("glass.apps_publish_pill_clicked", {
      state: _e
    }), a.executeCommand(g$l, {
      url: I,
      agentId: k,
      reuseExistingUrlTab: !0
    });
  }, e[9] = k, e[10] = A, e[11] = p, e[12] = a, e[13] = I, e[14] = P) : P = e[14];
  const M = P,
    N = d === void 0 || p === void 0 ? void 0 : `${d}:${p.slug}`,
    [O, U] = lH_(I6T);
  o && N !== void 0 && !O.has(N) && U(new Set(O).add(N));
  const j = M !== void 0;
  let $;
  e[15] !== r?.unseen || e[16] !== N || e[17] !== O ? ($ = r?.unseen === !0 && (N === void 0 || !O.has(N)), e[15] = r?.unseen, e[16] = N, e[17] = O, e[18] = $) : $ = e[18];
  let H;
  e[19] !== p || e[20] !== o || e[21] !== j || e[22] !== $ ? (H = D4k(p, {
    browserOpen: o,
    canOpen: j,
    unseen: $
  }), e[19] = p, e[20] = o, e[21] = j, e[22] = $, e[23] = H) : H = e[23];
  const W = H,
    z = W.kind === "open-app" && W.unseen ? r?.browserId : void 0;
  let K;
  e[24] !== p || e[25] !== z ? (K = p === void 0 ? [] : z === void 0 ? [p.slug] : [p.slug, z], e[24] = p, e[25] = z, e[26] = K) : K = e[26];
  let G;
  e[27] !== c || e[28] !== K ? (G = {
    prefix: hWi,
    scopeKey: c,
    stableIds: K
  }, e[27] = c, e[28] = K, e[29] = G) : G = e[29];
  const Y = tE(G);
  let Q;
  e[30] === Symbol.for("react.memo_cache_sentinel") ? (Q = new Set(), e[30] = Q) : Q = e[30];
  const X = C6T(Q);
  let ee;
  e[31] !== p || e[32] !== W.kind || e[33] !== l ? (ee = p === void 0 || W.kind === "hidden" || !l ? void 0 : Thf(p), e[31] = p, e[32] = W.kind, e[33] = l, e[34] = ee) : ee = e[34];
  const te = ee;
  let ie, re;
  e[35] !== A || e[36] !== d || e[37] !== te ? (ie = () => {
    te === void 0 || d === void 0 || X.current.has(d) || (X.current.add(d), A.trackEvent("glass.apps_publish_pill_shown", {
      state: te
    }));
  }, re = [A, d, te], e[35] = A, e[36] = d, e[37] = te, e[38] = ie, e[39] = re) : (ie = e[38], re = e[39]), w6T(ie, re);
  const se = W.kind === "open-app";
  let oe;
  e[40] !== p || e[41] !== s || e[42] !== d || e[43] !== a || e[44] !== M || e[45] !== w ? (oe = () => p === void 0 ? null : RMc(m6T, {
    app: p,
    artifactCacheService: s,
    bcId: d,
    commandService: a,
    onOpen: M,
    previewTab: w
  }), e[40] = p, e[41] = s, e[42] = d, e[43] = a, e[44] = M, e[45] = w, e[46] = oe) : oe = e[46];
  let le;
  e[47] !== b || e[48] !== p || e[49] !== W ? (le = _e => {
    const {
      expanded: Ee,
      toggle: ye
    } = _e;
    return p === void 0 || W.kind === "hidden" ? null : RMc(y6T, {
      actions: b,
      app: p,
      expanded: Ee,
      model: W,
      onOpenDialog: () => S(!0),
      onToggleBanner: () => void ye()
    });
  }, e[47] = b, e[48] = p, e[49] = W, e[50] = le) : le = e[50];
  const ce = W.kind === "open-app" && W.unseen;
  let ae;
  e[51] !== le || e[52] !== ce ? (ae = {
    anchor: le,
    autoOpen: ce,
    type: "anchored",
    yieldsToAutoOpen: !0
  }, e[51] = le, e[52] = ce, e[53] = ae) : ae = e[53];
  let de;
  e[54] !== se || e[55] !== Y || e[56] !== oe || e[57] !== ae ? (de = {
    available: se,
    content: oe,
    eventKey: Y,
    id: hWi,
    presentation: ae
  }, e[54] = se, e[55] = Y, e[56] = oe, e[57] = ae, e[58] = de) : de = e[58];
  const ue = W.kind !== "hidden";
  let pe;
  e[59] !== ue ? (pe = {
    id: hWi,
    content: null,
    trayAnchorId: hWi,
    visible: ue
  }, e[59] = ue, e[60] = pe) : pe = e[60];
  let me;
  e[61] !== b || e[62] !== p || e[63] !== y || e[64] !== g ? (me = p === void 0 ? null : RMc(Df_, {
    actions: b,
    onOpenChange: S,
    open: y,
    runScope: g,
    view: p
  }), e[61] = b, e[62] = p, e[63] = y, e[64] = g, e[65] = me) : me = e[65];
  const fe = se && w !== void 0,
    be = p !== void 0 || f || h;
  let ge;
  return e[66] !== de || e[67] !== pe || e[68] !== me || e[69] !== fe || e[70] !== be ? (ge = {
    descriptor: de,
    pill: pe,
    dialog: me,
    replacesBrowserPreview: fe,
    holdsPublishSlot: be
  }, e[66] = de, e[67] = pe, e[68] = me, e[69] = fe, e[70] = be, e[71] = ge) : ge = e[71], ge;
}
function I6T() {
  return new Set();
}
var hWi,
  x6T = L({
    "use-apps-publish-followup-surface.react.js"() {
      "use strict";

      E(), lp(), Bm(), tQ(), g6T(), Nf_(), S6T(), a1c(), c1c(), hWi = "apps-publish";
    }
  });
import { c as cH_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as uH_, jsxs as A6T } from "./react-runtime/react/esm-jsx-runtime-production.js";