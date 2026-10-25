function bYp({
  bcId: e,
  absolutePath: t,
  aiService: n,
  clipboardService: i,
  notificationService: r,
  cursorCredsService: s,
  cursorAuthenticationService: o,
  adminSettingsService: a,
  triggerVariant: c = "pill",
  open: l,
  onOpenChange: u
}) {
  const h = o.getTeamId(),
    p = h !== void 0 ? "Team only" : "Only me",
    g = h !== void 0 ? "Members of your team" : "Only you can access",
    f = h !== void 0 && a.getCached().backgroundAgentSettings?.publicArtifactSharing === qoo.DISABLED,
    v = s.getWebsiteUrl(),
    b = vYp(() => i3y({
      websiteUrl: v,
      bcId: e,
      absolutePath: t
    }), [v, e, t]),
    y = l !== void 0,
    [w, E] = wSr(!1),
    x = y ? l : w,
    [A, M] = wSr(!1),
    [D, L] = wSr("idle"),
    [O, F] = wSr([]),
    H = Kra(null),
    B = Kra(void 0),
    G = Kra(void 0),
    j = vYp(() => O.find(ue => ue.sourceAbsolutePath === t && _Yp(ue)) ?? null, [O, t]),
    q = j ? "everyone" : "restricted",
    z = D !== "idle",
    Y = rat(() => {
      H.current !== null && (clearTimeout(H.current), H.current = null), M(!1);
    }, []),
    Z = rat(async () => {
      B.current?.abort();
      const ue = new AbortController();
      B.current = ue, L("loading");
      try {
        const pe = await (await n.backgroundComposerClient()).listSharedBackgroundComposerArtifacts({
          bcId: e
        }, {
          signal: ue.signal,
          headers: {
            ...git(!0)
          }
        });
        if (ue.signal.aborted) return;
        F(pe.artifacts.map(fe => ({
          artifactId: fe.artifactId,
          sourceAbsolutePath: fe.sourceAbsolutePath,
          revokedAtMs: fe.revokedAtMs
        })));
      } catch {
        if (ue.signal.aborted) return;
        r.error("Failed to load artifact sharing status");
      } finally {
        B.current === ue && (B.current = void 0, L("idle"));
      }
    }, [n, e, r]),
    X = rat(ue => {
      y || E(ue), u?.(ue), ue && !f && Z();
    }, [y, u, f, Z]);
  zra(() => {
    x || (Y(), B.current?.abort());
  }, [Y, x]), zra(() => {
    f && x && X(!1);
  }, [f, x, X]), zra(() => () => {
    H.current !== null && clearTimeout(H.current), B.current?.abort(), G.current?.abort();
  }, []);
  const K = rat(async () => {
      B.current?.abort(), B.current = void 0, G.current?.abort();
      const ue = new AbortController();
      G.current = ue, L("sharing");
      try {
        const pe = await (await n.backgroundComposerClient()).shareBackgroundComposerArtifact({
          bcId: e,
          absolutePath: t
        }, {
          signal: ue.signal
        });
        if (ue.signal.aborted) return;
        const fe = pe.artifact;
        if (fe === void 0) throw new Error("Artifact share response was missing the artifact");
        F(me => [...me.filter(ye => ye.sourceAbsolutePath !== t || !_Yp(ye)), {
          artifactId: fe.artifactId,
          sourceAbsolutePath: fe.sourceAbsolutePath,
          revokedAtMs: fe.revokedAtMs
        }]);
      } catch {
        if (ue.signal.aborted) return;
        r.error("Failed to share artifact");
      } finally {
        G.current === ue && (G.current = void 0, L("idle"));
      }
    }, [t, n, e, r]),
    Q = rat(async ue => {
      B.current?.abort(), B.current = void 0, G.current?.abort();
      const de = new AbortController();
      G.current = de, L("unsharing");
      try {
        const fe = await (await n.backgroundComposerClient()).unshareBackgroundComposerArtifact({
          artifactId: ue
        }, {
          signal: de.signal
        });
        if (de.signal.aborted) return;
        const me = fe.artifact;
        F(Ce => me === void 0 ? Ce.filter(ye => ye.artifactId !== ue) : Ce.map(ye => ye.artifactId === ue ? {
          artifactId: me.artifactId,
          sourceAbsolutePath: me.sourceAbsolutePath,
          revokedAtMs: me.revokedAtMs
        } : ye));
      } catch {
        if (de.signal.aborted) return;
        r.error("Failed to unshare artifact");
      } finally {
        G.current === de && (G.current = void 0, L("idle"));
      }
    }, [n, r]),
    te = rat(async () => {
      try {
        const ue = j !== null ? r3y({
          websiteUrl: v,
          artifactId: j.artifactId
        }) : b;
        await i.writeText(ue), M(!0), H.current !== null && clearTimeout(H.current), H.current = setTimeout(() => {
          M(!1), X(!1);
        }, 2e3);
      } catch {
        X(!1);
      }
    }, [i, j, X, b, v]),
    ee = rat(async () => {
      try {
        await i.writeText(b), M(!0), H.current !== null && clearTimeout(H.current), H.current = setTimeout(() => {
          M(!1);
        }, 2e3);
      } catch {
        r.error("Failed to copy link");
      }
    }, [i, r, b]),
    ne = rat(ue => {
      if (ue !== "loading") {
        if (M(!1), ue === "everyone") {
          j === null && K();
          return;
        }
        j !== null && Q(j.artifactId);
      }
    }, [j, K, Q]),
    le = c === "icon" ? c7(rp, {
      "aria-label": A ? "Link copied" : "Share",
      icon: A ? "check" : "link",
      iconSize: "base",
      size: "md",
      title: A ? "Copied!" : "Share",
      variant: "ghost"
    }) : Djn("button", {
      "aria-label": A ? "Link copied" : "Share",
      className: "artifact-share-media-pill",
      type: "button",
      children: [c7(ki, {
        "aria-hidden": !0,
        name: A ? "check" : "link",
        size: "sm"
      }), c7("span", {
        children: A ? "Copied!" : "Share"
      }), A ? null : c7(ki, {
        "aria-hidden": !0,
        name: "chevron-down",
        size: "sm"
      })]
    });
  return f ? c === "icon" ? c7(rp, {
    "aria-label": A ? "Link copied" : "Share",
    icon: A ? "check" : "link",
    iconSize: "base",
    onClick: () => void ee(),
    size: "md",
    title: A ? "Copied!" : "Share",
    variant: "ghost"
  }) : Djn("button", {
    "aria-label": A ? "Link copied" : "Share",
    className: "artifact-share-media-pill",
    onClick: () => void ee(),
    type: "button",
    children: [c7(ki, {
      "aria-hidden": !0,
      name: A ? "check" : "link",
      size: "sm"
    }), c7("span", {
      children: A ? "Copied!" : "Share"
    })]
  }) : Djn(Pi, {
    onOpenChange: X,
    open: x,
    children: [c7(Pi.Trigger, {
      children: le
    }), Djn(Pi.Content, {
      "aria-label": "Artifact sharing",
      placement: "bottom-end",
      children: [c7(Pi.Section, {
        children: Djn(Pi.RadioGroup, {
          "aria-label": "Visibility",
          onValueChange: ne,
          value: D === "loading" ? "loading" : q,
          children: [c7(Pi.RadioItem, {
            closeOnSelect: !1,
            description: g,
            disabled: z,
            leading: D === "unsharing" ? c7(ki, {
              modifier: "spin",
              name: "loading",
              size: "sm"
            }) : c7(ki, {
              name: "lock",
              size: "sm"
            }),
            value: "restricted",
            children: p
          }), c7(Pi.RadioItem, {
            closeOnSelect: !1,
            description: "No sign-in required",
            disabled: z,
            leading: D === "sharing" ? c7(ki, {
              modifier: "spin",
              name: "loading",
              size: "sm"
            }) : c7(ki, {
              name: "globe",
              size: "sm"
            }),
            value: "everyone",
            children: "Anyone with the link"
          })]
        })
      }), c7(Pi.Section, {
        children: c7(Pi.Item, {
          closeOnSelect: !1,
          disabled: z,
          leading: z ? c7(ki, {
            modifier: "spin",
            name: "loading",
            size: "sm"
          }) : A ? c7(ki, {
            name: "check",
            size: "sm"
          }) : c7(ki, {
            name: "copy",
            size: "sm"
          }),
          onSelect: () => {
            te();
          },
          children: z ? "Generating link\u2026" : A ? "Copied!" : "Copy link"
        })
      })]
    })]
  });
}
I(), mi();
import { useCallback as yYp, useState as s3y } from "./react-runtime/react/esm-index-production.js";
import { jsx as Ten } from "./react-runtime/react/esm-jsx-runtime-production.js";
var o3y = 180,
  a3y = 280,
  c3y = 320;
