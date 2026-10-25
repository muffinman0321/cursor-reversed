function dXy({
  src: e,
  resolveUrlReactive: t,
  annotation: n,
  artifactPath: i,
  localPath: r,
  onPlay: s
}) {
  const [o, a] = kVn(!1),
    [c, l] = kVn(!1),
    [u, h] = kVn(0),
    p = jkr(null),
    g = jkr(0),
    f = jkr(!1),
    [v, b] = kVn(0),
    y = jkr(void 0),
    [w, E] = kVn(e);
  w !== e && (E(e), a(!1), l(!1)), Daa(() => {
    g.current = 0;
  }, [e]);
  const {
    state: x,
    resolvedUrl: A,
    retry: M
  } = Gkr(e, t, () => {
    a(!1), f.current && (f.current = !1, y.current = void 0, l(!1), b(ce => ce + 1));
  });
  Daa(() => {
    if (!o || x !== "success") return;
    const ce = () => {
        g.current = 0, f.current = !0, M();
      },
      le = () => {
        rn.document.visibilityState === "visible" && ce();
      };
    return rn.addEventListener("online", ce), rn.document.addEventListener("visibilitychange", le), () => {
      rn.removeEventListener("online", ce), rn.document.removeEventListener("visibilitychange", le);
    };
  }, [o, M, x]);
  const D = n?.thumbnailTimestamp ? Otm(n.thumbnailTimestamp) : 0,
    L = (n?.labeledChapters ?? []).filter(ce => !ce.shouldHide).map(ce => ({
      title: ce.label,
      startTime: Otm(ce.startTime)
    })),
    O = L.length > 0 && L[0].title ? L[0].title : uXy(e),
    F = [u > 0 ? lXy(u) : "", L.length > 0 ? `${L.length} Step${L.length !== 1 ? "s" : ""}` : ""].filter(Boolean).join(" \xB7 "),
    H = SVn((ce, le) => {
      if (ce.readyState < HTMLMediaElement.HAVE_METADATA) return;
      Number.isFinite(ce.duration) && h(ce.duration);
      const ue = Math.abs(ce.currentTime - le) < .05;
      if (ue && y.current === le) {
        l(!0);
        return;
      }
      if (ue && !ce.seeking && ce.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        y.current = le, l(!0);
        return;
      }
      y.current !== le && l(!1), ue || (ce.currentTime = le);
    }, []);
  Daa(() => {
    const ce = p.current;
    if (!ce || x !== "success") return;
    const le = () => {
        H(ce, D);
      },
      ue = () => {
        H(ce, D);
      },
      de = () => {
        y.current = D, l(!0);
      };
    return ce.addEventListener("loadedmetadata", le), ce.addEventListener("loadeddata", ue), ce.addEventListener("seeked", de), H(ce, D), () => {
      ce.removeEventListener("loadedmetadata", le), ce.removeEventListener("loadeddata", ue), ce.removeEventListener("seeked", de);
    };
  }, [x, D, H, v]);
  const B = SVn(() => {
      y.current = D, l(!0);
    }, [D]),
    G = SVn(() => {
      const ce = p.current;
      !ce || x !== "success" || H(ce, D);
    }, [x, D, H]),
    j = Wkr(t),
    q = SVn(() => {
      !A || !s || (async () => {
        let ce = A;
        try {
          ce = (await j(e)).url;
        } catch {
          ce = A;
        }
        s(ce, L, e, r);
      })();
    }, [A, j, s, L, e, r]),
    z = SVn(() => {
      if (g.current >= 3) {
        a(!0);
        return;
      }
      g.current++, f.current = !0, M();
    }, [M]),
    Y = Cl_(),
    Z = Tl_(),
    X = El_({
      style: {
        opacity: c ? 1 : 0
      }
    }),
    K = Il_(),
    Q = xl_(),
    te = Al_(),
    ee = Rl_(),
    ne = Ml_(),
    oe = Dl_();
  if (o) return I9("div", {
    className: Y.className,
    style: Y.style,
    children: I9(BQi, {
      thumbnail: I9("div", {
        className: Z.className,
        style: Z.style,
        children: I9("div", {
          className: K.className,
          style: K.style
        })
      }),
      title: `Failed to load video: ${e}`,
      wrapTitle: !0
    })
  });
  if (x === "success" && A) {
    const ce = {
      ...K.style,
      display: c ? "none" : void 0
    };
    return I9("div", {
      className: Y.className,
      "data-artifact-path": i,
      "data-local-path": r,
      [H7n]: "video",
      style: Y.style,
      children: I9(BQi, {
        ariaLabel: `Play ${O}`,
        onPlay: s ? q : void 0,
        subtitle: F || void 0,
        thumbnail: cXy("div", {
          className: Z.className,
          style: Z.style,
          children: [I9("video", {
            className: X.className,
            muted: !0,
            onError: z,
            onLoadedMetadata: G,
            onSeeked: B,
            preload: "metadata",
            ref: p,
            src: A,
            style: X.style
          }, v), I9("div", {
            "aria-hidden": c || void 0,
            className: K.className,
            hidden: c,
            style: ce
          }), I9("div", {
            className: Q.className,
            style: Q.style,
            children: I9("svg", {
              "aria-hidden": "true",
              className: te.className,
              fill: "currentColor",
              style: te.style,
              viewBox: "0 0 24 24",
              children: I9("path", {
                d: "M8 5v14l11-7z"
              })
            })
          })]
        }),
        title: O
      })
    });
  }
  return x === "loading" || x === "pending" ? I9("div", {
    className: Y.className,
    style: Y.style,
    children: I9(BQi, {
      loading: !0,
      playControl: I9("div", {
        className: oe.className,
        style: oe.style
      }),
      subtitle: I9("div", {
        className: ne.className,
        style: ne.style
      }),
      thumbnail: I9("div", {
        className: Z.className,
        style: Z.style,
        children: I9("div", {
          className: K.className,
          style: K.style
        })
      }),
      title: I9("div", {
        className: ee.className,
        style: ee.style
      })
    })
  }) : I9("div", {
    className: Y.className,
    style: Y.style,
    children: I9(BQi, {
      thumbnail: I9("div", {
        className: Z.className,
        style: Z.style,
        children: I9("div", {
          className: K.className,
          style: K.style
        })
      }),
      title: x === "error" || o ? `Failed to load video: ${e}` : `Loading...: ${e}`,
      wrapTitle: !0
    })
  });
}
import { jsx as zz } from "./react-runtime/react/esm-jsx-runtime-production.js";
var hXy = new Map([[".mp4", "video/mp4"], [".webm", "video/webm"], [".mov", "video/quicktime"], [".m4v", "video/x-m4v"], [".ogv", "video/ogg"]]),
  pXy = 256 * 1024 * 1024,
  mXy = class {
    constructor(e) {
      this._maxTotalBytes = e, this._entries = new Map(), this._totalBytes = 0;
    }
    resolve(e, t, n) {
      const i = this._entries.get(e);
      if (i) return this._entries.delete(e), this._entries.set(e, i), i.url;
      const r = {
        sizeBytes: 0,
        url: n(e).then(s => {
          const o = URL.createObjectURL(new Blob([s], {
            type: t
          }));
          return r.sizeBytes = s.byteLength, this._totalBytes += s.byteLength, this._evictOverBudget(e), o;
        })
      };
      return this._entries.set(e, r), r.url.catch(() => {
        this._entries.get(e) === r && this._entries.delete(e);
      }), r.url;
    }
    _evictOverBudget(e) {
      for (const [t, n] of this._entries) {
        if (this._totalBytes <= this._maxTotalBytes) return;
        t === e || n.sizeBytes === 0 || (this._entries.delete(t), this._totalBytes -= n.sizeBytes, n.url.then(i => URL.revokeObjectURL(i)));
      }
    }
  },
  gXy = new mXy(pXy);
