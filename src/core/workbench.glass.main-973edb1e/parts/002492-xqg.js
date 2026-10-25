function xqg(t) {
  switch (t.kind) {
    case "local":
      return {
        kind: "local",
        id: t.id
      };
    case "cloud":
      return t.view === void 0 ? {
        kind: "cloud",
        id: t.id
      } : void 0;
    case "project":
      return;
  }
}
function Aqg(t) {
  const e = uX(t);
  if (e !== void 0) return xqg(e);
  if (!t.startsWith(`${Mt.cursorAgent}:`)) return;
  const n = RKt(st.parse(t));
  return n.kind === "agent-link" ? xqg(n.target) : void 0;
}
function Rqg(t) {
  return Aqg(t);
}
function Pqg(t) {
  if (t.href !== void 0) {
    const e = Aqg(t.href);
    if (e !== void 0) return e;
  }
  if (t.agentId !== void 0) return Rqg(t.agentId);
}
function xG0(t) {
  return `glass-chat-link:${t}`;
}
var BTs,
  J7l = L({
    "chatLinkDrag.js"() {
      "use strict";

      E(), Yi(), Sn(), R2(), BTs = class {
        constructor(t) {
          this.placeable = t, this.kind = "chat-link";
        }
        get agentId() {
          return this.placeable.id;
        }
      };
    }
  });
import { createContext as AG0 } from "./react-runtime/react/esm-index-production.js";
var e8l,
  Mqg = L({
    "chatLinkDragContext.react.js"() {
      "use strict";

      E(), e8l = AG0(!1);
    }
  });
import { createContext as RG0, useCallback as Dqg, useContext as Nqg, useEffect as PG0, useSyncExternalStore as MG0 } from "./react-runtime/react/esm-index-production.js";
function DG0(t) {
  const e = Nqg(UTs),
    n = Dqg(r => e === void 0 || t === void 0 ? Oqg : e.subscribe(t, r), [t, e]),
    i = Dqg(() => e !== void 0 && t !== void 0 && e.has(t), [t, e]);
  return MG0(n, i, i);
}
function t8l(t) {
  const e = Nqg(UTs);
  PG0(() => {
    if (e === void 0 || t === void 0) return;
    const n = e.add(t);
    return () => n.dispose();
  }, [t, e]);
}
var Lqg,
  UTs,
  Oqg,
  QOi = L({
    "chatsOnTiles.react.js"() {
      "use strict";

      E(), Ve(), Lqg = class {
        constructor() {
          this._surfaceCounts = new Map(), this._listeners = new Map();
        }
        has(t) {
          return this._surfaceCounts.has(t);
        }
        add(t) {
          const e = this._surfaceCounts.get(t) ?? 0;
          return this._surfaceCounts.set(t, e + 1), e === 0 && this._fire(t), On(() => {
            const n = (this._surfaceCounts.get(t) ?? 1) - 1;
            if (n > 0) {
              this._surfaceCounts.set(t, n);
              return;
            }
            this._surfaceCounts.delete(t), this._fire(t);
          });
        }
        subscribe(t, e) {
          const n = this._listeners.get(t) ?? new Set();
          return this._listeners.set(t, n), n.add(e), () => {
            n.delete(e), n.size === 0 && this._listeners.get(t) === n && this._listeners.delete(t);
          };
        }
        _fire(t) {
          for (const e of [...(this._listeners.get(t) ?? [])]) e();
        }
      }, UTs = RG0(void 0), Oqg = () => {};
    }
  });
