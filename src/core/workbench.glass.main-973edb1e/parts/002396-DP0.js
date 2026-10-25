async function DP0(t, e) {
  const {
      AnythingQuickAccessProvider: n
    } = await Promise.resolve().then(() => (qcs(), GCf)),
    i = t.createInstance(n);
  try {
    return await i.getFilePicks(e, new od(), Qs.None, {
      skipTypingDelay: !0
    });
  } finally {
    i.dispose();
  }
}
var CMg,
  bOl,
  yOl,
  qNi,
  TMg,
  Aks,
  SOl,
  zNi = L({
    "workspaceFilePathResolution.js"() {
      "use strict";

      E(), fo(), vJ(), qt(), Ve(), hu(), Rr(), fs(), kt(), Gu(), wr(), CMg = 200, bOl = 6e4, yOl = new WeakMap(), qNi = new WeakMap(), TMg = 5e3, Aks = new WeakMap(), SOl = new WeakMap();
    }
  });
function NP0() {
  return D(La ? 5308 : vr ? 5309 : 5310, null);
}
function E3n() {
  return D(5311, null);
}
function LP0() {
  return D(5312, null);
}
function EMg(t) {
  return t.scheme === Mt.file && t.authority.length === 0;
}
function IMg(t) {
  const e = t.scheme;
  return EMg(t) || e === Mt.vscodeRemote;
}
function Rks(t) {
  return IMg(t) || xMg(t);
}
function xMg(t) {
  const e = t.scheme;
  return EMg(t) || e === Mt.vscodeUserData;
}
async function AMg(t, e) {
  const n = t.trim();
  if (!n) return;
  const i = e.get(kr);
  try {
    const c = st.parse(n, !0);
    if (c.scheme === Mt.file && c.authority.length > 0) return;
    if (c.scheme !== Mt.untitled && /^[a-zA-Z][a-zA-Z0-9+.-]*:/u.test(n) && Rks(c)) return c.with({
      fragment: ""
    });
  } catch {}
  const r = T3n(e),
    s = await RMg(n, r);
  if (s) return s;
  const o = fCe(n)?.path ?? n,
    a = i.resolveRelativePath(o),
    l = await vOl(o, r);
  if (l && Rks(l)) return l;
  if (a && Rks(a)) return a;
}
function OP0(t) {
  const e = Rxa(t),
    n = e?.path.trim();
  if (e === void 0 || !n) return;
  const i = t.kind !== "revealCodeSelection" ? void 0 : t.startLine === t.endLine ? `${t.startLine}` : `${t.startLine}-${t.endLine}`;
  return (e.scheme === "" || e.scheme === Mt.file) && !e.authority && !/^\/[A-Za-z]:\//u.test(n) ? i === void 0 ? n : `${n}:${i}` : st.from({
    scheme: e.scheme || Mt.file,
    authority: e.authority,
    path: e.path,
    fragment: i === void 0 ? void 0 : `L${i}`
  }).toString();
}
async function RMg(t, e) {
  const n = fCe(t)?.path ?? t,
    i = e.workspaceContextService.resolveRelativePath(n);
  return i && Rks(i) && (await dAt(e.fileService, i)) !== void 0 ? i : void 0;
}
async function FP0(t, e, n) {
  const i = t.trim();
  if (!i || !n) return;
  const r = await RMg(i, n.invokeFunction(T3n));
  if (r) return r;
  const o = (await e.executeCommand(Jfl, {
    path: i
  }))?.trim() || i;
  return n.invokeFunction(a => AMg(o, a));
}
var PMg,
  I3n = L({
    "chatFileReferenceContextMenu.js"() {
      "use strict";

      E(), Yi(), Ri(), Sn(), Lt(), wr(), Rt(), zo(), AJ(), zNi(), PMg = "revealFileInOS";
    }
  });
