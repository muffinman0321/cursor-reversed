function jMv({
  copiedImageId: e,
  fullscreenActionAttrs: t,
  fullscreenActionLabelAttrs: n,
  fullscreenActionsAttrs: i,
  fullscreenContentAttrs: r,
  fullscreenImageAttrs: s,
  fullscreenStageAttrs: o,
  getFullscreenActions: a,
  images: c,
  onFullscreenContextMenu: l,
  onSaveDrawing: u,
  renderFullscreenAction: h
}) {
  const {
      activeIndex: p,
      close: g,
      open: f
    } = oKl(),
    [v, b] = kMn([]),
    [y, w] = kMn(!1),
    E = QUs(null),
    x = QUs(v),
    A = QUs(!1);
  x.current = v;
  const M = u !== void 0,
    D = p !== null ? c[p] : c[0],
    L = f && D ? D.id : null,
    [O, F] = kMn(L);
  O !== L && (F(L), b(O0u));
  const H = O === L ? v : [],
    B = H.length > 0,
    G = D ? a?.(D) ?? [] : [],
    j = T4i(() => {
      b(O0u);
    }, []),
    q = T4i(() => {
      b(X => X.length === 0 ? X : X.slice(0, -1));
    }, []),
    z = T4i(X => {
      !M || A.current || !(uX() ? X.metaKey : X.ctrlKey) || X.shiftKey || X.altKey || X.key.toLowerCase() !== "z" || (q(), X.preventDefault(), X.stopPropagation());
    }, [M, q]),
    Y = T4i(async () => {
      if (!D || !u || A.current) return;
      const X = x.current;
      if (X.length === 0) return;
      const K = E.current;
      if (K) try {
        A.current = !0, w(!0);
        const Q = await I0u({
          image: K,
          strokes: X
        });
        await u({
          image: D,
          bytes: Q.bytes,
          width: Q.width,
          height: Q.height
        }), j(), g();
      } catch {
        return;
      } finally {
        A.current = !1, w(!1);
      }
    }, [D, g, j, u]),
    Z = X => {
      !l || !D || (X.preventDefault(), X.stopPropagation(), l(X, D, G));
    };
  return Y5(AX.Popup, {
    "aria-label": "Image preview",
    closeOnBackdropClick: !B,
    closeOnEscape: !B,
    onKeyDown: z,
    children: D ? H$t("div", {
      className: r.className,
      style: r.style,
      children: [Y5(VMv, {
        activeImageId: D.id,
        copied: e === D.id,
        drawingEnabled: M,
        fullscreenActionAttrs: t,
        fullscreenActionLabelAttrs: n,
        fullscreenActions: G,
        fullscreenActionsAttrs: i,
        hasCurrentAnnotationDraft: B,
        isSavingAnnotation: y,
        onCancelAnnotation: j,
        onSaveAnnotation: () => {
          Y();
        },
        onUndoAnnotation: q,
        renderFullscreenAction: h
      }), M ? Y5("div", {
        className: o.className,
        style: o.style,
        children: Y5(NMv, {
          disabled: y,
          image: D,
          imageRef: E,
          onContextMenu: Z,
          onStrokesChange: b,
          strokes: H
        }, D.id)
      }) : Y5("img", {
        src: D.url,
        alt: D.alt ?? "Attached image",
        className: s.className,
        style: s.style,
        onContextMenu: Z
      })]
    }) : null
  });
}
function VMv(e) {
  const t = ZUs(16),
    {
      activeImageId: n,
      copied: i,
      drawingEnabled: r,
      fullscreenActionAttrs: s,
      fullscreenActionLabelAttrs: o,
      fullscreenActions: a,
      fullscreenActionsAttrs: c,
      hasCurrentAnnotationDraft: l,
      isSavingAnnotation: u,
      onCancelAnnotation: h,
      onSaveAnnotation: p,
      onUndoAnnotation: g,
      renderFullscreenAction: f
    } = e,
    v = r && l;
  if (!v && a.length === 0) return null;
  let b;
  t[0] !== n || t[1] !== i || t[2] !== s || t[3] !== o || t[4] !== a || t[5] !== u || t[6] !== h || t[7] !== p || t[8] !== g || t[9] !== f || t[10] !== v ? (b = v ? H$t(FMv, {
    children: [Y5("button", {
      type: "button",
      className: s.className,
      style: s.style,
      "aria-label": "Undo",
      disabled: u,
      onClick: g,
      children: Y5("span", {
        className: o.className,
        style: o.style,
        children: "Undo"
      })
    }), Y5("button", {
      type: "button",
      className: s.className,
      style: s.style,
      "aria-label": "Cancel",
      disabled: u,
      onClick: h,
      children: Y5("span", {
        className: o.className,
        style: o.style,
        children: "Cancel"
      })
    }), Y5(Sr, {
      "aria-label": "Save",
      disabled: u,
      onClick: p,
      rounded: !0,
      size: "lg",
      variant: "primary",
      children: "Save"
    })]
  }) : a.map(w => f(w, n, i)), t[0] = n, t[1] = i, t[2] = s, t[3] = o, t[4] = a, t[5] = u, t[6] = h, t[7] = p, t[8] = g, t[9] = f, t[10] = v, t[11] = b) : b = t[11];
  let y;
  return t[12] !== c.className || t[13] !== c.style || t[14] !== b ? (y = Y5("div", {
    className: c.className,
    style: c.style,
    children: b
  }), t[12] = c.className, t[13] = c.style, t[14] = b, t[15] = y) : y = t[15], y;
}
function qMv(e, t) {
  switch (e) {
    case "copyImage":
      return t ? "check" : "copy";
    case "saveImageAs":
      return "arrow-down";
  }
}
function zMv(e) {
  const t = ZUs(51),
    {
      image: n,
      itemIndex: i,
      thumbnailHeight: r,
      aspectRatio: s,
      styles: o,
      onAspectRatioChange: a,
      onRemove: c,
      onBeforeRemove: l,
      onClick: u
    } = e;
  let h;
  t[0] !== r ? (h = Number.isFinite(r) ? Math.max(1, r) : 64, t[0] = r, t[1] = h) : h = t[1];
  const p = h;
  let g;
  t[2] !== s || t[3] !== p ? (g = Math.round(Math.max(40, Math.min(220, p * (s ?? 1)))), t[2] = s, t[3] = p, t[4] = g) : g = t[4];
  const v = `${g}px`,
    b = `${p}px`;
  let y;
  if (t[5] !== o.root || t[6] !== v || t[7] !== b) {
    const te = {
      "--ui-prompt-input-image-preview-width": v,
      "--ui-prompt-input-image-preview-height": b
    };
    y = qr({
      rootClass: "ui-prompt-input-image-preview",
      stylexStyles: [o.root, F0u],
      style: te
    }), t[5] = o.root, t[6] = v, t[7] = b, t[8] = y;
  } else y = t[8];
  const w = y;
  let E;
  t[9] !== o.lightboxItem ? (E = Pn(o.lightboxItem), t[9] = o.lightboxItem, t[10] = E) : E = t[10];
  const x = E;
  let A;
  t[11] !== o.image ? (A = Pn(o.image), t[11] = o.image, t[12] = A) : A = t[12];
  const M = A;
  let D;
  t[13] !== n.id || t[14] !== l || t[15] !== c ? (D = te => {
    te.stopPropagation(), l?.(`image:${n.id}`, te), c?.(n.id);
  }, t[13] = n.id, t[14] = l, t[15] = c, t[16] = D) : D = t[16];
  const L = D;
  let O;
  t[17] !== n.id || t[18] !== l || t[19] !== c ? (O = te => {
    te.button === 1 && c && (te.preventDefault(), te.stopPropagation(), l?.(`image:${n.id}`, te), c(n.id));
  }, t[17] = n.id, t[18] = l, t[19] = c, t[20] = O) : O = t[20];
  const F = O;
  let H;
  t[21] !== n.id || t[22] !== a ? (H = te => {
    const ee = te.currentTarget,
      ne = ee.naturalWidth && ee.naturalHeight ? ee.naturalWidth / ee.naturalHeight : void 0;
    a(n.id, ne);
  }, t[21] = n.id, t[22] = a, t[23] = H) : H = t[23];
  const B = H;
  let G;
  t[24] !== n || t[25] !== u ? (G = () => u?.(n), t[24] = n, t[25] = u, t[26] = G) : G = t[26];
  const j = n.alt ?? "View image",
    q = n.alt ?? "Attached image";
  let z;
  t[27] !== B || t[28] !== n.url || t[29] !== M.className || t[30] !== M.style || t[31] !== q ? (z = Y5("img", {
    src: n.url,
    alt: q,
    className: M.className,
    style: M.style,
    onLoad: B
  }), t[27] = B, t[28] = n.url, t[29] = M.className, t[30] = M.style, t[31] = q, t[32] = z) : z = t[32];
  let Y;
  t[33] !== s || t[34] !== i || t[35] !== x.className || t[36] !== x.style || t[37] !== G || t[38] !== j || t[39] !== z ? (Y = Y5(AX.GridItem, {
    className: x.className,
    style: x.style,
    onClick: G,
    itemIndex: i,
    aspectRatio: s,
    "aria-label": j,
    children: z
  }), t[33] = s, t[34] = i, t[35] = x.className, t[36] = x.style, t[37] = G, t[38] = j, t[39] = z, t[40] = Y) : Y = t[40];
  const Z = Y,
    X = `image:${n.id}`;
  let K;
  t[41] !== L || t[42] !== Z || t[43] !== c ? (K = c ? Y5(C0u, {
    content: Y5(ki, {
      name: "close",
      size: 9
    }),
    position: "top-right",
    color: "overlay",
    shape: "pill",
    size: "sm",
    onClick: L,
    "aria-label": "Remove image",
    borderColor: "var(--prompt-input-container-bg)",
    rootStyle: KX.badgeRoot,
    indicatorStyle: KX.badgeIndicator,
    children: Z
  }) : Z, t[41] = L, t[42] = Z, t[43] = c, t[44] = K) : K = t[44];
  let Q;
  return t[45] !== F || t[46] !== w.className || t[47] !== w.style || t[48] !== X || t[49] !== K ? (Q = Y5("div", {
    className: w.className,
    style: w.style,
    "data-media-preview": "",
    "data-attachment-id": X,
    onMouseDown: KMv,
    onAuxClick: F,
    children: K
  }), t[45] = F, t[46] = w.className, t[47] = w.style, t[48] = X, t[49] = K, t[50] = Q) : Q = t[50], Q;
}
function KMv(e) {
  e.button === 1 && e.preventDefault();
}
var F0u,
  KX,
  B0u,
  YMv = W({
    "PromptInputImageGrid.js"() {
      "use strict";

      I(), Ac(), IAn(), E0u(), ODe(), KUs(), MMv(), qJe(), OMv(), yh(), ip(), iPs(), QDs(), pw(), F0u = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, KX = {
        root: {
          "--ui-prompt-input-image-preview-width": "ui-1hvczpi",
          "--ui-prompt-input-image-preview-height": "ui-1avn0w3",
          kVAEAm: "ui-1n2onr6",
          kzqmXN: "ui-s94un",
          kZKoxP: "ui-1kbsyxi",
          k7Eaqz: "ui-amz6e3",
          kAzted: "ui-k8scn8",
          ks0D6T: "ui-paa77a",
          kskxy: "ui-n47rdj",
          kmuXW: "ui-2lah0s",
          kEafiO: "ui-178xt8z",
          kWqL5O: "ui-s1s249",
          kt9PQ7: "ui-so031l",
          kZ1KPB: "ui-e0pwq",
          kPef9Z: "ui-13fuv20",
          kSWEuD: "ui-32b0ac",
          kfdmCh: "ui-1q0q8m5",
          k4WBpm: "ui-19ypqd9",
          kLZC3w: "ui-1sfsec8",
          k26BEO: "ui-4iup6o",
          kL6WhQ: "ui-1beuf8l",
          kaZRDh: "ui-1jucmkn",
          kIxVMA: "ui-1vb4fzf",
          ksF3WI: "ui-14gibnr",
          kYm2EN: "ui-1u51yxl",
          kqGeR4: "ui-10a2chs",
          kB7OPa: "ui-9f619",
          $$css: !0
        },
        badgeRoot: {
          k1xSpc: "ui-78zum5",
          kzqmXN: "ui-s94un",
          kZKoxP: "ui-1kbsyxi",
          $$css: !0
        },
        badgeIndicator: {
          kSiTet: "ui-g01cxk ui-na0hbv ui-jl3rpq",
          k1ekBW: "ui-19991ni",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-wji4o3",
          $$css: !0
        },
        gridDynamicIsland: {
          k1ekBW: "ui-1apppo2",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-1ys8gui",
          kXHXEI: "ui-4wkmsb",
          $$css: !0
        },
        gridDynamicIslandInactive: {
          ks0D6T: "ui-1m189uc",
          kskxy: "ui-njgh8c",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kSiTet: "ui-g01cxk",
          kVQacm: "ui-b3r6kr",
          kfzvcC: "ui-47corl",
          k33iCy: "ui-lshs6z",
          $$css: !0
        },
        grid: {
          k1xSpc: "ui-78zum5",
          kwnvtZ: "ui-1a02dak",
          kOIVth: "ui-ehausa",
          kLKAdn: "ui-1t8xvyj",
          kpe85a: "ui-1jkygx",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1o7kk3e",
          $$css: !0
        },
        lightboxItem: {
          k1xSpc: "ui-1lliihq",
          kzqmXN: "ui-s94un",
          kZKoxP: "ui-1kbsyxi",
          k7Eaqz: "ui-amz6e3",
          kAzted: "ui-k8scn8",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          kIxVMA: "ui-1vb4fzf",
          ksF3WI: "ui-14gibnr",
          kYm2EN: "ui-1u51yxl",
          kqGeR4: "ui-10a2chs",
          kVQacm: "ui-b3r6kr",
          kWkggS: "ui-jbqb8w",
          kkrTdU: "ui-1ypdohk",
          $$css: !0
        },
        image: {
          k1xSpc: "ui-1lliihq",
          kzqmXN: "ui-s94un",
          kZKoxP: "ui-1kbsyxi",
          k7Eaqz: "ui-amz6e3",
          kAzted: "ui-k8scn8",
          kVIFPx: "ui-l1xv1r",
          $$css: !0
        },
        fullscreenImage: {
          k1xSpc: "ui-1lliihq",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-5yr21d",
          kVIFPx: "ui-19kjcj4",
          $$css: !0
        },
        fullscreenStage: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-5yr21d",
          $$css: !0
        },
        fullscreenContent: {
          kVAEAm: "ui-1n2onr6",
          kzqmXN: "ui-h8yej3",
          kZKoxP: "ui-5yr21d",
          $$css: !0
        },
        fullscreenActions: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-130f9t4",
          kCIrl2: "ui-1f1i51p",
          kY2c9j: "ui-1vjfegm",
          k1xSpc: "ui-78zum5",
          kwnvtZ: "ui-1a02dak",
          kjj79g: "ui-13a6bvl",
          kOIVth: "ui-ehausa",
          ks0D6T: "ui-r9a6dy",
          $$css: !0
        },
        fullscreenAction: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kOIVth: "ui-pkkfsy",
          kAzted: "ui-pwgvza",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-16b7oty",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-o7x2bt",
          kEafiO: "ui-178xt8z",
          kWqL5O: "ui-s1s249",
          kt9PQ7: "ui-so031l",
          kZ1KPB: "ui-e0pwq",
          kPef9Z: "ui-13fuv20",
          kSWEuD: "ui-32b0ac",
          kfdmCh: "ui-1q0q8m5",
          k4WBpm: "ui-19ypqd9",
          kLZC3w: "ui-2kampu",
          k26BEO: "ui-hnkhp4",
          kL6WhQ: "ui-1jfuf7k",
          kaZRDh: "ui-1l09f48",
          kIxVMA: "ui-c8ce4q",
          ksF3WI: "ui-j5toj7",
          kYm2EN: "ui-16ti9za",
          kqGeR4: "ui-11hym3f",
          kWkggS: "ui-x8oyx4 ui-t705p0",
          kMwMTN: "ui-1wd3ewq",
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-o5v014",
          khDVqt: "ui-uxw1ft",
          kkrTdU: "ui-1ypdohk",
          k6WDB: "ui-1xv4ptw",
          kMeerF: "ui-1k57tk5 ui-784prv",
          k3XXqK: "ui-1t137rt ui-9v5kkp",
          kjBf7l: "ui-1uczgqu ui-1725o6r",
          kInvED: "ui-1wfwxd8 ui-7s97pk",
          $$css: !0
        },
        fullscreenActionIcon: {
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        fullscreenActionLabel: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          $$css: !0
        }
      }, B0u = 2e3;
    }
  });
