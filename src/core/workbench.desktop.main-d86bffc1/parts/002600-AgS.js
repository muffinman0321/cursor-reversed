function AgS({
  hostRef: e,
  children: t,
  onDismiss: n,
  isProtectedDismissTarget: i,
  placement: r = "above",
  closeOnOutsideClick: s = !1
}) {
  const o = xgS(null),
    a = U6(),
    {
      portalLayerStyles: c
    } = Uee("popover", !0),
    l = ycm(h => {
      const p = h.currentTarget,
        g = p.ownerDocument.defaultView?.HTMLElement ?? HTMLElement,
        f = h.target;
      if (f instanceof g) {
        const v = f;
        if (!p.contains(v) || v.isContentEditable || v.closest("input, textarea, select") !== null) return;
      }
      h.preventDefault();
    }, []),
    u = ycm((h, p) => {
      if (h || (p.cancel(), p.reason !== "outside-press")) return;
      const f = (e.current?.ownerDocument ?? o.current?.ownerDocument ?? document).defaultView?.Element ?? Element,
        v = p.event.target;
      if (!(v instanceof f)) return;
      const b = v;
      !s && e.current?.contains(b) || i?.(b) || n?.();
    }, [s, e, i, n]);
  return cCr(zVn.Root, {
    modal: !1,
    onOpenChange: u,
    open: !0,
    children: cCr(zVn.Portal, {
      container: a ?? void 0,
      style: c,
      children: cCr(zVn.Positioner, {
        align: "start",
        anchor: e,
        collisionAvoidance: {
          side: "flip",
          align: "shift",
          fallbackAxisSide: "none"
        },
        collisionPadding: Scm,
        positionMethod: "fixed",
        side: r === "below" ? "bottom" : "top",
        sideOffset: Scm,
        className: "glass-fc2p8 glass-1hhjr3y glass-16bofuf glass-47corl",
        children: cCr(zVn.Popup, {
          "data-composer-anchor-tray-overlay": !0,
          finalFocus: !1,
          initialFocus: !1,
          onMouseDown: l,
          ref: o,
          role: "presentation",
          className: "glass-78zum5 glass-h8yej3 glass-1ftd29b glass-2lwn1j glass-67bb7w glass-1t137rt",
          children: t
        })
      })
    })
  });
}
I();
import { jsx as RgS } from "./react-runtime/react/esm-jsx-runtime-production.js";
var vua = {
  root: {
    kVAEAm: "glass-1n2onr6",
    k1xSpc: "glass-78zum5",
    kXwgrk: "glass-dt5ytf",
    kAzted: "glass-2lwn1j",
    kskxy: "glass-mz0i5r",
    kOIVth: "glass-5cdhqx",
    kzqmXN: "glass-h8yej3",
    kXHlph: "glass-6ikm8r",
    kORKVm: "glass-10wlt62",
    kB7OPa: "glass-9f619",
    kaIpWk: "glass-1pkpdue",
    kLKAdn: "glass-exx8yu",
    kGO01o: "glass-18d9i69",
    kE3dHu: "glass-1lfpczk",
    kpe85a: "glass-17v7654",
    $$css: !0
  },
  defaultSurface: {
    kWkggS: "glass-f1vpex",
    $$css: !0
  },
  padBottomSearch: {
    kGO01o: "glass-b6dno7",
    $$css: !0
  }
};
function MgS({
  ref: e,
  children: t,
  padBottom: n,
  surfaceStyle: i
}) {
  return RgS("div", {
    ref: e,
    ...tce(vua.root, WcS.border, i == null && vua.defaultSurface, n === "search" && vua.padBottomSearch, i),
    children: t
  });
}
I(), Il(), ut(), mi(), a_(), I(), a_();
var DgS = {
  "built-in": "Built-in Cursor",
  user: "User",
  team: "Team",
  repo: "Repository",
  plugin: "Plugin"
};
function PgS(e) {
  const t = e.tooltipPath?.trim();
  if (t) return t;
  const n = lJi(e);
  if (n !== void 0) return n === "plugin" && e.pluginAttribution !== void 0 ? `${e.pluginAttribution.displayName} plugin skill` : `${DgS[n]} skill`;
}
import { jsx as cqn } from "./react-runtime/react/esm-jsx-runtime-production.js";
var LgS = 0,
  kcm = {
    surface: {
      kzqmXN: "glass-1dz1jew",
      kskxy: "glass-uyqlj2",
      kORKVm: "glass-1odjw0f",
      k5wCbM: "glass-1597r2g",
      k6w4Gs: "glass-xkn5u1",
      $$css: !0
    },
    fileTreeSurface: {
      kzqmXN: "glass-ezivpi",
      k7Eaqz: "glass-1u2d2a2",
      ks0D6T: "glass-35r3tr",
      kXHlph: "glass-6ikm8r",
      $$css: !0
    }
  };