function BP0(t) {
  const e = t.websiteUrl.replace(/\/+$/, ""),
    n = new URLSearchParams({
      path: t.absolutePath
    }).toString();
  return `${e}/agents/${encodeURIComponent(t.bcId)}/artifacts?${n}`;
}
function UP0(t) {
  return `${t.websiteUrl.replace(/\/+$/, "")}/artifacts/v/${encodeURIComponent(t.artifactId)}`;
}
var jP0 = L({
    "artifactShareUrls.js"() {
      "use strict";

      E();
    }
  }),
  $P0 = L({
    "artifactShareDropdown.css"() {}
  });
import { useCallback as hAt, useEffect as kOl, useMemo as MMg, useRef as wOl, useState as Pks } from "./react-runtime/react/esm-index-production.js";
import { jsx as WV, jsxs as VNi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function DMg(t) {
  return t.revokedAtMs === void 0;
}
function NMg({
  bcId: t,
  absolutePath: e,
  aiService: n,
  clipboardService: i,
  notificationService: r,
  cursorCredsService: s,
  cursorAuthenticationService: o,
  adminSettingsService: a,
  triggerVariant: l = "pill",
  open: c,
  onOpenChange: u
}) {
  const d = o.getTeamId(),
    h = d !== void 0 ? "Team only" : "Only me",
    p = d !== void 0 ? "Members of your team" : "Only you can access",
    f = d !== void 0 && a.getCached().backgroundAgentSettings?.publicArtifactSharing === UHa.DISABLED,
    g = s.getWebsiteUrl(),
    _ = MMg(() => BP0({
      websiteUrl: g,
      bcId: t,
      absolutePath: e
    }), [g, t, e]),
    b = c !== void 0,
    [y, S] = Pks(!1),
    k = b ? c : y,
    [w, T] = Pks(!1),
    [I, A] = Pks("idle"),
    [P, M] = Pks([]),
    N = wOl(null),
    O = wOl(void 0),
    U = wOl(void 0),
    j = MMg(() => P.find(se => se.sourceAbsolutePath === e && DMg(se)) ?? null, [P, e]),
    $ = j ? "everyone" : "restricted",
    H = I !== "idle",
    W = hAt(() => {
      N.current !== null && (clearTimeout(N.current), N.current = null), T(!1);
    }, []),
    z = hAt(async () => {
      O.current?.abort();
      const se = new AbortController();
      O.current = se, A("loading");
      try {
        const le = await (await n.backgroundComposerClient()).listSharedBackgroundComposerArtifacts({
          bcId: t
        }, {
          signal: se.signal,
          headers: {
            ...Vat(!0)
          }
        });
        if (se.signal.aborted) return;
        M(le.artifacts.map(ce => ({
          artifactId: ce.artifactId,
          sourceAbsolutePath: ce.sourceAbsolutePath,
          revokedAtMs: ce.revokedAtMs
        })));
      } catch {
        if (se.signal.aborted) return;
        r.error("Failed to load artifact sharing status");
      } finally {
        O.current === se && (O.current = void 0, A("idle"));
      }
    }, [n, t, r]),
    K = hAt(se => {
      b || S(se), u?.(se), se && !f && z();
    }, [b, u, f, z]);
  kOl(() => {
    k || (W(), O.current?.abort());
  }, [W, k]), kOl(() => {
    f && k && K(!1);
  }, [f, k, K]), kOl(() => () => {
    N.current !== null && clearTimeout(N.current), O.current?.abort(), U.current?.abort();
  }, []);
  const G = hAt(async () => {
      O.current?.abort(), O.current = void 0, U.current?.abort();
      const se = new AbortController();
      U.current = se, A("sharing");
      try {
        const le = await (await n.backgroundComposerClient()).shareBackgroundComposerArtifact({
          bcId: t,
          absolutePath: e
        }, {
          signal: se.signal
        });
        if (se.signal.aborted) return;
        const ce = le.artifact;
        if (ce === void 0) throw new Error("Artifact share response was missing the artifact");
        M(ae => [...ae.filter(ue => ue.sourceAbsolutePath !== e || !DMg(ue)), {
          artifactId: ce.artifactId,
          sourceAbsolutePath: ce.sourceAbsolutePath,
          revokedAtMs: ce.revokedAtMs
        }]);
      } catch {
        if (se.signal.aborted) return;
        r.error("Failed to share artifact");
      } finally {
        U.current === se && (U.current = void 0, A("idle"));
      }
    }, [e, n, t, r]),
    Y = hAt(async se => {
      O.current?.abort(), O.current = void 0, U.current?.abort();
      const oe = new AbortController();
      U.current = oe, A("unsharing");
      try {
        const ce = await (await n.backgroundComposerClient()).unshareBackgroundComposerArtifact({
          artifactId: se
        }, {
          signal: oe.signal
        });
        if (oe.signal.aborted) return;
        const ae = ce.artifact;
        M(de => ae === void 0 ? de.filter(ue => ue.artifactId !== se) : de.map(ue => ue.artifactId === se ? {
          artifactId: ae.artifactId,
          sourceAbsolutePath: ae.sourceAbsolutePath,
          revokedAtMs: ae.revokedAtMs
        } : ue));
      } catch {
        if (oe.signal.aborted) return;
        r.error("Failed to unshare artifact");
      } finally {
        U.current === oe && (U.current = void 0, A("idle"));
      }
    }, [n, r]),
    Q = hAt(async () => {
      try {
        const se = j !== null ? UP0({
          websiteUrl: g,
          artifactId: j.artifactId
        }) : _;
        await i.writeText(se), T(!0), N.current !== null && clearTimeout(N.current), N.current = setTimeout(() => {
          T(!1), K(!1);
        }, 2e3);
      } catch {
        K(!1);
      }
    }, [i, j, K, _, g]),
    X = hAt(async () => {
      try {
        await i.writeText(_), T(!0), N.current !== null && clearTimeout(N.current), N.current = setTimeout(() => {
          T(!1);
        }, 2e3);
      } catch {
        r.error("Failed to copy link");
      }
    }, [i, r, _]),
    ee = hAt(se => {
      if (se !== "loading") {
        if (T(!1), se === "everyone") {
          j === null && G();
          return;
        }
        j !== null && Y(j.artifactId);
      }
    }, [j, G, Y]),
    re = l === "icon" ? WV(co, {
      "aria-label": w ? "Link copied" : "Share",
      icon: w ? "check" : "link",
      iconSize: "base",
      size: "md",
      title: w ? "Copied!" : "Share",
      variant: "ghost"
    }) : VNi("button", {
      "aria-label": w ? "Link copied" : "Share",
      className: "artifact-share-media-pill",
      type: "button",
      children: [WV($t, {
        "aria-hidden": !0,
        name: w ? "check" : "link",
        size: "sm"
      }), WV("span", {
        children: w ? "Copied!" : "Share"
      }), w ? null : WV($t, {
        "aria-hidden": !0,
        name: "chevron-down",
        size: "sm"
      })]
    });
  return f ? l === "icon" ? WV(co, {
    "aria-label": w ? "Link copied" : "Share",
    icon: w ? "check" : "link",
    iconSize: "base",
    onClick: () => void X(),
    size: "md",
    title: w ? "Copied!" : "Share",
    variant: "ghost"
  }) : VNi("button", {
    "aria-label": w ? "Link copied" : "Share",
    className: "artifact-share-media-pill",
    onClick: () => void X(),
    type: "button",
    children: [WV($t, {
      "aria-hidden": !0,
      name: w ? "check" : "link",
      size: "sm"
    }), WV("span", {
      children: w ? "Copied!" : "Share"
    })]
  }) : VNi(mn, {
    onOpenChange: K,
    open: k,
    children: [WV(mn.Trigger, {
      children: re
    }), VNi(mn.Content, {
      "aria-label": "Artifact sharing",
      placement: "bottom-end",
      children: [WV(mn.Section, {
        children: VNi(mn.RadioGroup, {
          "aria-label": "Visibility",
          onValueChange: ee,
          value: I === "loading" ? "loading" : $,
          children: [WV(mn.RadioItem, {
            closeOnSelect: !1,
            description: p,
            disabled: H,
            leading: I === "unsharing" ? WV($t, {
              modifier: "spin",
              name: "loading",
              size: "sm"
            }) : WV($t, {
              name: "lock",
              size: "sm"
            }),
            value: "restricted",
            children: h
          }), WV(mn.RadioItem, {
            closeOnSelect: !1,
            description: "No sign-in required",
            disabled: H,
            leading: I === "sharing" ? WV($t, {
              modifier: "spin",
              name: "loading",
              size: "sm"
            }) : WV($t, {
              name: "globe",
              size: "sm"
            }),
            value: "everyone",
            children: "Anyone with the link"
          })]
        })
      }), WV(mn.Section, {
        children: WV(mn.Item, {
          closeOnSelect: !1,
          disabled: H,
          leading: H ? WV($t, {
            modifier: "spin",
            name: "loading",
            size: "sm"
          }) : w ? WV($t, {
            name: "check",
            size: "sm"
          }) : WV($t, {
            name: "copy",
            size: "sm"
          }),
          onSelect: () => {
            Q();
          },
          children: H ? "Generating link\u2026" : w ? "Copied!" : "Copy link"
        })
      })]
    })]
  });
}
var LMg = L({
  "artifactShareDropdown.react.js"() {
    "use strict";

    E(), Rt(), Mu(), fT(), jP0(), $P0();
  }
});
import { useCallback as OMg, useState as HP0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as x3n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Mks(t) {
  t.stopPropagation();
}
function WP0(t) {
  t.preventDefault(), t.stopPropagation();
}
function KNi({
  open: t,
  onOpenChange: e
}) {
  return x3n("span", {
    onAuxClick: Mks,
    onClick: Mks,
    onContextMenu: WP0,
    onMouseDown: Mks,
    onPointerDown: Mks,
    style: {
      display: "contents"
    },
    children: x3n(vl, {
      onOpenChange: e,
      open: t?.point ?? null,
      children: t !== null ? x3n(vl.Content, {
        "aria-label": t.ariaLabel,
        maxHeight: UMg,
        maxWidth: BMg,
        minWidth: FMg,
        width: "max-content",
        children: t.sections.map(n => x3n(vl.Section, {
          children: n.items.map(i => {
            const r = i.onSelect;
            return x3n(vl.Item, {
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
function Dks() {
  const [t, e] = HP0(null),
    n = OMg(() => {
      e(null);
    }, []),
    i = OMg(r => {
      r || n();
    }, [n]);
  return {
    menu: x3n(KNi, {
      onOpenChange: i,
      open: t
    }),
    openMenu: e,
    closeMenu: n
  };
}
var FMg,
  BMg,
  UMg,
  pAt = L({
    "composerUiContextMenu.react.js"() {
      "use strict";

      E(), Rt(), FMg = 180, BMg = 280, UMg = 320;
    }
  });
async function jMg(t) {
  const e = al(),
    n = new e.Image();
  if (n.crossOrigin = "anonymous", await new Promise((r, s) => {
    n.onload = () => r(), n.onerror = () => s(new Error("Failed to load image source")), n.src = t;
  }), n.naturalWidth === 0 || n.naturalHeight === 0) throw new Error("Image source has no intrinsic size");
  const i = e.document.createElement("canvas");
  try {
    i.width = n.naturalWidth, i.height = n.naturalHeight;
    const r = i.getContext("2d");
    if (!r) throw new Error("Failed to get image canvas context");
    r.drawImage(n, 0, 0);
    const s = await new Promise((o, a) => {
      i.toBlob(l => {
        if (!l) {
          a(new Error("Failed to convert image to PNG blob"));
          return;
        }
        o(l);
      }, "image/png");
    });
    return new Uint8Array(await s.arrayBuffer());
  } finally {
    i.remove();
  }
}
var $Mg = L({
  "imageSourceToPngBytes.js"() {
    "use strict";

    E(), qn();
  }
});
function HMg(t) {
  switch (t?.split(";", 1)[0]?.trim().toLowerCase()) {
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
function WMg(t) {
  const e = t.match(/^data:(image\/[^;,]+)[;,]/i)?.[1],
    n = HMg(e);
  if (n) return n;
  try {
    switch (new URL(t).pathname.split(".").pop()?.toLowerCase()) {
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
function RQt(t, e, n = 0) {
  for (let i = 0; i < e.length; i++) if (t[n + i] !== e.charCodeAt(i)) return !1;
  return !0;
}
function GP0(t) {
  if (RQt(t, `\x89PNG\r

`)) return "image/png";
  if (RQt(t, "\xFF\xD8\xFF")) return "image/jpeg";
  if (RQt(t, "GIF87a") || RQt(t, "GIF89a")) return "image/gif";
  if (RQt(t, "RIFF") && RQt(t, "WEBP", 8)) return "image/webp";
  if (RQt(t, "BM")) return "image/bmp";
  const e = new TextDecoder().decode(t.subarray(0, 1024)).trimStart();
  if (e.startsWith("<svg") || e.startsWith("<?xml") && e.includes("<svg")) return "image/svg+xml";
}
function GMg(t, e, n) {
  return HMg(e) ?? GP0(t) ?? WMg(n);
}
async function qP0(t, e) {
  if (!t.resource) return;
  const n = WMg(t.resource.toString());
  if (n) try {
    return {
      bytes: (await e.readFile(t.resource)).value.buffer,
      mediaType: n
    };
  } catch {
    return;
  }
}
async function zP0(t, e) {
  const n = /^https?:\/\//i.test(t);
  if (!(!e || !n)) try {
    const i = await e.fetchRemoteImage(t);
    if (!i) return;
    const r = i.buffer,
      s = GMg(r, void 0, t);
    return s ? {
      bytes: r,
      mediaType: s
    } : void 0;
  } catch {
    return;
  }
}
async function VP0(t) {
  try {
    const e = await fetch(t);
    if (!e.ok) return;
    const n = await e.blob(),
      i = new Uint8Array(await n.arrayBuffer()),
      r = GMg(i, n.type, t);
    return r ? {
      bytes: i,
      mediaType: r
    } : void 0;
  } catch {
    return;
  }
}
async function COl(t, e) {
  const n = await qP0(t, e.fileService);
  if (n) return n;
  const i = await zP0(t.src, e.remoteImageReader);
  if (i) return i;
  const r = await VP0(t.src);
  return r || {
    bytes: await jMg(t.src),
    mediaType: "image/png"
  };
}
var qMg = L({
  "imageBytes.js"() {
    "use strict";

    E(), $Mg();
  }
});
function YNi(t) {
  return t && t.replace(/\.(bmp|gif|jpe?g|png|svg|webp)$/i, "").replace(/[^a-z0-9._-]+/gi, "_").replace(/^_+|_+$/g, "").substring(0, 50) || void 0;
}
function zMg(t) {
  if (t.resource) {
    const i = YNi(Ta(t.resource));
    if (i) return i;
  }
  if (t.path) {
    const i = Ta(st.file(t.path)),
      r = YNi(i);
    if (r) return r;
  }
  const e = YNi(t.alt);
  if (e) return e;
  const n = YNi((() => {
    try {
      const r = new URL(t.src).pathname.split("/").pop();
      return r && r !== "" ? r : void 0;
    } catch {
      return;
    }
  })());
  return n || "image";
}
async function KP0(t, e) {
  try {
    const n = await COl(t, e);
    return VMg({
      bytes: n.bytes,
      mediaType: n.mediaType,
      suggestedBaseName: zMg(t)
    }, e);
  } catch {
    return e.notificationService.error("Failed to save image"), !1;
  }
}
async function VMg(t, e) {
  try {
    const n = EOl[t.mediaType],
      i = e.storageService.get(TOl, -1),
      r = i ? st.file(i) : await e.fileDialogService.preferredHome(),
      s = js(r, `${YNi(t.suggestedBaseName) ?? "image"}.${n}`),
      o = await e.fileDialogService.showSaveDialog({
        defaultUri: s,
        filters: [{
          name: KMg[t.mediaType],
          extensions: [n]
        }],
        saveLabel: "Save",
        title: "Save Image As..."
      });
    return o ? (await e.fileService.writeFile(o, Ar.wrap(t.bytes)), o.scheme === Mt.file && e.storageService.store(TOl, Dc(o).fsPath, -1, 1), !0) : !1;
  } catch {
    return e.notificationService.error("Failed to save image"), !1;
  }
}
function YP0(t) {
  return t.buffer instanceof ArrayBuffer ? new Uint8Array(t.buffer, t.byteOffset, t.byteLength) : new Uint8Array(t);
}
async function XP0(t, e) {
  try {
    const n = await COl(t, e);
    if (n.mediaType === "image/png") return await e.clipboardService.writeImage(n.bytes), !0;
    const i = URL.createObjectURL(new Blob([YP0(n.bytes)], {
      type: n.mediaType
    }));
    try {
      const r = await jMg(i);
      await e.clipboardService.writeImage(r);
    } finally {
      URL.revokeObjectURL(i);
    }
    return !0;
  } catch {
    return e.notificationService.error("Failed to copy image"), !1;
  }
}
function QP0(t, e) {
  return `${zMg(t)}.${EOl[e]}`;
}
function PQt(t) {
  return [{
    id: "copyImage",
    label: "Copy Image",
    run: () => XP0(t.source, t.services)
  }, {
    id: "saveImageAs",
    label: "Download",
    run: () => KP0(t.source, t.services)
  }];
}
function Nks(t, e) {
  return [{
    id: "addToChat",
    items: e === void 0 ? [] : [e]
  }, {
    id: "image",
    items: t.map(i => ({
      id: i.id,
      label: i.label,
      onSelect: () => {
        i.run();
      }
    }))
  }].filter(i => i.items.length > 0);
}
var TOl,
  EOl,
  KMg,
  Wct = L({
    "imageViewerActions.js"() {
      "use strict";

      E(), za(), Yi(), Rr(), Sn(), qMg(), $Mg(), TOl = "workbench.imageViewer.downloadPath", EOl = {
        "image/bmp": "bmp",
        "image/gif": "gif",
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/svg+xml": "svg",
        "image/webp": "webp"
      }, KMg = {
        "image/bmp": "BMP Image",
        "image/gif": "GIF Image",
        "image/jpeg": "JPEG Image",
        "image/png": "PNG Image",
        "image/svg+xml": "SVG Image",
        "image/webp": "WebP Image"
      };
    }
  });
function YMg(t, e) {
  return t === "fit" ? `Fit${e !== void 0 ? ` (${Math.round(e * 100)}%)` : ""}` : `${Math.round(t * 100)}%`;
}
function ZP0(t, e) {
  if (t <= 0 || e <= 0) return;
  if (t > Oks || e > Oks) return {
    width: t,
    height: e
  };
  const n = Oks / Math.max(t, e);
  return {
    width: t * n,
    height: e * n
  };
}
function JP0(t) {
  const e = ZP0(t.naturalWidth, t.naturalHeight);
  if (!e) return;
  if (!(e.width > t.naturalWidth || e.height > t.naturalHeight)) {
    t.dataset.minimumPreviewBox === "1" && (t.style.removeProperty("width"), t.style.removeProperty("height"), t.style.removeProperty("image-rendering"), delete t.dataset.minimumPreviewBox);
    return;
  }
  let i = e.width,
    r = e.height;
  const s = t.parentElement;
  if (s && s.clientWidth > 0 && s.clientHeight > 0) {
    const l = Math.min(s.clientWidth / i, s.clientHeight / r, 1);
    i *= l, r *= l;
  }
  const o = `${Math.max(1, Math.round(i))}px`,
    a = `${Math.max(1, Math.round(r))}px`;
  t.style.width !== o && (t.style.width = o), t.style.height !== a && (t.style.height = a), t.style.imageRendering !== "pixelated" && (t.style.imageRendering = "pixelated"), t.dataset.minimumPreviewBox = "1";
}
function XMg(t) {
  if (!t || t.naturalWidth <= 0) return;
  JP0(t);
  const e = t.offsetWidth;
  if (e <= 0) return;
  const n = e / t.naturalWidth;
  return Math.min(n, 1);
}
function eM0(t, e, n) {
  if (t === "fit") {
    const r = n();
    return r === void 0 || r <= 0 ? Math.max(mAt, Math.min(fAt, e)) : Math.max(mAt, Math.min(fAt, r * e));
  }
  const i = Math.max(mAt, Math.min(fAt, t * e));
  return Math.abs(i - t) < .001 ? t : i;
}
var mAt,
  fAt,
  IOl,
  eBe,
  Lks,
  XNi,
  Oks,
  xOl,
  QMg = L({
    "imagePreviewZoom.js"() {
      "use strict";

      E(), mAt = .1, fAt = 10, IOl = 1.1, eBe = 1.2, Lks = 3, XNi = 40, Oks = 200, xOl = ["fit", .1, .25, .33, .5, .67, .75, 1, 1.5, 2, 4];
    }
  });
import { jsx as AOl } from "./react-runtime/react/esm-jsx-runtime-production.js";
function A3n({
  tooltip: t,
  size: e = "md",
  "aria-label": n,
  ...i
}) {
  return AOl(Cs, {
    content: AOl(to, {
      title: t
    }),
    placement: "bottom",
    children: AOl(co, {
      ...i,
      "aria-label": n ?? t,
      iconSize: e === "md" ? "base" : void 0,
      size: e
    })
  });
}
var tM0 = L({
    "imageViewerToolbarIconButton.react.js"() {
      "use strict";

      E(), Rt();
    }
  }),
  nM0 = L({
    "MultiImageViewer.css"() {}
  });
import { useCallback as QNi, useEffect as MQt, useMemo as Fks, useRef as DQt, useState as ZMe } from "./react-runtime/react/esm-index-production.js";
import { jsx as i9, jsxs as Gct, Fragment as ZMg } from "./react-runtime/react/esm-jsx-runtime-production.js";
function iM0(t) {
  if (t?.alt) return t.alt;
  if (t?.path) {
    const e = t.path.split("/");
    return e[e.length - 1] || "Image";
  }
  return "Image";
}
function Bks({
  children: t,
  className: e,
  disabled: n = !1,
  isLoading: i = !1,
  onClick: r,
  tabFocusable: s = !1,
  variant: o,
  ...a
}) {
  const l = !n && !i;
  return i9("div", {
    ...a,
    className: ["flex flex-nowrap items-center justify-center gap-[4px] px-[6px] rounded cursor-pointer whitespace-nowrap shrink-0", o === "text" ? "anysphere-text-button" : "anysphere-button", s ? "tab-focusable" : "", e].filter(Boolean).join(" "),
    "data-click-ready": l ? "true" : "false",
    "data-disabled": n,
    "data-loading": i,
    onClick: () => {
      l && r();
    },
    onKeyDown: c => {
      s && l && !c.shiftKey && (c.key === "Enter" || c.key === " ") && (c.preventDefault(), r());
    },
    style: {
      fontSize: "12px",
      lineHeight: "16px",
      boxSizing: "border-box",
      minHeight: "24px",
      opacity: n ? .5 : void 0
    },
    tabIndex: s ? 0 : void 0,
    children: i9("span", {
      className: "inline-flex items-baseline gap-[2px] min-w-0 overflow-hidden",
      children: i9("span", {
        className: "truncate",
        children: t
      })
    })
  });
}