import { jsx as XMv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ZMv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as QMv, forwardRef as JMv } from "./react-runtime/react/esm-index-production.js";
var U0u,
  eDv = W({
    "PromptInputModelPicker.js"() {
      "use strict";

      I(), qJe(), V_u(), U0u = QMv(JMv(function (t, n) {
        const i = ZMv(21);
        let r, s, o, a, c, l;
        i[0] !== t ? ({
          onClose: r,
          onOpenChange: s,
          open: o,
          placement: a,
          tooltipPlacement: l,
          ...c
        } = t, i[0] = t, i[1] = r, i[2] = s, i[3] = o, i[4] = a, i[5] = c, i[6] = l) : (r = i[1], s = i[2], o = i[3], a = i[4], c = i[5], l = i[6]);
        const {
            setMenuOpen: u,
            defaultModelPickerPlacement: h,
            isExpanded: p
          } = IUe("PromptInput.ModelPicker"),
          g = a ?? h,
          f = l ?? (p ? "right" : "top");
        let v;
        i[7] !== r || i[8] !== u ? (v = () => {
          u(!1), r?.();
        }, i[7] = r, i[8] = u, i[9] = v) : v = i[9];
        let b;
        i[10] !== s || i[11] !== u ? (b = w => {
          u(w), s?.(w);
        }, i[10] = s, i[11] = u, i[12] = b) : b = i[12];
        let y;
        return i[13] !== o || i[14] !== c || i[15] !== n || i[16] !== g || i[17] !== f || i[18] !== v || i[19] !== b ? (y = XMv(zde, {
          ref: n,
          open: o,
          placement: g,
          tooltipPlacement: f,
          triggerAppearance: "prompt",
          onClose: v,
          onOpenChange: b,
          ...c
        }), i[13] = o, i[14] = c, i[15] = n, i[16] = g, i[17] = f, i[18] = v, i[19] = b, i[20] = y) : y = i[20], y;
      }));
    }
  });
