function vkw({
  accessibleName: t,
  canAddToChat: e,
  documentHtml: n,
  initialHeightPx: i,
  onExportPng: r,
  onGeometryChange: s,
  onHeightChange: o,
  onReload: a,
  pngExportSupport: l,
  theme: c,
  title: u
}) {
  const [d, h] = kJt(!1),
    [p, f] = kJt(),
    g = bFi(!1),
    [_, b] = kJt(!1),
    [y, S] = kJt(!1),
    [k, w] = kJt(null),
    [T, I] = kJt(),
    A = bFi(null),
    P = bFi("idle"),
    M = bFi(""),
    N = bFi(void 0),
    O = Q8(),
    U = Bvv(async (K, G) => {
      const Y = N.current;
      if (!(Y?.requestId !== K || r === void 0)) {
        N.current = void 0, O.cancel();
        try {
          await r(G, Y.action);
        } finally {
          S(!1);
        }
      }
    }, [O, r]);
  $Yl(() => {
    const K = A.current;
    if (K === null) return;
    const G = Qr(K),
      Y = xi(),
      Q = new G.URL(Wvv);
    Q.searchParams.set("parentOrigin", G.origin), Q.searchParams.set("frameInstanceId", Y), Q.searchParams.set("theme", c), M.current = Y, P.current = "shell", K.src = Q.toString();
  }, [c]), $Yl(() => {
    const K = A.current;
    if (K === null) return;
    const G = Qr(K),
      Y = Q => {
        if (Q.source !== K.contentWindow || Q.origin !== "null") return;
        const X = mkw(Q.data);
        if (X?.frameInstanceId === M.current) {
          const se = Math.min(Math.max(0, Math.ceil(X.height)), Rvv),
            oe = `${se}px`,
            le = K.style.height !== oe;
          K.style.height = oe, o?.(se), le && s?.();
          return;
        }
        const ee = ZSw(Q.data);
        if (ee?.frameInstanceId === M.current) {
          g.current || (g.current = !0, s?.(), f(ee));
          return;
        }
        const te = JSw(Q.data);
        if (te?.frameInstanceId === M.current) {
          if (K.matches(":hover")) {
            const se = K.getBoundingClientRect();
            w({
              x: se.left + Math.min(Math.max(te.x, 0), se.width),
              y: se.top + Math.min(Math.max(te.y, 0), se.height)
            });
          }
          return;
        }
        const ie = okw(Q.data);
        if (ie?.frameInstanceId === M.current) {
          I(ie.tooltip === null || !K.matches(":hover") ? void 0 : {
            iframe: K,
            tooltip: ie.tooltip
          });
          return;
        }
        const re = l?.parseGuestMessage(Q.data);
        if (!(l === void 0 || re === void 0 || re.frameInstanceId !== M.current)) switch (re.type) {
          case l.readyMessageType:
            P.current === "ready" && b(!0);
            return;
          case l.snapshotMessageType:
          case l.errorMessageType:
            re.exportRequestId === N.current?.requestId && U(re.exportRequestId, re.preparation);
            return;
        }
      };
    return G.addEventListener("message", Y), () => G.removeEventListener("message", Y);
  }, [U, s, o, l]);
  const j = T !== void 0;
  $Yl(() => {
    const K = A.current;
    if (!j || K === null) return;
    const G = Qr(K),
      Y = () => I(void 0);
    return K.addEventListener("pointerleave", Y), G.addEventListener("scroll", Y, {
      capture: !0,
      passive: !0
    }), () => {
      K.removeEventListener("pointerleave", Y), G.removeEventListener("scroll", Y, {
        capture: !0
      });
    };
  }, [j]);
  const $ = () => {
      const K = A.current;
      if (K !== null) switch (P.current) {
        case "idle":
          return;
        case "shell":
          P.current = "document", K.contentWindow?.postMessage({
            type: Hvv,
            frameInstanceId: M.current,
            html: n
          }, "*");
          return;
        case "document":
          P.current = "ready";
          return;
        case "ready":
          P.current = "idle", s?.(), h(!0);
          return;
      }
    },
    H = K => {
      const G = A.current;
      if (G === null || !_ || y || r === void 0 || l === void 0) return;
      const Y = xi();
      N.current = {
        action: K,
        requestId: Y
      }, S(!0), O.schedule(() => {
        U(Y, {
          kind: "error",
          code: "prepare-failed"
        });
      }, l.prepareTimeoutMs), G.contentWindow?.postMessage({
        type: l.requestMessageType,
        frameInstanceId: M.current,
        exportRequestId: Y
      }, "*");
    };
  if (d) return JV(HYl, {
    message: $vv,
    onRetry: a,
    title: u
  });
  const W = _ && r !== void 0 && l !== void 0 ? DZt({
      addToChat: e ? {
        id: "attach",
        label: E3n()
      } : void 0,
      copy: [{
        id: "copy",
        label: "Copy Image"
      }, {
        id: "save",
        label: "Download"
      }]
    }) : [],
    z = wJt("div", {
      className: "composer-visualization-frame",
      "data-visualization-card-state": "ready",
      children: [W.length > 0 ? wJt("div", {
        "aria-busy": y,
        className: "composer-visualization-export-action",
        children: [wJt(mn, {
          children: [JV(mn.Trigger, {
            children: JV(co, {
              "aria-label": "More options",
              disabled: y,
              icon: "ellipsis",
              size: "sm",
              variant: "ghost"
            })
          }), JV(mn.Content, {
            "aria-label": "Visualization options",
            children: W.map((K, G) => wJt(dkw, {
              children: [G > 0 ? JV(mn.Separator, {}) : null, K.items.map(Y => JV(mn.Item, {
                disabled: y,
                onSelect: () => H(Y.id),
                children: Y.label
              }, Y.id))]
            }, K.id))
          })]
        }), JV(KNi, {
          onOpenChange: K => {
            K || w(null);
          },
          open: k === null ? null : {
            point: k,
            ariaLabel: "Visualization options",
            sections: W.map(K => ({
              id: K.id,
              items: K.items.map(G => ({
                id: G.id,
                label: G.label,
                disabled: y,
                onSelect: () => H(G.id)
              }))
            }))
          }
        })]
      }) : null, JV("iframe", {
        className: "composer-visualization-iframe",
        onLoad: $,
        ref: A,
        sandbox: "allow-scripts",
        style: i === void 0 ? {
          colorScheme: c
        } : {
          colorScheme: c,
          height: `${i}px`
        },
        title: t
      }), T === void 0 ? null : JV(lkw, {
        iframe: T.iframe,
        theme: c,
        tooltip: T.tooltip
      })]
    });
  return wJt(hkw, {
    children: [p === void 0 ? null : JV(HYl, {
      message: fkw(p),
      onRetry: a,
      title: void 0
    }), z]
  });
}
function _kw({
  canAddToChat: t = !1,
  onExportPng: e,
  onGeometryChange: n,
  onHeightChange: i,
  onRetry: r,
  state: s,
  title: o
}) {
  const a = pkw(o),
    [l, c] = kJt(0),
    u = Bvv(() => {
      c(h => h + 1), n?.();
    }, [n]);
  let d;
  switch (s.kind) {
    case "loading":
      d = JV(gkw, {
        message: s.message ?? jvv,
        reservedHeightPx: s.reservedHeightPx
      });
      break;
    case "ready":
      d = JV(vkw, {
        accessibleName: a,
        canAddToChat: t,
        documentHtml: s.documentHtml,
        initialHeightPx: s.initialHeightPx,
        onExportPng: e,
        onGeometryChange: n,
        onHeightChange: i,
        onReload: u,
        pngExportSupport: s.pngExportSupport,
        theme: s.theme,
        title: o
      }, `${s.visualizationId}:${l}`);
      break;
    case "error":
      d = JV(HYl, {
        message: s.message,
        onRetry: r,
        title: o
      });
      break;
    default:
      return s;
  }
  return JV("div", {
    "aria-label": a,
    className: "composer-visualization",
    "data-visualization-card": "",
    role: "region",
    children: d
  });
}
var Uvv,
  jvv,
  $vv,
  WYl,
  GYl,
  Hvv,
  Wvv,
  bkw = L({
    "VisualizationTranscriptCard.react.js"() {
      "use strict";

      E(), Rt(), qn(), Yi(), ta(), I3n(), bLn(), pAt(), nRs(), ckw(), ukw(), Uvv = "Visualization", jvv = "Rendering visualization\u2026", $vv = "Visualization could not be displayed", WYl = "Part of this visualization failed to render", GYl = 240, Hvv = "visualization-render", Wvv = Gp.asBrowserUri("vs/workbench/contrib/composer/browser/transcript/cursorContent/visualization/visualizationFrame.html").toString(!0);
    }
  });