function fXy(e) {
  try {
    const t = new URL(e).protocol.toLowerCase();
    return t === "http:" || t === "https:";
  } catch {
    return !1;
  }
}
function Ftm(e) {
  const {
    src: t,
    enableLocalImageRouting: n,
    hasLocalImageResolver: i
  } = e;
  return n === !0 && i && faa(t) && !t.startsWith(LZt) ? "local" : $7n(t) ? "artifact" : n === !0 && fXy(t) ? "remote" : "plain";
}
function vXy({
  alt: e,
  copyToClipboard: t,
  downloadArtifact: n,
  enableLocalImageRouting: i,
  fetchBytesReactive: r,
  getBytesReactive: s,
  onView: o,
  resolveUrlReactive: a,
  src: c
}) {
  const l = Hkr(yVn);
  if (c === void 0) return zz("img", {
    alt: e,
    src: c
  });
  switch (Ftm({
    src: c,
    enableLocalImageRouting: i,
    hasLocalImageResolver: l !== null
  })) {
    case "local":
      return zz(baa, {
        alt: e,
        src: c
      });
    case "artifact":
      return rpr(c) !== "" && !Oeb(c) ? zz(Ntm, {
        alt: e,
        copyToClipboard: t,
        downloadArtifact: n,
        fetchBytesReactive: r,
        getBytesReactive: s,
        path: c,
        resolveUrlReactive: a
      }) : zz(rXy, {
        alt: e,
        onView: o,
        resolveUrlReactive: a,
        src: c
      });
    case "remote":
      return zz(baa, {
        alt: e,
        src: c,
        style: {
          maxHeight: "none"
        }
      });
    case "plain":
      return zz("img", {
        alt: e,
        src: c
      });
  }
}
var _Xy = 15e3;
function bXy(e, t) {
  const [n, i] = zYy(),
    r = t !== void 0 && Vko(e);
  return VYy(() => {
    if (t === void 0 || !r) return;
    let s = !1;
    const o = async () => {
      let c;
      try {
        c = await t(e);
      } catch {
        c = !1;
      }
      s || i({
        url: e,
        status: c === void 0 ? "unknown" : c ? "online" : "offline"
      });
    };
    o();
    const a = setInterval(() => void o(), _Xy);
    return () => {
      s = !0, clearInterval(a);
    };
  }, [t, e, r]), r && n?.url === e ? n.status : "unknown";
}
function Btm(e, t, n) {
  return {
    artifactPath: $7n(e) ? e : "",
    resolvedUrl: t,
    alt: n
  };
}
function yXy({
  alt: e,
  onView: t,
  resolveUrlReactive: n,
  src: i
}) {
  const {
    resolvedUrl: r
  } = Gkr(i, n);
  return r === void 0 ? null : zz("img", {
    alt: e,
    "data-no-image-expand": "",
    onClick: t === void 0 ? void 0 : () => {
      t([Btm(i, r, e)], 0);
    },
    src: r,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      cursor: t === void 0 ? void 0 : "zoom-in"
    }
  });
}
function SXy({
  description: e,
  enableLocalImageRouting: t,
  image: n,
  onView: i,
  openPreview: r,
  probePreviewUrl: s,
  resolveUrlReactive: o,
  startPreview: a,
  title: c,
  url: l
}) {
  const u = bXy(l, s),
    h = Hkr(yVn),
    p = c ?? "";
  let g;
  if (n !== void 0) switch (Ftm({
    src: n,
    enableLocalImageRouting: t,
    hasLocalImageResolver: h !== null
  })) {
    case "local":
    case "remote":
      g = zz(baa, {
        alt: p,
        "data-no-image-expand": "",
        onClick: i === void 0 ? void 0 : f => {
          f.preventDefault();
          const v = f.currentTarget.currentSrc || f.currentTarget.src;
          v !== "" && i([Btm(n, v, p)], 0);
        },
        src: n
      });
      break;
    case "artifact":
      g = zz(yXy, {
        alt: p,
        onView: i,
        resolveUrlReactive: o,
        src: n
      });
      break;
    case "plain":
      break;
  }
  return zz(Uc_, {
    description: e,
    onOpen: r,
    onStart: a,
    status: u,
    thumbnail: g,
    title: c,
    url: l
  });
}
var Utm = jYy(void 0);
function kXy({
  enableLocalImageRouting: e,
  handlePlay: t,
  resolveUrlReactive: n,
  src: i
}) {
  const r = Hkr(yVn),
    s = Hkr(Utm),
    o = e && r && i?.startsWith("/") && !i.startsWith(LZt) ? hXy.get(rpr(i)) : void 0,
    a = Ttm(() => !i || !r || !o ? void 0 : {
      value: async () => ({
        url: await gXy.resolve(i, o, r),
        onDidChange: It.None
      }),
      onChange: () => ({
        dispose() {}
      })
    }, [o, r, i]),
    c = a ?? n;
  return i && $7n(i) ? zz(dXy, {
    annotation: s?.get(i),
    artifactPath: a === void 0 ? i : void 0,
    localPath: a === void 0 ? void 0 : i,
    onPlay: t,
    resolveUrlReactive: c,
    src: i
  }) : zz("video", {
    src: i
  });
}
function wXy({
  resolveUrlReactive: e,
  fetchBytesReactive: t,
  getBytesReactive: n,
  onView: i,
  onPlay: r,
  enableLocalImageRouting: s,
  copyToClipboard: o,
  downloadArtifact: a,
  openPreview: c,
  probePreviewUrl: l,
  startPreview: u
}) {
  return {
    img: h => zz(vXy, {
      alt: h.alt,
      copyToClipboard: o,
      downloadArtifact: a,
      enableLocalImageRouting: s,
      fetchBytesReactive: t,
      getBytesReactive: n,
      onView: i,
      resolveUrlReactive: e,
      src: h.src
    }),
    video: h => {
      const p = h.src;
      return zz(kXy, {
        enableLocalImageRouting: s,
        handlePlay: r,
        resolveUrlReactive: e,
        src: p
      });
    },
    preview: h => {
      const p = h.url;
      return typeof p != "string" ? null : zz(SXy, {
        description: typeof h.description == "string" ? h.description : void 0,
        enableLocalImageRouting: s,
        image: typeof h.image == "string" ? h.image : void 0,
        onView: i,
        openPreview: c,
        probePreviewUrl: l,
        resolveUrlReactive: e,
        startPreview: u,
        title: typeof h.title == "string" ? h.title : void 0,
        url: p
      });
    },
    textreference: h => {
      const p = h.path,
        g = h.start,
        f = h.end,
        v = h.alt;
      return zz(Ntm, {
        alt: typeof v == "string" ? v : void 0,
        copyToClipboard: o,
        downloadArtifact: a,
        end: typeof f == "string" || typeof f == "number" ? f : void 0,
        fetchBytesReactive: t,
        getBytesReactive: n,
        path: typeof p == "string" ? p : void 0,
        resolveUrlReactive: e,
        start: typeof g == "string" || typeof g == "number" ? g : void 0
      });
    }
  };
}
function CXy({
  children: e
}) {
  const t = qYy(new Map()),
    n = Ttm(() => ({
      register: i => {
        t.current.set(i.artifactPath, i);
      },
      unregister: i => {
        t.current.delete(i);
      },
      getAll: () => Array.from(t.current.values())
    }), []);
  return zz(Ptm.Provider, {
    value: n,
    children: e
  });
}
I(), mi();
import { jsx as $tm, Fragment as TXy, jsxs as EXy } from "./react-runtime/react/esm-jsx-runtime-production.js";
function IXy({
  deps: e,
  resolution: t,
  trackImpression: n,
  children: i
}) {
  const {
    contextValue: r,
    dialog: s
  } = odv({
    deps: e,
    resolution: t,
    trackImpression: n
  });
  return EXy(TXy, {
    children: [$tm(iav, {
      value: r,
      children: i
    }), s !== void 0 ? $tm(fuv, {
      dialog: s
    }) : null]
  });
}
I(), mi();
import { useMemo as Htm, useSyncExternalStore as xXy } from "./react-runtime/react/esm-index-production.js";
import { jsx as pat } from "./react-runtime/react/esm-jsx-runtime-production.js";
function AXy({
  row: e,
  displayOrder: t,
  session: n,
  scrollRoot: i,
  onSelected: r,
  onPresented: s,
  onOutcome: o,
  markdownServices: a,
  copyText: c,
  withConversationInset: l = !1,
  commentPromptEnabled: u,
  onCommentSubmitted: h,
  onCommentFlowDone: p
}) {
  const {
      parentResponse: g,
      alternateResponse: f,
      phase: v
    } = xXy(n.subscribe, n.getSnapshot, n.getSnapshot),
    b = Htm(() => e === void 0 ? void 0 : {
      ...e,
      rowId: `${e.rowId}:response-parent`,
      entry: {
        ...e.entry,
        id: `${e.entry.id}:response-parent`,
        markdown: g,
        isStreaming: v !== "complete"
      }
    }, [v, g, e]),
    y = Htm(() => e === void 0 ? void 0 : {
      ...e,
      rowId: `${e.rowId}:response-alternate`,
      entry: {
        ...e.entry,
        id: `${e.entry.id}:response-alternate`,
        markdown: f,
        isStreaming: v !== "complete"
      }
    }, [f, v, e]),
    x = pat(nKf, {
      alternateResponse: y === void 0 ? pat(fIe, {
        codeBlockWordWrap: !0,
        copyText: c,
        finished: v === "complete",
        rawText: f,
        services: a
      }) : pat(OFi, {
        codeBlockWordWrap: !0,
        children: pat(_St, {
          insetRow: !1,
          row: y
        })
      }),
      commentPromptEnabled: u,
      displayOrder: t,
      onCommentFlowDone: p,
      onCommentSubmitted: h,
      onOutcome: o,
      onPresented: s,
      onSelected: r,
      parentResponse: b === void 0 ? pat(fIe, {
        codeBlockWordWrap: !0,
        copyText: c,
        finished: v === "complete",
        rawText: g,
        services: a
      }) : pat(OFi, {
        codeBlockWordWrap: !0,
        children: pat(_St, {
          insetRow: !1,
          row: b
        })
      }),
      scrollRoot: i,
      session: n
    });
  return l ? pat("div", {
    style: {
      paddingInline: "var(--conversation-text-inset, 0px)",
      boxSizing: "border-box"
    },
    children: x
  }) : x;
}
I(), mi(), xo(), g9(), V2();
function RXy(e) {
  return "composerApprovalGuardSetting" in e && e.composerApprovalGuardSetting === "externalFileProtection" ? "externalFileProtection" : void 0;
}
function MXy(e, t) {
  return cNo(e) && t !== _w.RUN_EVERYTHING;
}
function DXy(e) {
  e.executeCommand(cR, {
    openTab: "chat",
    idToScrollTo: zDo
  });
}
I(), a_(), mi(), Il(), hi(), Qt(), Lp(), wi(), jc(), Wi(), tr(), lo(), Vn(), I(), Sc(), Il(), $u(), Ct(), I(), fm(), D2e(), Ov();
var PXy = 1e4,
  Wtm = 300 * 1e3;