import { jsx as XJe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $0u } from "./react-runtime/react/esm-compiler-runtime-production.js";
function W$t({
  variant: e,
  isExpanded: t,
  size: n,
  state: i,
  color: r
}) {
  const s = e !== "expanded";
  return [B1e.root, n === "md" ? B1e.sizeMd : B1e.sizeSm, i === "active" && B1e.active, i === "active" && r === "yellow" && B1e.activeYellow, i === "active" && r === "red" && B1e.activeRed, i === "active" && r === "green" && B1e.activeGreen, i === "disabled" && B1e.disabled, i === "stop" && B1e.stop, s && !t && B1e.compact];
}
function JUs(e) {
  const t = $0u(5),
    {
      kind: n,
      size: i
    } = e,
    r = i === void 0 ? "md" : i;
  if (n === "stop") {
    const c = r === "sm" ? "xl" : "2xl";
    let l;
    return t[0] !== c ? (l = XJe(ki, {
      "aria-hidden": !0,
      name: "stop-circle",
      size: c,
      variant: "filled"
    }), t[0] = c, t[1] = l) : l = t[1], l;
  }
  const s = n === "save" ? "check" : "arrow-up",
    o = r === "sm" ? "xs" : "sm";
  let a;
  return t[2] !== s || t[3] !== o ? (a = XJe(ki, {
    "aria-hidden": !0,
    name: s,
    size: o,
    variant: "filled"
  }), t[2] = s, t[3] = o, t[4] = a) : a = t[4], a;
}
function tDv(e) {
  const t = $0u(40),
    {
      hasContent: n,
      isRunning: i,
      onSubmit: r,
      onStop: s,
      color: o,
      tooltipTitle: a,
      tooltipShortcut: c,
      tooltipPlacement: l
    } = e,
    u = l === void 0 ? "bottom" : l,
    h = IUe("PromptInput.SubmitButton"),
    p = n ?? h.hasContent,
    g = i ?? h.isRunning,
    f = h.onSubmit,
    v = h.onStop,
    b = h.getSubmitData,
    y = h.variant,
    w = h.isExpanded;
  let E;
  t[0] !== f || t[1] !== b || t[2] !== r ? (E = () => {
    if (r) r();else if (f) {
      const Z = performance.now(),
        X = b();
      X.submitEntry = "click", X.submitRequestedAt = Z, f(X);
    }
  }, t[0] = f, t[1] = b, t[2] = r, t[3] = E) : E = t[3];
  const x = E;
  let A;
  t[4] !== v || t[5] !== s ? (A = () => {
    s ? s() : v?.();
  }, t[4] = v, t[5] = s, t[6] = A) : A = t[6];
  const M = A;
  if (g && !p) {
    let Z;
    t[7] !== o || t[8] !== w || t[9] !== y ? (Z = qr({
      rootClass: "ui-prompt-input-submit-button",
      stylexStyles: W$t({
        variant: y,
        isExpanded: w,
        size: "md",
        state: "stop",
        color: o
      })
    }), t[7] = o, t[8] = w, t[9] = y, t[10] = Z) : Z = t[10];
    const X = Z;
    let K;
    t[11] === Symbol.for("react.memo_cache_sentinel") ? (K = XJe(JUs, {
      kind: "stop",
      size: "md"
    }), t[11] = K) : K = t[11];
    let Q;
    return t[12] !== o || t[13] !== M || t[14] !== X.className || t[15] !== X.style ? (Q = XJe("button", {
      type: "button",
      onClick: M,
      className: X.className,
      style: X.style,
      "data-component": "prompt-input-submit-button",
      "data-state": "stop",
      "data-size": "md",
      "data-color": o,
      "aria-label": "Stop generation",
      children: K
    }), t[12] = o, t[13] = M, t[14] = X.className, t[15] = X.style, t[16] = Q) : Q = t[16], Q;
  }
  const D = !p,
    L = p ? "active" : "disabled";
  let O;
  t[17] !== L || t[18] !== o || t[19] !== w || t[20] !== y ? (O = qr({
    rootClass: "ui-prompt-input-submit-button",
    stylexStyles: W$t({
      variant: y,
      isExpanded: w,
      size: "md",
      state: L,
      color: o
    })
  }), t[17] = L, t[18] = o, t[19] = w, t[20] = y, t[21] = O) : O = t[21];
  const F = O;
  let H;
  t[22] !== x || t[23] !== D ? (H = () => {
    D || x();
  }, t[22] = x, t[23] = D, t[24] = H) : H = t[24];
  const B = D || void 0;
  let G;
  t[25] === Symbol.for("react.memo_cache_sentinel") ? (G = XJe(JUs, {
    kind: "send",
    size: "md"
  }), t[25] = G) : G = t[25];
  let j;
  t[26] !== L || t[27] !== o || t[28] !== F.className || t[29] !== F.style || t[30] !== H || t[31] !== B ? (j = XJe("button", {
    type: "button",
    onClick: H,
    "aria-disabled": B,
    className: F.className,
    style: F.style,
    "data-component": "prompt-input-submit-button",
    "data-state": L,
    "data-size": "md",
    "data-color": o,
    "aria-label": "Send message",
    children: G
  }), t[26] = L, t[27] = o, t[28] = F.className, t[29] = F.style, t[30] = H, t[31] = B, t[32] = j) : j = t[32];
  const q = j;
  if (!a && !c) return q;
  let z;
  t[33] !== c || t[34] !== a ? (z = XJe(cy, {
    title: a,
    shortcut: c
  }), t[33] = c, t[34] = a, t[35] = z) : z = t[35];
  let Y;
  return t[36] !== q || t[37] !== z || t[38] !== u ? (Y = XJe(Zh, {
    content: z,
    offset: 6,
    placement: u,
    sameAxisOnly: !0,
    children: q
  }), t[36] = q, t[37] = z, t[38] = u, t[39] = Y) : Y = t[39], Y;
}
var B1e,
  H0u = W({
    "PromptInputSubmitButton.js"() {
      "use strict";

      I(), qJe(), ip(), yh(), C2(), B1e = {
        root: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          kIxVMA: "ui-c8ce4q",
          ksF3WI: "ui-j5toj7",
          kYm2EN: "ui-16ti9za",
          kqGeR4: "ui-11hym3f",
          kkrTdU: "ui-1ypdohk",
          $$css: !0
        },
        sizeMd: {
          kzqmXN: "ui-6anfts",
          kZKoxP: "ui-1m1144u",
          $$css: !0
        },
        sizeSm: {
          kzqmXN: "ui-1f0ij18",
          kZKoxP: "ui-rar8zy",
          $$css: !0
        },
        active: {
          kWkggS: "ui-mak4db ui-1b0w63",
          kMwMTN: "ui-1tc92z3",
          kSiTet: "ui-1hc1fzr ui-18uuni6",
          $$css: !0
        },
        activeYellow: {
          kWkggS: "ui-1h2qwge ui-9ykgqd",
          kMwMTN: "ui-1tc92z3",
          kSiTet: "ui-1hc1fzr",
          $$css: !0
        },
        activeRed: {
          kWkggS: "ui-eqke4s ui-qnhvqq",
          kMwMTN: "ui-1tc92z3",
          kSiTet: "ui-1hc1fzr",
          $$css: !0
        },
        activeGreen: {
          kWkggS: "ui-1h27yg5 ui-2i6cxe",
          kMwMTN: "ui-1tc92z3",
          kSiTet: "ui-1hc1fzr",
          $$css: !0
        },
        disabled: {
          kWkggS: "ui-flfp0o",
          kMwMTN: "ui-1e4uaio",
          kkrTdU: "ui-1h6gzvc",
          $$css: !0
        },
        stop: {
          kWkggS: "ui-i07v4r ui-1kj6vsg",
          kMwMTN: "ui-1nqczng ui-5408cx",
          $$css: !0
        },
        compact: {
          kayTVb: "ui-o1ph6p",
          $$css: !0
        }
      };
    }
  });
