function oxS({
  codeProps: e,
  wordWrap: t,
  createStreamingTokenizer: n,
  onOpenFile: i
}) {
  const [, r] = rxS(f => f + 1, 0),
    s = sxS(void 0),
    o = n != null;
  ixS(() => {
    if (!o) return;
    const f = qy.onDidChange(() => {
      r();
    });
    return () => f.dispose();
  }, [o]);
  const a = e.children.replace(/\n$/, "");
  let c;
  n ? (s.current ??= n(), c = s.current.update({
    code: a,
    language: e.language,
    streaming: e.streaming
  })) : s.current = void 0;
  const {
      filePath: l,
      startLine: u,
      endLine: h,
      onHeaderContextMenu: p
    } = e,
    g = nxS(() => {
      l && i && i(l, u !== void 0 ? {
        startLine: u,
        endLine: h
      } : void 0);
    }, [l, u, h, i]);
  return Hhm("div", {
    className: "composer-message-codeblock",
    children: Hhm(LEn, {
      className: `language-${e.language || "text"}`,
      copyText: e.copyText,
      endLine: h,
      filePath: l,
      onHeaderClick: l && i ? g : void 0,
      onHeaderContextMenu: p,
      showIndentGuides: !1,
      startLine: u,
      streaming: e.streaming,
      tokens: c,
      wordWrap: e.wordWrap ?? t,
      children: e.children
    })
  });
}
I(), a_(), ga(), wi(), yC();
import { useCallback as Whm, useEffect as cha, useMemo as axS, useState as lha } from "./react-runtime/react/esm-index-production.js";
I(), Fo(), Ui(), Qt(), Wi(), Fgo();
var uha = Math.floor(zT.MB * 1.5),
  Ghm = uha + 1,
  cxS = new RegExp(`^(?:visualizations\\/)?(${Ogo})$`, "i");
function ACr(e) {
  return cxS.exec(e.trim())?.[1];
}
async function lxS(e) {
  const {
      fileService: t,
      storeRoot: n,
      sourcePath: i
    } = e,
    r = Ae.joinPath(n, "visualizations"),
    s = Ae.joinPath(r, i);
  try {
    const [c, l] = await Promise.all([t.stat(r), t.stat(s)]);
    if (!c.isDirectory || c.isSymbolicLink || !l.isFile || l.isSymbolicLink) return {
      status: "file-error",
      reason: "unsafe-path"
    };
    if (l.size !== void 0 && l.size > uha) return {
      status: "file-error",
      reason: "file-too-large"
    };
  } catch (c) {
    return ZO(c) === 1 ? {
      status: "waiting-for-file"
    } : {
      status: "file-error",
      reason: "read-failed"
    };
  }
  const o = [n, r, s],
    a = await Promise.all(o.map(c => t.realpath(c))).catch(() => {});
  if (a === void 0 || Sl.isEqual(a[1], a[0]) || !Sl.isEqualOrParent(a[1], a[0]) || Sl.isEqual(a[2], a[1]) || !Sl.isEqualOrParent(a[2], a[1])) return {
    status: "file-error",
    reason: "unsafe-path"
  };
  try {
    const c = await t.readFileStream(a[2], {
        position: 0,
        length: Ghm,
        limits: {
          size: Ghm
        }
      }),
      l = await b6(c.value);
    if (l.byteLength > uha) return {
      status: "file-error",
      reason: "file-too-large"
    };
    const [u, h, p] = await Promise.all([Promise.all(o.map(g => t.realpath(g))).catch(() => {}), t.stat(r), t.stat(s)]);
    return u === void 0 || !a.every((g, f) => Sl.isEqual(g, u[f])) || !h.isDirectory || h.isSymbolicLink || !p.isFile || p.isSymbolicLink ? {
      status: "file-error",
      reason: "unsafe-path"
    } : {
      status: "ready",
      html: l.toString()
    };
  } catch (c) {
    const l = ZO(c);
    return l === 7 ? {
      status: "file-error",
      reason: "file-too-large"
    } : l === 1 ? {
      status: "waiting-for-file"
    } : {
      status: "file-error",
      reason: "read-failed"
    };
  }
}
async function uxS(e) {
  const t = ACr(e.src);
  return t === void 0 ? {
    status: "file-error",
    reason: "invalid-source"
  } : lxS({
    fileService: e.fileService,
    storeRoot: Ae.file(e.storeFilesDir),
    sourcePath: t
  });
}
jr(), w4(), uP(), Ec(), L2e(), I(), a_();
function dxS(e) {
  return function (n) {
    const i = tb_(n);
    return i === void 0 || !Object.hasOwn(e, i.kind) ? null : e[i.kind](i);
  };
}
I(), mi(), Jt(), hi(), eo();
import { Fragment as hxS, useCallback as jhm, useEffect as dha, useRef as Cqn, useState as jAt } from "./react-runtime/react/esm-index-production.js";
_pr(), I(), mi(), Jt(), _pr();
import { useLayoutEffect as pxS, useRef as mxS } from "./react-runtime/react/esm-index-production.js";
import { createPortal as gxS } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as hha, jsxs as Vhm } from "./react-runtime/react/esm-jsx-runtime-production.js";
var pha = 8,
  mha = 12,
  fxS = 50,
  gha = 200;