function NgS(e, t) {
  if (e.suppressTooltip === !0) return null;
  const n = e.slashSubject?.scope === "plugin" ? oYd(e.slashSubject.scopeId) : void 0;
  return SCo({
    type: e.type,
    pluginAttribution: e.type === "skill" ? e.pluginAttribution : void 0,
    onPluginAttributionClick: e.type === "skill" && n !== void 0 && t !== void 0 ? () => t(n) : void 0,
    title: e.tooltipTitle ?? e.name,
    description: e.description,
    path: e.type === "skill" ? PgS(e) : e.tooltipPath,
    authorshipLabel: e.authorshipLabel,
    fromCursor: uJi(e)
  }) ?? e.tooltip ?? null;
}
function OgS({
  children: e,
  controlledTargetId: t
}) {
  return cqn(U0e, {
    closeDelay: 100,
    controlledTargetId: t,
    offset: 6,
    openDelay: LgS,
    placement: "right-end",
    children: e
  });
}
function FgS({
  ariaLabel: e,
  content: t,
  wide: n
}) {
  return cqn(U0e.Popup, {
    ariaLabel: e,
    surfaceStyle: [kcm.surface, n && kcm.fileTreeSurface],
    children: typeof t == "function" ? t() : t
  });
}
function BgS({
  children: e,
  item: t,
  onOpenPluginDetails: n
}) {
  const i = msm(),
    r = NgS(t, n);
  return i === "accessible-only" ? e : cqn(U0e.Trigger, {
    content: r == null ? null : cqn(FgS, {
      ariaLabel: k(5264, null, t.tooltipTitle ?? t.name),
      content: r,
      wide: t.tooltipWidth === "wide"
    }),
    contentKey: t.id,
    disabled: r == null,
    targetId: t.id,
    children: cqn("div", {
      "data-composer-tray-hovercard-trigger": !0,
      className: "glass-h8yej3 glass-5yr21d",
      children: e
    })
  });
}
I(), mi(), a_();
import { jsx as sGe } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _ua() {
  return "glass-9mox06 glass-1pd3egz";
}
function UgS(e) {
  return e.labelMatch === void 0 || e.labelMatch.length === 0 ? e.name : W7t(e.name, e.labelMatch, _ua());
}
function $gS(e) {
  if (e.searchDescription !== void 0) {
    const n = XAn(e.searchDescription.text, e.searchDescription.matches);
    return W7t(n.text, n.matches, _ua());
  }
  if (e.description === void 0) return;
  if (e.descriptionMatch === void 0 || e.descriptionMatch.length === 0) return e.descriptionIsSearchExcerpt ? e.description : Mp_(e.description);
  const t = XAn(e.description, e.descriptionMatch);
  return W7t(t.text, t.matches, _ua());
}
function HgS(e) {
  return e.trailingText !== void 0 && e.trailingText.length > 0 ? e.trailingText : void 0;
}
function WgS(e) {
  if (e.isPinned) return sGe(ki, {
    "aria-label": "Pinned",
    color: "tertiary",
    name: "pin",
    size: "sm",
    variant: "filled"
  });
  if (e.isTeamTrending) return sGe(E7t, {
    size: "sm",
    variant: "accent",
    children: "Trending"
  });
}
function GgS({
  item: e
}) {
  if (e.icon === null) return null;
  if (e.icon !== void 0) return e.icon;
  const t = vJe(e.iconAppearance);
  if (t) return sGe(SAn, {
    size: "sm",
    value: t
  });
  if (e.type === "command" && uJi(e)) return sGe(ki, {
    color: "primary",
    name: "cursor-logo",
    size: "sm",
    variant: "filled"
  });
  if (e.leadingIcon != null && typeof e.leadingIcon != "string") return e.leadingIcon;
  if (typeof e.leadingIcon == "string" && M6e(e.leadingIcon)) return sGe(ki, {
    color: "tertiary",
    name: e.leadingIcon,
    size: "sm"
  });
  const n = e.type === "subagent" ? sGe(ki, {
      color: "tertiary",
      name: "agent",
      size: "sm"
    }) : uJi(e) ? sGe(ki, {
      color: "primary",
      name: "cursor-logo",
      size: "sm",
      variant: "filled"
    }) : sGe(ki, {
      color: "tertiary",
      name: "cube",
      size: "sm"
    }),
    i = e.pluginAttribution?.logoUrl;
  return i !== void 0 && i !== "" ? sGe(TBi, {
    fallback: n,
    src: i
  }) : n;
}
import { jsx as cce, Fragment as wcm, jsxs as bua } from "./react-runtime/react/esm-jsx-runtime-production.js";
function jgS(e) {
  return uX() ? e.metaKey : e.ctrlKey;
}
function VgS(e) {
  return e.closest('[data-component="menu-backdrop"]') !== null || e.closest('[role="menu"]') !== null || e.closest('[role="tooltip"]') !== null;
}
function qgS() {
  return uX() ? "\u2325\u23CE" : "Alt+\u23CE";
}
function zgS() {
  return cce("span", {
    className: "glass-uxw1ft glass-4b2ntj glass-y5h43f",
    children: `${qgS()} to Use as Mode`
  });
}
function Ccm(e, t) {
  return e.rows.find(n => n.item.id === t)?.item;
}
function KgS(e) {
  if (e.trayTrailing === null) return null;
  const t = WgS(e),
    n = e.trayTrailing ?? HgS(e);
  return t === void 0 ? n : n === void 0 ? t : bua(wcm, {
    children: [t, n]
  });
}
function YgS({
  menu: e,
  model: t,
  onClose: n,
  onDismissTray: i
}) {
  const r = e === null ? void 0 : Ccm(t, e.itemId);
  return cce(nIu, {
    onOpenChange: s => {
      s || n();
    },
    open: r === void 0 ? null : e?.point ?? null,
    virtualFocus: !0,
    children: r !== void 0 ? cce(vl.Content, {
      "aria-label": `Actions for ${r.name}`,
      size: "md",
      width: 200,
      children: ela(r).map(s => cce(vl.Section, {
        children: s.actions.map(o => cce(vl.Item, {
          disabled: o.disabled,
          leading: o.icon ? cce(ki, {
            name: o.icon,
            size: "sm"
          }) : void 0,
          onSelect: () => {
            o.onSelect(), o.dismissTrayOnSelect && i();
          },
          children: o.label
        }, o.id))
      }, s.id))
    }) : null
  });
}
function Tcm({
  shell: e,
  model: t,
  selectedIndex: n,
  onSelectedIndexChange: i,
  onItemSelect: r,
  onDismiss: s,
  ariaLabel: o,
  header: a,
  statusText: c,
  statusFlush: l,
  listboxId: u,
  isKeyboardNav: h = !1,
  resetScrollKey: p,
  isProtectedDismissTarget: g,
  closeOnOutsideClick: f,
  onOpenPluginDetails: v
}) {
  const {
      hostRef: b,
      placement: y,
      surfaceStyle: w
    } = e,
    E = bsm(null),
    x = bsm(p),
    [A, M] = elS(null),
    D = JcS(() => {
      if (v !== void 0) return B => {
        s(), v(B);
      };
    }, [s, v]);
  QcS(() => {
    const B = x.current !== p;
    x.current = p, !B && h && n !== null && n >= 0 && E.current?.scrollToIndex(n);
  }, [h, p, n]);
  const L = A !== null && Ccm(t, A.itemId) === void 0 ? null : A;
  L !== A && M(null);
  const O = h ? t.rows[n ?? -1]?.item.id ?? null : void 0,
    F = (B, G) => {
      if (B && jgS(B)) {
        B.preventDefault(), B.stopPropagation(), tla(G)?.onSelect();
        return;
      }
      r(G);
    },
    H = (B, G) => {
      if (ela(G).length === 0) {
        M(null);
        return;
      }
      B.preventDefault(), B.stopPropagation(), M({
        point: {
          x: B.clientX,
          y: B.clientY
        },
        itemId: G.id
      });
    };
  return bua(wcm, {
    children: [cce(AgS, {
      closeOnOutsideClick: f,
      hostRef: b,
      isProtectedDismissTarget: B => VgS(B) || g?.(B) === !0,
      onDismiss: s,
      placement: y,
      children: bua(MgS, {
        padBottom: t.itemCount !== 0 || c !== void 0 ? void 0 : a !== void 0 ? "search" : void 0,
        surfaceStyle: w,
        children: [a, cce(OgS, {
          controlledTargetId: O,
          children: cce(RlS, {
            "aria-label": o,
            handleRef: E,
            id: u,
            model: t,
            padTop: a == null,
            selectedIndex: n,
            renderRow: (B, G) => cce(BgS, {
              item: B,
              onOpenPluginDetails: D,
              children: cce(klS, {
                ariaChecked: B.trayAriaChecked,
                ariaDisabled: B.trayAriaDisabled,
                description: B.trayDescription !== void 0 ? B.trayDescription : $gS(B),
                element: B.trayRowElement ?? "button",
                hoverEnabled: !h,
                id: psm(u, G),
                posInSet: G + 1,
                setSize: t.rows.length,
                leading: cce(GgS, {
                  item: B
                }),
                onContextMenu: j => H(j, B),
                onHover: () => i(G),
                onSelect: j => F(j, B),
                selected: n === G,
                title: UgS(B),
                trailing: n === G && B.onStickySelect !== void 0 ? cce(zgS, {}) : KgS(B)
              })
            }),
            statusFlush: l,
            statusText: c
          }, p)
        })]
      })
    }), cce(YgS, {
      menu: L,
      model: t,
      onClose: () => M(null),
      onDismissTray: s
    })]
  });
}
import { jsx as Yz } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Ecm = {
    mcpStatusWarning: {
      kMwMTN: "glass-1izesbo",
      $$css: !0
    },
    mcpStatusError: {
      kMwMTN: "glass-1jh5svw",
      $$css: !0
    }
  },
  XgS = {
    default: null,
    warning: Ecm.mcpStatusWarning,
    error: Ecm.mcpStatusError
  },
  ZgS = "plus-custom-modes",
  Icm = ["user", "workspace", "team", "plugin", "extension"];