import { jsx as e8s } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as t8s } from "./react-runtime/react/esm-compiler-runtime-production.js";
function n8s({
  variant: e,
  isExpanded: t
}) {
  const n = e !== "expanded",
    i = n && !t;
  return {
    root: [U1e.root, i && U1e.compact],
    left: [U1e.slot, U1e.left, i && U1e.leftCollapsedHidesUntagged, i && U1e.compactSlot],
    right: [U1e.slot, U1e.right, i && U1e.compactSlot, n && t && U1e.expandedRightGap]
  };
}
function nDv(e) {
  const t = t8s(10),
    {
      children: n,
      className: i,
      onMouseDown: r
    } = e,
    {
      isDynamicIslandActive: s,
      isExpanded: o,
      variant: a
    } = IUe("PromptInput.Toolbar");
  if (a === "dynamic-island" && !s) return null;
  let c;
  if (t[0] !== i || t[1] !== o || t[2] !== a) {
    const h = n8s({
      variant: a,
      isExpanded: o
    });
    c = qr({
      rootClass: "ui-prompt-input-toolbar",
      stylexStyles: h.root,
      className: i
    }), t[0] = i, t[1] = o, t[2] = a, t[3] = c;
  } else c = t[3];
  const l = c;
  let u;
  return t[4] !== l.className || t[5] !== l.style || t[6] !== n || t[7] !== r || t[8] !== a ? (u = e8s("div", {
    className: l.className,
    "data-component": "prompt-input-toolbar",
    style: l.style,
    "data-variant": a,
    onMouseDown: r,
    children: n
  }), t[4] = l.className, t[5] = l.style, t[6] = n, t[7] = r, t[8] = a, t[9] = u) : u = t[9], u;
}
function iDv(e) {
  const t = t8s(10),
    {
      children: n,
      className: i,
      rootStyle: r
    } = e,
    {
      isExpanded: s,
      stylexStyles: o,
      variant: a
    } = IUe("PromptInput.Toolbar.Left");
  let c;
  if (t[0] !== i || t[1] !== s || t[2] !== r || t[3] !== o?.toolbarLeft || t[4] !== a) {
    const h = n8s({
      variant: a,
      isExpanded: s
    });
    c = qr({
      rootClass: "ui-prompt-input-toolbar__left",
      stylexStyles: [h.left, o?.toolbarLeft, r],
      className: i
    }), t[0] = i, t[1] = s, t[2] = r, t[3] = o?.toolbarLeft, t[4] = a, t[5] = c;
  } else c = t[5];
  const l = c;
  let u;
  return t[6] !== l.className || t[7] !== l.style || t[8] !== n ? (u = e8s("div", {
    className: l.className,
    "data-component": "prompt-input-toolbar-left",
    style: l.style,
    children: n
  }), t[6] = l.className, t[7] = l.style, t[8] = n, t[9] = u) : u = t[9], u;
}
function rDv(e) {
  const t = t8s(10),
    {
      children: n,
      className: i,
      rootStyle: r
    } = e,
    {
      isExpanded: s,
      stylexStyles: o,
      variant: a
    } = IUe("PromptInput.Toolbar.Right");
  let c;
  if (t[0] !== i || t[1] !== s || t[2] !== r || t[3] !== o?.toolbarRight || t[4] !== a) {
    const h = n8s({
      variant: a,
      isExpanded: s
    });
    c = qr({
      rootClass: "ui-prompt-input-toolbar__right",
      stylexStyles: [h.right, o?.toolbarRight, r],
      className: i
    }), t[0] = i, t[1] = s, t[2] = r, t[3] = o?.toolbarRight, t[4] = a, t[5] = c;
  } else c = t[5];
  const l = c;
  let u;
  return t[6] !== l.className || t[7] !== l.style || t[8] !== n ? (u = e8s("div", {
    className: l.className,
    "data-component": "prompt-input-toolbar-right",
    style: l.style,
    children: n
  }), t[6] = l.className, t[7] = l.style, t[8] = n, t[9] = u) : u = t[9], u;
}
var U1e,
  sDv = W({
    "PromptInputToolbar.js"() {
      "use strict";

      I(), qJe(), yh(), U1e = {
        root: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-1qughib",
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-yab65l",
          kOIVth: "ui-ehausa",
          $$css: !0
        },
        compact: {
          k1xSpc: "ui-jp7ctv",
          $$css: !0
        },
        slot: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          $$css: !0
        },
        leftCollapsedHidesUntagged: {
          kaSXwO: "ui-k1mmrf",
          $$css: !0
        },
        left: {
          kOIVth: "ui-11twubx",
          k7Eaqz: "ui-euugli",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1r8uery",
          k9g6sI: "ui-12h1iku",
          kjooiF: "ui-ee6ls6",
          $$css: !0
        },
        right: {
          kOIVth: "ui-11twubx",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        compactSlot: {
          k1xSpc: "ui-jp7ctv",
          $$css: !0
        },
        expandedRightGap: {
          kOIVth: "ui-ehausa",
          $$css: !0
        }
      };
    }
  });