function LXy(e) {
  switch (e) {
    case Hye.INBOUND:
    case Hye.INITIAL_SYNC_PENDING:
    case Hye.TRANSITIONING_TO_INBOUND:
    case Hye.TRANSITIONING_OUTBOUND_TO_INBOUND:
      return !0;
    case Hye.UNSPECIFIED:
    case Hye.OUTBOUND:
    case Hye.TRANSITIONING_INBOUND_TO_OUTBOUND:
      return !1;
    default:
      return !1;
  }
}
function NXy(e, t) {
  const n = e?.repository;
  if (n === void 0 || !LXy(n.mirrorStatus)) return;
  const i = e?.githubMirrorInfo;
  if (i === void 0 || i.githubRepoUrl === "" || i.githubOwner.toLowerCase() !== t.owner.toLowerCase() || i.githubRepo.toLowerCase() !== t.repo.toLowerCase()) return;
  const r = n.identifier?.org.trim() ?? "",
    s = n.identifier?.name.trim() ?? "";
  if (!(r === "" || s === "")) return {
    originOwner: r,
    originRepo: s
  };
}
function OXy(e) {
  return e instanceof Wo && (e.code === ps.NotFound || e.code === ps.PermissionDenied || e.code === ps.Unauthenticated);
}
var FXy = "viewer",
  BXy = class {
    constructor() {
      this.completed = new Map(), this.lastReadStartedAtMs = new Map(), this.inflight = new Map(), this.generations = new RTe();
    }
    invalidate() {
      this.completed.clear(), this.lastReadStartedAtMs.clear(), this.inflight.clear(), this.generations.clear();
    }
    getFresh(e) {
      const t = this.completed.get(e);
      return t !== void 0 && Date.now() - t.readAtMs < Wtm ? t : void 0;
    }
    nextRefreshAtMs(e) {
      const t = this.completed.get(e)?.readAtMs,
        n = this.lastReadStartedAtMs.get(e);
      if (!(t === void 0 && n === void 0)) return Math.max(t ?? 0, n ?? 0) + Wtm;
    }
    refreshIfStale(e, t) {
      const n = this.nextRefreshAtMs(e);
      (n === void 0 || Date.now() >= n) && this.readShared(e, t);
    }
    readShared(e, t) {
      const n = this.inflight.get(e);
      if (n !== void 0) return n;
      this.lastReadStartedAtMs.set(e, Date.now());
      const i = this.generations.capture(FXy),
        r = this.fetch(e, t, i);
      return this.inflight.set(e, r), r.then(() => {
        this.inflight.get(e) === r && this.inflight.delete(e);
      }), r;
    }
    async fetch(e, t, n) {
      try {
        const i = await Dhe(async r => (await t.originClient()).getRepoByGithubMirror(new IUo({
          githubNodeId: e
        }), {
          signal: r
        }), {
          timeoutMs: PXy
        });
        return n.isCurrent() ? (this.completed.set(e, {
          read: i,
          readAtMs: Date.now()
        }), i) : void 0;
      } catch (i) {
        n.isCurrent() && OXy(i) && this.completed.set(e, {
          read: void 0,
          readAtMs: Date.now()
        });
        return;
      }
    }
  },
  Paa = new BXy();