function xcm(e, t) {
  const n = t.length === 0 ? [...e] : e.filter(i => F1_(i, t));
  return n.sort((i, r) => Icm.indexOf(i.source ?? "user") - Icm.indexOf(r.source ?? "user")), n;
}
function QgS(e, t) {
  if (!(t.kind === "progress" || e.isEnabled === !1)) switch (e.status) {
    case "degraded":
      return {
        label: "Degraded",
        tone: "warning"
      };
    case "needsAuth":
      return e.attentionAction === "connect" || e.attentionAction === "connectUnavailable" ? {
        label: "Needs authentication",
        tone: "default"
      } : void 0;
    case "error":
      return e.attentionAction === "showOutput" || e.attentionAction === "retry" ? {
        label: "Error",
        tone: "error"
      } : void 0;
    case "connected":
    case "disconnected":
    case "initializing":
    case void 0:
      return;
    default:
      return e.status;
  }
}
function JgS(e) {
  switch (e) {
    case "connect":
    case "connectUnavailable":
      return "Connect";
    case "showOutput":
      return "Show Output";
    case "retry":
      return "Retry";
    default:
      return e;
  }
}
function efS(e, {
  mcpConnectProgressByServerId: t,
  onMCPServerToggle: n,
  onMCPServerAction: i,
  onDismiss: r
}) {
  const s = t?.[e.id];
  if (s !== void 0) return {
    kind: "progress",
    label: hAo(s, "compact")
  };
  if (e.attentionAction !== void 0) {
    const a = JgS(e.attentionAction);
    if (e.attentionAction === "connectUnavailable" || i === void 0) return {
      kind: "button",
      label: a,
      disabled: !0
    };
    const c = {
      kind: e.attentionAction,
      serverId: e.id,
      authorizationUrl: e.authorizationUrl
    };
    return {
      kind: "button",
      label: a,
      disabled: !1,
      onActivate: () => {
        i(c), c.kind === "showOutput" && r();
      }
    };
  }
  const o = e.isEnabled ?? !1;
  return {
    kind: "toggle",
    checked: o,
    onActivate: () => n?.(e.id, !o)
  };
}
function Acm(e, t, n) {
  const i = efS(e, t),
    r = QgS(e, i),
    s = w9n(e);
  return {
    id: `plus-mcp-${e.id}`,
    name: wRh(e, n),
    description: CRh(e.description, s),
    trayDescription: r !== void 0 ? Yz("span", {
      "data-mcp-status-tone": r.tone,
      ...tce(XgS[r.tone]),
      children: r.label
    }) : null,
    tooltipPath: lAo(e.source),
    type: "command",
    icon: Yz(TBi, {
      fallback: Yz(ki, {
        name: "logo-mcp",
        size: "sm"
      }),
      src: e.iconSrc
    }),
    trayRowElement: "div",
    trayAriaChecked: i.kind === "toggle" ? i.checked : void 0,
    trayAriaDisabled: i.kind === "progress" || i.kind === "button" && i.disabled ? !0 : void 0,
    trayRowActions: e.trayRowActions,
    trayTrailing: i.kind === "toggle" ? Yz(tFi, {
      checked: i.checked,
      size: "sm"
    }) : Yz(Sr, {
      disabled: i.kind === "progress" || i.kind === "button" && i.disabled,
      onClick: o => {
        o.preventDefault(), o.stopPropagation(), i.kind === "button" && !i.disabled && i.onActivate();
      },
      rootStyle: kwr.root,
      size: "sm",
      tone: "accent",
      variant: "text",
      children: i.label
    }),
    closeOnSelect: !1,
    onSelect: () => {
      (i.kind === "toggle" || i.kind === "button" && !i.disabled) && i.onActivate();
    }
  };
}
var Rcm = null;
function tfS({
  shell: e,
  listboxId: t,
  onDismiss: n,
  onOpenPluginDetails: i,
  triggerRef: r,
  modeItems: s,
  onModeSelect: o,
  onOpenModelPicker: a,
  modelRowDescription: c,
  filePickerMode: l,
  onFilePick: u,
  buildSlashSections: h,
  mcpServers: p,
  mcpConnectProgressByServerId: g,
  onMCPServerToggle: f,
  onMCPServerAction: v,
  onOpenMCPSettings: b
}) {
  const [y, w] = lsm(""),
    [E, x] = lsm("root"),
    A = HcS(null),
    M = OAt(() => {
      const ke = r.current,
        Re = ke?.ownerDocument.activeElement;
      (Re === ke?.ownerDocument.body || Re === ke?.ownerDocument.documentElement || Re?.closest("[data-composer-anchor-tray-overlay]") !== null) && ke?.focus(), n();
    }, [n, r]),
    D = y.trim().length > 0,
    L = OAt(() => {
      x("mcps"), w("");
    }, []),
    O = OAt(() => {
      x("customModes"), w("");
    }, []),
    F = OAt(() => {
      x("root"), w("");
    }, []),
    H = pme(() => {
      const ke = LcS[l];
      return {
        id: "plus-file-or-folder",
        name: ke,
        searchAliases: ke === "Files" ? ["File"] : void 0,
        type: "command",
        suppressTooltip: !0,
        icon: Yz(ki, {
          color: "tertiary",
          name: "paperclip",
          size: "sm"
        }),
        onSelect: () => {
          u();
        }
      };
    }, [l, u]),
    B = pme(() => (s ?? []).filter(ke => ke.source !== "custom"), [s]),
    G = pme(() => (s ?? []).filter(ke => ke.source === "custom"), [s]),
    j = G.length > 0,
    q = p !== void 0,
    z = pme(() => {
      const ke = B.map(Re => ({
        id: `plus-mode-${Re.id}`,
        name: Re.label,
        description: Re.description,
        type: "mode",
        icon: Re.icon ? Yz(ki, {
          color: Re.color ?? "primary",
          name: Re.icon,
          size: "sm"
        }) : Yz(ki, {
          color: "tertiary",
          name: "cube",
          size: "sm"
        }),
        trayTrailing: Rcm,
        onSelect: () => {
          o?.(Re.id);
        }
      }));
      return j && ke.push({
        id: ZgS,
        name: "More",
        type: "action",
        icon: Yz(ki, {
          color: "tertiary",
          name: "plus-circle",
          size: "sm"
        }),
        trayTrailing: Yz(ki, {
          color: "tertiary",
          name: "chevron-right",
          size: "sm"
        }),
        isNavigationRow: !0,
        closeOnSelect: !1,
        onSelect: O
      }), ke;
    }, [B, j, o, O]),
    Y = pme(() => {
      const ke = [H];
      return a !== void 0 && ke.push({
        id: "plus-model",
        name: "Model",
        description: c,
        type: "command",
        suppressTooltip: !0,
        icon: Yz(ki, {
          color: "tertiary",
          name: "cube-transparent",
          size: "sm"
        }),
        onSelect: () => {
          a();
        }
      }), q && ke.push({
        id: "plus-mcps",
        name: "MCP",
        type: "action",
        icon: Yz(ki, {
          color: "tertiary",
          name: "logo-mcp",
          size: "sm"
        }),
        trayTrailing: Yz(ki, {
          color: "tertiary",
          name: "chevron-right",
          size: "sm"
        }),
        isNavigationRow: !0,
        closeOnSelect: !1,
        onSelect: L
      }), ke;
    }, [H, q, c, a, L]),
    Z = pme(() => [...z, ...Y], [z, Y]),
    X = nfS(E, p, y),
    K = ifS(p),
    Q = rfS({
      view: E,
      hasMcpServers: q,
      matchedMcpServers: X,
      mcpConnectProgressByServerId: g,
      onMCPServerToggle: f,
      onMCPServerAction: v,
      onDismiss: M,
      mcpCollisionSets: K
    }),
    te = sfS(E, G, y, o),
    ee = ofS({
      view: E,
      isSearching: D,
      query: y,
      buildSlashSections: h,
      mcpServers: p,
      builtInModes: B,
      filePickerRow: H,
      mcpConnectProgressByServerId: g,
      onMCPServerToggle: f,
      onMCPServerAction: v,
      onDismiss: M,
      mcpCollisionSets: K
    }),
    ne = E === "mcps" ? Q : E === "customModes" ? te : D ? ee : Z,
    oe = pme(() => `${E}\0${D ? "search" : "root"}\0${y}\0${ne.map(ke => ke.id).join("\0")}`, [D, y, ne, E]),
    ce = pme(() => WVn(E === "root" && !D ? [z, Y] : [ne]), [D, z, Y, ne, E]),
    le = E === "mcps" && X.length === 0 ? "No MCPs Found" : E === "customModes" && te.length === 0 ? "No Modes Found" : E === "root" && D && ee.length === 0 ? "No Matches Found" : void 0,
    ue = OAt(ke => {
      ke.onSelect(), ke.closeOnSelect !== !1 && M();
    }, [M]),
    de = OAt(ke => {
      const Re = ne[ke];
      Re !== void 0 && ue(Re);
    }, [ue, ne]),
    {
      selectedIndex: pe,
      isKeyboardNav: fe,
      activeDescendantId: me,
      setSelectedFromPointer: Ce
    } = XcS({
      handleRef: A,
      itemCount: ne.length,
      resetKey: oe,
      initialSelectedIndex: null,
      listboxId: t,
      onActivateIndex: de
    }),
    ye = OAt(ke => {
      if (ke.key === "Escape") {
        ke.preventDefault(), E === "root" ? M() : (ke.stopPropagation(), F());
        return;
      }
      const Re = uX() ? ke.metaKey : ke.ctrlKey;
      if (ke.key === "Enter" && Re) {
        if (ke.preventDefault(), pe !== null) {
          const Ne = ne[pe];
          Ne !== void 0 && tla(Ne)?.onSelect();
        }
        return;
      }
      A.current?.onKeyDown(ke.nativeEvent) && ke.preventDefault();
    }, [M, F, ne, pe, E]);
  return Yz(Tcm, {
    ariaLabel: "Add agents, context, tools",
    closeOnOutsideClick: !0,
    header: Yz(VcS, {
      activeDescendantId: me,
      "aria-label": E === "mcps" ? "Search MCPs" : E === "customModes" ? "Search custom modes" : "Search skills, context, chats",
      autoFocus: !0,
      expanded: ce.itemCount > 0 || le !== void 0,
      listboxId: t,
      onBack: E === "root" ? void 0 : F,
      onKeyDown: ye,
      onValueChange: w,
      placeholder: E === "mcps" ? "Search MCPs..." : E === "customModes" ? "Search custom modes..." : "Search skills, context, chats...",
      trailing: E === "mcps" && b ? Yz(Sr, {
        frame: "content",
        onClick: () => {
          b(), M();
        },
        size: "sm",
        tabIndex: -1,
        tone: "secondary",
        variant: "text",
        trailingIcon: "arrow-right-up",
        children: "Manage"
      }) : void 0,
      value: y
    }, E),
    isKeyboardNav: fe,
    isProtectedDismissTarget: ke => r.current?.contains(ke) === !0,
    listboxId: t,
    model: ce,
    onDismiss: M,
    onItemSelect: ue,
    onOpenPluginDetails: i,
    onSelectedIndexChange: Ce,
    resetScrollKey: oe,
    selectedIndex: pe,
    shell: e,
    statusFlush: E === "root",
    statusText: le
  });
}
function nfS(e, t, n) {
  return pme(() => e === "mcps" && t !== void 0 ? xcm(t, n.trim().toLowerCase()) : [], [t, n, e]);
}
function ifS(e) {
  return pme(() => ({
    duplicateVisibleNames: uAo(e ?? []),
    ambiguousVisibleSourceKeys: dAo(e ?? [])
  }), [e]);
}
function rfS({
  view: e,
  hasMcpServers: t,
  matchedMcpServers: n,
  mcpConnectProgressByServerId: i,
  onMCPServerToggle: r,
  onMCPServerAction: s,
  onDismiss: o,
  mcpCollisionSets: a
}) {
  return pme(() => e !== "mcps" || !t ? [] : n.map(c => Acm(c, {
    mcpConnectProgressByServerId: i,
    onMCPServerToggle: r,
    onMCPServerAction: s,
    onDismiss: o
  }, a)), [t, n, a, i, o, s, r, e]);
}
function sfS(e, t, n, i) {
  return pme(() => {
    if (e !== "customModes") return [];
    const r = n.trim().toLowerCase(),
      s = r.length === 0 ? t : t.filter(a => a.label.toLowerCase().includes(r)),
      o = [];
    for (const a of s) o.push({
      id: `plus-mode-${a.id}`,
      name: a.label,
      description: a.description,
      type: "mode",
      icon: Yz(SAn, {
        size: "sm",
        value: a.badgeAppearance
      }),
      trayRowActions: a.trayRowActions,
      trayTrailing: Rcm,
      onSelect: () => {
        i?.(a.id);
      }
    });
    return o;
  }, [t, i, n, e]);
}
function ofS({
  view: e,
  isSearching: t,
  query: n,
  buildSlashSections: i,
  mcpServers: r,
  builtInModes: s,
  filePickerRow: o,
  mcpConnectProgressByServerId: a,
  onMCPServerToggle: c,
  onMCPServerAction: l,
  onDismiss: u,
  mcpCollisionSets: h
}) {
  return pme(() => {
    if (e !== "root" || !t) return [];
    const p = i(n, {
      anchoredTrayMode: !0,
      origin: "plus"
    });
    let g = WVn(p.map(v => v.items)).rows.map(v => v.item);
    const f = lNe(n);
    if (r !== void 0) {
      const v = xcm(r, f).map(x => Acm(x, {
          mcpConnectProgressByServerId: a,
          onMCPServerToggle: c,
          onMCPServerAction: l,
          onDismiss: u
        }, h)),
        b = new Set(s.map(x => x.label.toLowerCase())),
        y = x => b.has(x.name.toLowerCase()) && (x.type === "mode" || x.sectionTitle === "Modes"),
        w = g.filter(y),
        E = g.filter(x => !y(x));
      g = [...w, ...v, ...E];
    }
    return [o.name, ...(o.searchAliases ?? [])].some(v => v.toLowerCase().includes(f)) && g.push(o), g;
  }, [s, i, o, t, h, a, r, u, l, c, n, e]);
}
import { jsx as afS } from "./react-runtime/react/esm-jsx-runtime-production.js";
function cfS({
  listboxId: e,
  triggerRef: t,
  fileInputRef: n,
  promptInputRef: i,
  modeItems: r,
  onModeSelect: s,
  onOpenModelPicker: o,
  modelRowDescription: a,
  filePickerMode: c,
  mcpServers: l,
  mcpConnectProgressByServerId: u,
  onMCPServerToggle: h,
  onMCPServerAction: p,
  onOpenMCPSettings: g,
  onOpenPluginDetails: f
}) {
  return $cS((v, b, y) => afS(tfS, {
    buildSlashSections: y,
    filePickerMode: c,
    listboxId: e,
    mcpConnectProgressByServerId: u,
    mcpServers: l,
    modeItems: r,
    modelRowDescription: a,
    onDismiss: b,
    onFilePick: () => n.current?.click(),
    onMCPServerAction: p,
    onMCPServerToggle: h,
    onModeSelect: w => {
      s?.(w), i?.current?.editor?.commands.focus("end");
    },
    onOpenMCPSettings: g,
    onOpenModelPicker: o,
    onOpenPluginDetails: f,
    shell: v,
    triggerRef: t
  }), [n, c, e, u, l, r, a, p, h, s, g, o, f, i, t]);
}
I(), mi();
import { useCallback as lqn, useLayoutEffect as lfS, useMemo as ftn, useRef as Mcm, useState as yua } from "./react-runtime/react/esm-index-production.js";
I(), a_(), mi();
function Sua({
  event: e,
  editor: t,
  selectedIndex: n,
  menu: i,
  shouldConsumeTabForIndent: r,
  setSelectedIndex: s
}) {
  const o = i.kind === "anchored" ? i.model.itemCount : gp_(i.sections, i.expandedSections, i.isSearching);
  if (ePv({
    event: e,
    editor: t,
    shouldConsumeTabForIndent: r,
    visibleItemCount: o
  })) return !0;
  if (o <= 0) return !1;
  if (i.kind === "anchored") return ufS({
    event: e,
    model: i.model,
    selectedIndex: n,
    setSelectedIndex: s
  });
  const a = p4s(e);
  if (a !== null) return e.preventDefault(), s(CSu(n, a, o)), !0;
  if (e.key !== "Enter" && (e.key !== "Tab" || e.shiftKey)) return !1;
  if (e.preventDefault(), n === null) return !0;
  const c = Bbh(i.sections, i.expandedSections, {
    isSearching: i.isSearching,
    index: n
  });
  if (c?.kind === "item") _sm(c.item, e);else if (c?.kind === "showMore") {
    const l = new Set(i.expandedSections);
    l.add(c.sectionExpansionKey), i.setExpandedSections(l);
  }
  return !0;
}
function ufS({
  event: e,
  model: t,
  selectedIndex: n,
  setSelectedIndex: i
}) {
  const r = t.itemCount;
  if (r <= 0) return !1;
  const s = vsm({
    event: e,
    itemCount: r,
    selectedIndex: n
  });
  if (s.kind === "navigate") return e.preventDefault(), i(s.nextIndex), !0;
  if (s.kind === "activate") {
    e.preventDefault();
    const o = t.rows[s.index]?.item;
    return o !== void 0 && _sm(o, e), !0;
  }
  return e.key === "Enter" || e.key === "Tab" && !e.shiftKey ? (e.preventDefault(), !0) : !1;
}
I(), mi();
import { useCallback as lce, useDeferredValue as dfS, useLayoutEffect as Dcm, useMemo as uqn, useRef as lCr, useState as kua } from "./react-runtime/react/esm-index-production.js";
I(), mi();
import { useCallback as wua, useEffect as Cua, useMemo as hfS, useRef as Pcm } from "./react-runtime/react/esm-index-production.js";
I(), a_(), I();
function pfS() {
  return globalThis.performance?.now() ?? Date.now();
}
var Lcm = class {
    constructor(e, t = pfS) {
      this.emit = e, this.now = t, this.session = null;
    }
    get isSelected() {
      return this.session?.selected ?? !1;
    }
    get availableSources() {
      return this.session === null ? [] : [...this.session.availableSources];
    }
    begin() {
      this.session === null && (this.session = {
        startedAtMs: this.now(),
        lastElapsedMs: 0,
        availableSources: new Set(),
        hadUsableRow: !1,
        selected: !1
      }, this.emitSafely({
        kind: "access_started"
      }));
    }
    observeSources(e, t) {
      const n = this.session;
      if (n === null) return;
      n.hadUsableRow ||= t;
      const i = this.elapsedMs();
      for (const r of e) n.availableSources.has(r) || (n.availableSources.add(r), this.emitSafely({
        kind: "source_available",
        source: r,
        timeToFirstUsableMs: i
      }));
    }
    select() {
      this.session !== null && (this.session.selected = !0);
    }
    elapsedMs() {
      const e = this.session;
      return e === null ? 0 : (e.lastElapsedMs = Math.max(e.lastElapsedMs, this.now() - e.startedAtMs, 0), e.lastElapsedMs);
    }
    end() {
      const e = this.session;
      if (e === null) return;
      const t = this.elapsedMs();
      this.session = null;
      const n = e.selected ? "selected" : e.hadUsableRow ? "abandoned" : "closed_without_items";
      this.emitSafely({
        kind: "access_completed",
        outcome: n,
        durationMs: t,
        hadUsableRow: e.hadUsableRow,
        availableSources: [...e.availableSources]
      });
    }
    abort() {
      this.session = null;
    }
    emitSafely(e) {
      try {
        this.emit(e);
      } catch {}
    }
  },
  mfS = "mention-menu-alpha-v2",
  gfS = 20,
  ffS = new Set(["mode", "action", "branch", "browser", "mcp"]);