function vxS(e) {
  const t = e;
  if (t?.type !== THo || typeof t.frameInstanceId != "string") return;
  if (t.tooltip === null) return {
    frameInstanceId: t.frameInstanceId,
    tooltip: null
  };
  const n = t.tooltip,
    i = Array.isArray(n?.rows) ? n.rows.slice(0, fxS) : void 0;
  if (!(!Number.isFinite(n?.x) || !Number.isFinite(n?.y) || typeof n?.context != "string" || !i?.every(r => typeof r?.label == "string" && typeof r?.value == "string"))) return {
    frameInstanceId: t.frameInstanceId,
    tooltip: {
      x: n.x,
      y: n.y,
      context: n.context.slice(0, gha),
      rows: i.map(r => ({
        label: (r?.label).slice(0, gha),
        value: (r?.value).slice(0, gha)
      }))
    }
  };
}
function qhm({
  at: e,
  size: t,
  min: n,
  max: i
}) {
  const r = i - pha - t,
    s = e + mha > r ? e - mha - t : e + mha;
  return Math.max(n + pha, Math.min(s, r));
}
function _xS(e) {
  const t = Ii(e);
  for (let n = e.parentElement; n; n = n.parentElement) if (/^(auto|scroll)$/.test(t.getComputedStyle(n).overflowY)) return n.getBoundingClientRect();
  return t.document.documentElement.getBoundingClientRect();
}
function bxS({
  iframe: e,
  theme: t,
  tooltip: n
}) {
  const i = U6(),
    r = mxS(null);
  return pxS(() => {
    const s = r.current;
    if (s === null) return;
    const o = e.getBoundingClientRect(),
      a = _xS(e);
    s.style.maxHeight = `${Math.max(0, a.bottom - a.top - pha * 2)}px`;
    const c = s.getBoundingClientRect(),
      l = qhm({
        at: o.left + Math.min(Math.max(n.x, 0), o.width),
        size: c.width,
        min: a.left,
        max: a.right
      }),
      u = qhm({
        at: o.top + Math.min(Math.max(n.y, 0), o.height),
        size: c.height,
        min: a.top,
        max: a.bottom
      });
    s.style.transform = `translate(${Math.round(l)}px, ${Math.round(u)}px)`, s.style.visibility = "visible";
  }, [e, n]), gxS(Vhm("div", {
    "aria-hidden": "true",
    className: "composer-visualization-chart-tooltip",
    ref: r,
    style: {
      colorScheme: t
    },
    children: [n.context ? hha("div", {
      className: "composer-visualization-chart-tooltip-context",
      children: n.context
    }) : null, n.rows.map((s, o) => Vhm("div", {
      className: "composer-visualization-chart-tooltip-row",
      children: [hha("span", {
        className: "composer-visualization-chart-tooltip-label",
        children: s.label
      }), hha("span", {
        className: "composer-visualization-chart-tooltip-value",
        children: s.value
      })]
    }, o))]
  }), i ?? e.ownerDocument.body);
}
import { jsx as p7, jsxs as VAt, Fragment as yxS } from "./react-runtime/react/esm-jsx-runtime-production.js";
var SxS = "Visualization",
  kxS = "Rendering visualization\u2026",
  wxS = "Visualization could not be displayed",
  zhm = "Part of this visualization failed to render",
  Khm = 240,
  CxS = "visualization-render",
  TxS = $d.asBrowserUri("vs/workbench/contrib/composer/browser/transcript/cursorContent/visualization/visualizationFrame.html").toString(!0);
