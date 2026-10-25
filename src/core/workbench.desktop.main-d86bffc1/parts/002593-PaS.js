function PaS(e) {
  const t = itn(119),
    {
      isRecording: n,
      isProcessing: i,
      isActivating: r,
      hasContent: s,
      hasAttachmentMedia: o,
      allowEmptyAttachmentSubmit: a,
      stream: c,
      recordingDuration: l,
      onMicClick: u,
      onMicHoldStart: h,
      onMicHoldEnd: p,
      onStopClick: g,
      onStartVoiceCall: f,
      onCancelClick: v,
      activeMode: b,
      submitTooltipShortcut: y,
      submitOverride: w,
      micDisabled: E,
      forceDisabled: x,
      showMicWhileRunning: A,
      forceMicWhileRunning: M,
      primarySubmitAction: D,
      isEditing: L
    } = e,
    O = o === void 0 ? !1 : o,
    F = a === void 0 ? !0 : a,
    H = x === void 0 ? !1 : x,
    B = A === void 0 ? !1 : A,
    G = M === void 0 ? !1 : M,
    j = L === void 0 ? !1 : L,
    q = Z_e.useContext(),
    z = q.isRunning,
    Y = F && O,
    Z = AZp(),
    X = E === !0 || H,
    K = !X && !r;
  let Q;
  t[0] !== u || t[1] !== p || t[2] !== h || t[3] !== K ? (Q = {
    enabled: K,
    onClick: u,
    onHoldEnd: p,
    onHoldStart: h
  }, t[0] = u, t[1] = p, t[2] = h, t[3] = K, t[4] = Q) : Q = t[4];
  const te = RaS(Q);
  let ee;
  t[5] !== r || t[6] !== X || t[7] !== te ? (ee = () => Tk(Hrm, {
    disabled: X,
    isActivating: r,
    isPrimary: !0,
    pointerHandlers: te
  }), t[5] = r, t[6] = X, t[7] = te, t[8] = ee) : ee = t[8];
  const ne = ee;
  let oe;
  t[9] !== b || t[10] !== H || t[11] !== s || t[12] !== j || t[13] !== D || t[14] !== y ? (oe = () => Tk(Yca, {
    activeMode: b,
    forceDisabled: H,
    hasContent: s,
    isEditing: j,
    primarySubmitAction: D,
    submitTooltipShortcut: y
  }), t[9] = b, t[10] = H, t[11] = s, t[12] = j, t[13] = D, t[14] = y, t[15] = oe) : oe = t[15];
  const ce = oe;
  let le;
  t[16] !== Z || t[17] !== r || t[18] !== X || t[19] !== te ? (le = Z ? null : Tk(Hrm, {
    disabled: X,
    isActivating: r,
    pointerHandlers: te
  }), t[16] = Z, t[17] = r, t[18] = X, t[19] = te, t[20] = le) : le = t[20];
  const ue = le;
  let de;
  t[21] !== ue ? (de = ke => rtn(Brm, {
    children: [ue, ke]
  }), t[21] = ue, t[22] = de) : de = t[22];
  const pe = de,
    fe = !H && !j && !ywr(D) ? f : void 0;
  let me;
  t[23] !== b || t[24] !== Y || t[25] !== H || t[26] !== s || t[27] !== j || t[28] !== D || t[29] !== pe || t[30] !== y ? (me = ke => {
    const Re = Tk(Yca, {
      activeMode: b,
      canSubmitWhenEmpty: Y,
      forceDisabled: H,
      hasContent: s,
      isEditing: j,
      primarySubmitAction: D,
      submitTooltipShortcut: y
    });
    return ke.includeMic ? pe(Re) : Re;
  }, t[23] = b, t[24] = Y, t[25] = H, t[26] = s, t[27] = j, t[28] = D, t[29] = pe, t[30] = y, t[31] = me) : me = t[31];
  const Ce = me;
  if (n) {
    let ke;
    t[32] === Symbol.for("react.memo_cache_sentinel") ? (ke = {
      className: "glass-euugli glass-1iyjqo2 glass-s83m0k glass-1t1x2f9"
    }, t[32] = ke) : ke = t[32];
    let Re;
    t[33] !== c ? (Re = Tk(MMn, {
      barColor: "var(--cursor-icon-tertiary)",
      barGap: 1.5,
      barHeight: 2,
      barRadius: 1,
      barWidth: 2,
      className: ke.className,
      fadeWidth: 28,
      height: 16,
      mode: "scroll",
      scrollSpeed: 72,
      sensitivity: .5,
      stream: c
    }), t[33] = c, t[34] = Re) : Re = t[34];
    let Ne;
    t[35] !== l ? (Ne = Tk("span", {
      className: "glass-2lah0s glass-19aaqeu glass-1wm8ruf glass-spwq11 glass-ss6m8b",
      children: l
    }), t[35] = l, t[36] = Ne) : Ne = t[36];
    let Ke;
    t[37] !== Re || t[38] !== Ne ? (Ke = rtn("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-13a6bvl glass-euugli glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-pkkfsy glass-b3r6kr",
      children: [Re, Ne]
    }), t[37] = Re, t[38] = Ne, t[39] = Ke) : Ke = t[39];
    const qe = Ke;
    let je;
    t[40] !== v || t[41] !== g ? (je = Tk(DaS, {
      onCancelClick: v,
      onStopClick: g
    }), t[40] = v, t[41] = g, t[42] = je) : je = t[42];
    let it;
    return t[43] !== qe || t[44] !== je ? (it = rtn("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-euugli glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-ehausa",
      children: [qe, je]
    }), t[43] = qe, t[44] = je, t[45] = it) : it = t[45], it;
  }
  if (i) {
    let ke;
    return t[46] !== b || t[47] !== s || t[48] !== j || t[49] !== D || t[50] !== y ? (ke = Tk(Yca, {
      activeMode: b,
      forceDisabled: !0,
      hasContent: s,
      isEditing: j,
      primarySubmitAction: D,
      showProcessingSpinner: !0,
      submitTooltipShortcut: y
    }), t[46] = b, t[47] = s, t[48] = j, t[49] = D, t[50] = y, t[51] = ke) : ke = t[51], ke;
  }
  if (!s && z) {
    if (G && !O) {
      let Ne;
      return t[52] !== Z || t[53] !== ne ? (Ne = Z ? null : ne(), t[52] = Z, t[53] = ne, t[54] = Ne) : Ne = t[54], Ne;
    }
    const ke = Y || B;
    let Re;
    return t[55] !== Ce || t[56] !== ke ? (Re = Ce({
      includeMic: ke
    }), t[55] = Ce, t[56] = ke, t[57] = Re) : Re = t[57], Re;
  }
  if (w) {
    let ke, Re, Ne, Ke, qe, je, it, Ge, Xe, Be;
    if (t[58] !== q.isExpanded || t[59] !== q.variant || t[60] !== w.tooltip || t[61] !== w.type) {
      Be = Symbol.for("react.early_return_sentinel");
      e: {
        if (Re = tce(W$t({
          variant: q.variant,
          isExpanded: q.isExpanded,
          size: "md",
          state: "disabled",
          color: void 0
        })), w.type === "loading") {
          let rt;
          t[72] !== w.tooltip ? (rt = Tk(cy, {
            title: w.tooltip
          }), t[72] = w.tooltip, t[73] = rt) : rt = t[73];
          let Ue;
          t[74] === Symbol.for("react.memo_cache_sentinel") ? (Ue = Tk(xx, {
            className: "glass-1wd3ewq",
            indeterminate: !0,
            size: "sm"
          }), t[74] = Ue) : Ue = t[74];
          const mt = Tk("span", {
            className: "glass-78zum5 glass-t0e3qv",
            children: Tk("button", {
              "aria-label": w.tooltip,
              className: ri("ui-prompt-input-submit-button", Re.className, "glass-47corl"),
              "data-size": "md",
              "data-state": "disabled",
              disabled: !0,
              style: {
                ...Re.style
              },
              type: "button",
              children: Ue
            })
          });
          let at;
          t[75] !== rt || t[76] !== mt ? (at = Tk(Zh, {
            content: rt,
            offset: 6,
            placement: "top",
            sameAxisOnly: !0,
            children: mt
          }), t[75] = rt, t[76] = mt, t[77] = at) : at = t[77], Be = at;
          break e;
        }
        ke = Zh, t[78] !== w.tooltip ? (je = Tk(cy, {
          title: w.tooltip
        }), t[78] = w.tooltip, t[79] = je) : je = t[79], it = 6, Ge = "top", Xe = !0, qe = "glass-78zum5 glass-t0e3qv", Ne = w.tooltip, Ke = ri("ui-prompt-input-submit-button", Re.className, "glass-47corl");
      }
      t[58] = q.isExpanded, t[59] = q.variant, t[60] = w.tooltip, t[61] = w.type, t[62] = ke, t[63] = Re, t[64] = Ne, t[65] = Ke, t[66] = qe, t[67] = je, t[68] = it, t[69] = Ge, t[70] = Xe, t[71] = Be;
    } else ke = t[62], Re = t[63], Ne = t[64], Ke = t[65], qe = t[66], je = t[67], it = t[68], Ge = t[69], Xe = t[70], Be = t[71];
    if (Be !== Symbol.for("react.early_return_sentinel")) return Be;
    let dt;
    t[80] !== Re.style ? (dt = {
      ...Re.style
    }, t[80] = Re.style, t[81] = dt) : dt = t[81];
    let et;
    t[82] !== j || t[83] !== D ? (et = Tk(Urm, {
      isEditing: j,
      primarySubmitAction: D
    }), t[82] = j, t[83] = D, t[84] = et) : et = t[84];
    let Qe;
    t[85] !== Ne || t[86] !== Ke || t[87] !== dt || t[88] !== et ? (Qe = Tk("button", {
      "aria-label": Ne,
      className: Ke,
      "data-size": "md",
      "data-state": "disabled",
      disabled: !0,
      style: dt,
      type: "button",
      children: et
    }), t[85] = Ne, t[86] = Ke, t[87] = dt, t[88] = et, t[89] = Qe) : Qe = t[89];
    let lt;
    t[90] !== qe || t[91] !== Qe ? (lt = Tk("span", {
      className: qe,
      children: Qe
    }), t[90] = qe, t[91] = Qe, t[92] = lt) : lt = t[92];
    let xe;
    return t[93] !== ke || t[94] !== je || t[95] !== it || t[96] !== Ge || t[97] !== Xe || t[98] !== lt ? (xe = Tk(ke, {
      content: je,
      offset: it,
      placement: Ge,
      sameAxisOnly: Xe,
      children: lt
    }), t[93] = ke, t[94] = je, t[95] = it, t[96] = Ge, t[97] = Xe, t[98] = lt, t[99] = xe) : xe = t[99], xe;
  }
  if (!s && Y) {
    let ke;
    return t[100] !== Y || t[101] !== Ce ? (ke = Ce({
      includeMic: Y
    }), t[100] = Y, t[101] = Ce, t[102] = ke) : ke = t[102], ke;
  }
  if (!s && fe !== void 0) {
    let ke;
    t[103] !== q.isExpanded || t[104] !== q.variant || t[105] !== fe ? (ke = Tk(xZp, {
      isExpanded: q.isExpanded,
      onClick: fe,
      variant: q.variant
    }), t[103] = q.isExpanded, t[104] = q.variant, t[105] = fe, t[106] = ke) : ke = t[106];
    let Re;
    return t[107] !== pe || t[108] !== ke ? (Re = pe(ke), t[107] = pe, t[108] = ke, t[109] = Re) : Re = t[109], Re;
  }
  if (!s) {
    let ke;
    return t[110] !== Z || t[111] !== ne || t[112] !== ce ? (ke = Z ? ce() : ne(), t[110] = Z, t[111] = ne, t[112] = ce, t[113] = ke) : ke = t[113], ke;
  }
  if (ywr(D)) {
    let ke;
    return t[114] !== ce ? (ke = ce(), t[114] = ce, t[115] = ke) : ke = t[115], ke;
  }
  let ye;
  return t[116] !== pe || t[117] !== ce ? (ye = pe(ce()), t[116] = pe, t[117] = ce, t[118] = ye) : ye = t[118], ye;
}
I();
var Xca = new Map();
function LaS(e, t) {
  return Xca.set(e, t), () => {
    Xca.get(e) === t && Xca.delete(e);
  };
}
Jt(), ro(), ut(), e_p(), I(), N2(), yye(), Il(), L1();
import { c as NaS } from "./react-runtime/react/esm-compiler-runtime-production.js";
I(), we();
import { c as OaS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function FaS(e) {
  return e.map(t => {
    const n = t.pullRequestState;
    return {
      entry: t,
      source: n,
      value: n.value
    };
  });
}
function BaS(e, t) {
  return e.length !== t.length ? !1 : e.every((n, i) => {
    const r = t[i];
    return r !== void 0 && n.entry === r.entry && n.source === r.source && n.value === r.value;
  });
}
function UaS(e, t) {
  const i = [...new Set(e.map(r => r.pullRequestState))].map(r => r.onChange(t));
  return t(), () => Mk(...i);
}
function $aS(e) {
  const t = OaS(4);
  let n;
  t[0] !== e ? (n = o => UaS(e, o), t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  return t[2] !== e ? (r = () => FaS(e), t[2] = e, t[3] = r) : r = t[3], Hen(i, r, BaS);
}
I(), mg(), Ov(), N2(), tUn(), yye(), eh(), wo(), dpr(), M_p();
import { c as Wrm } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as HaS, useRef as Grm, useState as jrm } from "./react-runtime/react/esm-index-production.js";
I(), I(), Il(), EH(), I(), mi();
import { useCallback as WaS, useMemo as Zca } from "./react-runtime/react/esm-index-production.js";
I();
function GaS(e) {
  const t = e.filter(i => i.length > 0),
    n = [];
  for (const [i, r] of t.entries()) for (const [s, o] of r.entries()) n.push({
    item: o,
    dividerAfter: i < t.length - 1 && s === r.length - 1
  });
  return n;
}
function Vrm(e) {
  return {
    rows: e,
    itemCount: e.length,
    dividerCount: e.reduce((t, n) => t + (n.dividerAfter ? 1 : 0), 0)
  };
}
function WVn(e) {
  return Vrm(GaS(e));
}
function qrm({
  entries: e,
  order: t,
  idOf: n
}) {
  const i = new Map(t.map((s, o) => [s, o])),
    r = e.flatMap(s => {
      const o = i.get(n(s));
      return o === void 0 ? [] : [{
        entry: s,
        slot: o
      }];
    });
  return r.sort((s, o) => s.slot - o.slot), [...r.map(({
    entry: s
  }) => s), ...e.filter(s => !i.has(n(s)))];
}
function jaS(e, t) {
  const n = e.flatMap((r, s) => r.map(o => ({
      item: o,
      section: s
    }))),
    i = qrm({
      entries: n,
      order: t,
      idOf: r => r.item.id
    });
  return Vrm(i.map((r, s) => {
    const o = i[s + 1];
    return {
      item: r.item,
      dividerAfter: o !== void 0 && o.section !== r.section
    };
  }));
}
var zrm = "No matching pull requests";
function VaS({
  enabled: e,
  hashPosition: t,
  itemCount: n,
  matchCount: i,
  statusText: r
}) {
  if (!(!e || t === null || i > 0)) return r !== void 0 ? r : n > 0 ? zrm : void 0;
}
function qaS(e, t) {
  const n = t.trim().toLowerCase();
  if (n.length === 0) return {};
  const i = n.replace(/^#/, "");
  if (/^\d+$/.test(i)) {
    if (e.label.replace(/^#/, "").startsWith(i)) {
      const a = e.label.startsWith("#") ? 1 : 0;
      return {
        labelMatch: [{
          start: a,
          end: a + i.length
        }]
      };
    }
    return e.searchText?.some(a => a.toLowerCase().includes(n)) ? {} : null;
  }
  const r = e.label.toLowerCase().indexOf(n);
  if (r !== -1) return {
    labelMatch: [{
      start: r,
      end: r + n.length
    }]
  };
  const s = e.description?.toLowerCase().indexOf(n);
  return s !== void 0 && s !== -1 ? {
    descriptionMatch: [{
      start: s,
      end: s + n.length
    }]
  } : e.searchText?.some(o => o.toLowerCase().includes(n)) ? {} : null;
}
function zaS({
  anchoredTraysEnabled: e,
  closeHashMenu: t,
  editor: n,
  hashMenu: i,
  hashPosition: r,
  hashQuery: s
}) {
  const o = i !== void 0 && e,
    a = pu(i?.onSelect),
    c = pu(r),
    l = pu(s),
    u = WaS(f => {
      const v = c.current;
      if (!n || n.isDestroyed || v === null) return;
      const b = v + 1 + l.current.length,
        y = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
      D6i(n, {
        uuid: y,
        type: "reference",
        label: f.label,
        rawText: f.referenceText,
        plainText: f.referenceText,
        chipIcon: f.chipIcon
      }, v, b), t(), a.current?.(f);
    }, [t, n, c, l, a]),
    h = Zca(() => {
      if (!o || r === null) return [];
      const f = i?.items ?? [],
        v = [];
      for (const b of f) {
        const y = qaS(b, s);
        y !== null && v.push({
          id: `hash-item-${b.id}`,
          name: b.label,
          description: b.description,
          type: "command",
          icon: b.icon ?? null,
          labelMatch: y.labelMatch,
          descriptionMatch: y.descriptionMatch,
          payload: b,
          onSelect: () => u(b)
        });
      }
      return v;
    }, [o, u, i?.items, r, s]),
    p = Zca(() => o ? WVn([h]) : null, [o, h]),
    g = VaS({
      enabled: o,
      hashPosition: r,
      itemCount: i?.items.length ?? 0,
      matchCount: h.length,
      statusText: i?.statusText
    });
  return Zca(() => ({
    enabled: o,
    anchoredModel: p,
    anchoredStatusText: g
  }), [p, g, o]);
}
N2();
var Krm = 100,
  KaS = 5 * 1e3,
  YaS = 60 * 1e3,
  Yrm = "Loading pull requests";
function XaS(e, t) {
  return e?.kind === "unavailable" ? 0 : t === "origin" ? KaS : YaS;
}
function ZaS({
  hasSource: e,
  result: t,
  isFetching: n,
  isError: i
}) {
  return e && !i && (t === void 0 || n) ? Yrm : i ? "Couldn\u2019t load pull requests" : t?.kind === "unavailable" ? "Connect GitHub to view pull requests" : void 0;
}
function Qca(e) {
  if (e === void 0) return;
  const t = RYd(e);
  if (t !== void 0) return {
    kind: "github",
    owner: t.owner,
    repo: t.repo
  };
  const n = ICt(e);
  if (n !== void 0 && icS(e)) return {
    kind: "origin",
    owner: n.owner,
    repo: n.name
  };
}
function Xrm(e) {
  return `${e.kind}:${e.owner.toLowerCase()}/${e.repo.toLowerCase()}`;
}
function Zrm(e, t) {
  return e.kind === "origin" ? `https://cursor.com/codebase/${e.owner.toLowerCase()}/${e.repo.toLowerCase()}/pull/${t}` : `https://github.com/${e.owner}/${e.repo}/pull/${t}`;
}
function QaS(e) {
  const t = /^#?(\d+)$/.exec(e.trim())?.[1];
  if (t === void 0) return;
  const n = Number(t);
  return Number.isSafeInteger(n) && n > 0 ? n : void 0;
}
function Qrm(e, t) {
  const n = String(t);
  return e.some(i => String(i.number).startsWith(n));
}
function JaS({
  number: e,
  result: t,
  isError: n
}) {
  return n ? `Couldn\u2019t look up pull request #${e}` : t === void 0 ? Yrm : t === null ? zrm : void 0;
}
function ecS({
  repository: e,
  cursorUserId: t
}) {
  if (e !== void 0) return e.kind === "github" ? {
    kind: "github",
    repository: e
  } : t === void 0 ? void 0 : {
    kind: "origin",
    repository: e,
    cursorUserId: t
  };
}
function tcS({
  repository: e,
  cursorUserId: t
}) {
  if (!Number.isSafeInteger(t) || t <= 0) throw new Error(`Origin pull request catalog requires a positive numeric account id, got ${t}`);
  return new _$p({
    repos: [new Tc({
      org: e.owner,
      name: e.repo
    })],
    filter: new xJt({
      kind: {
        case: "authorIs",
        value: new y$p({
          cursorUserId: BigInt(t)
        })
      }
    }),
    limit: Krm,
    sortField: d$p.UPDATED_AT,
    sortIsAsc: !1,
    skipTotalCount: !0
  });
}
function ncS({
  repository: e,
  changes: t
}) {
  return t.map(n => {
    const i = Zrm(e, n.number);
    return {
      id: Sw(i),
      number: n.number,
      title: n.title,
      url: i,
      status: rcS(n.status)
    };
  });
}
function icS(e) {
  const t = Doe(e);
  if (t === "") return !1;
  try {
    return new URL(t).hostname.toLowerCase() === xpo;
  } catch {
    return !1;
  }
}
function rcS(e) {
  switch (e) {
    case Ext.UNSPECIFIED:
      return;
    case Ext.DRAFT:
      return "draft";
    case Ext.OPEN:
      return "open";
    case Ext.MERGED:
      return "merged";
    case Ext.CLOSED:
      return "closed";
    default:
      {
        const t = e;
        return;
      }
  }
}
var scS = "open,closed,merged",
  Jrm = 15e3,
  ocS = 300,
  acS = 60 * 1e3,
  GVn = [];
async function ccS({
  aiService: e,
  authenticationService: t,
  source: n
}, i) {
  if (n.kind === "origin") {
    const c = await (await e.originClient()).getSectionOfChanges(tcS(n), {
      signal: i
    });
    return {
      kind: "ready",
      items: ncS({
        repository: n.repository,
        changes: c.changes
      })
    };
  }
  const {
      repository: r
    } = n,
    o = await (await t.dashboardClient()).getUserPullRequests({
      repositoryFilter: `${r.owner}/${r.repo}`,
      page: 1,
      pageSize: Krm,
      stateFilter: scS
    }, {
      signal: i
    });
  return !o.hasGitConnection || !o.currentUserLogin?.trim() ? {
    kind: "unavailable"
  } : {
    kind: "ready",
    items: o.pullRequests.map(a => ({
      id: Sw(a.url),
      number: a.number,
      title: a.title,
      url: a.url,
      status: K4n(a)
    }))
  };
}
function lcS(e) {
  const t = Wrm(45),
    {
      repoUrl: n,
      cursorUserId: i
    } = e,
    r = j7n(),
    s = qi(Xs),
    o = qi(ju);
  let a;
  t[0] !== n ? (a = Qca(n), t[0] = n, t[1] = a) : a = t[1];
  const c = a;
  let l;
  t[2] !== c ? (l = c === void 0 ? void 0 : Xrm(c), t[2] = c, t[3] = l) : l = t[3];
  const u = l,
    h = u === void 0 || r === "" ? void 0 : `${r}:${u}`;
  let p;
  t[4] !== i || t[5] !== c ? (p = ecS({
    repository: c,
    cursorUserId: i
  }), t[4] = i, t[5] = c, t[6] = p) : p = t[6];
  const g = p,
    f = u ?? "";
  let v;
  t[7] !== r || t[8] !== f ? (v = ["composer-hash-prs", r, f], t[7] = r, t[8] = f, t[9] = v) : v = t[9];
  let b;
  t[10] !== o || t[11] !== r || t[12] !== s || t[13] !== g ? (b = Z => {
    const {
      signal: X
    } = Z;
    if (g === void 0 || r === "") throw new Error("Cannot fetch pull requests without an account and repository");
    return Dhe(K => ccS({
      aiService: o,
      authenticationService: s,
      source: g
    }, K), {
      timeoutMs: Jrm,
      signal: X,
      onTimeoutMessage: "Pull request fetch timed out"
    });
  }, t[10] = o, t[11] = r, t[12] = s, t[13] = g, t[14] = b) : b = t[14];
  let y;
  t[15] !== g?.kind ? (y = Z => XaS(Z.state.data, g?.kind), t[15] = g?.kind, t[16] = y) : y = t[16];
  let w;
  t[17] !== v || t[18] !== b || t[19] !== y ? (w = {
    queryKey: v,
    queryFn: b,
    staleTime: y
  }, t[17] = v, t[18] = b, t[19] = y, t[20] = w) : w = t[20];
  const E = w;
  let x;
  t[21] !== E ? (x = {
    ...E,
    enabled: !1
  }, t[21] = E, t[22] = x) : x = t[22];
  const A = yb(x, hAt);
  let M;
  t[23] !== E ? (M = () => {
    hAt.fetchQuery(E).catch(ucS);
  }, t[23] = E, t[24] = M) : M = t[24];
  const D = M,
    L = Grm(!1);
  let O;
  t[25] !== D || t[26] !== g || t[27] !== h ? (O = () => {
    if (h !== void 0) {
      if (g === void 0) {
        L.current = !0;
        return;
      }
      L.current = !1, D();
    }
  }, t[25] = D, t[26] = g, t[27] = h, t[28] = O) : O = t[28];
  const F = O;
  let H, B;
  t[29] !== D || t[30] !== g || t[31] !== h ? (H = () => {
    L.current && h !== void 0 && g !== void 0 && (L.current = !1, D());
  }, B = [D, g, h], t[29] = D, t[30] = g, t[31] = h, t[32] = H, t[33] = B) : (H = t[32], B = t[33]), HaS(H, B);
  const G = A.data?.kind === "ready" ? A.data.items : GVn,
    j = A.data?.kind === "unavailable",
    q = h !== void 0;
  let z;
  t[34] !== A.data || t[35] !== A.isError || t[36] !== A.isFetching || t[37] !== q ? (z = ZaS({
    hasSource: q,
    result: A.data,
    isFetching: A.isFetching,
    isError: A.isError
  }), t[34] = A.data, t[35] = A.isError, t[36] = A.isFetching, t[37] = q, t[38] = z) : z = t[38];
  let Y;
  return t[39] !== F || t[40] !== h || t[41] !== G || t[42] !== j || t[43] !== z ? (Y = {
    items: G,
    sourceKey: h,
    unavailable: j,
    statusText: z,
    requestItems: F
  }, t[39] = F, t[40] = h, t[41] = G, t[42] = j, t[43] = z, t[44] = Y) : Y = t[44], Y;
}
function ucS() {}
var dcS = {
  queryKey: ["composer-hash-pr-lookup"],
  queryFn: () => Promise.reject(new Error("No pull request number to look up"))
};
function esm(e) {
  return ["composer-hash-pr-lookup", e.scopeKey, e.number];
}
function tsm(e, t, n, i) {
  if (e.session !== t) return e;
  const r = e.scopeKey === n ? e.items.filter(s => s.id !== i.id) : [];
  return {
    session: t,
    scopeKey: n,
    items: [...r, i]
  };
}
function hcS(e, t) {
  return t === void 0 ? null : {
    id: Sw(e.url),
    number: e.number,
    title: t.title,
    url: e.url,
    status: K4n(t)
  };
}
function nsm(e, t) {
  return {
    queryKey: esm(t),
    queryFn: ({
      signal: n
    }) => Dhe(async i => {
      const r = await e.getPullRequestStatusBatch([t.url], {
        callsite: "composer_hash_pr_lookup",
        signal: i
      });
      return hcS(t, r.get(t.url));
    }, {
      timeoutMs: Jrm,
      signal: n,
      onTimeoutMessage: "Pull request lookup timed out"
    }),
    staleTime: n => n.state.data ? acS : 0
  };
}
function pcS(e) {
  const t = Wrm(31),
    {
      repoUrl: n
    } = e,
    i = j7n(),
    r = b0(bYt);
  let s;
  t[0] !== n ? (s = Qca(n), t[0] = n, t[1] = s) : s = t[1];
  const o = s;
  let a;
  t[2] !== i || t[3] !== o ? (a = o === void 0 || i === "" ? void 0 : `${i}:${Xrm(o)}`, t[2] = i, t[3] = o, t[4] = a) : a = t[4];
  const c = a,
    l = R_p(ocS),
    [u, h] = jrm(void 0),
    p = Grm(0);
  let g;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    session: 0,
    scopeKey: void 0,
    items: GVn
  }, t[5] = g) : g = t[5];
  const [f, v] = jrm(g),
    b = u?.scopeKey === c ? u : void 0;
  let y;
  t[6] !== b || t[7] !== r ? (y = b === void 0 || r === void 0 ? dcS : nsm(r, b), t[6] = b, t[7] = r, t[8] = y) : y = t[8];
  let w;
  t[9] !== y ? (w = {
    ...y,
    enabled: !1
  }, t[9] = y, t[10] = w) : w = t[10];
  const E = yb(w, hAt);
  let x;
  t[11] !== f.items || t[12] !== f.scopeKey || t[13] !== f.session || t[14] !== l || t[15] !== o || t[16] !== r || t[17] !== c ? (x = (B, G) => {
    const j = QaS(B),
      q = f.session === p.current && f.scopeKey === c ? f.items : GVn;
    if (j === void 0 || o === void 0 || r === void 0 || c === void 0 || Qrm(G, j) || Qrm(q, j)) {
      l.cancel(), h(void 0);
      return;
    }
    const z = {
        scopeKey: c,
        number: j,
        url: Zrm(o, j)
      },
      Y = nsm(r, z),
      Z = p.current,
      X = hAt.getQueryData(esm(z));
    X && v(K => tsm(K, Z, z.scopeKey, X)), h(z), l.trigger(() => hAt.fetchQuery(Y).then(K => {
      K !== null && v(Q => tsm(Q, Z, z.scopeKey, K));
    }, gcS)).catch(mcS);
  }, t[11] = f.items, t[12] = f.scopeKey, t[13] = f.session, t[14] = l, t[15] = o, t[16] = r, t[17] = c, t[18] = x) : x = t[18];
  const A = x;
  let M;
  t[19] !== l ? (M = () => {
    l.cancel(), h(void 0), p.current = p.current + 1, v({
      session: p.current,
      scopeKey: void 0,
      items: GVn
    });
  }, t[19] = l, t[20] = M) : M = t[20];
  const D = M,
    L = b === void 0 ? void 0 : E.data,
    O = f.scopeKey === c ? f.items : GVn;
  let F;
  t[21] !== b || t[22] !== E.isError || t[23] !== E.isFetching || t[24] !== L ? (F = b === void 0 ? void 0 : JaS({
    number: b.number,
    result: L,
    isError: E.isError && !E.isFetching
  }), t[21] = b, t[22] = E.isError, t[23] = E.isFetching, t[24] = L, t[25] = F) : F = t[25];
  let H;
  return t[26] !== O || t[27] !== A || t[28] !== D || t[29] !== F ? (H = {
    items: O,
    statusText: F,
    lookUp: A,
    reset: D
  }, t[26] = O, t[27] = A, t[28] = D, t[29] = F, t[30] = H) : H = t[30], H;
}
function mcS() {}
function gcS() {}
I(), N2(), Il();
function fcS(e, t) {
  for (const n of e) {
    const i = n.value?.value,
      r = i?.repoUrl ?? n.entry.repoUrl ?? RCt(i?.prUrl);
    if (r !== void 0) {
      if (Qca(r) !== void 0) return r;
      const s = i?.prUrl === void 0 ? void 0 : Fq(i.prUrl);
      return (s === void 0 ? void 0 : t.find(a => Ypo(s).some(c => _Fn(c, a)))) ?? r;
    }
  }
  return t.length === 1 ? t[0] : void 0;
}
function vcS({
  currentRepoUrl: e,
  itemRepoUrl: t,
  itemPrUrl: n
}) {
  if (e === void 0 || t === void 0 || _Fn(e, t)) return !0;
  const i = n === void 0 ? void 0 : Fq(n);
  return i !== void 0 && Ypo(i).some(r => _Fn(e, r));
}
function _cS(e) {
  const t = `#${e.number}`;
  return {
    id: e.id,
    label: t,
    description: e.title,
    searchText: [String(e.number), e.title],
    referenceText: e.url
  };
}
I(), mi(), I(), Zhr();
import { jsx as bcS } from "./react-runtime/react/esm-jsx-runtime-production.js";
var ycS = {
  name: "git-pull-request",
  color: "secondary",
  label: "pull request"
};
function ScS(e) {
  const t = S$o(e.status) ?? ycS;
  return {
    ..._cS(e),
    icon: bcS(ki, {
      name: t.name,
      size: "sm",
      color: t.color,
      "aria-label": t.label
    }),
    chipIcon: {
      name: t.name,
      color: t.color
    }
  };
}
I();
function ism({
  preferredItems: e,
  fallbackItems: t
}) {
  const n = new Set(),
    i = [];
  for (const r of [...e, ...t]) n.has(r.id) || (n.add(r.id), i.push(r));
  return i;
}
function kcS(e, t) {
  const {
    item: n,
    authoritativeTitle: i,
    authoritativeStatus: r
  } = e;
  if (t === void 0) return n;
  const s = t.title.trim();
  return {
    ...n,
    title: i ?? (s.length > 0 ? s : n.title),
    status: r ?? t.status ?? n.status
  };
}
function wcS({
  preferredItems: e,
  fallbackItems: t
}) {
  const n = new Map(t.map(r => [r.id, r])),
    i = e.map(r => kcS(r, n.get(r.item.id)));
  return ism({
    preferredItems: i,
    fallbackItems: t
  });
}
I();
import { useContext as CcS } from "./react-runtime/react/esm-index-production.js";
I(), xo(), Ls(), Na();
import { createContext as TcS } from "./react-runtime/react/esm-index-production.js";
I(), qp();
function rsm({
  membershipType: e,
  subscriptionStatus: t,
  isEnterpriseTeam: n,
  teamName: i
}) {
  const r = i?.trim();
  switch (e) {
    case Ji.ENTERPRISE:
      return r && r.length > 0 ? r : n ? "Enterprise Plan" : "Team Plan";
    case Ji.ULTRA:
      return "Ultra Plan";
    case Ji.PRO_PLUS:
      return t === "trialing" ? "Pro+ Trial" : "Pro+ Plan";
    case Ji.PRO:
      return t === "trialing" ? "Pro Trial" : "Pro Plan";
    case Ji.FREE_TRIAL:
      return "Pro Trial";
    case Ji.FREE:
      return "Free Plan";
    case Ji.PRO_STUDENT:
      return "Pro Plan";
    case Ji.EXPRESS:
      return "Start Plan";
    case Ji.PREMIUM:
      return "Premium Plan";
    case Ji.PLUS:
      return "Plus Plan";
    case Ji.SUPER:
      return "Super Plan";
    case Ji.UNIFIED_ULTRA:
      return "Ultra Plan";
    default:
      return "Free Plan";
  }
}
wo(), V7n(), _Kt(), I(), mA();
var ssm = 384,
  EcS = {
    defaultRatio: .5,
    minPx: ssm,
    maxPx: 1 / 0,
    storageKey: "glass/editorPanelRatio"
  },
  $0C = EcS.minPx,
  osm = ssm,
  H0C = Math.floor(osm * 2 / 3),
  IcS = 40,
  W0C = osm + IcS;
I();
import "./react-runtime/react/esm-compiler-runtime-production.js";
import "./react-runtime/react/esm-index-production.js";
I(), Sn(), Mn(), nt(), Sn();
var xcS = vn("glassConfigurationService"),
  Swr = class {
    constructor(e) {
      this._configurationService = e, this.onDidChangeConfiguration = this._configurationService.onDidChangeConfiguration;
    }
    get isDisposed() {
      return this._configurationService.isDisposed === !0;
    }
    get vscodeService() {
      return this._configurationService;
    }
    getValue(e, t) {
      return this._configurationService.getValue(e, t);
    }
    updateValue(e, t, n, i, r) {
      return this._configurationService.updateValue(e, t, n, i, r);
    }
    inspect(e, t) {
      return this._configurationService.inspect(e, t);
    }
  };
Swr = re([C(0, qt)], Swr), un(xcS, Swr, 1), lHo(), I();
import "./react-runtime/react/esm-jsx-runtime-production.js";
var AcS = TcS(null);
function RcS() {
  return CcS(AcS);
}
var McS = new zd([]);
function DcS(e) {
  const t = NaS(46),
    {
      agentReference: n,
      isEligible: i
    } = e,
    r = RcS()?.numericId,
    s = rVn(n?.pullRequestStates ?? McS),
    o = $aS(s),
    {
      repoUrls: a
    } = kJp(n?.header);
  let c;
  t[0] !== o || t[1] !== a ? (c = fcS(o, a), t[0] = o, t[1] = a, t[2] = c) : c = t[2];
  const l = c;
  let u;
  t[3] !== l || t[4] !== r ? (u = {
    repoUrl: l,
    cursorUserId: r
  }, t[3] = l, t[4] = r, t[5] = u) : u = t[5];
  const h = lcS(u);
  let p;
  t[6] !== l ? (p = {
    repoUrl: l
  }, t[6] = l, t[7] = p) : p = t[7];
  const g = pcS(p);
  let f;
  if (t[8] !== l || t[9] !== o) {
    let Q;
    t[11] !== l ? (Q = te => {
      const ee = te.value?.value,
        ne = ee?.prUrl;
      if (ee === void 0 || ne === void 0) return [];
      const oe = Fq(ne);
      if (oe === void 0) return [];
      const ce = ee.repoUrl ?? te.entry.repoUrl ?? RCt(ne);
      return vcS({
        currentRepoUrl: l,
        itemRepoUrl: ce,
        itemPrUrl: ne
      }) ? [{
        number: Number.parseInt(oe.prNumber, 10),
        prUrl: ne,
        snapshot: te,
        state: ee
      }] : [];
    }, t[11] = l, t[12] = Q) : Q = t[12], f = o.flatMap(Q), t[8] = l, t[9] = o, t[10] = f;
  } else f = t[10];
  const v = f;
  let b;
  t[13] !== v ? (b = v.map(PcS), t[13] = v, t[14] = b) : b = t[14];
  const w = CVy(b);
  let E;
  if (t[15] !== v || t[16] !== w) {
    let Q;
    t[18] !== w ? (Q = te => {
      const {
          number: ee,
          prUrl: ne,
          snapshot: oe,
          state: ce
        } = te,
        le = ce.title?.trim(),
        ue = ce.branchName.trim() || oe.entry.branchName.trim(),
        de = w.get(ne.trim()) ?? K4n(ce),
        pe = le || ue || `Pull request #${ee}`;
      return {
        item: {
          id: Sw(ne),
          number: ee,
          title: pe,
          url: ne,
          status: de
        },
        authoritativeTitle: le,
        authoritativeStatus: de
      };
    }, t[18] = w, t[19] = Q) : Q = t[19], E = v.map(Q), t[15] = v, t[16] = w, t[17] = E;
  } else E = t[17];
  const x = E,
    A = i && h.sourceKey !== void 0 && !h.unavailable;
  let M;
  t[20] !== x || t[21] !== h.items ? (M = wcS({
    preferredItems: x,
    fallbackItems: h.items
  }), t[20] = x, t[21] = h.items, t[22] = M) : M = t[22];
  const D = M;
  let L;
  t[23] !== g.items || t[24] !== D ? (L = g.items.length === 0 ? D : ism({
    preferredItems: D,
    fallbackItems: g.items
  }), t[23] = g.items, t[24] = D, t[25] = L) : L = t[25];
  const O = L;
  let F;
  t[26] !== O ? (F = O.map(ScS), t[26] = O, t[27] = F) : F = t[27];
  const H = F,
    B = h.requestItems,
    G = g.reset;
  let j;
  t[28] !== A || t[29] !== B || t[30] !== G ? (j = () => {
    A && (G(), B());
  }, t[28] = A, t[29] = B, t[30] = G, t[31] = j) : j = t[31];
  const q = j,
    z = g.lookUp;
  let Y;
  t[32] !== A || t[33] !== z || t[34] !== D ? (Y = Q => {
    A && z(Q, D);
  }, t[32] = A, t[33] = z, t[34] = D, t[35] = Y) : Y = t[35];
  const Z = Y;
  let X;
  t[36] !== h.sourceKey || t[37] !== h.statusText || t[38] !== A || t[39] !== Z || t[40] !== q || t[41] !== H || t[42] !== g.statusText ? (X = A ? {
    items: H,
    source: h.sourceKey !== void 0 ? {
      scopeKey: h.sourceKey,
      onRequestItems: q,
      onQueryChange: Z
    } : void 0,
    statusText: g.statusText ?? h.statusText
  } : void 0, t[36] = h.sourceKey, t[37] = h.statusText, t[38] = A, t[39] = Z, t[40] = q, t[41] = H, t[42] = g.statusText, t[43] = X) : X = t[43];
  let K;
  return t[44] !== X ? (K = {
    hashMenu: X
  }, t[44] = X, t[45] = K) : K = t[45], K;
}
function PcS(e) {
  return e.prUrl;
}
I(), mi(), I();
var LcS = {
    image: "Image",
    attachments: "Files",
    "cloud-files": "Files"
  },
  asm = "image/*,.pdf,.md,.markdown,.txt,.csv,.json,.har,.xml,.yaml,.yml,.toml,.ini,.log,.doc,.docx,.xls,.xlsx",
  NcS = `${asm},video/*,.mp4,.webm,.mov,.mkv,.avi,.m4v`;
import { useRef as OcS } from "./react-runtime/react/esm-index-production.js";
import { jsx as csm, Fragment as FcS, jsxs as BcS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function UcS({
  plusOpen: e,
  onTogglePlus: t,
  plusListboxId: n,
  plusTriggerRef: i,
  fileInputRef: r,
  filePickerMode: s = "image",
  includeVideoAttachments: o = !0,
  onAttachmentSelect: a,
  onImageSelect: c,
  disabled: l,
  iconName: u
}) {
  const h = OcS(null),
    p = r ?? h,
    g = pu(a ?? c);
  return BcS(FcS, {
    children: [csm(PIv, {
      buttonProps: {
        "aria-controls": e ? n : void 0,
        "aria-expanded": e,
        "aria-haspopup": "listbox",
        onClick: t,
        ref: i
      },
      disabled: l ?? !1,
      iconName: u,
      isOpen: e
    }), csm("input", {
      accept: s === "attachments" ? o ? NcS : asm : s === "cloud-files" ? void 0 : "image/*",
      multiple: !0,
      onChange: y => {
        const w = y.target.files;
        w && w.length > 0 && g.current?.(w), y.target.value = "";
      },
      ref: p,
      style: {
        display: "none"
      },
      type: "file"
    })]
  });
}
I();
import { useCallback as $cS } from "./react-runtime/react/esm-index-production.js";
I(), mi();
import { useCallback as OAt, useMemo as pme, useRef as HcS, useState as lsm } from "./react-runtime/react/esm-index-production.js";
I();
var kwr = {
    root: {
      kGuDYH: "glass-11wthnw",
      kLWn49: "glass-1ja60sm",
      kb6lSQ: "glass-vu1jfw",
      $$css: !0
    }
  },
  WcS = {
    border: {
      k5JduY: "glass-1s928wv",
      kwXMNM: "glass-1j6awrg",
      k3foIR: "glass-1m1drc7",
      kLxBhq: "glass-nbfe2x",
      k8Iv0R: "glass-1xrz1ek",
      kH8cDV: "glass-17cx49",
      kDVEDD: "glass-itxdhh",
      kUfP38: "glass-1k48kgn",
      kbMawA: "glass-1o7vem3",
      kloYau: "glass-2q1x1w",
      $$css: !0
    }
  };
I(), mi();
import { jsx as wwr, jsxs as GcS } from "./react-runtime/react/esm-jsx-runtime-production.js";
var jcS = {
  input: {
    kzqmXN: "glass-h8yej3",
    k7Eaqz: "glass-euugli",
    kysU6D: "glass-jyslct",
    kWkggS: "glass-jbqb8w",
    kPef9Z: "glass-1ejq31n",
    kSWEuD: "glass-11pwa6s",
    kfdmCh: "glass-1sy0etr",
    k4WBpm: "glass-1b16gh4",
    k3XXqK: "glass-1t137rt",
    kLKAdn: "glass-exx8yu",
    kpe85a: "glass-1xpa7k",
    kGO01o: "glass-18d9i69",
    kE3dHu: "glass-1uhho1l",
    kMwMTN: "glass-1wd3ewq",
    kMv6JI: "glass-jb2p0i",
    k8Qsv1: "glass-ltfok3",
    $$css: !0
  }
};