function CSr(e) {
  e.stopPropagation();
}
function l3y(e) {
  e.preventDefault(), e.stopPropagation();
}
function Pjn({
  open: e,
  onOpenChange: t
}) {
  return Ten("span", {
    onAuxClick: CSr,
    onClick: CSr,
    onContextMenu: l3y,
    onMouseDown: CSr,
    onPointerDown: CSr,
    style: {
      display: "contents"
    },
    children: Ten(LX, {
      onOpenChange: t,
      open: e?.point ?? null,
      children: e !== null ? Ten(LX.Content, {
        "aria-label": e.ariaLabel,
        maxHeight: c3y,
        maxWidth: a3y,
        minWidth: o3y,
        width: "max-content",
        children: e.sections.map(n => Ten(LX.Section, {
          children: n.items.map(i => {
            const r = i.onSelect;
            return Ten(LX.Item, {
              disabled: i.disabled,
              onSelect: r,
              trailing: i.trailing,
              children: i.label
            }, i.id);
          })
        }, n.id))
      }) : null
    })
  });
}
function SYp() {
  const [e, t] = s3y(null),
    n = yYp(() => {
      t(null);
    }, []),
    i = yYp(r => {
      r || n();
    }, [n]);
  return {
    menu: Ten(Pjn, {
      onOpenChange: i,
      open: e
    }),
    openMenu: t,
    closeMenu: n
  };
}
I(), Fo(), hi(), Ui(), Qt(), I(), I(), Jt();
async function kYp(e) {
  const t = ua(),
    n = new t.Image();
  if (n.crossOrigin = "anonymous", await new Promise((r, s) => {
    n.onload = () => r(), n.onerror = () => s(new Error("Failed to load image source")), n.src = e;
  }), n.naturalWidth === 0 || n.naturalHeight === 0) throw new Error("Image source has no intrinsic size");
  const i = t.document.createElement("canvas");
  try {
    i.width = n.naturalWidth, i.height = n.naturalHeight;
    const r = i.getContext("2d");
    if (!r) throw new Error("Failed to get image canvas context");
    r.drawImage(n, 0, 0);
    const s = await new Promise((o, a) => {
      i.toBlob(c => {
        if (!c) {
          a(new Error("Failed to convert image to PNG blob"));
          return;
        }
        o(c);
      }, "image/png");
    });
    return new Uint8Array(await s.arrayBuffer());
  } finally {
    i.remove();
  }
}
function wYp(e) {
  switch (e?.split(";", 1)[0]?.trim().toLowerCase()) {
    case "image/bmp":
      return "image/bmp";
    case "image/gif":
      return "image/gif";
    case "image/jpeg":
    case "image/jpg":
      return "image/jpeg";
    case "image/png":
      return "image/png";
    case "image/svg+xml":
      return "image/svg+xml";
    case "image/webp":
      return "image/webp";
    default:
      return;
  }
}
function CYp(e) {
  const t = e.match(/^data:(image\/[^;,]+)[;,]/i)?.[1],
    n = wYp(t);
  if (n) return n;
  try {
    switch (new URL(e).pathname.split(".").pop()?.toLowerCase()) {
      case "bmp":
        return "image/bmp";
      case "gif":
        return "image/gif";
      case "jpeg":
      case "jpg":
        return "image/jpeg";
      case "png":
        return "image/png";
      case "svg":
        return "image/svg+xml";
      case "webp":
        return "image/webp";
      default:
        return;
    }
  } catch {
    return;
  }
}
function oAt(e, t, n = 0) {
  for (let i = 0; i < t.length; i++) if (e[n + i] !== t.charCodeAt(i)) return !1;
  return !0;
}
function u3y(e) {
  if (oAt(e, `\x89PNG\r

`)) return "image/png";
  if (oAt(e, "\xFF\xD8\xFF")) return "image/jpeg";
  if (oAt(e, "GIF87a") || oAt(e, "GIF89a")) return "image/gif";
  if (oAt(e, "RIFF") && oAt(e, "WEBP", 8)) return "image/webp";
  if (oAt(e, "BM")) return "image/bmp";
  const t = new TextDecoder().decode(e.subarray(0, 1024)).trimStart();
  if (t.startsWith("<svg") || t.startsWith("<?xml") && t.includes("<svg")) return "image/svg+xml";
}
function TYp(e, t, n) {
  return wYp(t) ?? u3y(e) ?? CYp(n);
}
async function d3y(e, t) {
  if (!e.resource) return;
  const n = CYp(e.resource.toString());
  if (n) try {
    return {
      bytes: (await t.readFile(e.resource)).value.buffer,
      mediaType: n
    };
  } catch {
    return;
  }
}
async function h3y(e, t) {
  const n = /^https?:\/\//i.test(e);
  if (!(!t || !n)) try {
    const i = await t.fetchRemoteImage(e);
    if (!i) return;
    const r = i.buffer,
      s = TYp(r, void 0, e);
    return s ? {
      bytes: r,
      mediaType: s
    } : void 0;
  } catch {
    return;
  }
}
async function p3y(e) {
  try {
    const t = await fetch(e);
    if (!t.ok) return;
    const n = await t.blob(),
      i = new Uint8Array(await n.arrayBuffer()),
      r = TYp(i, n.type, e);
    return r ? {
      bytes: i,
      mediaType: r
    } : void 0;
  } catch {
    return;
  }
}
async function Yra(e, t) {
  const n = await d3y(e, t.fileService);
  if (n) return n;
  const i = await h3y(e.src, t.remoteImageReader);
  if (i) return i;
  const r = await p3y(e.src);
  return r || {
    bytes: await kYp(e.src),
    mediaType: "image/png"
  };
}
var EYp = "workbench.imageViewer.downloadPath",
  IYp = {
    "image/bmp": "bmp",
    "image/gif": "gif",
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/svg+xml": "svg",
    "image/webp": "webp"
  },
  m3y = {
    "image/bmp": "BMP Image",
    "image/gif": "GIF Image",
    "image/jpeg": "JPEG Image",
    "image/png": "PNG Image",
    "image/svg+xml": "SVG Image",
    "image/webp": "WebP Image"
  };