function ExS(e) {
  const t = e?.trim();
  return t && t.length > 0 ? t : SxS;
}
function IxS(e) {
  if (e === null || typeof e != "object" || Array.isArray(e)) return;
  const t = e;
  return t.type === CHo && typeof t.frameInstanceId == "string" && t.frameInstanceId.length > 0 && t.frameInstanceId.length <= 128 && typeof t.height == "number" && Number.isFinite(t.height) ? {
    frameInstanceId: t.frameInstanceId,
    height: t.height
  } : void 0;
}
function xxS(e) {
  const t = e.message.replace(/^Uncaught\s+/, "").trim();
  if (t.length === 0) return zhm;
  const n = t.length > Khm ? `${t.slice(0, Khm)}\u2026` : t;
  return `${zhm}: ${n}`;
}
function AxS({
  message: e,
  reservedHeightPx: t
}) {
  return p7("div", {
    "aria-busy": "true",
    "aria-live": "polite",
    className: "composer-visualization-loading-row",
    "data-visualization-card-state": "loading",
    role: "status",
    style: t === void 0 ? void 0 : {
      minHeight: `${t}px`
    },
    children: p7(r0, {
      action: e,
      loading: !0
    })
  });
}
function fha({
  message: e,
  onRetry: t,
  title: n
}) {
  const i = n?.trim();
  return VAt("div", {
    className: "composer-visualization-status composer-visualization-status--error",
    "data-visualization-card-state": "error",
    role: "alert",
    children: [p7(ki, {
      "aria-hidden": !0,
      className: "composer-visualization-status-icon",
      color: "tertiary",
      name: "image-square",
      size: "base"
    }), VAt("div", {
      className: "composer-visualization-status-copy",
      children: [i !== void 0 && i.length > 0 ? p7("span", {
        className: "composer-visualization-status-title",
        children: i
      }) : null, p7("span", {
        className: "composer-visualization-status-message",
        children: e
      })]
    }), t === void 0 ? null : p7(Sr, {
      className: "composer-visualization-status-retry",
      frame: "content",
      onClick: t,
      size: "sm",
      variant: "text",
      children: "Retry"
    })]
  });
}
function RxS({
  accessibleName: e,
  canAddToChat: t,
  documentHtml: n,
  initialHeightPx: i,
  onExportPng: r,
  onGeometryChange: s,
  onHeightChange: o,
  onReload: a,
  pngExportSupport: c,
  theme: l,
  title: u
}) {
  const [h, p] = jAt(!1),
    [g, f] = jAt(),
    v = Cqn(!1),
    [b, y] = jAt(!1),
    [w, E] = jAt(!1),
    [x, A] = jAt(null),
    [M, D] = jAt(),
    L = Cqn(null),
    O = Cqn("idle"),
    F = Cqn(""),
    H = Cqn(void 0),
    B = bJe(),
    G = jhm(async (X, K) => {
      const Q = H.current;
      if (!(Q?.requestId !== X || r === void 0)) {
        H.current = void 0, B.cancel();
        try {
          await r(K, Q.action);
        } finally {
          E(!1);
        }
      }
    }, [B, r]);
  dha(() => {
    const X = L.current;
    if (X === null) return;
    const K = Ii(X),
      Q = zn(),
      te = new K.URL(TxS);
    te.searchParams.set("parentOrigin", K.origin), te.searchParams.set("frameInstanceId", Q), te.searchParams.set("theme", l), F.current = Q, O.current = "shell", X.src = te.toString();
  }, [l]), dha(() => {
    const X = L.current;
    if (X === null) return;
    const K = Ii(X),
      Q = te => {
        if (te.source !== X.contentWindow || te.origin !== "null") return;
        const ee = IxS(te.data);
        if (ee?.frameInstanceId === F.current) {
          const ue = Math.min(Math.max(0, Math.ceil(ee.height)), $bp),
            de = `${ue}px`,
            pe = X.style.height !== de;
          X.style.height = de, o?.(ue), pe && s?.();
          return;
        }
        const ne = knb(te.data);
        if (ne?.frameInstanceId === F.current) {
          v.current || (v.current = !0, s?.(), f(ne));
          return;
        }
        const oe = wnb(te.data);
        if (oe?.frameInstanceId === F.current) {
          if (X.matches(":hover")) {
            const ue = X.getBoundingClientRect();
            A({
              x: ue.left + Math.min(Math.max(oe.x, 0), ue.width),
              y: ue.top + Math.min(Math.max(oe.y, 0), ue.height)
            });
          }
          return;
        }
        const ce = vxS(te.data);
        if (ce?.frameInstanceId === F.current) {
          D(ce.tooltip === null || !X.matches(":hover") ? void 0 : {
            iframe: X,
            tooltip: ce.tooltip
          });
          return;
        }
        const le = c?.parseGuestMessage(te.data);
        if (!(c === void 0 || le === void 0 || le.frameInstanceId !== F.current)) switch (le.type) {
          case c.readyMessageType:
            O.current === "ready" && y(!0);
            return;
          case c.snapshotMessageType:
          case c.errorMessageType:
            le.exportRequestId === H.current?.requestId && G(le.exportRequestId, le.preparation);
            return;
        }
      };
    return K.addEventListener("message", Q), () => K.removeEventListener("message", Q);
  }, [G, s, o, c]);
  const j = M !== void 0;
  dha(() => {
    const X = L.current;
    if (!j || X === null) return;
    const K = Ii(X),
      Q = () => D(void 0);
    return X.addEventListener("pointerleave", Q), K.addEventListener("scroll", Q, {
      capture: !0,
      passive: !0
    }), () => {
      X.removeEventListener("pointerleave", Q), K.removeEventListener("scroll", Q, {
        capture: !0
      });
    };
  }, [j]);
  const q = () => {
      const X = L.current;
      if (X !== null) switch (O.current) {
        case "idle":
          return;
        case "shell":
          O.current = "document", X.contentWindow?.postMessage({
            type: CxS,
            frameInstanceId: F.current,
            html: n
          }, "*");
          return;
        case "document":
          O.current = "ready";
          return;
        case "ready":
          O.current = "idle", s?.(), p(!0);
          return;
      }
    },
    z = X => {
      const K = L.current;
      if (K === null || !b || w || r === void 0 || c === void 0) return;
      const Q = zn();
      H.current = {
        action: X,
        requestId: Q
      }, E(!0), B.schedule(() => {
        G(Q, {
          kind: "error",
          code: "prepare-failed"
        });
      }, c.prepareTimeoutMs), K.contentWindow?.postMessage({
        type: c.requestMessageType,
        frameInstanceId: F.current,
        exportRequestId: Q
      }, "*");
    };
  if (h) return p7(fha, {
    message: wxS,
    onRetry: a,
    title: u
  });
  const Y = b && r !== void 0 && c !== void 0 ? CAt({
      addToChat: t ? {
        id: "attach",
        label: Cen()
      } : void 0,
      copy: [{
        id: "copy",
        label: "Copy Image"
      }, {
        id: "save",
        label: "Download"
      }]
    }) : [],
    Z = VAt("div", {
      className: "composer-visualization-frame",
      "data-visualization-card-state": "ready",
      children: [Y.length > 0 ? VAt("div", {
        "aria-busy": w,
        className: "composer-visualization-export-action",
        children: [VAt(Pi, {
          children: [p7(Pi.Trigger, {
            children: p7(rp, {
              "aria-label": "More options",
              disabled: w,
              icon: "ellipsis",
              size: "sm",
              variant: "ghost"
            })
          }), p7(Pi.Content, {
            "aria-label": "Visualization options",
            children: Y.map((X, K) => VAt(hxS, {
              children: [K > 0 ? p7(Pi.Separator, {}) : null, X.items.map(Q => p7(Pi.Item, {
                disabled: w,
                onSelect: () => z(Q.id),
                children: Q.label
              }, Q.id))]
            }, X.id))
          })]
        }), p7(Pjn, {
          onOpenChange: X => {
            X || A(null);
          },
          open: x === null ? null : {
            point: x,
            ariaLabel: "Visualization options",
            sections: Y.map(X => ({
              id: X.id,
              items: X.items.map(K => ({
                id: K.id,
                label: K.label,
                disabled: w,
                onSelect: () => z(K.id)
              }))
            }))
          }
        })]
      }) : null, p7("iframe", {
        className: "composer-visualization-iframe",
        onLoad: q,
        ref: L,
        sandbox: "allow-scripts",
        style: i === void 0 ? {
          colorScheme: l
        } : {
          colorScheme: l,
          height: `${i}px`
        },
        title: e
      }), M === void 0 ? null : p7(bxS, {
        iframe: M.iframe,
        theme: l,
        tooltip: M.tooltip
      })]
    });
  return VAt(yxS, {
    children: [g === void 0 ? null : p7(fha, {
      message: xxS(g),
      onRetry: a,
      title: void 0
    }), Z]
  });
}
function MxS({
  canAddToChat: e = !1,
  onExportPng: t,
  onGeometryChange: n,
  onHeightChange: i,
  onRetry: r,
  state: s,
  title: o
}) {
  const a = ExS(o),
    [c, l] = jAt(0),
    u = jhm(() => {
      l(p => p + 1), n?.();
    }, [n]);
  let h;
  switch (s.kind) {
    case "loading":
      h = p7(AxS, {
        message: s.message ?? kxS,
        reservedHeightPx: s.reservedHeightPx
      });
      break;
    case "ready":
      h = p7(RxS, {
        accessibleName: a,
        canAddToChat: e,
        documentHtml: s.documentHtml,
        initialHeightPx: s.initialHeightPx,
        onExportPng: t,
        onGeometryChange: n,
        onHeightChange: i,
        onReload: u,
        pngExportSupport: s.pngExportSupport,
        theme: s.theme,
        title: o
      }, `${s.visualizationId}:${c}`);
      break;
    case "error":
      h = p7(fha, {
        message: s.message,
        onRetry: r,
        title: o
      });
      break;
    default:
      return s;
  }
  return p7("div", {
    "aria-label": a,
    className: "composer-visualization",
    "data-visualization-card": "",
    role: "region",
    children: h
  });
}
I(), lc();
import { useCallback as DxS } from "./react-runtime/react/esm-index-production.js";
var PxS = 100,
  Yhm = new ug(PxS);