function vfS(e) {
  return !ffS.has(e);
}
function Ncm(e) {
  return Zwo(e)?.type;
}
function _fS(e) {
  switch (e) {
    case "file":
    case "code":
    case "folder":
    case "doc":
    case "browser":
    case "terminal":
    case "branch":
    case "mcp":
    case "subagent":
    case "mode":
    case "skill":
    case "command":
    case "action":
    case "reference":
    case "canvas":
      return e;
    case "chat":
      return "past_chat";
    case "cursorRule":
      return "cursor_rule";
    case "clipboard":
      return;
    default:
      return e;
  }
}
function Ocm(e) {
  const t = e.query.trim(),
    n = e.anchoredTrayMode ? e.sections.flatMap(c => c.items.map(l => ({
      kind: "item",
      item: l
    }))) : aJi(e.sections, e.expandedSections, {
      isSearching: e.query.length > 0
    }),
    i = [],
    r = new Set(),
    s = new Map();
  let o = 0;
  for (const c of n) {
    if (c.kind !== "item") continue;
    const l = Ncm(c.item);
    if (l !== void 0) {
      const u = _fS(l);
      u !== void 0 && r.add(u), s.has(c.item.id) || s.set(c.item.id, o), i.length < gfS && i.push({
        type: l,
        rank: o
      });
    } else c.item.type === "action" && r.add("action");
    o++;
  }
  return {
    itemCount: e.sections.reduce((c, l) => {
      let u = 0;
      for (const h of l.items) Ncm(h) !== void 0 && u++;
      return c + u;
    }, 0),
    visibleItemCount: o,
    visibleItems: i,
    availableSources: r,
    rankByItemId: s,
    queryLength: t.length
  };
}
function bfS() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
var yfS = class {
  constructor(e, t) {
    this.emit = e, this.session = null, this.accessTracker = new Lcm(n => this.emitSafely(n), t);
  }
  handleOpenChange(e, t) {
    try {
      this.handleOpenChangeUnsafe(e, t);
    } catch {
      this.abortSession();
    }
  }
  update(e) {
    try {
      this.updateUnsafe(e);
    } catch {
      this.abortSession();
    }
  }
  notifySelect(e, t, n) {
    try {
      this.notifySelectUnsafe(e, t, n);
    } catch {
      this.abortSession();
    }
  }
  dispose() {
    try {
      this.endSession();
    } catch {
      this.abortSession();
    }
  }
  handleOpenChangeUnsafe(e, t) {
    if (!e) {
      this.endSession();
      return;
    }
    if (this.session !== null) return;
    const n = Ocm(t),
      i = {
        sessionId: bfS(),
        queryChangeCount: 0,
        lastRawQuery: t.query,
        lastRanked: n,
        lastMode: t.mode,
        openedEmitted: !1,
        typedResult: {
          kind: "not_typed"
        }
      };
    this.session = i, this.accessTracker.begin(), this.accessTracker.observeSources(n.availableSources, n.visibleItemCount > 0), this.observeTypedResult(i), this.maybeEmitOpened();
  }
  updateUnsafe(e) {
    const t = this.session;
    t !== null && (e.query !== t.lastRawQuery && (t.lastRawQuery = e.query, t.queryChangeCount++), t.lastRanked = Ocm(e), t.lastMode = e.mode, this.accessTracker.observeSources(t.lastRanked.availableSources, t.lastRanked.visibleItemCount > 0), this.observeTypedResult(t), this.maybeEmitOpened());
  }
  observeTypedResult(e) {
    const t = e.typedResult;
    if (t.kind === "emitted" || e.lastRanked.queryLength === 0) return;
    const n = this.accessTracker.elapsedMs(),
      i = t.kind === "waiting" ? t.typedAtMs : n,
      r = [...e.lastRanked.availableSources].find(vfS);
    if (r === void 0) {
      e.typedResult = {
        kind: "waiting",
        typedAtMs: i
      };
      return;
    }
    e.typedResult = {
      kind: "emitted"
    }, this.emitSafely({
      kind: "typed_result",
      outcome: "result",
      source: r,
      timeSinceTypedMs: n - i
    });
  }
  notifySelectUnsafe(e, t, n) {
    const i = this.session;
    if (i === null || this.accessTracker.isSelected) return;
    if (this.updateUnsafe(n), !i.openedEmitted) {
      this.accessTracker.select();
      return;
    }
    this.accessTracker.select();
    const r = i.lastRanked;
    this.emitSafely({
      kind: "selected",
      ...this.sharedFields(i),
      itemType: e.type,
      rank: r.rankByItemId.get(e.id) ?? -1,
      queryLength: r.queryLength,
      queryChangeCount: i.queryChangeCount,
      timeToSelectMs: this.accessTracker.elapsedMs(),
      selectionMethod: t
    });
  }
  maybeEmitOpened() {
    const e = this.session;
    e === null || e.openedEmitted || e.lastRanked.visibleItemCount !== 0 && (e.openedEmitted = !0, this.emitSafely({
      kind: "opened",
      ...this.sharedFields(e)
    }));
  }
  endSession() {
    const e = this.session;
    if (this.session = null, e === null) return;
    const t = this.accessTracker.elapsedMs();
    if (e.typedResult.kind === "waiting" && this.emitSafely({
      kind: "typed_result",
      outcome: "no_result",
      timeSinceTypedMs: t - e.typedResult.typedAtMs
    }), e.openedEmitted && !this.accessTracker.isSelected) {
      const n = JSON.stringify([...this.accessTracker.availableSources]);
      this.emitSafely({
        kind: "abandoned",
        ...this.sharedFields(e),
        queryLength: e.lastRanked.queryLength,
        queryChangeCount: e.queryChangeCount,
        openDurationMs: t,
        availableSourcesJson: n
      });
    }
    this.accessTracker.end();
  }
  sharedFields(e) {
    const t = e.lastRanked;
    return {
      sessionId: e.sessionId,
      rankerVersion: mfS,
      scope: e.lastMode,
      itemCount: t.itemCount,
      visibleItemCount: t.visibleItemCount,
      visibleItemTypesJson: JSON.stringify(t.visibleItems)
    };
  }
  abortSession() {
    this.session = null, this.accessTracker.abort();
  }
  emitSafely(e) {
    try {
      this.emit(e);
    } catch {}
  }
};
function SfS(e) {
  const {
      onEvent: t,
      isOpen: n,
      query: i,
      mode: r,
      anchoredTrayMode: s,
      sections: o,
      expandedSections: a
    } = e,
    c = pu(t),
    l = Pcm(null);
  l.current === null && t !== void 0 && (l.current = new yfS(b => {
    c.current?.(b);
  }));
  const u = l.current,
    h = pu({
      sections: o,
      expandedSections: a,
      query: i,
      mode: r,
      anchoredTrayMode: s
    }),
    p = Pcm(!1);
  Cua(() => {
    u?.handleOpenChange(n, h.current);
  }, [n, h, u]), Cua(() => {
    n && u?.update({
      sections: o,
      expandedSections: a,
      query: i,
      mode: r,
      anchoredTrayMode: s
    });
  }, [s, a, n, r, i, o, u]), Cua(() => () => {
    l.current?.dispose();
  }, []);
  const g = wua(b => {
      const y = p.current ? "click" : "keyboard";
      p.current = !1, u?.notifySelect(b, y, h.current);
    }, [h, u]),
    f = wua(() => {
      p.current = !0;
    }, []),
    v = wua(() => {
      p.current = !1;
    }, []);
  return hfS(() => {
    if (u !== null) return {
      notifySelect: g,
      markPointerSelection: f,
      resetPointerSelection: v
    };
  }, [f, g, v, u]);
}
I(), mi(), I(), mi();