import { useCallback as ykw } from "./react-runtime/react/esm-index-production.js";
function Skw(t) {
  return `${t.composerId}\0${t.src}`;
}
function kkw(t) {
  const e = Skw(t);
  return {
    initialHeightPx: qYl.peek(e),
    recordHeight: ykw(n => {
      qYl.set(e, n);
    }, [e])
  };
}
var Gvv,
  qYl,
  wkw = L({
    "visualizationContentCache.react.js"() {
      "use strict";

      E(), hu(), Gvv = 100, qYl = new Mv(Gvv);
    }
  });
import { useSyncExternalStore as Ckw } from "./react-runtime/react/esm-index-production.js";
function oRs() {
  const t = Ekw,
    e = Tkw;
  return Ckw(t, e, e);
}
function Tkw() {
  return Ut.document.visibilityState === "visible";
}
function Ekw(t) {
  const e = () => t();
  return Ut.document.addEventListener("visibilitychange", e), () => Ut.document.removeEventListener("visibilitychange", e);
}
var aRs = L({
  "use-page-visible.react.js"() {
    "use strict";

    E(), Ns();
  }
});
import { c as Ikw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as xkw } from "./react-runtime/react/esm-index-production.js";
function zYl(t) {
  const e = Ikw(4);
  let n;
  e[0] !== t ? (n = o => {
    const a = t.onDidChangeFocus(() => {
      o();
    });
    return () => a.dispose();
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t.hasFocus ? (r = () => t.hasFocus, e[2] = t.hasFocus, e[3] = r) : r = e[3];
  const s = r;
  return xkw(i, s, s);
}
var VYl = L({
  "use-window-focus.react.js"() {
    "use strict";

    E();
  }
});
import { c as Akw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Rkw, useRef as Pkw } from "./react-runtime/react/esm-index-production.js";
function yFi(t) {
  const e = zYl(t),
    n = oRs();
  return e && n;
}
function qvv({
  lastFetchedAtMs: t,
  staleThresholdMs: e,
  nowMs: n = Date.now()
}) {
  return t === void 0 ? !1 : n - t >= e;
}
function zvv(t, e, n) {
  const i = Akw(5),
    r = n === void 0 ? !0 : n,
    s = yFi(t),
    o = Pkw(s),
    a = jo(e);
  let l, c;
  i[0] !== r || i[1] !== a || i[2] !== s ? (l = () => {
    if (!r) {
      o.current = s;
      return;
    }
    const u = s && !o.current;
    o.current = s, u && a.current();
  }, c = [r, a, s], i[0] = r, i[1] = a, i[2] = s, i[3] = l, i[4] = c) : (l = i[3], c = i[4]), Rkw(l, c);
}
var lRs = L({
  "use-glass-polling-active.react.js"() {
    "use strict";

    E(), Rt(), aRs(), VYl();
  }
});
import { useEffect as Mkw, useRef as SFi } from "./react-runtime/react/esm-index-production.js";
function CJt({
  hostService: t,
  tick: e,
  intervalMs: n,
  enabled: i = !0,
  ignoreFocus: r = !1,
  onTickError: s
}) {
  const o = yFi(t),
    a = i && (r || o),
    l = jo(e),
    c = jo(s),
    u = jo(n),
    d = SFi(!1),
    h = SFi(void 0),
    p = SFi(!1),
    f = SFi(Date.now()),
    g = SFi(i);
  Mkw(() => {
    const _ = () => {
        h.current !== void 0 && (Ut.clearTimeout(h.current), h.current = void 0);
      },
      b = S => {
        _(), h.current = Ut.setTimeout(() => {
          h.current = void 0, y();
        }, S);
      },
      y = async () => {
        if (!(!d.current || p.current)) {
          p.current = !0;
          try {
            await l.current();
          } catch (S) {
            c.current?.(S);
          } finally {
            p.current = !1, f.current = Date.now(), d.current && b(u.current);
          }
        }
      };
    if (i && !g.current && (f.current = Date.now()), g.current = i, d.current = a, a) {
      const S = Date.now() - f.current;
      b(Math.max(0, n - S));
    }
    return () => {
      d.current = !1, _();
    };
  }, [a, i, n, u, c, l]);
}
var TJt = L({
  "use-focus-aware-poll.react.js"() {
    "use strict";

    E(), Rt(), Ns(), lRs();
  }
});
import { useCallback as cRs, useEffect as Dkw, useRef as Nkw, useState as Vvv } from "./react-runtime/react/esm-index-production.js";
function Kvv(t) {
  return t.store.isProjectStore && t.result.status === "waiting-for-file";
}
function Lkw(t) {
  return (t.find(e => e.result.status === "ready") ?? t.find(Kvv) ?? t.find(e => e.result.status === "file-error") ?? t[0]).result;
}
function Okw(t, e) {
  return e && (t === "sync-unavailable" || t === "sync-starting" || t === "probe-failed" || t === "probe-timed-out" || t === "mount-failed");
}
function Fkw(t, e) {
  switch (t.status) {
    case "resolving-store":
    case "waiting-for-file":
      return e ? {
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
        html: t.html
      };
    default:
      return t;
  }
}
function Bkw(t) {
  const {
      commandService: e,
      composerId: n,
      fileService: i,
      getComposer: r,
      onChange: s,
      onDidChangeLineage: o,
      refreshBackoffBaseMs: a = Xvv,
      src: l,
      syncClientEnabled: c
    } = t,
    u = eRs(l);
  let d = !1,
    h = !1,
    p = !1,
    f = 0,
    g = !1,
    _,
    b = 0,
    y = [],
    S = 0,
    k = a;
  const w = new ua();
  function T(K) {
    if (d) return;
    const G = Fkw(K, g);
    _ !== void 0 && Jh(_, G) || (_ = G, s(G));
  }
  async function I() {
    const K = y;
    if (K.length === 0) return;
    const G = ++b,
      Y = await Promise.all(K.map(ie => YSw({
        fileService: i,
        storeFilesDir: ie.filesDir,
        src: l
      })));
    if (d || G !== b) return;
    const Q = K.map((ie, re) => ({
        store: ie,
        result: Y[re]
      })),
      X = Lkw(Q);
    if (_?.status === "loaded" && X.status !== "ready") return Q;
    const ee = U.every(ie => K.some(re => re.agentId === ie.agentId)),
      te = X.status === "file-error" && ee;
    return h = X.status === "ready" || te, T(X.status === "file-error" && !te ? {
      status: "resolving-store"
    } : X), Q;
  }
  async function A(K, G) {
    const Y = Date.now();
    return G.length === 0 || Y < S ? !1 : (S = Y + k, k = Math.min(k * 2, Qvv), (await Promise.all(G.map(X => fls(e, cNo, {
      agentId: X,
      relPaths: [K],
      isProjectStore: !0
    })))).some(X => X.kind === "settled" && X.value?.outcome === "refreshed" && X.value.pulled > 0));
  }
  async function P(K, G, Y) {
    const Q = await A(K, G.filter(Kvv).map(X => X.store.agentId));
    d || h || Y !== f || !Q || (await I());
  }
  function M(K) {
    if (u === void 0) return;
    const G = new Map(K.map(Y => {
      const Q = st.joinPath(st.file(Y.filesDir), "visualizations", u);
      return [Q.toString(), Q];
    }));
    for (const Y of [...w.keys()]) G.has(Y) || w.deleteAndDispose(Y);
    for (const [Y, Q] of G) {
      if (w.has(Y)) continue;
      const X = new Pt(),
        ee = X.add(i.createWatcher(Q, {
          recursive: !1,
          excludes: [],
          filter: 14
        }));
      X.add(ee.onDidChange(te => {
        te.affects(Q) && I();
      })), w.set(Y, X);
    }
  }
  function N(K) {
    return y = [...new Map([...y, ...K].map(Y => [Y.filesDir, Y])).values()], M(y), y;
  }
  function O() {
    const K = r(n),
      G = K?.subagentInfo?.subagentTypeName === tI ? K.subagentInfo.parentComposerId : void 0,
      Y = iIt({
        composer: K,
        getComposer: r,
        includeSideChats: !0
      });
    return [...new Set([n, G, Y])].filter(Q => Q !== void 0).map(Q => ({
      agentId: Q,
      isProjectStore: r(Q)?.isProject === !0
    }));
  }
  let U = O();
  async function j(K, G) {
    const Y = U,
      Q = await Promise.all(Y.map(async ee => {
        const te = await Vyf(e, ee.agentId, "peer", {
          ...K,
          isProjectStore: ee.isProjectStore,
          bounded: !0
        });
        return te.status === "ready" && !d && !h && G === f && (N([{
          ...ee,
          filesDir: te.path
        }]), I()), te;
      })),
      X = Y.flatMap((ee, te) => {
        const ie = Q[te];
        return ie.status === "ready" ? [{
          ...ee,
          filesDir: ie.path
        }] : [];
      });
    return {
      resolutions: Q,
      ready: X
    };
  }
  async function $() {
    if (u === void 0) {
      T({
        status: "file-error",
        reason: "invalid-source"
      });
      return;
    }
    const K = ++f,
      G = [{
        syncAgentPath: `visualizations/${u}`,
        syncAgentPathJoinsRound: !0,
        syncAgentPathOnlyIfMissing: !0
      }, {
        awaitInitialRound: !1
      }, {
        awaitMountRetry: !0
      }];
    for (const [Y, Q] of G.entries()) {
      const {
        resolutions: X,
        ready: ee
      } = await j(Q, K);
      if (d || h || K !== f) return;
      const te = Y === G.length - 1 || Y > 0 && X.some(se => se.status === "unavailable" && se.reason === "probe-timed-out");
      if (N(ee).length === 0) {
        const [se] = X,
          oe = se.status === "unavailable" ? se.reason : "probe-failed",
          le = Okw(oe, c);
        if (!te && (Y === 0 || le)) {
          T({
            status: "resolving-store"
          });
          continue;
        }
        g = !0, T(le ? {
          status: "resolving-store"
        } : {
          status: "store-unavailable",
          reason: oe
        });
        return;
      }
      g = te;
      const re = await I();
      if (d || h || K !== f) return;
      if (te) {
        re !== void 0 && (await P(`visualizations/${u}`, re, K));
        return;
      }
    }
  }
  async function H(K) {
    const G = f,
      {
        ready: Y
      } = await j({
        awaitInitialRound: !1
      }, G);
    if (d || h || G !== f) return;
    N(Y);
    const Q = await I();
    Q === void 0 || d || h || G !== f || (await P(K, Q, G));
  }
  async function W() {
    if (!(d || h || p || u === void 0 || _?.status !== "failed" || _.recovery !== "retrying")) {
      p = !0;
      try {
        await H(`visualizations/${u}`);
      } finally {
        p = !1;
      }
    }
  }
  const z = o?.(() => {
    if (d || h) return;
    const K = O();
    Jh(K, U) || (U = K, g = !1, T({
      status: "resolving-store"
    }), $());
  });
  return T({
    status: "resolving-store"
  }), $(), {
    dispose: () => {
      d = !0, f++, b++, z?.dispose(), w.dispose();
    },
    refreshStoreResolution: W
  };
}
function Ukw(t) {
  const {
      composerId: e,
      src: n
    } = t,
    i = jh(oa),
    r = Qe(sr),
    s = jh(Pr),
    o = Qe(Vr),
    a = Qe(Ec),
    l = cRs(k => {
      const w = i?.getAgentHeader(k);
      return w === void 0 ? void 0 : {
        isProject: w.isProject?.value,
        subagentInfo: {
          parentComposerId: w.subagentParentId,
          subagentTypeName: w.subagentTypeName
        }
      };
    }, [i]),
    c = s?.checkFeatureGate("agent_store_sync_client", {
      disableExposureLog: !0
    }) ?? !0,
    [u, d] = Vvv(0),
    h = cRs(() => {
      d(k => k + 1);
    }, []),
    p = `${e}\0${n}\0${u}`,
    [f, g] = Vvv(),
    _ = Nkw(void 0),
    b = cRs(async () => {
      await _.current?.refreshStoreResolution();
    }, []),
    y = cRs(k => {
      const w = new Pt();
      return i !== void 0 && (w.add(i.agents.onChange(k)), w.add(i.onDidChangeCloudSubagentHeaderIdentity(k)), w.add(i.onDidChangeCloudSubagentHeaderLineage(k))), w;
    }, [i]);
  Dkw(() => {
    const k = Bkw({
      commandService: r,
      composerId: e,
      fileService: o,
      getComposer: l,
      onChange: w => g({
        key: p,
        state: w
      }),
      onDidChangeLineage: y,
      src: n,
      syncClientEnabled: c
    });
    return _.current = k, () => {
      _.current === k && (_.current = void 0), k.dispose();
    };
  }, [r, e, o, l, p, y, n, c]);
  const S = f?.key === p ? f.state : {
    status: "loading"
  };
  return CJt({
    enabled: S.status === "failed" && S.recovery === "retrying",
    hostService: a,
    intervalMs: Yvv,
    tick: b
  }), {
    state: S,
    retry: h
  };
}