function LxS(e) {
  return `${e.composerId}\0${e.src}`;
}
function NxS(e) {
  const t = LxS(e);
  return {
    initialHeightPx: Yhm.peek(t),
    recordHeight: DxS(n => {
      Yhm.set(t, n);
    }, [t])
  };
}
I(), Sc(), bu(), Qt(), we(), wi(), Wi();
import { useCallback as RCr, useEffect as OxS, useRef as FxS, useState as Xhm } from "./react-runtime/react/esm-index-production.js";
bNe(), N_(), Ks(), Ul(), I(), mi(), ro();
import { useEffect as BxS, useRef as Tqn } from "./react-runtime/react/esm-index-production.js";
I(), mi();
import "./react-runtime/react/esm-compiler-runtime-production.js";
import "./react-runtime/react/esm-index-production.js";
I(), ro();
import { useSyncExternalStore as UxS } from "./react-runtime/react/esm-index-production.js";
function $xS() {
  const e = WxS,
    t = HxS;
  return UxS(e, t, t);
}
function HxS() {
  return rn.document.visibilityState === "visible";
}
function WxS(e) {
  const t = () => e();
  return rn.document.addEventListener("visibilitychange", t), () => rn.document.removeEventListener("visibilitychange", t);
}
I();
import { c as GxS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as jxS } from "./react-runtime/react/esm-index-production.js";
function VxS(e) {
  const t = GxS(4);
  let n;
  t[0] !== e ? (n = o => {
    const a = e.onDidChangeFocus(() => {
      o();
    });
    return () => a.dispose();
  }, t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  t[2] !== e.hasFocus ? (r = () => e.hasFocus, t[2] = e.hasFocus, t[3] = r) : r = t[3];
  const s = r;
  return jxS(i, s, s);
}
function qxS(e) {
  const t = VxS(e),
    n = $xS();
  return t && n;
}
function zxS({
  hostService: e,
  tick: t,
  intervalMs: n,
  enabled: i = !0,
  ignoreFocus: r = !1,
  onTickError: s
}) {
  const o = qxS(e),
    a = i && (r || o),
    c = pu(t),
    l = pu(s),
    u = pu(n),
    h = Tqn(!1),
    p = Tqn(void 0),
    g = Tqn(!1),
    f = Tqn(Date.now()),
    v = Tqn(i);
  BxS(() => {
    const b = () => {
        p.current !== void 0 && (rn.clearTimeout(p.current), p.current = void 0);
      },
      y = E => {
        b(), p.current = rn.setTimeout(() => {
          p.current = void 0, w();
        }, E);
      },
      w = async () => {
        if (!(!h.current || g.current)) {
          g.current = !0;
          try {
            await c.current();
          } catch (E) {
            l.current?.(E);
          } finally {
            g.current = !1, f.current = Date.now(), h.current && y(u.current);
          }
        }
      };
    if (i && !v.current && (f.current = Date.now()), v.current = i, h.current = a, a) {
      const E = Date.now() - f.current;
      y(Math.max(0, n - E));
    }
    return () => {
      h.current = !1, b();
    };
  }, [a, i, n, u, l, c]);
}
Ec(), J6n();
var KxS = 3e4,
  YxS = 4e3,
  XxS = 10 * 6e4;
function Zhm(e) {
  return e.store.isProjectStore && e.result.status === "waiting-for-file";
}
function ZxS(e) {
  return (e.find(t => t.result.status === "ready") ?? e.find(Zhm) ?? e.find(t => t.result.status === "file-error") ?? e[0]).result;
}
function QxS(e, t) {
  return t && (e === "sync-unavailable" || e === "sync-starting" || e === "probe-failed" || e === "probe-timed-out" || e === "mount-failed");
}
function JxS(e, t) {
  switch (e.status) {
    case "resolving-store":
    case "waiting-for-file":
      return t ? {
        status: "failed",
        recovery: "retrying"
      } : {
        status: "loading"
      };
    case "store-unavailable":
    case "file-error":
      return {
        status: "failed",
        recovery: "terminal"
      };
    case "ready":
      return {
        status: "loaded",
        html: e.html
      };
    default:
      return e;
  }
}
function eAS(e) {
  const {
      commandService: t,
      composerId: n,
      fileService: i,
      getComposer: r,
      onChange: s,
      onDidChangeLineage: o,
      refreshBackoffBaseMs: a = YxS,
      src: c,
      syncClientEnabled: l
    } = e,
    u = ACr(c);
  let h = !1,
    p = !1,
    g = !1,
    f = 0,
    v = !1,
    b,
    y = 0,
    w = [],
    E = 0,
    x = a;
  const A = new fo();
  function M(X) {
    if (h) return;
    const K = JxS(X, v);
    b !== void 0 && Wd(b, K) || (b = K, s(K));
  }
  async function D() {
    const X = w;
    if (X.length === 0) return;
    const K = ++y,
      Q = await Promise.all(X.map(ce => uxS({
        fileService: i,
        storeFilesDir: ce.filesDir,
        src: c
      })));
    if (h || K !== y) return;
    const te = X.map((ce, le) => ({
        store: ce,
        result: Q[le]
      })),
      ee = ZxS(te);
    if (b?.status === "loaded" && ee.status !== "ready") return te;
    const ne = G.every(ce => X.some(le => le.agentId === ce.agentId)),
      oe = ee.status === "file-error" && ne;
    return p = ee.status === "ready" || oe, M(ee.status === "file-error" && !oe ? {
      status: "resolving-store"
    } : ee), te;
  }
  async function L(X, K) {
    const Q = Date.now();
    return K.length === 0 || Q < E ? !1 : (E = Q + x, x = Math.min(x * 2, XxS), (await Promise.all(K.map(ee => Q1h(t, icl, {
      agentId: ee,
      relPaths: [X],
      isProjectStore: !0
    })))).some(ee => ee.kind === "settled" && ee.value?.outcome === "refreshed" && ee.value.pulled > 0));
  }
  async function O(X, K, Q) {
    const te = await L(X, K.filter(Zhm).map(ee => ee.store.agentId));
    h || p || Q !== f || !te || (await D());
  }
  function F(X) {
    if (u === void 0) return;
    const K = new Map(X.map(Q => {
      const te = Ae.joinPath(Ae.file(Q.filesDir), "visualizations", u);
      return [te.toString(), te];
    }));
    for (const Q of [...A.keys()]) K.has(Q) || A.deleteAndDispose(Q);
    for (const [Q, te] of K) {
      if (A.has(Q)) continue;
      const ee = new We(),
        ne = ee.add(i.createWatcher(te, {
          recursive: !1,
          excludes: [],
          filter: 14
        }));
      ee.add(ne.onDidChange(oe => {
        oe.affects(te) && D();
      })), A.set(Q, ee);
    }
  }
  function H(X) {
    return w = [...new Map([...w, ...X].map(Q => [Q.filesDir, Q])).values()], F(w), w;
  }
  function B() {
    const X = r(n),
      K = X?.subagentInfo?.subagentTypeName === gN ? X.subagentInfo.parentComposerId : void 0,
      Q = zit({
        composer: X,
        getComposer: r,
        includeSideChats: !0
      });
    return [...new Set([n, K, Q])].filter(te => te !== void 0).map(te => ({
      agentId: te,
      isProjectStore: r(te)?.isProject === !0
    }));
  }
  let G = B();
  async function j(X, K) {
    const Q = G,
      te = await Promise.all(Q.map(async ne => {
        const oe = await J1h(t, ne.agentId, "peer", {
          ...X,
          isProjectStore: ne.isProjectStore,
          bounded: !0
        });
        return oe.status === "ready" && !h && !p && K === f && (H([{
          ...ne,
          filesDir: oe.path
        }]), D()), oe;
      })),
      ee = Q.flatMap((ne, oe) => {
        const ce = te[oe];
        return ce.status === "ready" ? [{
          ...ne,
          filesDir: ce.path
        }] : [];
      });
    return {
      resolutions: te,
      ready: ee
    };
  }
  async function q() {
    if (u === void 0) {
      M({
        status: "file-error",
        reason: "invalid-source"
      });
      return;
    }
    const X = ++f,
      K = [{
        syncAgentPath: `visualizations/${u}`,
        syncAgentPathJoinsRound: !0,
        syncAgentPathOnlyIfMissing: !0
      }, {
        awaitInitialRound: !1
      }, {
        awaitMountRetry: !0
      }];
    for (const [Q, te] of K.entries()) {
      const {
        resolutions: ee,
        ready: ne
      } = await j(te, X);
      if (h || p || X !== f) return;
      const oe = Q === K.length - 1 || Q > 0 && ee.some(ue => ue.status === "unavailable" && ue.reason === "probe-timed-out");
      if (H(ne).length === 0) {
        const [ue] = ee,
          de = ue.status === "unavailable" ? ue.reason : "probe-failed",
          pe = QxS(de, l);
        if (!oe && (Q === 0 || pe)) {
          M({
            status: "resolving-store"
          });
          continue;
        }
        v = !0, M(pe ? {
          status: "resolving-store"
        } : {
          status: "store-unavailable",
          reason: de
        });
        return;
      }
      v = oe;
      const le = await D();
      if (h || p || X !== f) return;
      if (oe) {
        le !== void 0 && (await O(`visualizations/${u}`, le, X));
        return;
      }
    }
  }
  async function z(X) {
    const K = f,
      {
        ready: Q
      } = await j({
        awaitInitialRound: !1
      }, K);
    if (h || p || K !== f) return;
    H(Q);
    const te = await D();
    te === void 0 || h || p || K !== f || (await O(X, te, K));
  }
  async function Y() {
    if (!(h || p || g || u === void 0 || b?.status !== "failed" || b.recovery !== "retrying")) {
      g = !0;
      try {
        await z(`visualizations/${u}`);
      } finally {
        g = !1;
      }
    }
  }
  const Z = o?.(() => {
    if (h || p) return;
    const X = B();
    Wd(X, G) || (G = X, v = !1, M({
      status: "resolving-store"
    }), q());
  });
  return M({
    status: "resolving-store"
  }), q(), {
    dispose: () => {
      h = !0, f++, y++, Z?.dispose(), A.dispose();
    },
    refreshStoreResolution: Y
  };
}
function tAS(e) {
  const {
      composerId: t,
      src: n
    } = e,
    i = b0($f),
    r = qi(Wn),
    s = b0(zr),
    o = qi(Mi),
    a = qi(ec),
    c = RCr(x => {
      const A = i?.getAgentHeader(x);
      return A === void 0 ? void 0 : {
        isProject: A.isProject?.value,
        subagentInfo: {
          parentComposerId: A.subagentParentId,
          subagentTypeName: A.subagentTypeName
        }
      };
    }, [i]),
    l = s?.checkFeatureGate("agent_store_sync_client", {
      disableExposureLog: !0
    }) ?? !0,
    [u, h] = Xhm(0),
    p = RCr(() => {
      h(x => x + 1);
    }, []),
    g = `${t}\0${n}\0${u}`,
    [f, v] = Xhm(),
    b = FxS(void 0),
    y = RCr(async () => {
      await b.current?.refreshStoreResolution();
    }, []),
    w = RCr(x => {
      const A = new We();
      return i !== void 0 && (A.add(i.agents.onChange(x)), A.add(i.onDidChangeCloudSubagentHeaderIdentity(x)), A.add(i.onDidChangeCloudSubagentHeaderLineage(x))), A;
    }, [i]);
  OxS(() => {
    const x = eAS({
      commandService: r,
      composerId: t,
      fileService: o,
      getComposer: c,
      onChange: A => v({
        key: g,
        state: A
      }),
      onDidChangeLineage: w,
      src: n,
      syncClientEnabled: l
    });
    return b.current = x, () => {
      b.current === x && (b.current = void 0), x.dispose();
    };
  }, [r, t, o, c, g, w, n, l]);
  const E = f?.key === g ? f.state : {
    status: "loading"
  };
  return zxS({
    enabled: E.status === "failed" && E.recovery === "retrying",
    hostService: a,
    intervalMs: KxS,
    tick: y
  }), {
    state: E,
    retry: p
  };
}
_pr(), I();
var Qhm = "inline_visualization_png_export",
  vha = "cursor.visualization.savePng",
  nAS = "cursor.visualization.copyPng",
  iAS = "cursor.visualization.attachPng",
  Jhm = {
    attach: iAS,
    copy: nAS,
    save: vha
  };
import { jsx as ktn } from "./react-runtime/react/esm-jsx-runtime-production.js";
var rAS = "inline_visualizations",
  sAS = Qhm;
function oAS(e, t, n) {
  return e && n && ACr(t.src) !== void 0;
}
var epm = "Visualization could not be displayed",
  _ha,
  bha;
function aAS() {
  return Promise.resolve().then(() => (Anb(), oyp)).then(e => e.VISUALIZATION_RUNTIME_ASSETS);
}
var cAS = aAS;
function lAS() {
  return _ha ??= cAS().catch(e => {
    throw _ha = void 0, e;
  }), _ha;
}
function uAS() {
  return bha ??= Promise.resolve().then(() => (fyp(), RHo)).then(e => e.VISUALIZATION_PNG_EXPORT_SUPPORT).catch(e => {
    throw bha = void 0, e;
  }), bha;
}
function dAS(e, t) {
  switch (e.status) {
    case "loading":
      return {
        kind: "loading",
        message: "Loading visualization\u2026"
      };
    case "failed":
      return {
        kind: "error",
        message: epm
      };
    case "loaded":
      {
        if (t.runtimeFailed) return {
          kind: "error",
          message: epm
        };
        const n = t.runtime;
        if (n === void 0) return {
          kind: "loading",
          message: "Loading visualization\u2026"
        };
        const {
          fragment: i,
          injectD3: r
        } = Cnb(e.html);
        return {
          kind: "ready",
          visualizationId: `${t.src}:${t.theme}`,
          theme: t.theme,
          pngExportSupport: t.pngExportSupport,
          documentHtml: Enb({
            fragment: i,
            title: t.fileName,
            theme: t.theme,
            kitCss: n.kitCss,
            headScripts: [...(t.pngExportSupport ? [t.pngExportSupport.guestBridgeScript] : []), ...(r ? [n.d3Js, n.kitChartsJs] : [n.kitChartsJs])],
            runtimeScripts: [n.kitRuntimeJs, n.formsRuntimeJs]
          })
        };
      }
    default:
      return e;
  }
}
function hAS(e, t) {
  const {
      cachedHeightPx: n,
      fileName: i,
      pngExportEnabled: r = !1,
      src: s,
      theme: o
    } = t,
    [a, c] = lha(),
    [l, u] = lha(),
    h = l === e,
    [p, g] = lha();
  cha(() => {
    if (e.status !== "loaded") return;
    let y = !1;
    return lAS().then(w => {
      y || (u(void 0), c(w));
    }, () => {
      y || u(e);
    }), () => {
      y = !0;
    };
  }, [e]), cha(() => {
    if (e.status !== "loaded" || !r) return;
    let y = !1;
    return uAS().then(w => {
      y || g(w);
    }, () => {
      y || g(null);
    }), () => {
      y = !0;
    };
  }, [r, e.status]);
  const f = r && p !== null ? p : void 0,
    v = r && p === void 0,
    b = axS(() => dAS(e, {
      fileName: i,
      runtime: v ? void 0 : a,
      runtimeFailed: h,
      pngExportSupport: f,
      src: s,
      theme: o
    }), [f, i, v, e, a, h, s, o]);
  switch (b.kind) {
    case "loading":
      return {
        ...b,
        reservedHeightPx: n
      };
    case "ready":
      return {
        ...b,
        initialHeightPx: n
      };
    case "error":
      return b;
    default:
      return b;
  }
}
function pAS({
  composerId: e,
  fileName: t,
  pngExportEnabled: n,
  src: i,
  theme: r
}) {
  const {
      initialHeightPx: s,
      recordHeight: o
    } = NxS({
      composerId: e,
      src: i
    }),
    a = vQy(),
    c = qi(Wn),
    l = b0(nr)?.isGlass === !0,
    u = Whm(() => {
      a?.invalidateVisualizationGeometry();
    }, [a]),
    {
      state: h,
      retry: p
    } = tAS({
      composerId: e,
      src: i
    });
  cha(() => {
    if (h.status === "loaded") {
      u();
      return;
    }
    h.status === "failed" && u();
  }, [u, h]);
  const g = hAS(h, {
      cachedHeightPx: s,
      fileName: t,
      pngExportEnabled: n,
      src: i,
      theme: r
    }),
    v = (g.kind === "ready" ? g.pngExportSupport : void 0) !== void 0 && xi.getCommand(vha) !== void 0,
    b = Whm(async (y, w) => {
      await c.executeCommand(Jhm[w], {
        suggestedBaseName: t.replace(/\.html$/i, ""),
        preparation: y
      });
    }, [c, t]);
  return ktn(MxS, {
    canAddToChat: l,
    onExportPng: v ? b : void 0,
    onGeometryChange: u,
    onHeightChange: o,
    onRetry: p,
    state: g,
    title: t
  });
}
function mAS({
  composerId: e,
  pngExportEnabled: t = !1,
  reference: n,
  theme: i
}) {
  const r = ACr(n.src);
  if (r === void 0) {
    const s = du(n.src.replaceAll("\\", "/")) || n.src;
    return ktn("span", {
      className: "composer-visualization-source-chip",
      "data-visualization-source-chip": "",
      title: n.src,
      children: s
    });
  }
  return ktn(pAS, {
    composerId: e,
    fileName: r,
    pngExportEnabled: t,
    src: n.src,
    theme: i
  });
}
function gAS(e, t) {
  return e ? ktn(mAS, {
    ...t
  }) : null;
}
function fAS({
  composerId: e,
  reference: t
}) {
  return XUo() === void 0 ? null : ktn(vAS, {
    composerId: e,
    reference: t
  });
}
function vAS({
  composerId: e,
  reference: t
}) {
  const n = pZt(rAS, !0),
    i = xi.getCommand(vha) !== void 0,
    r = pZt(sAS, oAS(n, t, i)),
    s = qi(OF),
    o = oGe(a => {
      const c = s.onDidColorThemeChange(a);
      return () => c.dispose();
    }, () => mee(s.getColorTheme().type) ? "dark" : "light", [s]);
  return gAS(n, {
    composerId: e,
    pngExportEnabled: r,
    reference: t,
    theme: o
  });
}
function _AS(e) {
  return function (n) {
    return ktn(fAS, {
      composerId: e.getComposerId(),
      reference: n
    });
  };
}
function bAS(e) {
  const t = dxS({
    visualization: _AS(e)
  });
  return n => ({
    ...(n ?? {}),
    [i1t]: t
  });
}
I();
var yAS = new Set(["onCitationClick", "onLinkIntent", "renderToolCallCard", "renderToolCallExtras", "onNotificationNavigate", "renderNotificationLine", "onOpenSubagent", "getTurnActions", "renderEndOfTurnSummary", "renderAssistantCodeBlock", "assistantInlineCode"]);
function SAS(e, t) {
  if (e === t) return !0;
  const n = Object.keys(e);
  if (n.length !== Object.keys(t).length) return !1;
  for (const i of n) if (!Object.prototype.hasOwnProperty.call(t, i) || !yAS.has(i) && !Object.is(e[i], t[i])) return !1;
  return !0;
}
I(), fm(), hi(), Qt(), NZt();
var kAS = 3,
  wAS = 2e3;
function CAS(e) {
  return async (t, n) => {
    const i = t.trim();
    if (!i) return null;
    if (i.startsWith(LZt)) {
      const r = e.getAgentId();
      return r ? TAS({
        artifactCacheService: e.artifactCacheService,
        agentId: r,
        filePath: i,
        signal: n
      }) : null;
    }
    return {
      url: $d.uriToBrowserUri(Ae.file(i)).toString(!0)
    };
  };
}
async function TAS(e) {
  let t = 0;
  for (; !e.signal.aborted;) try {
    const n = await e.artifactCacheService.resolveArtifactUrl(e.agentId, e.filePath, e.signal);
    return e.signal.aborted || !n.url ? null : {
      url: n.url,
      onDidChange: i => {
        const r = n.onDidChange(i);
        return () => r.dispose();
      }
    };
  } catch (n) {
    if (e.signal.aborted) return null;
    if (Wo.from(n).code === ps.NotFound && t < kAS) {
      t += 1, await EAS(wAS, e.signal);
      continue;
    }
    return null;
  }
  return null;
}
function EAS(e, t) {
  return new Promise((n, i) => {
    if (t.aborted) {
      i(t.reason);
      return;
    }
    const r = setTimeout(() => {
        t.removeEventListener("abort", s), n();
      }, e),
      s = () => {
        clearTimeout(r), i(t.reason);
      };
    t.addEventListener("abort", s, {
      once: !0
    });
  });
}
I();
function IAS({
  agentSource: e,
  resolvedBcId: t
}) {
  return e !== void 0 ? e === "local" || e === "claude-code" : t === void 0;
}
I(), uu(), n7e(), I(), uu(), n7e(), YKt();