function UXy(e) {
  const t = Paa.getFresh(e.githubNodeId);
  if (t !== void 0) return NXy(t.read, e.github);
  Paa.readShared(e.githubNodeId, e.reader);
}
function $Xy() {
  Paa.invalidate();
}
I(), Sc();
var Gtm = "https://cursor.com",
  HXy = "https://github.com",
  [WXy, GXy] = EEi,
  jXy = new Map([[`https://${WXy}`, Gtm], [`https://${GXy}`, "https://staging.cursor.com"]]),
  VXy = "cursor_com_review_pages",
  qXy = new Map([["anysphere/everysphere", {
    originOwner: "anysphere",
    originRepo: "everysphere"
  }]]),
  zXy = [{
    provider: "github",
    pattern: /^\/github\/pr\/([^/]+)\/([^/]+)\/([1-9]\d*)(\/.*)?$/
  }, {
    provider: "github",
    pattern: /^\/github\/([^/]+)\/([^/]+)\/pull\/([1-9]\d*)(\/.*)?$/
  }, {
    provider: "origin",
    pattern: /^\/pr\/([^/]+)\/([^/]+)\/([1-9]\d*)(\/.*)?$/
  }];
function jtm(e) {
  const t = JXy(e);
  if (t !== void 0) return t.provider === "origin" ? YXy(t) : XXy(t) ?? ZXy(t);
}
function KXy(e, t) {
  const n = eZy(e);
  if (!n) return;
  const i = `/codebase/${t.originOwner}/${t.originRepo}/pull/${n.number}`;
  return new URL(`${i}${n.search}${n.hash}`, Gtm).toString();
}
function YXy(e) {
  const t = `/codebase/${e.owner}/${e.repo}/pull/${e.number}`;
  return new URL(`${t}${e.url.search}${e.url.hash}`, e.cursorPortalOrigin).toString();
}
function XXy(e) {
  const t = qXy.get(`${e.owner.toLowerCase()}/${e.repo.toLowerCase()}`);
  if (!t) return;
  const n = `/codebase/${t.originOwner}/${t.originRepo}/pull/${e.number}`;
  return new URL(`${n}${e.url.search}${e.url.hash}`, e.cursorPortalOrigin).toString();
}
function ZXy(e) {
  const t = `/${e.owner}/${e.repo}/pull/${e.number}${e.pathSuffix}`;
  return new URL(`${t}${e.url.search}${e.url.hash}`, HXy).toString();
}
function QXy(e, t = {
  disableExposureLog: !1
}) {
  return e ? e.checkFeatureGate(VXy, {
    disableExposureLog: t.disableExposureLog
  }) : !1;
}
function JXy(e) {
  try {
    const t = new URL(e.trim()),
      n = jXy.get(t.origin);
    if (t.protocol !== "https:" || t.port !== "" || t.username !== "" || t.password !== "" || n === void 0) return;
    for (const i of zXy) {
      const r = i.pattern.exec(t.pathname);
      if (!r) continue;
      const [, s, o, a] = r;
      if (!Number.isSafeInteger(Number(a))) return;
      const c = r[4] ?? "";
      return {
        provider: i.provider,
        owner: s,
        repo: o,
        number: a,
        pathSuffix: c === "/" ? "" : c,
        url: t,
        cursorPortalOrigin: n
      };
    }
    return;
  } catch {
    return;
  }
}
function eZy(e) {
  try {
    const t = new URL(e.trim());
    if (t.protocol !== "http:" && t.protocol !== "https:") return;
    const n = t.hostname.toLowerCase();
    if (n !== "github.com" && n !== "www.github.com") return;
    const i = /^\/([^/]+)\/([^/]+)\/pull\/([1-9]\d*)(\/.*)?$/.exec(t.pathname);
    if (!i) return;
    const [, r, s, o] = i;
    return Number.isSafeInteger(Number(o)) ? {
      owner: r,
      repo: s,
      number: o,
      search: t.search,
      hash: t.hash
    } : void 0;
  } catch {
    return;
  }
}
N2();
var Laa = new Set(["github.com", "www.github.com"]),
  Vtm = new Set(["app.graphite.com", "app.graphite.dev"]),
  qtm = new Set(EEi),
  ztm = new Set(["cursor.com", "staging.cursor.com"]),
  Ktm = {
    destination: void 0,
    surface: void 0
  },
  tZy = class {
    constructor() {
      this.value = Ktm, this.present = !1, this.fetched = !1, this.generation = 0, this._onDidChangeDestination = new be(), this.onDidChangeDestination = this._onDidChangeDestination.event;
    }
    get cachedDestination() {
      return this.value.destination;
    }
    get hasFetched() {
      return this.fetched;
    }
    invalidate() {
      const e = this.value.destination;
      this.value = Ktm, this.present = !1, this.fetched = !1, this.inflight = void 0, this.generation += 1, this.fireIfDestinationChanged(e);
    }
    setDestination(e) {
      const t = this.value.destination;
      this.inflight = void 0, this.generation += 1, this.value = {
        ...this.value,
        destination: SAt(e)
      }, this.present = !0, this.fireIfDestinationChanged(t);
    }
    fireIfDestinationChanged(e) {
      this.value.destination !== e && this._onDidChangeDestination.fire();
    }
    async resolveSurface(e) {
      return this.fetched ? (this.fetch(e), this.value.surface) : (await this.fetch(e)).surface;
    }
    async resolveSnapshot(e, t) {
      return t && this.fetched ? (this.fetch(e), this.value) : this.fetch(e);
    }
    async resolve(e, t) {
      return t && this.present ? (this.fetch(e), this.value) : this.fetch(e);
    }
    fetch(e) {
      if (this.inflight) return this.inflight;
      const t = this.value,
        n = this.generation,
        i = (async () => {
          try {
            const r = await e.getBackgroundComposerUserSettings(),
              s = {
                destination: SAt(r.prReviewOpenDestination),
                surface: r.prReviewOpenSurface
              };
            return this.generation !== n ? this.inflight ? await this.inflight : this.present ? this.value : t : (this.value = s, this.present = !0, this.fetched = !0, this.fireIfDestinationChanged(t.destination), s);
          } catch {
            return this.generation === n && (this.value = t, this.present = !0), t;
          } finally {
            this.generation === n && (this.inflight = void 0);
          }
        })();
      return this.inflight = i, i;
    }
  },
  wVn = new tZy();