function Ljn(e) {
  return e && e.replace(/\.(bmp|gif|jpe?g|png|svg|webp)$/i, "").replace(/[^a-z0-9._-]+/gi, "_").replace(/^_+|_+$/g, "").substring(0, 50) || void 0;
}
function xYp(e) {
  if (e.resource) {
    const i = Ljn(_o(e.resource));
    if (i) return i;
  }
  if (e.path) {
    const i = _o(Ae.file(e.path)),
      r = Ljn(i);
    if (r) return r;
  }
  const t = Ljn(e.alt);
  if (t) return t;
  const n = Ljn((() => {
    try {
      const r = new URL(e.src).pathname.split("/").pop();
      return r && r !== "" ? r : void 0;
    } catch {
      return;
    }
  })());
  return n || "image";
}
async function g3y(e, t) {
  try {
    const n = await Yra(e, t);
    return AYp({
      bytes: n.bytes,
      mediaType: n.mediaType,
      suggestedBaseName: xYp(e)
    }, t);
  } catch {
    return t.notificationService.error("Failed to save image"), !1;
  }
}
async function AYp(e, t) {
  try {
    const n = IYp[e.mediaType],
      i = t.storageService.get(EYp, -1),
      r = i ? Ae.file(i) : await t.fileDialogService.preferredHome(),
      s = Zr(r, `${Ljn(e.suggestedBaseName) ?? "image"}.${n}`),
      o = await t.fileDialogService.showSaveDialog({
        defaultUri: s,
        filters: [{
          name: m3y[e.mediaType],
          extensions: [n]
        }],
        saveLabel: "Save",
        title: "Save Image As..."
      });
    return o ? (await t.fileService.writeFile(o, Ai.wrap(e.bytes)), o.scheme === ft.file && t.storageService.store(EYp, fl(o).fsPath, -1, 1), !0) : !1;
  } catch {
    return t.notificationService.error("Failed to save image"), !1;
  }
}
function f3y(e) {
  return e.buffer instanceof ArrayBuffer ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : new Uint8Array(e);
}
async function v3y(e, t) {
  try {
    const n = await Yra(e, t);
    if (n.mediaType === "image/png") return await t.clipboardService.writeImage(n.bytes), !0;
    const i = URL.createObjectURL(new Blob([f3y(n.bytes)], {
      type: n.mediaType
    }));
    try {
      const r = await kYp(i);
      await t.clipboardService.writeImage(r);
    } finally {
      URL.revokeObjectURL(i);
    }
    return !0;
  } catch {
    return t.notificationService.error("Failed to copy image"), !1;
  }
}
function _3y(e, t) {
  return `${xYp(e)}.${IYp[t]}`;
}
function Xra(e) {
  return [{
    id: "copyImage",
    label: "Copy Image",
    run: () => v3y(e.source, e.services)
  }, {
    id: "saveImageAs",
    label: "Download",
    run: () => g3y(e.source, e.services)
  }];
}
function Zra(e, t) {
  return [{
    id: "addToChat",
    items: t === void 0 ? [] : [t]
  }, {
    id: "image",
    items: e.map(i => ({
      id: i.id,
      label: i.label,
      onSelect: () => {
        i.run();
      }
    }))
  }].filter(i => i.items.length > 0);
}
I();
var RYp = .1,
  MYp = 10,
  b3y = 1.1,
  TSr = 1.2,
  y3y = 3,
  Qra = 200;