function oDv(e) {
  return AIv(e.state.doc);
}
var aDv = W({
  "prompt-input-editor-text.js"() {
    "use strict";

    I(), F6i();
  }
});
import { c as cDv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as wMn, useRef as skt, useEffect as W0u, useLayoutEffect as E4i } from "./react-runtime/react/esm-index-production.js";
function G0u(e, t, n) {
  return e.animate([{
    height: `${t}px`,
    minHeight: `${t}px`
  }, {
    height: `${n}px`,
    minHeight: `${n}px`
  }], V0u);
}
function j0u(e, t, n, i) {
  let r = !1;
  const s = () => {
      r || e.current !== t || (r = !0, e.current = null, n?.());
    },
    o = () => {
      r || e.current !== t || (r = !0, e.current = null, i?.());
    };
  return t.addEventListener("finish", s), t.addEventListener("cancel", o), () => {
    t.removeEventListener("finish", s), t.removeEventListener("cancel", o), !(r || e.current !== t) && (r = !0, e.current = null, t.cancel(), i?.());
  };
}
function lDv(e) {
  e?.commands.blur();
}
function uDv(e) {
  const t = cDv(64),
    {
      activity: n,
      containerRef: i,
      editor: r,
      isExpanded: s,
      setIsFocused: o,
      variant: a
    } = e,
    [c, l] = wMn(!1),
    [u, h] = wMn(!1),
    [p, g] = wMn(null),
    [f, v] = wMn(!1),
    [b, y] = wMn(!1),
    w = skt(null),
    E = skt(null),
    x = skt(null),
    A = skt(!1),
    M = skt(!1),
    D = skt(null),
    L = skt(!1),
    O = Rks();
  let F;
  t[0] !== i ? (F = () => {
    const Be = i.current?.getBoundingClientRect().height,
      dt = D.current;
    return Math.max(Be ?? 0, dt ?? 0) || null;
  }, t[0] = i, t[1] = F) : F = t[1];
  const H = F;
  let B;
  t[2] !== H ? (B = () => {
    g(H()), h(!0);
  }, t[2] = H, t[3] = B) : B = t[3];
  const G = B;
  let j;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (j = () => {
    y(!0);
  }, t[4] = j) : j = t[4];
  const q = j;
  let z;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (z = () => {
    y(!1);
  }, t[5] = z) : z = t[5];
  const Y = z;
  let Z;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (Z = () => {
    y(!1);
  }, t[6] = Z) : Z = t[6];
  const X = Z,
    K = a === "dynamic-island",
    Q = K && !n.forceInactive && (n.focused || n.trayOpen || n.childMenuOpen || n.hostKeepActive || c),
    te = K && u && s && !Q;
  let ee;
  t[7] !== s || t[8] !== H || t[9] !== o || t[10] !== a ? (ee = Be => {
    a === "dynamic-island" && (Be ? (l(!1), h(!1), g(null), L.current = !0) : L.current && (s && g(H()), l(!0))), o(Be);
  }, t[7] = s, t[8] = H, t[9] = o, t[10] = a, t[11] = ee) : ee = t[11];
  const ne = ee;
  let oe, ce;
  t[12] !== n.focused || t[13] !== Q || t[14] !== s || t[15] !== a ? (oe = () => {
    if (a !== "dynamic-island") {
      l(!1), h(!1), g(null), A.current = !1, v(!1), X(), L.current = n.focused;
      return;
    }
    if (s || (h(!1), g(null)), Q || (A.current = !1, v(!1)), n.focused) {
      l(!1), h(!1), g(null), L.current = !0;
      return;
    }
    L.current = !1;
  }, ce = [n.focused, X, Q, s, a], t[12] = n.focused, t[13] = Q, t[14] = s, t[15] = a, t[16] = oe, t[17] = ce) : (oe = t[16], ce = t[17]), W0u(oe, ce);
  let le, ue;
  t[18] !== Q || t[19] !== f || t[20] !== O ? (ue = () => {
    if (!(!Q || !f)) return O.request(() => {
      A.current = !1, v(!1);
    }), O.dispose;
  }, le = [Q, f, O], t[18] = Q, t[19] = f, t[20] = O, t[21] = le, t[22] = ue) : (le = t[21], ue = t[22]), W0u(ue, le);
  let de;
  t[23] !== G || t[24] !== r || t[25] !== Q || t[26] !== s || t[27] !== o || t[28] !== a ? (de = Be => {
    a === "dynamic-island" && (!Q && !Be?.force || (lDv(r), s && G(), l(!1), o(!1), A.current = !1, v(!1), L.current = !1));
  }, t[23] = G, t[24] = r, t[25] = Q, t[26] = s, t[27] = o, t[28] = a, t[29] = de) : de = t[29];
  const pe = de;
  let fe, me;
  t[30] !== i || t[31] !== Q || t[32] !== s || t[33] !== a ? (fe = () => {
    if (a === "dynamic-island" && Q && s && i.current) {
      const Be = i.current.getBoundingClientRect().height;
      Be > 0 && (D.current = Be);
    }
  }, me = [i, Q, s, a], t[30] = i, t[31] = Q, t[32] = s, t[33] = a, t[34] = fe, t[35] = me) : (fe = t[34], me = t[35]), E4i(fe, me);
  let Ce, ye;
  t[36] !== p || t[37] !== i || t[38] !== te || t[39] !== a ? (Ce = () => {
    const Be = i.current;
    if (a !== "dynamic-island" || !te || p === null || !Be) return;
    const dt = Be.getBoundingClientRect().height;
    if (p <= dt + 1) {
      h(!1), g(null);
      return;
    }
    w.current?.cancel(), q();
    const et = G0u(Be, p, dt);
    return w.current = et, j0u(w, et, () => {
      h(!1), g(null), Y();
    }, Y);
  }, ye = [q, p, i, Y, te, a], t[36] = p, t[37] = i, t[38] = te, t[39] = a, t[40] = Ce, t[41] = ye) : (Ce = t[40], ye = t[41]), E4i(Ce, ye);
  let ke, Re;
  t[42] !== i || t[43] !== Q || t[44] !== a ? (ke = () => {
    if (a !== "dynamic-island") {
      E.current?.cancel(), E.current = null, x.current = null, X();
      return;
    }
    const Be = i.current,
      dt = x.current;
    if (!Q || dt === null || !Be) {
      Q || (x.current = null);
      return;
    }
    x.current = null;
    const et = Be.getBoundingClientRect().height;
    if (et <= dt.height + 1) return;
    E.current?.cancel(), q();
    const Qe = G0u(Be, dt.height, et);
    return E.current = Qe, j0u(E, Qe, () => {
      Y();
    }, Y);
  }, Re = [q, X, i, Y, Q, a], t[42] = i, t[43] = Q, t[44] = a, t[45] = ke, t[46] = Re) : (ke = t[45], Re = t[46]), E4i(ke, Re);
  let Ne, Ke;
  t[47] !== r || t[48] !== Q || t[49] !== a ? (Ne = () => {
    if (a !== "dynamic-island") {
      M.current = !1;
      return;
    }
    if (!Q) {
      M.current = !1;
      return;
    }
    !M.current || !r || (M.current = !1, r.view.focus());
  }, Ke = [r, Q, a], t[47] = r, t[48] = Q, t[49] = a, t[50] = Ne, t[51] = Ke) : (Ne = t[50], Ke = t[51]), E4i(Ne, Ke);
  let qe;
  t[52] !== i ? (qe = Be => {
    const dt = i.current;
    if (Be?.activation === "instant") E.current?.cancel(), x.current = null, A.current = !0, X(), v(!0);else {
      A.current = !1;
      const et = dt?.getBoundingClientRect();
      x.current = et ? {
        height: et.height
      } : null, v(!1);
    }
  }, t[52] = i, t[53] = qe) : qe = t[53];
  const je = qe;
  let it;
  t[54] !== je ? (it = Be => {
    Be?.activation === "instant" || x.current === null && !A.current ? je(Be) : v(A.current), M.current = !0, l(!0);
  }, t[54] = je, t[55] = it) : it = t[55];
  const Ge = it;
  let Xe;
  return t[56] !== pe || t[57] !== Q || t[58] !== te || t[59] !== f || t[60] !== b || t[61] !== ne || t[62] !== Ge ? (Xe = {
    deactivate: pe,
    isActive: Q,
    isCollapsing: te,
    isTransitionSuppressed: f,
    isTransitioning: b,
    setFocused: ne,
    startActivation: Ge
  }, t[56] = pe, t[57] = Q, t[58] = te, t[59] = f, t[60] = b, t[61] = ne, t[62] = Ge, t[63] = Xe) : Xe = t[63], Xe;
}
var V0u,
  dDv = W({
    "use-dynamic-island-controller.js"() {
      "use strict";

      I(), Mks(), V0u = {
        duration: 150,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)"
      };
    }
  });
