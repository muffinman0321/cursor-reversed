function Wzy(e, t) {
  for (const n of t) {
    const i = n.variants?.find(s => s.legacySlug === e);
    if (!i) continue;
    const r = (i.displayNameOutsidePicker ?? i.displayName)?.trim();
    return r && p6e({
      value: r
    }).replace(/\s+/g, " ").trim() || void 0;
  }
}
function Gzy(e) {
  const t = e.modelConfig?.modelName?.trim();
  return t && t !== A5n ? t : e.modelConfig?.selectedModels?.[0]?.modelId?.trim() || void 0;
}
function jzy(e) {
  const t = e.trim().toLowerCase().replaceAll("_", "-");
  return t === "computeruse" || t === "computer-use";
}
function Vzy(e, t) {
  const n = G0o(e, t)?.subagentType?.type;
  return n?.case === "custom" && Nkr(n.value.name);
}
function qzy(e, t, n) {
  let i = e?.modelId,
    r = e?.isComputerUse === !0;
  if (!i) {
    const s = n?.headerSubagentTypeName?.trim(),
      o = n?.composerSubagentTypeName?.trim(),
      a = s !== void 0 && s !== "" && Nkr(s) || o !== void 0 && o !== "" && Nkr(o),
      c = o || s;
    if (!c || a) return;
    i = n?.modelId?.trim() || void 0, r = jzy(c);
  }
  if (i) return {
    id: "model",
    icon: {
      modelName: i
    },
    text: r ? "Computer Use" : Wzy(i, t) ?? IXt(i, t)
  };
}
function zzy({
  action: e,
  openerService: t
}) {
  switch (e.kind) {
    case "pullRequest":
      return jne(eem, {
        ariaLabel: `Open ${e.title}`,
        icon: jne(xoa, {
          iconConfig: e.iconConfig
        }),
        onActivate: () => {
          t.open(Ae.parse(e.prUrl), {
            fromUserGesture: !0
          }).catch(Vr);
        },
        text: e.text,
        title: e.title
      });
    case "agentView":
      return jne(eem, {
        ariaLabel: e.title,
        icon: jne(ki, {
          color: "tertiary",
          name: e.iconName,
          size: "sm"
        }),
        onActivate: () => {
          t.open(j1t(e.target), {
            fromUserGesture: !0
          }).catch(Vr);
        },
        text: e.text,
        title: e.title
      });
  }
}
function Kzy(e, t, n) {
  const i = b0(Qs),
    r = n ? i?.getComposerDataIfLoaded(e.id) : void 0,
    [s, o] = gJp(void 0),
    a = n && i !== void 0 && r === void 0 && s?.id !== e.id;
  aGy(() => {
    if (!a || !i) return;
    let l = !1;
    return i.getComposerHandleById(e.id).then(u => {
      const h = u ? i.getComposerData(u) : void 0;
      !l && h && o({
        id: e.id,
        data: h
      });
    }).catch(Vr), () => {
      l = !0;
    };
  }, [i, a, e.id]);
  const c = n ? r ?? (s?.id === e.id ? s.data : void 0) : void 0;
  if (c) return {
    headerSubagentTypeName: t.subagentTypeName,
    composerSubagentTypeName: c.subagentInfo?.subagentTypeName,
    modelId: Gzy(c)
  };
}
function Yzy({
  canOpenChanges: e,
  header: t,
  hostState: n,
  target: i,
  title: r
}) {
  const s = Fjy(t),
    o = lme(t.prUrl)?.trim() || void 0,
    a = fVy(o),
    c = qi(zs),
    l = qi(Jy),
    u = Hzy(n, i.id),
    h = i.kind === "local" && u === void 0 && !Vzy(n, i.id),
    p = Kzy(i, t, h),
    g = qzy(u, l.getAvailableDefaultModels(), p),
    f = g ? [...(s ?? []), g] : s ?? [],
    v = Uzy({
      canOpenChanges: e,
      prLifecycle: a,
      prUrl: o,
      target: i
    });
  return jne(lVy, {
    copyableMetadata: !0,
    detailRows: f,
    leading: jne(rVy, {
      title: r
    }),
    trailing: v ? jne(zzy, {
      action: v,
      openerService: c
    }) : null
  });
}
function Xzy(e, t) {
  return e.host === t.host && e.target === t.target;
}
function Zzy(e, t, n, i) {
  const r = e?.agents,
    s = mJp(() => r && (a => r.onChange(a)), [r]),
    o = oGy(() => ({
      host: n ? e?.getAgentHeader(n) : void 0,
      target: e?.getAgentHeader(t)
    }), [e, i, n, t]);
  return zx(s, o, {
    isEqual: Xzy
  });
}
function Qzy({
  anchor: e,
  fallbackName: t,
  hostAgentId: n,
  href: i,
  target: r
}) {
  const s = b0($f),
    [o, a] = gJp(!1),
    c = mJp(() => o && r.kind === "cloud" ? [r.id] : [], [o, r.id, r.kind]),
    l = mGy(c, o ? s : void 0, "header").loadRevision,
    u = Zzy(s, r.id, n, l),
    h = lme(u.target?.name)?.trim(),
    p = o || zem({
      fallbackName: t,
      headerName: h,
      hostState: void 0,
      target: r
    }) === void 0,
    g = lme(p ? u.host?.conversationState : void 0),
    f = zem({
      fallbackName: t,
      headerName: h,
      hostState: g,
      target: r
    });
  if (!s) return jne(aaa, {
    href: i,
    children: e
  });
  const v = u.target ? Pzy({
      childHeader: u.target,
      hostAgentId: u.host?.id,
      hostState: g,
      targetId: r.id
    }) : void 0,
    b = u.target && f ? jne(Yzy, {
      canOpenChanges: Lzy({
        hostState: g,
        subagentParentId: v,
        target: r
      }),
      header: u.target,
      hostState: g,
      target: r,
      title: f
    }) : qem({
      fallbackName: t,
      headerName: f,
      target: r
    });
  return jne(aaa, {
    href: i,
    children: jne(jem.Provider, {
      value: u.target,
      children: jne(Gem.Provider, {
        value: f,
        children: jne(NDe, {
          "aria-label": f ? `${f} details` : "Subagent details",
          content: b,
          maxHeight: "min(70dvh, 560px)",
          maxWidth: 280,
          onOpenChange: y => {
            y && a(!0);
          },
          placement: "bottom-start",
          scrollbarVisibility: "hover",
          width: "max-content",
          children: e
        })
      })
    })
  });
}
import { jsx as Vne, Fragment as Kem, jsxs as Yem } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Xem = {
  ...vX,
  color: "var(--notes-chip-icon-color, inherit)"
};
function laa(e) {
  const t = Dzy(),
    n = b0($f),
    i = n?.agents,
    r = lJp(() => i && (o => i.onChange(o)), [i]),
    s = cJp(() => t?.id === e ? t : n?.getAgentHeader(e), [n, t, e]);
  return zx(r, s);
}
function Jzy(e) {
  const n = b0(Zq)?.backgroundWorkItems,
    i = lJp(() => n && (s => n.event(s)), [n]),
    r = cJp(() => n !== void 0 && Kwh(n.value, e), [n, e]);
  return zx(i, r);
}
function eKy({
  targetAgentId: e,
  hasActiveBackgroundWork: t,
  status: n
}) {
  return ay_({
    subagentId: e,
    status: n,
    hasLiveActivity: t
  });
}
function Zem(e) {
  const t = laa(e),
    n = lme(t?.status),
    i = Jzy(e);
  return eKy({
    targetAgentId: e,
    hasActiveBackgroundWork: i,
    status: n
  });
}
function tKy({
  targetAgentId: e
}) {
  return Zem(e) ? Vne(Qem, {
    targetAgentId: e
  }) : Vne(ki, {
    "aria-hidden": !0,
    name: "agent",
    style: Xem
  });
}
function nKy({
  render: e,
  targetAgentId: t
}) {
  return e(laa(t), t);
}
function Qem({
  targetAgentId: e
}) {
  return Vne(SFi, {
    shape: "sine_3x3",
    size: "xs",
    syncAnimationInstanceKey: e
  });
}
var iKy = {
  display: "inline-flex",
  alignItems: "center",
  marginInlineEnd: "0.3em"
};
function rKy({
  targetAgentId: e
}) {
  return Zem(e) ? Vne("span", {
    style: iKy,
    children: Vne(Qem, {
      targetAgentId: e
    })
  }) : null;
}
function sKy({
  header: e
}) {
  const t = rVn(e.lastUpdatedAt),
    n = eep();
  if (n === null) return null;
  const i = yDo(t, n);
  return i === "" ? null : Vne($s, {
    as: "span",
    color: "tertiary",
    "data-project-agent-age": e.id,
    numeric: !0,
    size: "inherit",
    children: `\xA0${i}`
  });
}
function oKy({
  targetAgentId: e
}) {
  const t = laa(e);
  return t ? Vne(sKy, {
    header: t
  }) : null;
}
function aKy({
  children: e,
  hostAgentId: t,
  href: n,
  preferResolvedAgentName: i = !1,
  renderAgentChipIcon: r,
  showAgentAge: s,
  showIdleAgentGlyph: o = !0
}) {
  const a = fMo(n);
  if (!a || a.kind === "cloud" && a.file) return;
  const c = a.kind === "cloud" && a.view === "changes",
    l = a.kind === "cloud" && a.view !== void 0,
    u = c ? Vne(ki, {
      "aria-hidden": !0,
      name: "plus-minus",
      style: vX
    }) : a.kind === "cloud" && a.view === "desktop" ? Vne(ki, {
      "aria-hidden": !0,
      name: "device-desktop",
      style: Xem
    }) : r !== void 0 ? Vne(nKy, {
      render: r,
      targetAgentId: a.id
    }) : o ? Vne(tKy, {
      targetAgentId: a.id
    }) : void 0,
    h = Yem(Kem, {
      children: [u === void 0 ? Vne(rKy, {
        targetAgentId: a.id
      }) : null, Vne(Fzy, {
        colorizeDiffCounts: c,
        fallbackName: e,
        preferHeaderName: i && !l,
        target: a
      })]
    });
  return {
    variant: "link",
    icon: u,
    content: s ? Yem(Kem, {
      children: [h, Vne(oKy, {
        targetAgentId: a.id
      })]
    }) : h,
    wrapAnchor: p => Vne(Qzy, {
      anchor: p,
      fallbackName: e,
      hostAgentId: t,
      href: n,
      target: a
    })
  };
}
import { jsx as ZIe, Fragment as cKy, jsxs as lKy } from "./react-runtime/react/esm-jsx-runtime-production.js";
var uaa = 64;
function uKy(e, t) {
  const n = gPe(t).trim();
  if (!(n !== e.trim() || n.length <= uaa)) try {
    const i = new URL(e);
    if (i.protocol !== "http:" && i.protocol !== "https:") return;
    const r = i.search ? "?\u2026" : i.hash ? "#\u2026" : "",
      s = uaa - i.host.length - r.length;
    return s <= 0 ? i.host.length < uaa ? `${i.host}\u2026` : i.host : `${i.host}${_yi(i.pathname, s)}${r}`;
  } catch {
    return;
  }
}
var dKy = {
  width: "1em",
  height: "1em",
  borderRadius: "0.2em",
  objectFit: "contain"
};
function hKy({
  src: e
}) {
  const [t, n] = mWy(!1);
  return t ? null : ZIe("img", {
    alt: "",
    loading: "lazy",
    onError: () => n(!0),
    src: e,
    style: dKy
  });
}
var pKy = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: "1em",
  height: "1em",
  verticalAlign: "-0.0714em",
  marginInlineStart: "0.2857em",
  userSelect: "none"
};
function mKy(e) {
  if (!e.startsWith(`${ft.cursorAgent}:`)) return;
  const t = V1t(Ae.parse(e));
  return t.kind === "agent-link" && t.target.kind === "project" ? t.target : void 0;
}
function gKy(e) {
  return {
    variant: "link",
    content: lKy(cKy, {
      children: [e, ZIe("span", {
        style: pKy,
        children: ZIe(ki, {
          "aria-hidden": !0,
          name: "arrow-right-up",
          style: vX
        })
      })]
    })
  };
}
function fKy(e, t) {
  const n = gPe(e).trim();
  if (n === "" || n.toUpperCase() === t.identifier) return !0;
  const i = Yhr(n) ?? (/^https?:\/\//i.test(n) ? void 0 : Yhr(`https://${n}`));
  return i !== void 0 && i.workspaceUrlKey === t.workspaceUrlKey && i.identifier === t.identifier;
}
function vKy(e) {
  let t;
  try {
    const n = new URL(e);
    if (n.protocol !== "http:" && n.protocol !== "https:") return;
    t = UIo(n.hostname.toLowerCase());
  } catch {
    return;
  }
  if (t === "github.com") return ZIe(ki, {
    "aria-hidden": !0,
    name: "logo-github",
    style: vX
  });
  if (t === "cursor.com") return ZIe(ki, {
    "aria-hidden": !0,
    name: "cursor-logo",
    style: vX,
    variant: "filled"
  });
}
function _Ky(e, t, n) {
  if (eGy(e)) return ZIe(ki, {
    "aria-hidden": !0,
    name: "brush",
    style: vX
  });
  if (t) return ZIe(zWy, {
    prLink: t
  });
  if (!n.showLinkFavicons) return;
  const i = vKy(e);
  if (i) return i;
  const r = uIh(e);
  return r ? ZIe(hKy, {
    src: r
  }) : void 0;
}
function daa(e, t, n) {
  const i = aKy({
    children: t,
    href: e,
    hostAgentId: n.hostAgentId,
    preferResolvedAgentName: n.preferResolvedAgentName,
    renderAgentChipIcon: n.renderAgentChipIcon,
    showAgentAge: n.showAgentAge,
    showIdleAgentGlyph: n.showIdleAgentGlyph
  });
  if (i) return i;
  const r = L__({
      href: e,
      children: t
    }),
    s = r?.pullRequest,
    o = s ? void 0 : Yhr(e),
    a = _Ky(e, s, n),
    c = uKy(e, t);
  if (!a && c === void 0 && !o) {
    const l = mKy(e);
    if (l === void 0) return;
    const {
        taskId: u
      } = l,
      h = n.hostAgentId;
    return n.showProjectTaskStatus && u !== void 0 && h !== void 0 ? {
      variant: "link",
      icon: ZIe(sGy, {
        projectId: h,
        taskId: u
      }),
      content: t
    } : gKy(t);
  }
  return {
    variant: "link",
    icon: a,
    content: bKy({
      children: t,
      compactLinkLabel: c,
      linearLink: o,
      prContent: r
    }),
    wrapAnchor: s ? l => ZIe(JWy, {
      prLink: s,
      children: l
    }) : o ? l => ZIe(RWy, {
      identity: o,
      children: l
    }) : void 0
  };
}
function bKy({
  children: e,
  compactLinkLabel: t,
  linearLink: n,
  prContent: i
}) {
  return i ? i.content : n && fKy(e, n) ? n.identifier : t ?? e;
}
I(), mi();
import { createContext as haa, useCallback as vVn, useContext as paa, useEffect as yKy, useState as maa } from "./react-runtime/react/esm-index-production.js";
import { jsx as RSe } from "./react-runtime/react/esm-jsx-runtime-production.js";
function SKy(e) {
  return new Promise((t, n) => {
    const i = new Image();
    i.onload = () => {
      t({
        width: i.naturalWidth,
        height: i.naturalHeight
      });
    }, i.onerror = () => {
      n(new Error(`Failed to load image: ${e}`));
    }, i.src = e;
  });
}
var _Vn = new Map(),
  Jem = new Map(),
  bVn = new Set(),
  gaa = new Map(),
  etm = new Set(),
  Okr = new Map(),
  ttm = new Map(),
  kKy = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg'/>",
  wKy = "Image unavailable",
  ntm = HIn({
    className: "md-local-image md-local-image-placeholder"
  }),
  CKy = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".bmp", ".ico", ".avif"]),
  TKy = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".bmp": "image/bmp",
    ".ico": "image/x-icon",
    ".avif": "image/avif"
  };