function S3y(e, t) {
  if (e <= 0 || t <= 0) return;
  if (e > Qra || t > Qra) return {
    width: e,
    height: t
  };
  const n = Qra / Math.max(e, t);
  return {
    width: e * n,
    height: t * n
  };
}
function k3y(e) {
  const t = S3y(e.naturalWidth, e.naturalHeight);
  if (!t) return;
  if (!(t.width > e.naturalWidth || t.height > e.naturalHeight)) {
    e.dataset.minimumPreviewBox === "1" && (e.style.removeProperty("width"), e.style.removeProperty("height"), e.style.removeProperty("image-rendering"), delete e.dataset.minimumPreviewBox);
    return;
  }
  let i = t.width,
    r = t.height;
  const s = e.parentElement;
  if (s && s.clientWidth > 0 && s.clientHeight > 0) {
    const c = Math.min(s.clientWidth / i, s.clientHeight / r, 1);
    i *= c, r *= c;
  }
  const o = `${Math.max(1, Math.round(i))}px`,
    a = `${Math.max(1, Math.round(r))}px`;
  e.style.width !== o && (e.style.width = o), e.style.height !== a && (e.style.height = a), e.style.imageRendering !== "pixelated" && (e.style.imageRendering = "pixelated"), e.dataset.minimumPreviewBox = "1";
}
function w3y(e) {
  if (!e || e.naturalWidth <= 0) return;
  k3y(e);
  const t = e.offsetWidth;
  if (t <= 0) return;
  const n = t / e.naturalWidth;
  return Math.min(n, 1);
}
I(), mi();
import { jsx as Jra } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Een({
  tooltip: e,
  size: t = "md",
  "aria-label": n,
  ...i
}) {
  return Jra(Zh, {
    content: Jra(cy, {
      title: e
    }),
    placement: "bottom",
    children: Jra(rp, {
      ...i,
      "aria-label": n ?? e,
      iconSize: t === "md" ? "base" : void 0,
      size: t
    })
  });
}
fnp();
import { jsx as eO, jsxs as OWe, Fragment as DYp } from "./react-runtime/react/esm-jsx-runtime-production.js";
function C3y(e) {
  if (e?.alt) return e.alt;
  if (e?.path) {
    const t = e.path.split("/");
    return t[t.length - 1] || "Image";
  }
  return "Image";
}
function ESr({
  children: e,
  className: t,
  disabled: n = !1,
  isLoading: i = !1,
  onClick: r,
  tabFocusable: s = !1,
  variant: o,
  ...a
}) {
  const c = !n && !i;
  return eO("div", {
    ...a,
    className: ["flex flex-nowrap items-center justify-center gap-[4px] px-[6px] rounded cursor-pointer whitespace-nowrap shrink-0", o === "text" ? "anysphere-text-button" : "anysphere-button", s ? "tab-focusable" : "", t].filter(Boolean).join(" "),
    "data-click-ready": c ? "true" : "false",
    "data-disabled": n,
    "data-loading": i,
    onClick: () => {
      c && r();
    },
    onKeyDown: l => {
      s && c && !l.shiftKey && (l.key === "Enter" || l.key === " ") && (l.preventDefault(), r());
    },
    style: {
      fontSize: "12px",
      lineHeight: "16px",
      boxSizing: "border-box",
      minHeight: "24px",
      opacity: n ? .5 : void 0
    },
    tabIndex: s ? 0 : void 0,
    children: eO("span", {
      className: "inline-flex items-baseline gap-[2px] min-w-0 overflow-hidden",
      children: eO("span", {
        className: "truncate",
        children: e
      })
    })
  });
}
function PYp({
  images: e,
  initialIndex: t,
  isOpen: n,
  onClose: i,
  services: r,
  bcId: s,
  onAddToChat: o,
  enableDrawing: a = !1,
  onSaveDrawing: c
}) {
  const [l, u] = ISe(t),
    [h, p] = ISe(1),
    [g, f] = ISe({
      x: 0,
      y: 0
    }),
    [v, b] = ISe(!1),
    [y, w] = ISe({
      width: 0,
      height: 0
    }),
    [E, x] = ISe(null),
    [A, M] = ISe([]),
    [D, L] = ISe([]),
    [O, F] = ISe(!1),
    [H, B] = ISe(!1),
    [G, j] = ISe(null),
    [q, z] = ISe(!1),
    Y = sAt(null),
    Z = sAt(null),
    X = sAt(null),
    K = sAt([]),
    Q = sAt(!1),
    te = sAt(void 0),
    ee = sAt(void 0),
    ne = bJe(),
    oe = Mjn(() => {
      p(1), f({
        x: 0,
        y: 0
      });
    }, []),
    ce = Mjn(() => {
      ne.cancel(), B(!1);
    }, [ne]),
    le = Mjn(() => {
      B(!0), ne.schedule(() => B(!1), 1500);
    }, [ne]),
    ue = Mjn(() => w3y(E), [y, E]),
    de = h * (ue() ?? 1),
    pe = g.x !== 0 || g.y !== 0,
    fe = SSr(() => h !== 1 || pe ? {
      transform: `translate(${g.x}px, ${g.y}px) scale(${h})`
    } : void 0, [pe, g.x, g.y, h]),
    me = Mjn(({
      factor: Pt,
      clientX: Kt,
      clientY: gt
    }) => {
      const st = ue(),
        tt = h * (st ?? 1),
        St = Math.max(RYp, Math.min(MYp, tt * Pt));
      if (Math.abs(St - tt) < .001) return;
      const kt = st ? St / st : St;
      let bt;
      if (Kt !== void 0 && gt !== void 0 && Z.current) {
        const tn = Z.current.getBoundingClientRect(),
          ln = Kt - tn.left - tn.width / 2,
          an = gt - tn.top - tn.height / 2,
          pn = (ln - g.x) / h,
          In = (an - g.y) / h;
        bt = {
          x: ln - pn * kt,
          y: an - In * kt
        };
      } else {
        const tn = kt / h;
        bt = {
          x: g.x * tn,
          y: g.y * tn
        };
      }
      const Bt = Math.abs(kt - 1) < .001 ? 1 : kt,
        Xt = tn => Math.abs(tn) < .5 ? 0 : tn;
      p(Bt), f({
        x: Xt(bt.x),
        y: Xt(bt.y)
      });
    }, [ue, g.x, g.y, h]);
  rAt(() => {
    const Pt = Z.current;
    if (!Pt) return;
    const Kt = gt => {
      if (gt.preventDefault(), gt.deltaY === 0) return;
      const st = Math.max(-1, Math.min(1, gt.deltaY / 100)),
        tt = Math.abs(st) * .5 + .5,
        St = 1 + (b3y - 1) * tt;
      me({
        factor: gt.deltaY < 0 ? St : 1 / St,
        clientX: gt.clientX,
        clientY: gt.clientY
      });
    };
    return Pt.addEventListener("wheel", Kt, {
      passive: !1
    }), () => {
      Pt.removeEventListener("wheel", Kt);
    };
  }, [me]), rAt(() => {
    if (n) {
      u(t);
      return;
    }
    M([]), F(!1), ce(), K.current = [], L([]), Q.current = !1, oe();
  }, [ce, t, n, oe]);
  const Ce = e[l],
    ye = e.length > 1,
    ke = a && c !== void 0,
    Re = SSr(() => A[l] ?? [], [A, l]),
    Ne = Re.length > 0 || D.length > 0,
    Ke = D.length > 0 || Object.values(A).some(Pt => Pt.length > 0),
    qe = SSr(() => {
      if (!(s === void 0 || Ce?.path === void 0 || !X8e(s))) return {
        bcId: s,
        absolutePath: Ce.path,
        aiService: r.aiService,
        clipboardService: r.clipboardService,
        notificationService: r.notificationService,
        cursorCredsService: r.cursorCredsService,
        cursorAuthenticationService: r.cursorAuthenticationService,
        adminSettingsService: r.adminSettingsService
      };
    }, [s, Ce?.path, r]);
  rAt(() => {
    te.current = void 0, ee.current?.(), oe(), z(!1), ce();
  }, [ce, l, oe]), rAt(() => () => {
    ee.current?.();
  }, []), rAt(() => {
    if (!n || !q) return;
    const Pt = Y.current?.ownerDocument.defaultView ?? window,
      Kt = gt => {
        gt.key === "Escape" && (gt.preventDefault(), gt.stopImmediatePropagation(), z(!1));
      };
    return Pt.addEventListener("keydown", Kt, !0), () => {
      Pt.removeEventListener("keydown", Kt, !0);
    };
  }, [n, q]), rAt(() => {
    if (!n) return;
    const Pt = E;
    if (!Pt) {
      w({
        width: 0,
        height: 0
      });
      return;
    }
    const Kt = () => {
      w({
        width: Math.round(Pt.clientWidth),
        height: Math.round(Pt.clientHeight)
      });
    };
    Kt();
    const gt = new ResizeObserver(Kt);
    gt.observe(Pt);
    const st = Pt.ownerDocument.defaultView ?? window;
    return st.addEventListener("resize", Kt), () => {
      gt.disconnect(), st.removeEventListener("resize", Kt);
    };
  }, [l, E, n]), rAt(() => {
    const Pt = X.current,
      {
        width: Kt,
        height: gt
      } = y;
    if (!Pt || Kt <= 0 || gt <= 0) return;
    Pt.width = Kt, Pt.height = gt;
    const st = Pt.getContext("2d");
    st && (st.clearRect(0, 0, Kt, gt), zUs(st, [...Re, D], Kt, gt));
  }, [D, Re, y]);
  const je = (Pt = l) => {
      M(Kt => {
        const gt = Kt.slice();
        return delete gt[Pt], gt;
      }), K.current = [], L([]), Q.current = !1;
    },
    it = () => {
      if (!(O || Ke)) {
        if (q) {
          z(!1);
          return;
        }
        i();
      }
    },
    Ge = Pt => {
      if (ke || Pt.button !== 0) return;
      te.current = {
        x: Pt.clientX,
        y: Pt.clientY
      }, ee.current?.(), b(!0);
      const Kt = Pt.currentTarget.ownerDocument,
        gt = tt => {
          f(St => ({
            x: St.x + tt.movementX,
            y: St.y + tt.movementY
          }));
        },
        st = () => {
          b(!1), Kt.removeEventListener("mousemove", gt), Kt.removeEventListener("mouseup", st), ee.current = void 0;
        };
      Kt.addEventListener("mousemove", gt), Kt.addEventListener("mouseup", st), ee.current = st, Y.current?.focus(), Pt.preventDefault();
    },
    Xe = Pt => {
      const Kt = te.current;
      if (te.current = void 0, !Kt) return;
      const gt = Math.abs(Pt.clientX - Kt.x),
        st = Math.abs(Pt.clientY - Kt.y);
      if (gt >= 5 || st >= 5) return;
      if (!(Pt.target instanceof Element && Pt.target.closest(".multi-image-viewer-main-image") !== null)) {
        it();
        return;
      }
      me({
        factor: Pt.getModifierState("Alt") ? 1 / TSr : TSr,
        clientX: Pt.clientX,
        clientY: Pt.clientY
      });
    },
    Be = Pt => {
      const Kt = X.current;
      if (Kt) return C4i(Pt.nativeEvent, Kt);
    },
    dt = Pt => Pt.isPrimary && Pt.button === 0,
    et = Pt => {
      if (!ke || O || !dt(Pt)) return;
      Pt.preventDefault(), Pt.stopPropagation();
      const Kt = Be(Pt);
      Kt && (X.current?.setPointerCapture(Pt.pointerId), K.current = [Kt], L(K.current), Q.current = !0);
    },
    Qe = Pt => {
      if (!ke || !Q.current) return;
      Pt.preventDefault(), Pt.stopPropagation();
      const Kt = Be(Pt);
      Kt && (K.current = [...K.current, Kt], L(K.current));
    },
    lt = Pt => {
      if (!ke || !Q.current) return;
      Pt.preventDefault(), Pt.stopPropagation();
      const Kt = Be(Pt),
        gt = Kt ? [...K.current, Kt] : K.current;
      gt.length > 0 && M(st => {
        const tt = st.slice();
        return tt[l] = [...(tt[l] ?? []), gt], tt;
      }), K.current = [], L([]), Q.current = !1, X.current?.releasePointerCapture(Pt.pointerId);
    },
    xe = () => {
      if (K.current.length > 0) {
        K.current = [], L([]), Q.current = !1;
        return;
      }
      M(Pt => {
        const Kt = Pt.slice();
        return Kt[l] = (Kt[l] ?? []).slice(0, -1), Kt;
      });
    },
    rt = async () => {
      if (O) return !1;
      if (!ke || !Ne) return !0;
      const Pt = l,
        Kt = Ce;
      if (!Kt || !E) return !1;
      const gt = E.naturalWidth,
        st = E.naturalHeight;
      if (gt <= 0 || st <= 0) return !1;
      const tt = Re;
      if (tt.length === 0) return !0;
      try {
        F(!0);
        const St = await I0u({
          image: E,
          strokes: tt
        });
        return await c?.({
          index: Pt,
          image: Kt,
          bytes: St.bytes,
          width: St.width,
          height: St.height
        }), je(Pt), !0;
      } catch (St) {
        const kt = St instanceof Error ? St.message : String(St);
        return r.notificationService.error(`Failed to save annotated image: ${kt}`), !1;
      } finally {
        F(!1);
      }
    },
    Ue = async () => {
      (await rt()) && i();
    },
    mt = async Pt => {
      Pt === l || O || (await rt()) && (u(Pt), ce());
    },
    at = () => l > 0 ? l - 1 : e.length - 1,
    Je = () => l < e.length - 1 ? l + 1 : 0,
    ht = Pt => {
      const Kt = Di ? Pt.metaKey : Pt.ctrlKey;
      if (ke && Ne && Kt && !Pt.shiftKey && !Pt.altKey && Pt.key.toLowerCase() === "z") {
        xe(), Pt.preventDefault(), Pt.stopPropagation();
        return;
      }
      switch (Pt.key) {
        case "Escape":
          q || it(), Pt.preventDefault();
          break;
        case "ArrowLeft":
          ye && (mt(at()), Pt.preventDefault());
          break;
        case "ArrowRight":
          ye && (mt(Je()), Pt.preventDefault());
          break;
      }
    },
    Ot = Pt => Xra({
      services: r,
      source: Pt
    }).map(Kt => Kt.id !== "copyImage" ? Kt : {
      ...Kt,
      run: async () => {
        const gt = await Kt.run();
        return gt && le(), gt;
      }
    }),
    Tt = SSr(() => Ot(Ce), [Ce, H, r, le]),
    Wt = Pt => {
      switch (Pt) {
        case "copyImage":
          return H ? "check" : "copy";
        case "saveImageAs":
          return "arrow-bracket-to-down";
        default:
          return Pt;
      }
    },
    Ht = C3y(Ce);
  return eO(Ql, {
    "aria-label": Ht,
    backdropClassName: "multi-image-viewer-dialog-backdrop",
    className: "multi-image-viewer-dialog",
    initialFocus: Y,
    onOpenChange: Pt => {
      Pt || it();
    },
    open: n,
    returnFocus: !0,
    style: {
      zIndex: 2552,
      width: "calc(100vw - 10vh)",
      height: "90vh",
      maxWidth: "none",
      maxHeight: "none",
      padding: 0,
      gap: 12,
      color: "inherit",
      fontFamily: "inherit",
      fontSize: "inherit",
      fontWeight: "inherit",
      lineHeight: "normal",
      backgroundColor: "transparent",
      border: "none",
      borderRadius: 16,
      boxShadow: "var(--cursor-box-shadow-xl, 0 12px 24px rgba(0, 0, 0, 0.28))",
      outline: "none",
      overflow: "visible",
      transitionDuration: "100ms"
    },
    transitionDuration: 100,
    children: OWe("div", {
      className: "multi-image-viewer-viewer",
      onClick: Pt => {
        Pt.stopPropagation(), Pt.target === Pt.currentTarget && it();
      },
      onContextMenu: Pt => {
        if (!(Pt.target instanceof Element)) return;
        const Kt = Pt.target.closest("img"),
          gt = (() => {
            if (Kt) {
              const tt = Kt.currentSrc || Kt.src;
              return e.find(St => St.src === tt);
            }
            return Pt.target.closest(".multi-image-viewer-image-container") ? Ce : void 0;
          })();
        if (!gt) return;
        const st = Zra(Ot(gt), o === void 0 ? void 0 : {
          id: "addToChat",
          label: Cen(),
          onSelect: () => o(gt)
        });
        st.length !== 0 && (Pt.preventDefault(), Pt.stopPropagation(), j({
          point: {
            x: Pt.clientX,
            y: Pt.clientY
          },
          ariaLabel: "Image actions",
          sections: st
        }));
      },
      onKeyDown: ht,
      ref: Y,
      tabIndex: 0,
      children: [OWe("div", {
        className: "multi-image-viewer-top-bar",
        children: [OWe("div", {
          className: "multi-image-viewer-top-bar-left",
          children: [eO("span", {
            className: "multi-image-viewer-title",
            children: Ht
          }), ye ? OWe("span", {
            className: "multi-image-viewer-index",
            children: [l + 1, "/", e.length]
          }) : null]
        }), eO("div", {
          className: "multi-image-viewer-top-bar-right",
          children: ke && Ne ? OWe(DYp, {
            children: [eO(ESr, {
              disabled: O,
              onClick: xe,
              variant: "text",
              children: "Undo"
            }), eO(ESr, {
              disabled: O,
              onClick: () => je(),
              variant: "text",
              children: "Cancel"
            }), eO(ESr, {
              disabled: O,
              isLoading: O,
              onClick: () => void Ue(),
              variant: "primary",
              children: "Save"
            })]
          }) : OWe(DYp, {
            children: [eO(Een, {
              disabled: O || de <= RYp,
              icon: "magnifying-glass-minus",
              onClick: () => {
                me({
                  factor: 1 / TSr
                });
              },
              tooltip: "Zoom out",
              variant: "ghost"
            }), eO(Een, {
              disabled: O || de >= MYp,
              icon: "magnifying-glass-plus",
              onClick: () => {
                me({
                  factor: TSr
                });
              },
              tooltip: "Zoom in",
              variant: "ghost"
            }), h !== 1 || pe ? OWe(ESr, {
              "aria-label": "Reset zoom",
              className: "multi-image-viewer-reset-zoom",
              disabled: O,
              onClick: oe,
              tabFocusable: !0,
              title: "Reset zoom",
              variant: "text",
              children: [Math.round(de * 100), "%"]
            }) : null, Tt.map(Pt => {
              const Kt = Pt.id === "copyImage" && H ? "Copied!" : Pt.label;
              return eO(Een, {
                disabled: O,
                icon: Wt(Pt.id),
                onClick: () => void Pt.run(),
                tooltip: Kt,
                variant: "ghost"
              }, Pt.id);
            }), qe ? eO("div", {
              className: "multi-image-viewer-share",
              onClick: Pt => Pt.stopPropagation(),
              onMouseDown: Pt => Pt.stopPropagation(),
              children: eO(bYp, {
                ...qe,
                onOpenChange: z,
                open: q,
                triggerVariant: "icon"
              })
            }) : null, eO(Een, {
              icon: "close",
              onClick: it,
              tooltip: "Close",
              variant: "ghost"
            })]
          })
        })]
      }), eO("div", {
        className: "multi-image-viewer-main-area",
        ref: Z,
        children: eO("div", {
          className: "multi-image-viewer-main-content",
          onClick: Pt => Pt.stopPropagation(),
          children: OWe("div", {
            className: ["multi-image-viewer-image-container", ke ? "multi-image-viewer-image-container--drawing" : "", v ? "multi-image-viewer-image-container--panning" : ""].filter(Boolean).join(" "),
            onClick: Xe,
            onMouseDown: Ge,
            style: fe,
            children: [eO("img", {
              alt: Ce.alt || "Gallery image",
              className: "multi-image-viewer-main-image fade-in-fast",
              "data-pixelated": de >= y3y ? !0 : void 0,
              draggable: !1,
              ref: x,
              src: Ce.src
            }), ke ? eO("canvas", {
              className: "multi-image-viewer-annotation-canvas",
              onPointerCancel: lt,
              onPointerDown: et,
              onPointerMove: Qe,
              onPointerUp: lt,
              ref: X
            }) : null]
          })
        })
      }), ye ? OWe("div", {
        className: "multi-image-viewer-thumbnails-row",
        children: [eO(Een, {
          className: "image-modal-icon-button--nav multi-image-viewer-nav-icon",
          disabled: O,
          icon: "chevron-left",
          onClick: Pt => {
            Pt.stopPropagation(), mt(at());
          },
          rounded: !0,
          tooltip: "Previous image",
          variant: "secondary"
        }), eO("div", {
          className: "multi-image-viewer-thumbnails",
          children: e.map((Pt, Kt) => eO("button", {
            "aria-label": `View image ${Kt + 1}`,
            className: ["multi-image-viewer-thumbnail", Kt === l ? "multi-image-viewer-thumbnail-active" : "", O ? "multi-image-viewer-thumbnail-disabled" : ""].filter(Boolean).join(" "),
            disabled: O,
            onClick: gt => {
              gt.stopPropagation(), mt(Kt);
            },
            type: "button",
            children: eO("img", {
              alt: Pt.alt || `Thumbnail ${Kt + 1}`,
              src: Pt.src
            })
          }, `${Pt.src}:${Pt.path ?? ""}:${Pt.alt}`))
        }), eO(Een, {
          className: "image-modal-icon-button--nav multi-image-viewer-nav-icon",
          disabled: O,
          icon: "chevron-right",
          onClick: Pt => {
            Pt.stopPropagation(), mt(Je());
          },
          rounded: !0,
          tooltip: "Next image",
          variant: "secondary"
        })]
      }) : null, eO(Pjn, {
        onOpenChange: Pt => {
          Pt || j(null);
        },
        open: G
      })]
    })
  });
}