import { useContext as NG0, useId as LG0, useMemo as OG0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as ZOi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Fqg(t) {
  t.preventDefault();
}
function FG0(t) {
  const e = LG0(),
    n = OG0(() => new BTs(t), [t]),
    {
      isDragging: i,
      listeners: r,
      setNodeRef: s
    } = zOi({
      id: xG0(e),
      data: n
    });
  return {
    isDragging: i,
    listeners: r,
    setNodeRef: s,
    sourceProps: {
      "data-chat-link-drag-source": "",
      "data-chat-link-dragging": i ? "true" : void 0,
      draggable: !1,
      onDragStart: Fqg
    }
  };
}
function BG0({
  placeable: t,
  children: e
}) {
  const n = FG0(t);
  return e(n);
}
function Bqg({
  placeable: t,
  children: e
}) {
  return !NG0(e8l) || t === void 0 ? e(void 0) : ZOi(BG0, {
    placeable: t,
    children: e
  });
}
function n8l({
  href: t,
  agentId: e,
  children: n
}) {
  return ZOi(Bqg, {
    placeable: Pqg({
      href: t,
      agentId: e
    }),
    children: n
  });
}
function UG0(t) {
  return t ? {
    opacity: .5
  } : void 0;
}
function i8l({
  href: t,
  agentId: e,
  children: n
}) {
  const i = Pqg({
      href: t,
      agentId: e
    }),
    r = DG0(i?.id);
  return ZOi(Bqg, {
    placeable: r ? void 0 : i,
    children: s => s === void 0 ? r ? ZOi("span", {
      "data-chat-link-on-tile": "",
      draggable: !1,
      onDragStart: Fqg,
      children: n
    }) : n : ZOi("span", {
      ...s.listeners,
      ...s.sourceProps,
      ref: s.setNodeRef,
      style: UG0(s.isDragging),
      children: n
    })
  });
}
var JOi = L({
  "chatLinkDragSource.react.js"() {
    "use strict";

    E(), nee(), J7l(), Mqg(), QOi();
  }
});
import { createContext as Uqg, useCallback as jG0, useContext as jqg, useEffect as $G0, useMemo as $qg, useState as Hqg } from "./react-runtime/react/esm-index-production.js";
import { jsx as Cme } from "./react-runtime/react/esm-jsx-runtime-production.js";
function HG0() {
  return jqg(o8l);
}
function Wqg(t, e) {
  const n = H5e(t).trim(),
    i = e.kind === "cloud" && e.view !== void 0 && (n === `${e.id}/${e.view}` || n === `${e.id}#${e.view}`);
  if (!(!n || n === e.id || i)) return n;
}
function Gqg({
  fallbackName: t,
  headerName: e,
  preferHeaderName: n = !1,
  target: i
}) {
  return n ? (e?.trim() || H5e(t).trim() || i.id).replace(/^@/, "") : Wqg(t, i) !== void 0 ? t : e || H5e(t).trim() || i.id;
}
function r8l(t, e) {
  const n = t?.subagentRunsByParentToolCallId;
  return n ? (n instanceof Map ? Array.from(n.values()) : Object.values(n)).find(r => {
    const s = r.subagentId?.trim();
    return s === e || s !== void 0 && GAn(t, s) === e;
  }) : void 0;
}
function WG0({
  childHeader: t,
  hostAgentId: e,
  hostState: n,
  targetId: i
}) {
  const r = e && e !== i && (r8l(n, i) !== void 0 || rxi(n).includes(i)) ? e : void 0,
    s = t?.subagentParentId?.trim();
  return r ?? (s || void 0);
}
function GG0({
  hostState: t,
  subagentParentId: e,
  target: n
}) {
  return n.kind === "cloud" && !!(e?.trim() || r8l(t, n.id));
}
function qqg({
  fallbackName: t,
  headerName: e,
  hostState: n,
  target: i
}) {
  const r = e?.trim();
  return (r && r !== wG ? r : Wqg(t, i) || r8l(n, i.id)?.title?.trim()) || void 0;
}
function qG0(t) {
  const e = H5e(t);
  if (!/\+\d+|[\u2212-]\d+/.test(e)) return t;
  const n = new Map();
  return e.split(zqg).map(i => {
    const r = (n.get(i) ?? 0) + 1;
    n.set(i, r);
    const s = `${i}#${r}`;
    return /^\+\d+$/.test(i) ? Cme("span", {
      style: {
        color: wWr.gitAddedPrimary
      },
      children: i
    }, s) : /^[\u2212-]\d+$/.test(i) ? Cme("span", {
      style: {
        color: wWr.gitRemovedPrimary
      },
      children: i
    }, s) : i;
  });
}
function zG0({
  colorizeDiffCounts: t = !1,
  fallbackName: e,
  preferHeaderName: n = !1,
  target: i
}) {
  const r = jqg(s8l),
    s = Gqg({
      fallbackName: e,
      headerName: r,
      preferHeaderName: n,
      target: i
    });
  return t ? qG0(s) : s;
}
function VG0({
  canOpenChanges: t,
  prLifecycle: e,
  prUrl: n,
  target: i
}) {
  const r = n?.trim();
  if (r) {
    const s = sV(r),
      o = s ? `PR #${s}` : "Pull Request",
      a = eZt(e),
      l = a?.label;
    return {
      kind: "pullRequest",
      iconConfig: a ?? Vqg,
      prUrl: r,
      text: o,
      title: l ? `${o} \xB7 ${l.charAt(0).toUpperCase()}${l.slice(1)}` : o
    };
  }
  if (!(!t || i.kind !== "cloud")) return i.view === "desktop" ? {
    kind: "agentView",
    iconName: "device-desktop",
    target: i,
    text: "Desktop",
    title: "Open Desktop"
  } : {
    kind: "agentView",
    iconName: "plus-minus",
    target: {
      kind: "cloud",
      id: i.id,
      view: "changes"
    },
    text: "Review changes",
    title: "Review changes"
  };
}
function jTs(t) {
  return Kqg.has(t.trim().toLowerCase().replaceAll("_", "-"));
}
function KG0(t, e) {
  const n = Ias(t, e),
    i = n?.subagentType?.type;
  if (i?.case === "custom" && jTs(i.value.name)) return;
  const r = n?.modelId?.trim();
  if (r) return {
    modelId: r,
    isComputerUse: i?.case === "computerUse"
  };
}
function YG0(t, e) {
  for (const n of e) {
    const i = n.variants?.find(s => s.legacySlug === t);
    if (!i) continue;
    const r = (i.displayNameOutsidePicker ?? i.displayName)?.trim();
    return r && dci({
      value: r
    }).replace(/\s+/g, " ").trim() || void 0;
  }
}
function XG0(t) {
  const e = t.modelConfig?.modelName?.trim();
  return e && e !== sxi ? e : t.modelConfig?.selectedModels?.[0]?.modelId?.trim() || void 0;
}
function QG0(t) {
  const e = t.trim().toLowerCase().replaceAll("_", "-");
  return e === "computeruse" || e === "computer-use";
}
function ZG0(t, e) {
  const n = Ias(t, e)?.subagentType?.type;
  return n?.case === "custom" && jTs(n.value.name);
}
function JG0(t, e, n) {
  let i = t?.modelId,
    r = t?.isComputerUse === !0;
  if (!i) {
    const s = n?.headerSubagentTypeName?.trim(),
      o = n?.composerSubagentTypeName?.trim(),
      a = s !== void 0 && s !== "" && jTs(s) || o !== void 0 && o !== "" && jTs(o),
      l = o || s;
    if (!l || a) return;
    i = n?.modelId?.trim() || void 0, r = QG0(l);
  }
  if (i) return {
    id: "model",
    icon: {
      modelName: i
    },
    text: r ? "Computer Use" : YG0(i, e) ?? FMn(i, e)
  };
}
function eq0({
  action: t,
  openerService: e
}) {
  switch (t.kind) {
    case "pullRequest":
      return Cme(I7l, {
        ariaLabel: `Open ${t.title}`,
        icon: Cme(nOi, {
          iconConfig: t.iconConfig
        }),
        onActivate: () => {
          e.open(st.parse(t.prUrl), {
            fromUserGesture: !0
          }).catch(Sr);
        },
        text: t.text,
        title: t.title
      });
    case "agentView":
      return Cme(I7l, {
        ariaLabel: t.title,
        icon: Cme($t, {
          color: "tertiary",
          name: t.iconName,
          size: "sm"
        }),
        onActivate: () => {
          e.open(AKt(t.target), {
            fromUserGesture: !0
          }).catch(Sr);
        },
        text: t.text,
        title: t.title
      });
  }
}
function tq0(t, e, n) {
  const i = jh(no),
    r = n ? i?.getComposerDataIfLoaded(t.id) : void 0,
    [s, o] = Hqg(void 0),
    a = n && i !== void 0 && r === void 0 && s?.id !== t.id;
  $G0(() => {
    if (!a || !i) return;
    let c = !1;
    return i.getComposerHandleById(t.id).then(u => {
      const d = u ? i.getComposerData(u) : void 0;
      !c && d && o({
        id: t.id,
        data: d
      });
    }).catch(Sr), () => {
      c = !0;
    };
  }, [i, a, t.id]);
  const l = n ? r ?? (s?.id === t.id ? s.data : void 0) : void 0;
  if (l) return {
    headerSubagentTypeName: e.subagentTypeName,
    composerSubagentTypeName: l.subagentInfo?.subagentTypeName,
    modelId: XG0(l)
  };
}
function nq0({
  canOpenChanges: t,
  header: e,
  hostState: n,
  target: i,
  title: r
}) {
  const s = v7l(e),
    o = Gm(e.prUrl)?.trim() || void 0,
    a = ZAt(o),
    l = Qe(oc),
    c = Qe(Om),
    u = KG0(n, i.id),
    d = i.kind === "local" && u === void 0 && !ZG0(n, i.id),
    h = tq0(i, e, d),
    p = JG0(u, c.getAvailableDefaultModels(), h),
    f = p ? [...(s ?? []), p] : s ?? [],
    g = VG0({
      canOpenChanges: t,
      prLifecycle: a,
      prUrl: o,
      target: i
    });
  return Cme(yTs, {
    copyableMetadata: !0,
    detailRows: f,
    leading: Cme(T7l, {
      title: r
    }),
    trailing: g ? Cme(eq0, {
      action: g,
      openerService: l
    }) : null
  });
}
function iq0(t, e) {
  return t.host === e.host && t.target === e.target;
}
function rq0(t, e, n, i) {
  const r = t?.agents,
    s = $qg(() => r && (a => r.onChange(a)), [r]),
    o = jG0(() => ({
      host: n ? t?.getAgentHeader(n) : void 0,
      target: t?.getAgentHeader(e)
    }), [t, i, n, e]);
  return Lp(s, o, {
    isEqual: iq0
  });
}
function sq0({
  anchor: t,
  fallbackName: e,
  hostAgentId: n,
  href: i,
  target: r
}) {
  const s = jh(oa),
    [o, a] = Hqg(!1),
    l = $qg(() => o && r.kind === "cloud" ? [r.id] : [], [o, r.id, r.kind]),
    c = sZt(l, o ? s : void 0, "header").loadRevision,
    u = rq0(s, r.id, n, c),
    d = Gm(u.target?.name)?.trim(),
    h = o || qqg({
      fallbackName: e,
      headerName: d,
      hostState: void 0,
      target: r
    }) === void 0,
    p = Gm(h ? u.host?.conversationState : void 0),
    f = qqg({
      fallbackName: e,
      headerName: d,
      hostState: p,
      target: r
    });
  if (!s) return Cme(i8l, {
    href: i,
    children: t
  });
  const g = u.target ? WG0({
      childHeader: u.target,
      hostAgentId: u.host?.id,
      hostState: p,
      targetId: r.id
    }) : void 0,
    _ = u.target && f ? Cme(nq0, {
      canOpenChanges: GG0({
        hostState: p,
        subagentParentId: g,
        target: r
      }),
      header: u.target,
      hostState: p,
      target: r,
      title: f
    }) : Gqg({
      fallbackName: e,
      headerName: f,
      target: r
    });
  return Cme(i8l, {
    href: i,
    children: Cme(o8l.Provider, {
      value: u.target,
      children: Cme(s8l.Provider, {
        value: f,
        children: Cme(vB, {
          "aria-label": f ? `${f} details` : "Subagent details",
          content: _,
          maxHeight: "min(70dvh, 560px)",
          maxWidth: 280,
          onOpenChange: b => {
            b && a(!0);
          },
          placement: "bottom-start",
          scrollbarVisibility: "hover",
          width: "max-content",
          children: t
        })
      })
    })
  });
}
var s8l,
  o8l,
  zqg,
  Vqg,
  Kqg,
  oq0 = L({
    "SubagentLinkHoverCard.react.js"() {
      "use strict";

      E(), Rt(), bi(), hci(), Sn(), R$g(), _7l(), STs(), ENn(), zo(), KV(), aut(), vme(), Nc(), kc(), qAn(), Hl(), JOi(), R2(), ul(), vb(), uze(), qf(), z_s(), s8l = Uqg(void 0), o8l = Uqg(void 0), zqg = /(\+\d+|[\u2212-]\d+)/g, Vqg = {
        name: "git-pull-request",
        color: "tertiary",
        label: "pull request"
      }, Kqg = new Set(["bugbot", "security-review"]);
    }
  });
import { useCallback as Yqg, useMemo as Xqg } from "./react-runtime/react/esm-index-production.js";
import { jsx as Tme, Fragment as Qqg, jsxs as Zqg } from "./react-runtime/react/esm-jsx-runtime-production.js";
function a8l(t) {
  const e = HG0(),
    n = jh(oa),
    i = n?.agents,
    r = Xqg(() => i && (o => i.onChange(o)), [i]),
    s = Yqg(() => e?.id === t ? e : n?.getAgentHeader(t), [n, e, t]);
  return Lp(r, s);
}
function aq0(t) {
  const n = jh(WD)?.backgroundWorkItems,
    i = Xqg(() => n && (s => n.event(s)), [n]),
    r = Yqg(() => n !== void 0 && Yvf(n.value, t), [n, t]);
  return Lp(i, r);
}
function lq0({
  targetAgentId: t,
  hasActiveBackgroundWork: e,
  status: n
}) {
  return $Vt({
    subagentId: t,
    status: n,
    hasLiveActivity: e
  });
}
function Jqg(t) {
  const e = a8l(t),
    n = Gm(e?.status),
    i = aq0(t);
  return lq0({
    targetAgentId: t,
    hasActiveBackgroundWork: i,
    status: n
  });
}
function ezg({
  targetAgentId: t
}) {
  return Jqg(t) ? Tme(tzg, {
    targetAgentId: t
  }) : Tme($t, {
    "aria-hidden": !0,
    name: "agent",
    style: l8l
  });
}
function cq0({
  render: t,
  targetAgentId: e
}) {
  return t(a8l(e), e);
}
function tzg({
  targetAgentId: t
}) {
  return Tme(swe, {
    shape: "sine_3x3",
    size: "xs",
    syncAnimationInstanceKey: t
  });
}
function uq0({
  targetAgentId: t
}) {
  return Jqg(t) ? Tme("span", {
    style: nzg,
    children: Tme(tzg, {
      targetAgentId: t
    })
  }) : null;
}
function dq0({
  header: t
}) {
  const e = zu(t.lastUpdatedAt),
    n = Tvs();
  if (n === null) return null;
  const i = bds(e, n);
  return i === "" ? null : Tme(Jt, {
    as: "span",
    color: "tertiary",
    "data-project-agent-age": t.id,
    numeric: !0,
    size: "inherit",
    children: `\xA0${i}`
  });
}
function hq0({
  targetAgentId: t
}) {
  const e = a8l(t);
  return e ? Tme(dq0, {
    header: e
  }) : null;
}
function pq0({
  children: t,
  hostAgentId: e,
  href: n,
  preferResolvedAgentName: i = !1,
  renderAgentChipIcon: r,
  showAgentAge: s,
  showIdleAgentGlyph: o = !0
}) {
  const a = YRn(n);
  if (!a || a.kind === "cloud" && a.file) return;
  const l = a.kind === "cloud" && a.view === "changes",
    c = a.kind === "cloud" && a.view !== void 0,
    u = l ? Tme($t, {
      "aria-hidden": !0,
      name: "plus-minus",
      style: zW
    }) : a.kind === "cloud" && a.view === "desktop" ? Tme($t, {
      "aria-hidden": !0,
      name: "device-desktop",
      style: l8l
    }) : r !== void 0 ? Tme(cq0, {
      render: r,
      targetAgentId: a.id
    }) : o ? Tme(ezg, {
      targetAgentId: a.id
    }) : void 0,
    d = Zqg(Qqg, {
      children: [u === void 0 ? Tme(uq0, {
        targetAgentId: a.id
      }) : null, Tme(zG0, {
        colorizeDiffCounts: l,
        fallbackName: t,
        preferHeaderName: i && !c,
        target: a
      })]
    });
  return {
    variant: "link",
    icon: u,
    content: s ? Zqg(Qqg, {
      children: [d, Tme(hq0, {
        targetAgentId: a.id
      })]
    }) : d,
    wrapAnchor: h => Tme(sq0, {
      anchor: h,
      fallbackName: t,
      hostAgentId: e,
      href: n,
      target: a
    })
  };
}
var l8l,
  nzg,
  izg = L({
    "SubagentMarkdownLink.react.js"() {
      "use strict";

      E(), Rt(), rle(), i1(), MP(), aut(), vme(), Nc(), MO(), R2(), ul(), oq0(), l8l = {
        ...zW,
        color: "var(--notes-chip-icon-color, inherit)"
      }, nzg = {
        display: "inline-flex",
        alignItems: "center",
        marginInlineEnd: "0.3em"
      };
    }
  });
import { useState as mq0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as yBe, Fragment as fq0, jsxs as gq0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function vq0(t, e) {
  const n = H5e(e).trim();
  if (!(n !== t.trim() || n.length <= $Ts)) try {
    const i = new URL(t);
    if (i.protocol !== "http:" && i.protocol !== "https:") return;
    const r = i.search ? "?\u2026" : i.hash ? "#\u2026" : "",
      s = $Ts - i.host.length - r.length;
    return s <= 0 ? i.host.length < $Ts ? `${i.host}\u2026` : i.host : `${i.host}${cmd(i.pathname, s)}${r}`;
  } catch {
    return;
  }
}
function _q0({
  src: t
}) {
  const [e, n] = mq0(!1);
  return e ? null : yBe("img", {
    alt: "",
    loading: "lazy",
    onError: () => n(!0),
    src: t,
    style: rzg
  });
}
function bq0(t) {
  if (!t.startsWith(`${Mt.cursorAgent}:`)) return;
  const e = RKt(st.parse(t));
  return e.kind === "agent-link" && e.target.kind === "project" ? e.target : void 0;
}
function yq0(t) {
  return {
    variant: "link",
    content: gq0(fq0, {
      children: [t, yBe("span", {
        style: szg,
        children: yBe($t, {
          "aria-hidden": !0,
          name: "arrow-right-up",
          style: zW
        })
      })]
    })
  };
}
function Sq0(t, e) {
  const n = H5e(t).trim();
  if (n === "" || n.toUpperCase() === e.identifier) return !0;
  const i = hCs(n) ?? (/^https?:\/\//i.test(n) ? void 0 : hCs(`https://${n}`));
  return i !== void 0 && i.workspaceUrlKey === e.workspaceUrlKey && i.identifier === e.identifier;
}
function kq0(t) {
  let e;
  try {
    const n = new URL(t);
    if (n.protocol !== "http:" && n.protocol !== "https:") return;
    e = shl(n.hostname.toLowerCase());
  } catch {
    return;
  }
  if (e === "github.com") return yBe($t, {
    "aria-hidden": !0,
    name: "logo-github",
    style: zW
  });
  if (e === "cursor.com") return yBe($t, {
    "aria-hidden": !0,
    name: "cursor-logo",
    style: zW,
    variant: "filled"
  });
}
function wq0(t, e, n) {
  if (hU0(t)) return yBe($t, {
    "aria-hidden": !0,
    name: "brush",
    style: zW
  });
  if (e) return yBe(K9l, {
    prLink: e
  });
  if (!n.showLinkFavicons) return;
  const i = kq0(t);
  if (i) return i;
  const r = ikf(t);
  return r ? yBe(_q0, {
    src: r
  }) : void 0;
}
function aLn(t, e, n) {
  const i = pq0({
    children: e,
    href: t,
    hostAgentId: n.hostAgentId,
    preferResolvedAgentName: n.preferResolvedAgentName,
    renderAgentChipIcon: n.renderAgentChipIcon,
    showAgentAge: n.showAgentAge,
    showIdleAgentGlyph: n.showIdleAgentGlyph
  });
  if (i) return i;
  const r = SHk({
      href: t,
      children: e
    }),
    s = r?.pullRequest,
    o = s ? void 0 : hCs(t),
    a = wq0(t, s, n),
    l = vq0(t, e);
  if (!a && l === void 0 && !o) {
    const c = bq0(t);
    if (c === void 0) return;
    const {
        taskId: u
      } = c,
      d = n.hostAgentId;
    return n.showProjectTaskStatus && u !== void 0 && d !== void 0 ? {
      variant: "link",
      icon: yBe(gU0, {
        projectId: d,
        taskId: u
      }),
      content: e
    } : yq0(e);
  }
  return {
    variant: "link",
    icon: a,
    content: Cq0({
      children: e,
      compactLinkLabel: l,
      linearLink: o,
      prContent: r
    }),
    wrapAnchor: s ? c => yBe(dU0, {
      prLink: s,
      children: c
    }) : o ? c => yBe(m80, {
      identity: o,
      children: c
    }) : void 0
  };
}
function Cq0({
  children: t,
  compactLinkLabel: e,
  linearLink: n,
  prContent: i
}) {
  return i ? i.content : n && Sq0(t, n) ? n.identifier : e ?? t;
}
var $Ts,
  rzg,
  szg,
  e6i = L({
    "ComposerMarkdownLinkContent.react.js"() {
      "use strict";

      E(), lp(), Rt(), skf(), Yi(), Da(), Sn(), f80(), ECs(), R2(), pCs(), pU0(), xCs(), izg(), $Ts = 64, rzg = {
        width: "1em",
        height: "1em",
        borderRadius: "0.2em",
        objectFit: "contain"
      }, szg = {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: "1em",
        height: "1em",
        verticalAlign: "-0.0714em",
        marginInlineStart: "0.2857em",
        userSelect: "none"
      };
    }
  });
import { createContext as c8l, useCallback as t6i, useContext as u8l, useEffect as Tq0, useState as d8l } from "./react-runtime/react/esm-index-production.js";
import { jsx as vDe } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Eq0(t) {
  return new Promise((e, n) => {
    const i = new Image();
    i.onload = () => {
      e({
        width: i.naturalWidth,
        height: i.naturalHeight
      });
    }, i.onerror = () => {
      n(new Error(`Failed to load image: ${t}`));
    }, i.src = t;
  });
}
function Iq0(t) {
  const e = t.lastIndexOf(".");
  if (e >= 0) {
    const n = t.slice(e).toLowerCase();
    return dzg[n] ?? "application/octet-stream";
  }
  return "application/octet-stream";
}
function h8l(t) {
  if (t.startsWith("/") || t.startsWith("~")) {
    const e = t.lastIndexOf(".");
    if (e >= 0) return uzg.has(t.slice(e).toLowerCase());
  }
  return !1;
}
function xq0(t) {
  const e = t.split(/[?#]/, 1)[0] ?? "",
    n = Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\"));
  return (n >= 0 ? e.slice(n + 1) : e).trim() || "Image";
}
function p8l(t) {
  return t.alt?.trim() || xq0(t.src);
}
function ozg(t) {
  if (typeof t != "object" || t === null) return !1;
  const e = t;
  return e.nodeType === 1 && e.tagName === "IMG";
}
function Aq0(t, e) {
  let n = !1;
  return t({
    currentTarget: e,
    preventDefault() {
      n = !0;
    },
    get defaultPrevented() {
      return n;
    },
    target: e
  }), n;
}
function Rq0() {
  const [t, e] = d8l(!0),
    n = t6i(i => {
      i !== null && e(i.closest("a") !== null);
    }, []);
  return [t, n];
}
function m8l({
  src: t,
  alt: e,
  className: n,
  onClick: i,
  disableLightbox: r,
  ...s
}) {
  const o = u8l(S8l),
    [a, l] = Rq0(),
    c = r !== !0 && o !== null && t.length > 0 && !a,
    u = p8l({
      alt: e,
      src: t
    }),
    d = t6i(g => {
      i?.(g), !(g.defaultPrevented || r === !0 || !o || t.length === 0) && o({
        src: t,
        alt: u,
        sourceElement: g.currentTarget
      });
    }, [i, r, o, t, u]),
    h = t6i(g => {
      if (!(g.defaultPrevented || !o)) {
        if (!ozg(g.target) && i) {
          const _ = g.currentTarget.querySelector("img");
          if (ozg(_) && Aq0(i, _)) return;
        }
        o({
          src: t,
          alt: u,
          sourceElement: g.currentTarget
        });
      }
    }, [i, o, t, u]),
    p = n ? `md-local-image ${n}` : "md-local-image",
    f = Mkn({
      className: p,
      style: c ? {
        ...s.style,
        margin: 0
      } : s.style
    });
  return c ? vDe("button", {
    "aria-label": u,
    onClick: h,
    ref: l,
    style: hzg,
    type: "button",
    children: vDe("img", {
      ...s,
      alt: "",
      className: f.className,
      onClick: i,
      src: t,
      style: f.style
    })
  }) : vDe("img", {
    ...s,
    alt: e ?? "",
    className: f.className,
    onClick: d,
    ref: l,
    src: t,
    style: f.style
  });
}
function azg(t) {
  const e = lLn.get(t);
  return e ? {
    kind: "resolved",
    image: e
  } : cLn.has(t) ? {
    kind: "error"
  } : {
    kind: "loading"
  };
}
function Pq0(t, e) {
  return t.kind !== e.kind ? !1 : t.kind !== "resolved" || e.kind !== "resolved" || t.image === e.image;
}
function Mq0(t) {
  const e = n6i.get(t);
  if (e) for (const n of e) n();
}
function Dq0(t, e) {
  let n = n6i.get(t);
  return n || (n = new Set(), n6i.set(t, n)), n.add(e), () => {
    n.delete(e), n.size === 0 && n6i.delete(t);
  };
}
function HTs(t, e, n) {
  if (!n && (lLn.has(t) || cLn.has(t))) return Promise.resolve();
  const i = WTs.get(t);
  if (i) return n && v8l.add(t), i;
  const r = (async () => {
    try {
      const s = await e(t),
        o = URL.createObjectURL(new Blob([s], {
          type: Iq0(t)
        })),
        a = await Eq0(o),
        l = {
          url: o,
          ...a
        };
      lLn.set(t, l), cLn.delete(t);
    } catch {
      if (n && lLn.has(t)) return;
      cLn.add(t);
    } finally {
      WTs.delete(t), Mq0(t), v8l.delete(t) && HTs(t, e, !0);
    }
  })();
  return WTs.set(t, r), r;
}
function Nq0(t, e, n) {
  const i = _8l.get(t);
  if (i?.watchLocalImage === n) return;
  i?.dispose();
  const r = n(t, () => {
    HTs(t, e, !0);
  });
  _8l.set(t, {
    watchLocalImage: n,
    dispose: r
  }), (lLn.has(t) || cLn.has(t)) && HTs(t, e, !0);
}
function Lq0({
  src: t,
  alt: e,
  ...n
}) {
  const i = u8l(uLn),
    r = u8l(y8l),
    [s, o] = d8l(() => azg(t));
  return Tq0(() => {
    if (!i || !h8l(t)) return;
    const a = () => {
        const c = azg(t);
        o(u => Pq0(u, c) ? u : c);
      },
      l = Dq0(t, a);
    return r && Nq0(t, i, r), a(), HTs(t, i, !1), l;
  }, [t, i, r]), s.kind === "loading" ? vDe("img", {
    alt: e ?? "",
    className: b8l.className,
    src: lzg,
    style: b8l.style
  }) : s.kind === "error" ? vDe("span", {
    className: "md-broken-image",
    children: e ?? t
  }) : vDe(m8l, {
    ...n,
    alt: p8l({
      alt: e,
      src: t
    }),
    height: s.image.height || void 0,
    src: s.image.url,
    width: s.image.width || void 0
  });
}
function Oq0({
  src: t,
  alt: e,
  onError: n,
  onLoad: i,
  ...r
}) {
  const [s, o] = d8l(() => {
      const c = g8l.get(t);
      return c ? {
        kind: "resolved",
        image: {
          url: t,
          ...c
        }
      } : {
        kind: "loading"
      };
    }),
    a = t6i(c => {
      const u = c.currentTarget,
        d = {
          width: u.naturalWidth,
          height: u.naturalHeight
        };
      g8l.set(t, d), o({
        kind: "resolved",
        image: {
          url: t,
          ...d
        }
      }), i?.(c);
    }, [i, t]),
    l = t6i(c => {
      o({
        kind: "error"
      }), n?.(c);
    }, [n]);
  if (s.kind === "loading") return vDe(m8l, {
    ...r,
    alt: e,
    onError: l,
    onLoad: a,
    src: t
  });
  if (s.kind === "error") {
    const c = e?.trim() || czg;
    return vDe("span", {
      "aria-label": c,
      className: "md-broken-image",
      role: "img",
      children: c
    });
  }
  return vDe(m8l, {
    ...r,
    alt: e,
    height: s.image.height || void 0,
    onError: l,
    onLoad: a,
    src: s.image.url,
    width: s.image.width || void 0
  });
}
function f8l({
  src: t,
  alt: e,
  disableLightbox: n,
  ...i
}) {
  if (typeof t != "string") {
    const r = Mkn({
      className: i.className,
      style: i.style
    });
    return vDe("img", {
      alt: e ?? "",
      src: t,
      ...i,
      className: r.className,
      style: r.style
    });
  }
  return h8l(t) ? vDe(Lq0, {
    alt: e,
    disableLightbox: n,
    src: t,
    ...i
  }) : vDe(Oq0, {
    ...i,
    alt: e,
    disableLightbox: n,
    src: t
  }, t);
}
var lLn,
  g8l,
  cLn,
  WTs,
  v8l,
  n6i,
  _8l,
  lzg,
  czg,
  b8l,
  uzg,
  dzg,
  uLn,
  y8l,
  S8l,
  hzg,
  GTs = L({
    "LocalImage.react.js"() {
      "use strict";

      E(), Rt(), lLn = new Map(), g8l = new Map(), cLn = new Set(), WTs = new Map(), v8l = new Set(), n6i = new Map(), _8l = new Map(), lzg = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg'/>", czg = "Image unavailable", b8l = Mkn({
        className: "md-local-image md-local-image-placeholder"
      }), uzg = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".bmp", ".ico", ".avif"]), dzg = {
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".gif": "image/gif",
        ".webp": "image/webp",
        ".svg": "image/svg+xml",
        ".bmp": "image/bmp",
        ".ico": "image/x-icon",
        ".avif": "image/avif"
      }, uLn = c8l(null), y8l = c8l(null), S8l = c8l(null), hzg = {
        appearance: "none",
        background: "none",
        border: 0,
        color: "inherit",
        cursor: "zoom-in",
        display: "inline-block",
        font: "inherit",
        lineHeight: 0,
        marginBottom: "0.5em",
        marginTop: "0.5em",
        maxWidth: "100%",
        padding: 0,
        verticalAlign: "top"
      };
    }
  });
import { Fragment as Fq0, useCallback as Eme, useEffect as Bq0, useMemo as qTs, useRef as Uq0, useState as k8l } from "./react-runtime/react/esm-index-production.js";
import { jsx as Aye, jsxs as w8l, Fragment as jq0 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function pzg(t) {
  return t.replace(/^[.][/\\]/u, "");
}
function $q0(t, e) {
  const n = t.trim(),
    i = e.trim();
  if (!n || !i) return !1;
  if (n === i) return !0;
  const r = fCe(n),
    s = fCe(i);
  return r !== void 0 && s !== void 0 && pzg(r.path) === pzg(s.path) && r.line === s.line && r.endLine === s.endLine;
}
function Hq0(t) {
  const e = t.trim();
  return !e || e.startsWith("#") ? !1 : mzg.test(e) ? !0 : fCe(e) !== void 0;
}
function Wq0({
  codeProps: t,
  codeBlockWordWrap: e,
  services: n
}) {
  const i = Eme(() => {
      t.filePath && n.openFile(t.filePath, t.startLine, t.endLine);
    }, [t.filePath, t.startLine, t.endLine, n]),
    r = Eme(s => {
      !t.filePath || !n.showChatFileRevealContextMenu || n.showChatFileRevealContextMenu(s.nativeEvent, t.filePath);
    }, [t.filePath, n]);
  return Aye("div", {
    className: "composer-message-codeblock",
    children: Aye(Pkt, {
      className: `language-${t.language || "text"}`,
      copyText: t.copyText,
      endLine: t.endLine,
      filePath: t.filePath,
      onHeaderClick: t.filePath ? i : void 0,
      onHeaderContextMenu: t.filePath && n.showChatFileRevealContextMenu ? r : void 0,
      showIndentGuides: !1,
      startLine: t.startLine,
      streaming: t.streaming,
      wordWrap: e,
      children: t.children
    })
  });
}
function Gq0({
  openRef: t
}) {
  const {
    openFromElement: e
  } = Mrt();
  return Bq0(() => (t.current = e, () => {
    t.current === e && (t.current = null);
  }), [e, t]), null;
}
function qq0({
  children: t,
  imageMenu: e
}) {
  const [n, i] = k8l(!1),
    [r, s] = k8l(null),
    [o, a] = k8l(null),
    l = Uq0(null),
    c = Eme(({
      src: h,
      alt: p,
      sourceElement: f
    }) => {
      if (s({
        src: h,
        alt: p
      }), a(null), l.current && f) {
        l.current(f);
        return;
      }
      i(!0);
    }, []),
    u = qTs(() => r && e ? e(r) : [], [r, e]),
    d = Eme(h => {
      i(h), h || a(null);
    }, []);
  return w8l(yM.Root, {
    motion: "smooth",
    onOpenChange: d,
    open: n,
    children: [Aye(Gq0, {
      openRef: l
    }), Aye(S8l.Provider, {
      value: c,
      children: t
    }), Aye(yM.Portal, {
      children: r ? w8l(jq0, {
        children: [Aye(yM.Backdrop, {}), Aye(yM.Popup, {
          "aria-label": r.alt || "Image preview",
          className: "md-local-image-lightbox-popup",
          children: Aye("img", {
            alt: r.alt ?? "",
            className: "md-local-image-lightbox-img",
            onContextMenu: h => {
              u.length !== 0 && (h.preventDefault(), h.stopPropagation(), a({
                x: h.clientX,
                y: h.clientY
              }));
            },
            src: r.src
          })
        }), u.length > 0 ? Aye(vl, {
          onOpenChange: h => {
            h || a(null);
          },
          open: o,
          children: Aye(vl.Content, {
            "aria-label": "Image actions",
            children: u.map((h, p) => w8l(Fq0, {
              children: [p > 0 ? Aye(vl.Separator, {}) : null, h.items.map(f => Aye(vl.Item, {
                onSelect: f.onSelect,
                children: f.label
              }, f.id))]
            }, h.id))
          })
        }) : null]
      }) : null
    })]
  });
}