function Ytm(e, t = !1) {
  return wVn.resolveSnapshot(e, t);
}
var PSC = wVn.onDidChangeDestination;
function Xtm() {
  wVn.invalidate();
}
function nZy() {
  Xtm(), $Xy();
}
function iZy(e) {
  wVn.setDestination(e);
}
function rZy(e) {
  return e === Rtt.EXTERNAL_BROWSER ? {
    openExternal: !0
  } : void 0;
}
function Naa(e) {
  try {
    const n = new URL(e).hostname.toLowerCase();
    if (!Laa.has(n)) return;
    const i = Ozi(e);
    return i ? {
      owner: i.owner,
      repo: i.repo,
      prNumber: String(i.prNumber)
    } : void 0;
  } catch {
    return;
  }
}
function sZy(e) {
  return nul + EQg(e.owner, e.repo, e.prNumber);
}
function SAt(e) {
  switch (e) {
    case "PR_REVIEW_OPEN_DESTINATION_MODE_REVIEW_CURSOR":
    case "reviewCursor":
    case zD.REVIEW_CURSOR:
      return zD.REVIEW_CURSOR;
    case "PR_REVIEW_OPEN_DESTINATION_MODE_GRAPHITE":
    case "graphite":
    case zD.GRAPHITE:
      return zD.GRAPHITE;
    case "PR_REVIEW_OPEN_DESTINATION_MODE_GITHUB":
    case "github":
    case zD.GITHUB:
      return zD.GITHUB;
    case "PR_REVIEW_OPEN_DESTINATION_MODE_UNSPECIFIED":
    case zD.UNSPECIFIED:
    case void 0:
    case null:
      return;
    default:
      return;
  }
}
function oZy(e) {
  const t = SAt(e.userMode);
  if (t !== void 0) return e.openGithubPrLinksInReviewCursor && t === zD.GRAPHITE ? zD.REVIEW_CURSOR : t;
  const n = SAt(e.teamMode);
  return n !== void 0 ? e.openGithubPrLinksInReviewCursor && n === zD.GRAPHITE ? zD.REVIEW_CURSOR : n : e.openGithubPrLinksInReviewCursor ? zD.REVIEW_CURSOR : zD.GITHUB;
}
function aZy(e, t) {
  const n = BM(`github.com/${t.owner}/${t.repo}`);
  for (const i of e.data.value.githubRepos) {
    if (i.gitEnterpriseUuid !== void 0 || BM(i.url) !== n) continue;
    const r = eFn(i.scmRepoNodeId);
    if (r !== void 0) return r;
  }
}
function cZy(e) {
  if (!QXy(e.experimentService)) return;
  const t = aZy(e.cloudEnvironmentTemplateService, e.pullRequestInfo);
  if (t === void 0) return;
  const n = UXy({
    github: {
      owner: e.pullRequestInfo.owner,
      repo: e.pullRequestInfo.repo
    },
    githubNodeId: t,
    reader: e.aiService
  });
  return n === void 0 ? void 0 : KXy(e.prUrl, n);
}
function lZy(e) {
  if (Naa(e.prUrl)) return uZy(e);
}
function uZy(e) {
  const t = e.adminSettingsService.getCached(),
    n = SAt(t.pullRequestPreferences?.prReviewOpenDestination) ?? SAt(t.backgroundAgentSettings?.prReviewOpenDestination),
    i = e.experimentService?.checkFeatureGate("open_github_pr_links_in_review_cursor", {
      disableExposureLog: e.disableExposureLog
    }) ?? !1;
  return oZy({
    userMode: e.userMode,
    teamMode: n,
    openGithubPrLinksInReviewCursor: i
  });
}
async function Oaa(e) {
  const t = Naa(e.prUrl);
  if (!t) return jtm(e.prUrl) ?? e.prUrl;
  const n = e.userPrPreferencesSnapshot !== void 0 ? e.userPrPreferencesSnapshot.destination : (await wVn.resolve(e.aiService, e.preferStaleUserDestination === !0)).destination,
    i = lZy({
      ...e,
      userMode: n,
      disableExposureLog: !1
    });
  if (i === zD.REVIEW_CURSOR) {
    const r = () => cZy({
        prUrl: e.prUrl,
        pullRequestInfo: t,
        aiService: e.aiService,
        experimentService: e.experimentService,
        cloudEnvironmentTemplateService: e.cloudEnvironmentTemplateService
      }),
      s = r();
    if (s !== void 0) return s;
    const o = e.cloudEnvironmentTemplateService;
    return o.whenGitRepoLookupsSettled !== void 0 && o.lookUpGitReposMissingFromCatalog?.([`github.com/${t.owner}/${t.repo}`]) === !0 ? (await o.whenGitRepoLookupsSettled(), r() ?? e.prUrl) : e.prUrl;
  }
  return i !== zD.GRAPHITE ? e.prUrl : sZy(t);
}
function Ztm(e) {
  try {
    return new URL(e).hostname.toLowerCase();
  } catch {
    return;
  }
}
function dZy(e) {
  const t = Ztm(e);
  return t === void 0 ? "other" : qtm.has(t) || ztm.has(t) ? "review_cursor" : Vtm.has(t) ? "graphite" : Laa.has(t) ? "github" : "other";
}
function Qtm(e) {
  const t = Ztm(e);
  if (t !== void 0 && (qtm.has(t) || ztm.has(t) || Vtm.has(t) || Laa.has(t))) return t;
}
function Faa(e) {
  try {
    e.analyticsService?.trackEvent("pr_review.preferred_url_opened", {
      destination: dZy(e.openedUrl),
      source: e.source ?? "unknown",
      openOutcome: e.openOutcome,
      usedFallback: e.usedFallback,
      originalUrlHost: Qtm(e.originalUrl),
      openedUrlHost: Qtm(e.openedUrl)
    });
  } catch {}
}
async function Baa(e) {
  const t = e.openerService !== void 0 ? async (s, o) => {
      await e.openerService.open(s, o);
    } : e.openPullRequestUrl,
    n = jtm(e.prUrl) ?? e.prUrl,
    i = e.userPrPreferencesSnapshot ?? (await Ytm(e.aiService, e.preferStaleUserDestination === !0)),
    r = rZy(i.surface);
  try {
    const s = await Oaa({
      prUrl: e.prUrl,
      aiService: e.aiService,
      adminSettingsService: e.adminSettingsService,
      experimentService: e.experimentService,
      preferStaleUserDestination: e.preferStaleUserDestination === !0,
      userPrPreferencesSnapshot: i,
      cloudEnvironmentTemplateService: e.cloudEnvironmentTemplateService
    });
    await t(s, r), Faa({
      analyticsService: e.analyticsService,
      source: e.analyticsSource,
      originalUrl: e.prUrl,
      openedUrl: s,
      usedFallback: !1,
      openOutcome: "success"
    });
  } catch (s) {
    e.onPreferredOpenError?.(s);
    try {
      await t(n, r), Faa({
        analyticsService: e.analyticsService,
        source: e.analyticsSource,
        originalUrl: e.prUrl,
        openedUrl: n,
        usedFallback: !0,
        openOutcome: "fallback_success"
      });
    } catch (o) {
      throw Faa({
        analyticsService: e.analyticsService,
        source: e.analyticsSource,
        originalUrl: e.prUrl,
        openedUrl: n,
        usedFallback: !0,
        openOutcome: "failed"
      }), o;
    }
  }
}
async function hZy(e) {
  const t = e.prUrl.trim();
  if (!t) return;
  let n = t;
  try {
    n = await Oaa({
      prUrl: t,
      aiService: e.aiService,
      adminSettingsService: e.adminSettingsService,
      experimentService: e.experimentService,
      preferStaleUserDestination: e.preferStaleUserDestination ?? !0,
      cloudEnvironmentTemplateService: e.cloudEnvironmentTemplateService
    });
  } catch (i) {
    e.onResolveError?.(i);
  }
  return await e.clipboardService.writeText(n), n;
}
bqt(), f$e(), R6n(), ea(), eh(), I1(), jr(), Ks(), gn(), ii(), NZt(), JNe(), YG(), I(), Jt(), ii(), aT(), hi(), Ui(), Zp(), I(), ut(), dn();
var Vkr = "revealInExplorer",
  qkr = "workbench.action.files.revert",
  Jtm = "explorer.openToSide",
  enm = "explorer.openWith",
  tnm = "selectForCompare",
  nnm = "compareSelected",
  inm = "compareFiles",
  Uaa = "workbench.files.action.compareWithSaved",
  zen = "copyFilePath",
  CVn = "copyRelativeFilePath",
  $aa = "workbench.action.files.saveAs",
  rnm = De(7119, "Save As..."),
  zkr = "workbench.action.files.save",
  snm = De(7120, "Save"),
  onm = "workbench.action.files.saveWithoutFormatting",
  pZy = De(7121, "Save without Formatting"),
  Haa = "saveAll",
  mZy = De(7122, "Save All"),
  Kkr = "workbench.files.action.saveAllInGroup",
  anm = "workbench.action.files.saveFiles",
  kAt = new Mt("groupFocusedInOpenEditors", !1),
  Ykr = new Mt("dirtyEditorFocusedInOpenEditors", !1),
  Waa = new Mt("readonlyEditorFocusedInOpenEditors", !1),
  cnm = new Mt("openEditorsSelectedFileOrUntitled", !0),
  Gaa = new Mt("resourceSelectedForCompare", !1),
  lnm = "removeRootFolder",
  gZy = k(7118, null),
  fZy = "previousCompressedFolder",
  vZy = "nextCompressedFolder",
  _Zy = "firstCompressedFolder",
  bZy = "lastCompressedFolder",
  wAt = "workbench.action.files.newUntitledFile",
  unm = De(7123, "New Untitled Text File"),
  yZy = "workbench.action.files.newFile",
  SZy = "workbench.action.files.newProject";