import { c as hDv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as CMn, useId as pDv } from "./react-runtime/react/esm-index-production.js";
function G$t() {
  const e = hDv(10),
    [t, n] = CMn(""),
    [i, r] = CMn(null),
    [s, o] = CMn(0),
    [a, c] = CMn(!1),
    [l, u] = CMn(mDv),
    h = pDv();
  let p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = E => {
    c(!0), o(E);
  }, e[0] = p) : p = e[0];
  const g = p;
  let f;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (f = E => {
    E !== null && (c(!1), o(E));
  }, e[1] = f) : f = e[1];
  const v = f;
  let b;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (b = E => {
    n(""), r(null), (E?.expandedSections ?? !0) && u(new Set());
  }, e[2] = b) : b = e[2];
  const y = b;
  let w;
  return e[3] !== l || e[4] !== a || e[5] !== h || e[6] !== i || e[7] !== t || e[8] !== s ? (w = {
    query: t,
    setQuery: n,
    position: i,
    setPosition: r,
    selectedIndex: s,
    setSelectedIndexFromKeyboard: g,
    setSelectedIndexFromPointer: v,
    expandedSections: l,
    setExpandedSections: u,
    isKeyboardNav: a,
    listboxId: h,
    reset: y
  }, e[3] = l, e[4] = a, e[5] = h, e[6] = i, e[7] = t, e[8] = s, e[9] = w) : w = e[9], w;
}
function mDv() {
  return new Set();
}
var q0u = W({
  "use-prompt-input-suggestion-menu-state.js"() {
    "use strict";

    I();
  }
});
import { jsxs as gDv, Fragment as fDv } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as vDv } from "./react-runtime/react/esm-compiler-runtime-production.js";