function EKy(e) {
  const t = e.lastIndexOf(".");
  if (t >= 0) {
    const n = e.slice(t).toLowerCase();
    return TKy[n] ?? "application/octet-stream";
  }
  return "application/octet-stream";
}
function faa(e) {
  if (e.startsWith("/") || e.startsWith("~")) {
    const t = e.lastIndexOf(".");
    if (t >= 0) return CKy.has(e.slice(t).toLowerCase());
  }
  return !1;
}
var yVn = haa(null),
  itm = haa(null),
  rtm = haa(null),
  IKy = {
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
function xKy(e) {
  const t = e.split(/[?#]/, 1)[0] ?? "",
    n = Math.max(t.lastIndexOf("/"), t.lastIndexOf("\\"));
  return (n >= 0 ? t.slice(n + 1) : t).trim() || "Image";
}
function vaa(e) {
  return e.alt?.trim() || xKy(e.src);
}
function stm(e) {
  if (typeof e != "object" || e === null) return !1;
  const t = e;
  return t.nodeType === 1 && t.tagName === "IMG";
}
function AKy(e, t) {
  let n = !1;
  return e({
    currentTarget: t,
    preventDefault() {
      n = !0;
    },
    get defaultPrevented() {
      return n;
    },
    target: t
  }), n;
}
function RKy() {
  const [e, t] = maa(!0),
    n = vVn(i => {
      i !== null && t(i.closest("a") !== null);
    }, []);
  return [e, n];
}
function _aa({
  src: e,
  alt: t,
  className: n,
  onClick: i,
  disableLightbox: r,
  ...s
}) {
  const o = paa(rtm),
    [a, c] = RKy(),
    l = r !== !0 && o !== null && e.length > 0 && !a,
    u = vaa({
      alt: t,
      src: e
    }),
    h = vVn(v => {
      i?.(v), !(v.defaultPrevented || r === !0 || !o || e.length === 0) && o({
        src: e,
        alt: u,
        sourceElement: v.currentTarget
      });
    }, [i, r, o, e, u]),
    p = vVn(v => {
      if (!(v.defaultPrevented || !o)) {
        if (!stm(v.target) && i) {
          const b = v.currentTarget.querySelector("img");
          if (stm(b) && AKy(i, b)) return;
        }
        o({
          src: e,
          alt: u,
          sourceElement: v.currentTarget
        });
      }
    }, [i, o, e, u]),
    g = n ? `md-local-image ${n}` : "md-local-image",
    f = HIn({
      className: g,
      style: l ? {
        ...s.style,
        margin: 0
      } : s.style
    });
  return l ? RSe("button", {
    "aria-label": u,
    onClick: p,
    ref: c,
    style: IKy,
    type: "button",
    children: RSe("img", {
      ...s,
      alt: "",
      className: f.className,
      onClick: i,
      src: e,
      style: f.style
    })
  }) : RSe("img", {
    ...s,
    alt: t ?? "",
    className: f.className,
    onClick: h,
    ref: c,
    src: e,
    style: f.style
  });
}
function otm(e) {
  const t = _Vn.get(e);
  return t ? {
    kind: "resolved",
    image: t
  } : bVn.has(e) ? {
    kind: "error"
  } : {
    kind: "loading"
  };
}
function MKy(e, t) {
  return e.kind !== t.kind ? !1 : e.kind !== "resolved" || t.kind !== "resolved" || e.image === t.image;
}
function DKy(e) {
  const t = Okr.get(e);
  if (t) for (const n of t) n();
}
function PKy(e, t) {
  let n = Okr.get(e);
  return n || (n = new Set(), Okr.set(e, n)), n.add(t), () => {
    n.delete(t), n.size === 0 && Okr.delete(e);
  };
}
function Fkr(e, t, n) {
  if (!n && (_Vn.has(e) || bVn.has(e))) return Promise.resolve();
  const i = gaa.get(e);
  if (i) return n && etm.add(e), i;
  const r = (async () => {
    try {
      const s = await t(e),
        o = URL.createObjectURL(new Blob([s], {
          type: EKy(e)
        })),
        a = await SKy(o),
        c = {
          url: o,
          ...a
        };
      _Vn.set(e, c), bVn.delete(e);
    } catch {
      if (n && _Vn.has(e)) return;
      bVn.add(e);
    } finally {
      gaa.delete(e), DKy(e), etm.delete(e) && Fkr(e, t, !0);
    }
  })();
  return gaa.set(e, r), r;
}
function LKy(e, t, n) {
  const i = ttm.get(e);
  if (i?.watchLocalImage === n) return;
  i?.dispose();
  const r = n(e, () => {
    Fkr(e, t, !0);
  });
  ttm.set(e, {
    watchLocalImage: n,
    dispose: r
  }), (_Vn.has(e) || bVn.has(e)) && Fkr(e, t, !0);
}
function NKy({
  src: e,
  alt: t,
  ...n
}) {
  const i = paa(yVn),
    r = paa(itm),
    [s, o] = maa(() => otm(e));
  return yKy(() => {
    if (!i || !faa(e)) return;
    const a = () => {
        const l = otm(e);
        o(u => MKy(u, l) ? u : l);
      },
      c = PKy(e, a);
    return r && LKy(e, i, r), a(), Fkr(e, i, !1), c;
  }, [e, i, r]), s.kind === "loading" ? RSe("img", {
    alt: t ?? "",
    className: ntm.className,
    src: kKy,
    style: ntm.style
  }) : s.kind === "error" ? RSe("span", {
    className: "md-broken-image",
    children: t ?? e
  }) : RSe(_aa, {
    ...n,
    alt: vaa({
      alt: t,
      src: e
    }),
    height: s.image.height || void 0,
    src: s.image.url,
    width: s.image.width || void 0
  });
}
function OKy({
  src: e,
  alt: t,
  onError: n,
  onLoad: i,
  ...r
}) {
  const [s, o] = maa(() => {
      const l = Jem.get(e);
      return l ? {
        kind: "resolved",
        image: {
          url: e,
          ...l
        }
      } : {
        kind: "loading"
      };
    }),
    a = vVn(l => {
      const u = l.currentTarget,
        h = {
          width: u.naturalWidth,
          height: u.naturalHeight
        };
      Jem.set(e, h), o({
        kind: "resolved",
        image: {
          url: e,
          ...h
        }
      }), i?.(l);
    }, [i, e]),
    c = vVn(l => {
      o({
        kind: "error"
      }), n?.(l);
    }, [n]);
  if (s.kind === "loading") return RSe(_aa, {
    ...r,
    alt: t,
    onError: c,
    onLoad: a,
    src: e
  });
  if (s.kind === "error") {
    const l = t?.trim() || wKy;
    return RSe("span", {
      "aria-label": l,
      className: "md-broken-image",
      role: "img",
      children: l
    });
  }
  return RSe(_aa, {
    ...r,
    alt: t,
    height: s.image.height || void 0,
    onError: c,
    onLoad: a,
    src: s.image.url,
    width: s.image.width || void 0
  });
}
function baa({
  src: e,
  alt: t,
  disableLightbox: n,
  ...i
}) {
  if (typeof e != "string") {
    const r = HIn({
      className: i.className,
      style: i.style
    });
    return RSe("img", {
      alt: t ?? "",
      src: e,
      ...i,
      className: r.className,
      style: r.style
    });
  }
  return faa(e) ? RSe(NKy, {
    alt: t,
    disableLightbox: n,
    src: e,
    ...i
  }) : RSe(OKy, {
    ...i,
    alt: t,
    disableLightbox: n,
    src: e
  }, e);
}
jzi();
import { jsx as LOe, jsxs as yaa, Fragment as FKy } from "./react-runtime/react/esm-jsx-runtime-production.js";
function BKy({
  openRef: e
}) {
  const {
    openFromElement: t
  } = oKl();
  return cWy(() => (e.current = t, () => {
    e.current === t && (e.current = null);
  }), [t, e]), null;
}
function UKy({
  children: e,
  imageMenu: t
}) {
  const [n, i] = Coa(!1),
    [r, s] = Coa(null),
    [o, a] = Coa(null),
    c = uWy(null),
    l = ZQp(({
      src: p,
      alt: g,
      sourceElement: f
    }) => {
      if (s({
        src: p,
        alt: g
      }), a(null), c.current && f) {
        c.current(f);
        return;
      }
      i(!0);
    }, []),
    u = lWy(() => r && t ? t(r) : [], [r, t]),
    h = ZQp(p => {
      i(p), p || a(null);
    }, []);
  return yaa(AX.Root, {
    motion: "smooth",
    onOpenChange: h,
    open: n,
    children: [LOe(BKy, {
      openRef: c
    }), LOe(rtm.Provider, {
      value: l,
      children: e
    }), LOe(AX.Portal, {
      children: r ? yaa(FKy, {
        children: [LOe(AX.Backdrop, {}), LOe(AX.Popup, {
          "aria-label": r.alt || "Image preview",
          className: "md-local-image-lightbox-popup",
          children: LOe("img", {
            alt: r.alt ?? "",
            className: "md-local-image-lightbox-img",
            onContextMenu: p => {
              u.length !== 0 && (p.preventDefault(), p.stopPropagation(), a({
                x: p.clientX,
                y: p.clientY
              }));
            },
            src: r.src
          })
        }), u.length > 0 ? LOe(LX, {
          onOpenChange: p => {
            p || a(null);
          },
          open: o,
          children: LOe(LX.Content, {
            "aria-label": "Image actions",
            children: u.map((p, g) => yaa(aWy, {
              children: [g > 0 ? LOe(LX.Separator, {}) : null, p.items.map(f => LOe(LX.Item, {
                onSelect: f.onSelect,
                children: f.label
              }, f.id))]
            }, p.id))
          })
        }) : null]
      }) : null
    })]
  });
}
I(), I(), Jt();
function Saa(e) {
  if (e.dataset.stickyBoundary !== "true") return e;
  const t = e.firstElementChild;
  return cu(t) ? t : e;
}
function $Ky(e) {
  const t = e.firstElementChild?.firstElementChild;
  return cu(t) ? t : void 0;
}
function atm(e) {
  const t = Number(e.dataset.pairIndex);
  return Number.isInteger(t) ? t : void 0;
}
function HKy(e, t) {
  if (!(e instanceof Element)) return;
  const n = e.closest("[data-pair-index]");
  if (!(n === null || !t.contains(n))) return atm(n);
}
function WKy(e, t) {
  let n,
    i = Number.POSITIVE_INFINITY;
  for (const r of t.querySelectorAll(".virtualized-composer-messages-row")) {
    const s = Saa(r).getBoundingClientRect(),
      o = e < s.top ? s.top - e : e > s.bottom ? e - s.bottom : 0;
    if (o < i && (i = o, n = r, o === 0)) break;
  }
  return n === void 0 ? void 0 : atm(n);
}
function GKy(e) {
  return HKy(e.target, e.container) ?? WKy(e.clientY, e.container);
}
I();
import { createContext as jKy } from "./react-runtime/react/esm-index-production.js";
var VKy = jKy(void 0);
I();
var VWe = {
    planeStructureBuilds: 0,
    rowAdapterProjections: 0,
    turnRequestIdScans: 0,
    displayGeneratingBubbleIdScans: 0,
    planeRowRenders: 0,
    headerSnapshotBuilds: 0,
    planeDescriptorRowsVisited: 0,
    rowContentSubscriptions: 0
  },
  qKy;
function zKy(e) {
  VWe.rowContentSubscriptions += 1, qKy?.(e);
}
I(), mi(), I(), mi(), T7o(), gji();
function ctm(e, t) {
  const n = mji();
  return Yuv(e, {
    singleLinePx: n,
    humanPx: k7o,
    assistantMarkdownPx: w7o,
    thinkingPx: C7o,
    toolPx: Amp,
    workGroupHeaderPx: n,
    hostRowPx: Rhr
  }, t);
}
function ltm(e) {
  return !(e.kind === "assistantMarkdown" && e.entry.loadFailed !== !0 && e.entry.markdown.trim().length === 0);
}
function KKy(e) {
  return e.kind === "activityGroup" ? hAn(e) : e.kind === "toolPlaceholder" ? !uJe(e.entry) : ltm(e);
}
function YKy(e, t) {
  VWe.rowAdapterProjections += 1;
  const n = [];
  let i = 0,
    r = !1;
  const s = a => {
      const c = a.kind === "assistantMarkdown" ? t.getContentHeightHint(a.sourceIds[0] ?? "") : void 0;
      n.push({
        kind: "react-transcript-row",
        key: a.rowId,
        collapseStableKey: a.rowId,
        bubbleIds: XKy(a, t.isWorkGroupExpanded, t.needsToolDisplayMigration),
        pairIndex: i,
        reactRow: a,
        estimatedHeight: ctm(a, c)
      });
    },
    o = a => {
      const c = a.sourceIds[0],
        l = c === void 0 ? void 0 : t.createHumanRow({
          bubbleId: c,
          pairIndex: i
        });
      return l === void 0 ? !1 : (n.push(l), !0);
    };
  for (const a of e) if (!HX(a) && (anv(a) && (r && (i += 1), r = !0), !(a.kind === "human" && o(a)))) {
    if (a.kind === "workGroup" && t.isWorkGroupExpanded(a.rowId)) {
      s(a);
      for (const c of a.rows) c.kind === "human" && o(c) || s(c);
      continue;
    }
    s(a);
  }
  return n;
}
function XKy(e, t, n) {
  return [...zuv(e, {
    isRowOpen: t,
    ...(n === void 0 ? {} : {
      needsMemberLoad: n
    })
  })];
}
var kaa = e => ({
  kind: "react-row",
  rowId: e
});
function ZKy(e) {
  const {
      headers: t,
      skeletonRows: n,
      isRowExpanded: i,
      resolveVirtualRowKey: r
    } = e,
    s = new Map(),
    o = (l, u) => {
      for (const h of l.sourceIds) s.set(h, {
        rowKey: r(h, l.rowId),
        expansion: u
      });
    },
    a = (l, u) => {
      switch (l.kind) {
        case "human":
        case "subscriptionEvents":
        case "assistantMarkdown":
        case "activity":
        case "toolPlaceholder":
        case "hostRow":
        case "statusLine":
          {
            o(l, u);
            return;
          }
        case "activityGroup":
          {
            const h = i(l.rowId) ? u : [...u, kaa(l.rowId)];
            o(l, h);
            return;
          }
        case "notification":
          {
            const h = new Set(l.collapsedRows.flatMap(g => g.sourceIds)),
              p = i(l.rowId) ? u : [...u, kaa(l.rowId)];
            for (const g of l.sourceIds) s.set(g, {
              rowKey: r(g, l.rowId),
              expansion: h.has(g) ? p : u
            });
            return;
          }
        case "workGroup":
          {
            const h = i(l.rowId) ? u : [...u, kaa(l.rowId)];
            for (const p of l.rows) a(p, h);
            return;
          }
        default:
          return;
      }
    };
  for (const l of n) a(l, []);
  const c = new Map();
  return t.forEach((l, u) => {
    const h = s.get(l.bubbleId);
    if (h === void 0) return;
    const p = `${h.rowKey}
${h.expansion.map(f => `${f.kind}:${f.rowId}`).join(`
`)}`,
      g = c.get(p);
    if (g === void 0) {
      c.set(p, {
        rowKey: h.rowKey,
        stableOrder: u,
        bubbleIds: [l.bubbleId],
        expansion: h.expansion
      });
      return;
    }
    g.bubbleIds.push(l.bubbleId);
  }), [...c.values()].sort((l, u) => l.stableOrder - u.stableOrder);
}
I(), mi(), Lk(), I(), Nu(), Oit(), h9();
var vSC = Object.freeze([]);
function utm(e) {
  return e.kind === "human" && e.dependencyBubbleIds.length > 0 ? [...e.bubbleIds, ...e.dependencyBubbleIds] : e.bubbleIds;
}
I(), mi(), I(), mi();
function dtm({
  resolvedBcId: e,
  location: t,
  simulatedThinkingReason: n,
  chatStatus: i,
  cloudRunActive: r,
  lastRowKind: s,
  lastBubbleIsOptimistic: o
}) {
  return t !== "bar" && n === void 0 && Llv({
    hasResolvedBcId: e !== void 0,
    isConversationGenerating: i === "generating",
    isRunActive: r,
    trailingContentIsHuman: s === "human",
    trailingHumanIsOptimistic: o
  });
}
I(), mi();
function QKy(e) {
  const t = klv({
      rows: e.rows,
      getHumanRowKickoffIds: o => {
        const a = e.getHumanRowIdentity(o);
        if (a !== void 0) return a.serverBubbleId === void 0 ? [a.bubbleId] : [a.bubbleId, a.serverBubbleId];
      },
      isTranscriptOpeningRow: e.isTranscriptOpeningRow,
      kickoffMessageId: e.kickoffMessageId,
      pinToStart: e.pinCloudStatusToStart,
      hasResolvedBcId: e.resolvedBcId !== void 0,
      isEnvironmentStatusVisible: e.isCloudEnvironmentStatusVisible
    }),
    n = [];
  let i = !1;
  const r = e.omitStartAnchoredCloudStatus === !0,
    s = o => {
      !r && t?.kind === "at-start" && t.insertIndex === o && e.resolvedBcId !== void 0 && n.push(e.createCloudStatusRow({
        pairIndex: 0,
        turnNumber: 1,
        resolvedBcId: e.resolvedBcId
      }));
    };
  for (const [o, a] of e.rows.entries()) {
    s(o), n.push(a);
    const c = e.getHumanRowIdentity(a);
    c !== void 0 && (!r && t?.kind === "after-human" && t.anchorIndex === o && e.resolvedBcId !== void 0 && n.push(e.createCloudStatusRow({
      pairIndex: c.pairIndex,
      turnNumber: c.pairIndex + 1,
      resolvedBcId: e.resolvedBcId
    })), !r && !i && e.isLocalWorktreeSetupStatusVisible && c.pairIndex === 0 && (n.push(e.createWorktreeStatusRow(c.pairIndex)), i = !0));
  }
  return s(e.rows.length), n;
}
T7o(), I();
var JKy = "synthetic:cloud-optimistic-planning";
function eYy(e) {
  return `synthetic:cloud-agent-environment-status:${e.resolvedBcId}:${e.turnNumber}`;
}
function tYy(e) {
  return `synthetic:local-worktree-setup-status:${e}`;
}
function nYy(e) {
  return `synthetic:auto-routing-result-display:${e}`;
}
function iYy(e) {
  return `synthetic:last-pair-spacer:${e}`;
}
I(), mi();
function htm(e, t) {
  return e?.status === t?.status && e?.durationMs === t?.durationMs && e?.span?.startMs === t?.span?.startMs && e?.span?.endMs === t?.span?.endMs;
}
function rYy(e) {
  return e?.status === "ready" || e?.status === "ready-with-warnings";
}
function sYy(e, t) {
  if (!rYy(t.cloudEnvironmentSetup)) return e;
  const n = e.findIndex(a => a.content.kind === "host-rendered" && a.content.payload.kind === "cloud-agent-environment-status");
  if (n === -1) return e;
  const i = e[n + 1];
  if (i?.content.kind !== "transcript") return e;
  const r = i.content.row;
  if (!aYy(r)) return e;
  const s = oYy(r.state, t.cloudEnvironmentSetup),
    o = {
      ...i,
      content: {
        kind: "transcript",
        row: {
          ...r,
          projectInitialization: !0,
          state: {
            ...r.state,
            ...(s === void 0 ? {} : {
              durationMs: s
            })
          }
        }
      }
    };
  return [...e.slice(0, n), o, ...(t.isRowExpanded(r.rowId) ? [e[n]] : []), ...e.slice(n + 2)];
}
function oYy(e, t) {
  const n = (e.spans ?? []).filter(ptm),
    i = t?.span !== void 0 && ptm(t.span) ? t.span : void 0,
    r = n.length > 0 ? VBi(n) : e.durationMs,
    s = i !== void 0 ? VBi([i]) : t?.durationMs;
  return i !== void 0 && n.length > 0 ? VBi([i, ...n]) : r === void 0 ? s : s === void 0 ? r : Math.max(r, s);
}
function ptm(e) {
  return Number.isFinite(e.startMs) && Number.isFinite(e.endMs) && e.endMs >= e.startMs;
}
function aYy(e) {
  return e.kind === "workGroup" && e.presentation === "project" && e.state.kind === "completed";
}
var Bkr = [];
function cYy(e) {
  return `synthetic:host-card:${e}`;
}
var lYy = {
  pinCloudStatusToStart: !1,
  omitStartAnchoredCloudStatus: !1,
  isCloudEnvironmentStatusVisible: !0,
  isSideChat: !1,
  isLocalWorktreeSetupStatusVisible: !1,
  hasActiveWorktreeSetup: !1,
  hasRunningSubagentsInLastTurn: !1,
  runningTaskByBubbleId: new Map(),
  taskCompletedAtMsByBubbleId: new Map(),
  location: "pane",
  chatStatus: "none",
  cloudRunActive: !1,
  firstUnreadBubbleId: void 0
};
function uYy(e, t, n) {
  const i = cBs(e),
    r = i?.kind === "human" && !F_e(i) ? i.sourceIds[0] : void 0;
  return r !== void 0 && dtm({
    resolvedBcId: t.resolvedBcId,
    location: t.location,
    simulatedThinkingReason: t.simulatedThinkingReason,
    chatStatus: t.chatStatus,
    cloudRunActive: t.cloudRunActive,
    lastRowKind: "human",
    lastBubbleIsOptimistic: n(r)
  });
}
function dYy(e) {
  const {
      inputs: t
    } = e,
    n = (f, v, b, y) => ({
      rowId: f,
      collapseStableKey: f,
      pairIndex: v,
      bubbleIds: [],
      requiredBubbleIds: [],
      estimatedHeightPx: y,
      stickyEligible: !1,
      content: {
        kind: "host-rendered",
        payload: b
      }
    }),
    i = f => f.content.kind === "transcript" ? f.content.row : void 0,
    r = f => {
      if (f.content.kind !== "transcript" || f.content.row.kind !== "human") return;
      const v = f.content.row.sourceIds[0];
      return v === void 0 ? void 0 : {
        bubbleId: v,
        serverBubbleId: e.getServerBubbleId(v),
        pairIndex: f.pairIndex
      };
    },
    s = QKy({
      rows: e.rows,
      getHumanRowIdentity: r,
      resolvedBcId: t.resolvedBcId,
      kickoffMessageId: t.kickoffMessageId,
      pinCloudStatusToStart: t.pinCloudStatusToStart,
      omitStartAnchoredCloudStatus: t.omitStartAnchoredCloudStatus,
      isCloudEnvironmentStatusVisible: t.isCloudEnvironmentStatusVisible,
      isLocalWorktreeSetupStatusVisible: t.isLocalWorktreeSetupStatusVisible,
      isTranscriptOpeningRow: f => f.content.kind === "transcript" && f.content.row.kind === "timeBoundary",
      createCloudStatusRow: ({
        pairIndex: f,
        turnNumber: v,
        resolvedBcId: b
      }) => n(eYy({
        resolvedBcId: b,
        turnNumber: v
      }), f, {
        kind: "cloud-agent-environment-status",
        resolvedBcId: b,
        turnNumber: v
      }, Rhr),
      createWorktreeStatusRow: f => n(tYy(f), f, {
        kind: "local-worktree-setup-status",
        setupState: t.localWorktreeSetupState,
        setupHistory: t.agentSetupHistory ?? []
      }, Rhr)
    }),
    o = sYy(s, {
      cloudEnvironmentSetup: t.cloudEnvironmentSetup,
      isRowExpanded: e.isRowExpanded
    });
  let a = yuu(o, i);
  const c = a > 0 ? o[a - 1] : void 0,
    l = c?.content.kind === "transcript" && F_e(c.content.row),
    u = c?.content.kind === "transcript" && c.content.row.kind === "tailStatus" && c.content.row.status.priority === "planning" ? c : void 0,
    h = u === void 0 ? c : o[a - 2],
    p = h?.content.kind === "transcript" && h.content.row.kind === "human" ? h.content.row.sourceIds[0] : void 0;
  !l && h !== void 0 && dtm({
    resolvedBcId: t.resolvedBcId,
    location: t.location,
    simulatedThinkingReason: t.simulatedThinkingReason,
    chatStatus: t.chatStatus,
    cloudRunActive: t.cloudRunActive,
    lastRowKind: h.content.kind === "transcript" ? h.content.row.kind : h.content.kind,
    lastBubbleIsOptimistic: p !== void 0 && e.isBubbleOptimistic(p)
  }) && (u !== void 0 && (o.splice(a - 1, 1), a -= 1), o.splice(a, 0, n(JKy, h.pairIndex, {
    kind: "cloud-optimistic-planning",
    message: t.simulatedThinkingMessage,
    waitSeconds: t.simulatedThinkingWaitSeconds
  }, C7o)), a += 1);
  const g = Acv({
    rows: o,
    getTranscriptRow: i,
    getRoutedLabel: e.getAutoRoutingResultLabel
  });
  if (g !== void 0) {
    const {
        anchorIndex: f,
        humanSourceId: v,
        label: b
      } = g,
      y = f + 1;
    o.splice(y, 0, n(nYy(v), o[f].pairIndex, {
      kind: "auto-routing-result-display",
      bubbleId: v,
      label: b
    }, 28)), y <= a && (a += 1);
  }
  if (Pcv({
    rows: o,
    cards: e.hostCards ?? Bkr,
    footerStartIndex: a,
    getTranscriptRow: i,
    getHumanRowIds: r,
    getPairIndex: f => f.pairIndex,
    createRow: (f, v) => {
      const b = cYy(f.cardId);
      return {
        rowId: b,
        collapseStableKey: b,
        pairIndex: v,
        bubbleIds: [],
        requiredBubbleIds: [],
        estimatedHeightPx: f.estimatedHeightPx,
        stickyEligible: !1,
        content: {
          kind: "host-card",
          cardId: f.cardId
        }
      };
    }
  }), o.length > 0 && t.terminalSpacerHeightPx !== void 0) {
    const f = o[o.length - 1].pairIndex,
      v = iYy(f),
      b = Math.max(0, Math.round(t.terminalSpacerHeightPx));
    o.push({
      rowId: v,
      collapseStableKey: v,
      pairIndex: f,
      bubbleIds: [],
      requiredBubbleIds: [],
      estimatedHeightPx: b,
      stickyEligible: !1,
      content: {
        kind: "fixed-geometry",
        heightPx: b
      }
    });
  }
  return o;
}