I();
var jaa = "Open in Browser",
  Xkr = "openInCursorBrowser",
  kZy = new Set(["openInSystemBrowser", "openExternal"]);
function CAt({
  addToChat: e,
  open: t = [],
  copy: n = [],
  search: i = [],
  save: r = []
}) {
  return [{
    id: "addToChat",
    items: e === void 0 ? [] : [e]
  }, {
    id: "open",
    items: wZy(t)
  }, {
    id: "copy",
    items: n
  }, {
    id: "search",
    items: i
  }, {
    id: "save",
    items: r
  }].filter(o => o.items.length > 0);
}
function wZy(e) {
  const t = e.find(r => r.id === Xkr);
  if (t === void 0) return e;
  const n = e.filter(r => r !== t),
    i = n.findIndex(r => kZy.has(r.id));
  return i === -1 ? e : (n.splice(i, 0, t), n);
}
var CZy = /\.(?:html?|xhtml)(?:[?#]|$)/iu,
  TZy = /\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)(?:[?#]|$)/iu,
  dnm = 8192,
  EZy = 25e6,
  IZy = 15e3;
function xZy(e) {
  const t = e.trim();
  return CZy.test(t) ? "html" : TZy.test(t) ? "image" : "other";
}
function QIe(e, t, n) {
  return {
    id: e,
    label: t,
    onSelect: async () => {
      await n();
    }
  };
}
async function AZy(e, t) {
  try {
    const n = $d.uriToBrowserUri(e).toString(!0),
      i = ua(),
      r = new i.Image();
    await new Promise((u, h) => {
      let p = !1;
      const g = v => {
          p || (p = !0, i.clearTimeout(f), r.onload = null, r.onerror = null, v());
        },
        f = i.setTimeout(() => {
          g(() => h(new Error("Timed out loading image")));
        }, IZy);
      r.onload = () => g(() => u()), r.onerror = () => g(() => h(new Error("Failed to load image"))), r.src = n;
    });
    const s = r.naturalWidth,
      o = r.naturalHeight;
    if (s === 0 || o === 0) throw new Error("Failed to rasterize image");
    if (s > dnm || o > dnm || s * o > EZy) {
      t.notificationService.error("Image is too large to copy to the clipboard");
      return;
    }
    const a = i.document.createElement("canvas");
    a.width = s, a.height = o;
    const c = a.getContext("2d");
    if (!c) throw new Error("Failed to rasterize image");
    c.drawImage(r, 0, 0);
    const l = await new Promise((u, h) => {
      a.toBlob(p => p ? u(p) : h(new Error("Failed to convert image to PNG")), "image/png");
    });
    await t.clipboardService.writeImage(new Uint8Array(await l.arrayBuffer())), a.remove();
  } catch {
    t.notificationService.error("Failed to copy image");
  }
}
async function hnm(e) {
  try {
    const t = await e();
    return t ? {
      status: "resolved",
      uri: t
    } : {
      status: "missing"
    };
  } catch (t) {
    return Vr(t), {
      status: "failed"
    };
  }
}
function RZy(e, t, n) {
  const i = e.trim();
  if (i) return QIe("chat.copyPath", e3y(), async () => {
    const r = await hnm(t);
    if (r.status === "resolved" && pYp(r.uri)) {
      await n.commandService.executeCommand(zen, r.uri);
      return;
    }
    await n.clipboardService.writeText(i);
  });
}
function MZy(e, t, n) {
  if (t.status === "missing") {
    n.info(`File not found: ${e.trim()}`);
    return;
  }
  n.error(`Unable to resolve ${e.trim()}`);
}
async function Vaa(e, t) {
  const n = _o(e),
    i = t.pathService.userHome({
      preferLocal: !0
    }),
    r = await t.fileDialogService.showSaveDialog({
      availableFileSystems: [ft.file],
      saveLabel: "Download",
      title: "Choose Where to Download",
      defaultUri: Zr(i, "Downloads", n)
    });
  if (r) try {
    await t.fileService.copy(e, r, !0), t.notificationService.info(`Downloaded ${n} to ${Let(r.fsPath, i.fsPath)}`);
  } catch (s) {
    t.notificationService.error(`Failed to download ${n}: ${Wm(s)}`);
  }
}
function DZy(e) {
  return e.scheme === ft.file ? e.fsPath : e.toString(!0);
}