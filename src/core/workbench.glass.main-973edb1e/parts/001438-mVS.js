function mVS({
  copiedImageId: t,
  fullscreenActionAttrs: e,
  fullscreenActionLabelAttrs: n,
  fullscreenActionsAttrs: i,
  fullscreenContentAttrs: r,
  fullscreenImageAttrs: s,
  fullscreenStageAttrs: o,
  getFullscreenActions: a,
  images: l,
  onFullscreenContextMenu: c,
  onSaveDrawing: u,
  renderFullscreenAction: d
}) {
  const {
      activeIndex: h,
      close: p,
      open: f
    } = Mrt(),
    [g, _] = F1i([]),
    [b, y] = F1i(!1),
    S = F6a(null),
    k = F6a(g),
    w = F6a(!1);
  k.current = g;
  const T = u !== void 0,
    I = h !== null ? l[h] : l[0],
    A = f && I ? I.id : null,
    [P, M] = F1i(A);
  P !== A && (M(A), _(m6p));
  const N = P === A ? g : [],
    O = N.length > 0,
    U = I ? a?.(I) ?? [] : [],
    j = xzr(() => {
      _(m6p);
    }, []),
    $ = xzr(() => {
      _(K => K.length === 0 ? K : K.slice(0, -1));
    }, []),
    H = xzr(K => {
      !T || w.current || !(VY() ? K.metaKey : K.ctrlKey) || K.shiftKey || K.altKey || K.key.toLowerCase() !== "z" || ($(), K.preventDefault(), K.stopPropagation());
    }, [T, $]),
    W = xzr(async () => {
      if (!I || !u || w.current) return;
      const K = k.current;
      if (K.length === 0) return;
      const G = S.current;
      if (G) try {
        w.current = !0, y(!0);
        const Y = await M6a({
          image: G,
          strokes: K
        });
        await u({
          image: I,
          bytes: Y.bytes,
          width: Y.width,
          height: Y.height
        }), j(), p();
      } catch {
        return;
      } finally {
        w.current = !1, y(!1);
      }
    }, [I, p, j, u]),
    z = K => {
      !c || !I || (K.preventDefault(), K.stopPropagation(), c(K, I, U));
    };
  return s$(yM.Popup, {
    "aria-label": "Image preview",
    closeOnBackdropClick: !O,
    closeOnEscape: !O,
    onKeyDown: H,
    children: I ? JCn("div", {
      className: r.className,
      style: r.style,
      children: [s$(fVS, {
        activeImageId: I.id,
        copied: t === I.id,
        drawingEnabled: T,
        fullscreenActionAttrs: e,
        fullscreenActionLabelAttrs: n,
        fullscreenActions: U,
        fullscreenActionsAttrs: i,
        hasCurrentAnnotationDraft: O,
        isSavingAnnotation: b,
        onCancelAnnotation: j,
        onSaveAnnotation: () => {
          W();
        },
        onUndoAnnotation: $,
        renderFullscreenAction: d
      }), T ? s$("div", {
        className: o.className,
        style: o.style,
        children: s$(oVS, {
          disabled: b,
          image: I,
          imageRef: S,
          onContextMenu: z,
          onStrokesChange: _,
          strokes: N
        }, I.id)
      }) : s$("img", {
        src: I.url,
        alt: I.alt ?? "Attached image",
        className: s.className,
        style: s.style,
        onContextMenu: z
      })]
    }) : null
  });
}
function fVS(t) {
  const e = O6a(16),
    {
      activeImageId: n,
      copied: i,
      drawingEnabled: r,
      fullscreenActionAttrs: s,
      fullscreenActionLabelAttrs: o,
      fullscreenActions: a,
      fullscreenActionsAttrs: l,
      hasCurrentAnnotationDraft: c,
      isSavingAnnotation: u,
      onCancelAnnotation: d,
      onSaveAnnotation: h,
      onUndoAnnotation: p,
      renderFullscreenAction: f
    } = t,
    g = r && c;
  if (!g && a.length === 0) return null;
  let _;
  e[0] !== n || e[1] !== i || e[2] !== s || e[3] !== o || e[4] !== a || e[5] !== u || e[6] !== d || e[7] !== h || e[8] !== p || e[9] !== f || e[10] !== g ? (_ = g ? JCn(lVS, {
    children: [s$("button", {
      type: "button",
      className: s.className,
      style: s.style,
      "aria-label": "Undo",
      disabled: u,
      onClick: p,
      children: s$("span", {
        className: o.className,
        style: o.style,
        children: "Undo"
      })
    }), s$("button", {
      type: "button",
      className: s.className,
      style: s.style,
      "aria-label": "Cancel",
      disabled: u,
      onClick: d,
      children: s$("span", {
        className: o.className,
        style: o.style,
        children: "Cancel"
      })
    }), s$(Fn, {
      "aria-label": "Save",
      disabled: u,
      onClick: h,
      rounded: !0,
      size: "lg",
      variant: "primary",
      children: "Save"
    })]
  }) : a.map(y => f(y, n, i)), e[0] = n, e[1] = i, e[2] = s, e[3] = o, e[4] = a, e[5] = u, e[6] = d, e[7] = h, e[8] = p, e[9] = f, e[10] = g, e[11] = _) : _ = e[11];
  let b;
  return e[12] !== l.className || e[13] !== l.style || e[14] !== _ ? (b = s$("div", {
    className: l.className,
    style: l.style,
    children: _
  }), e[12] = l.className, e[13] = l.style, e[14] = _, e[15] = b) : b = e[15], b;
}
function gVS(t, e) {
  switch (t) {
    case "copyImage":
      return e ? "check" : "copy";
    case "saveImageAs":
      return "arrow-down";
  }
}
function vVS(t) {
  const e = O6a(51),
    {
      image: n,
      itemIndex: i,
      thumbnailHeight: r,
      aspectRatio: s,
      styles: o,
      onAspectRatioChange: a,
      onRemove: l,
      onBeforeRemove: c,
      onClick: u
    } = t;
  let d;
  e[0] !== r ? (d = Number.isFinite(r) ? Math.max(1, r) : 64, e[0] = r, e[1] = d) : d = e[1];
  const h = d;
  let p;
  e[2] !== s || e[3] !== h ? (p = Math.round(Math.max(40, Math.min(220, h * (s ?? 1)))), e[2] = s, e[3] = h, e[4] = p) : p = e[4];
  const g = `${p}px`,
    _ = `${h}px`;
  let b;
  if (e[5] !== o.root || e[6] !== g || e[7] !== _) {
    const Q = {
      "--ui-prompt-input-image-preview-width": g,
      "--ui-prompt-input-image-preview-height": _
    };
    b = yr({
      rootClass: "ui-prompt-input-image-preview",
      stylexStyles: [o.root, f6p],
      style: Q
    }), e[5] = o.root, e[6] = g, e[7] = _, e[8] = b;
  } else b = e[8];
  const y = b;
  let S;
  e[9] !== o.lightboxItem ? (S = yn(o.lightboxItem), e[9] = o.lightboxItem, e[10] = S) : S = e[10];
  const k = S;
  let w;
  e[11] !== o.image ? (w = yn(o.image), e[11] = o.image, e[12] = w) : w = e[12];
  const T = w;
  let I;
  e[13] !== n.id || e[14] !== c || e[15] !== l ? (I = Q => {
    Q.stopPropagation(), c?.(`image:${n.id}`, Q), l?.(n.id);
  }, e[13] = n.id, e[14] = c, e[15] = l, e[16] = I) : I = e[16];
  const A = I;
  let P;
  e[17] !== n.id || e[18] !== c || e[19] !== l ? (P = Q => {
    Q.button === 1 && l && (Q.preventDefault(), Q.stopPropagation(), c?.(`image:${n.id}`, Q), l(n.id));
  }, e[17] = n.id, e[18] = c, e[19] = l, e[20] = P) : P = e[20];
  const M = P;
  let N;
  e[21] !== n.id || e[22] !== a ? (N = Q => {
    const X = Q.currentTarget,
      ee = X.naturalWidth && X.naturalHeight ? X.naturalWidth / X.naturalHeight : void 0;
    a(n.id, ee);
  }, e[21] = n.id, e[22] = a, e[23] = N) : N = e[23];
  const O = N;
  let U;
  e[24] !== n || e[25] !== u ? (U = () => u?.(n), e[24] = n, e[25] = u, e[26] = U) : U = e[26];
  const j = n.alt ?? "View image",
    $ = n.alt ?? "Attached image";
  let H;
  e[27] !== O || e[28] !== n.url || e[29] !== T.className || e[30] !== T.style || e[31] !== $ ? (H = s$("img", {
    src: n.url,
    alt: $,
    className: T.className,
    style: T.style,
    onLoad: O
  }), e[27] = O, e[28] = n.url, e[29] = T.className, e[30] = T.style, e[31] = $, e[32] = H) : H = e[32];
  let W;
  e[33] !== s || e[34] !== i || e[35] !== k.className || e[36] !== k.style || e[37] !== U || e[38] !== j || e[39] !== H ? (W = s$(yM.GridItem, {
    className: k.className,
    style: k.style,
    onClick: U,
    itemIndex: i,
    aspectRatio: s,
    "aria-label": j,
    children: H
  }), e[33] = s, e[34] = i, e[35] = k.className, e[36] = k.style, e[37] = U, e[38] = j, e[39] = H, e[40] = W) : W = e[40];
  const z = W,
    K = `image:${n.id}`;
  let G;
  e[41] !== A || e[42] !== z || e[43] !== l ? (G = l ? s$(R6a, {
    content: s$($t, {
      name: "close",
      size: 9
    }),
    position: "top-right",
    color: "overlay",
    shape: "pill",
    size: "sm",
    onClick: A,
    "aria-label": "Remove image",
    borderColor: "var(--prompt-input-container-bg)",
    rootStyle: xae.badgeRoot,
    indicatorStyle: xae.badgeIndicator,
    children: z
  }) : z, e[41] = A, e[42] = z, e[43] = l, e[44] = G) : G = e[44];
  let Y;
  return e[45] !== M || e[46] !== y.className || e[47] !== y.style || e[48] !== K || e[49] !== G ? (Y = s$("div", {
    className: y.className,
    style: y.style,
    "data-media-preview": "",
    "data-attachment-id": K,
    onMouseDown: _VS,
    onAuxClick: M,
    children: G
  }), e[45] = M, e[46] = y.className, e[47] = y.style, e[48] = K, e[49] = G, e[50] = Y) : Y = e[50], Y;
}
function _VS(t) {
  t.button === 1 && t.preventDefault();
}
var f6p,
  xae,
  g6p,
  v6p = L({
    "PromptInputImageGrid.js"() {
      "use strict";

      E(), Za(), O_i(), P6a(), JRe(), D6a(), nVS(), Nst(), aVS(), Zu(), xd(), oka(), tka(), Sw(), f6p = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, xae = {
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
      }, g6p = 2e3;
    }
  });
import { jsx as bVS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as yVS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as SVS, forwardRef as kVS } from "./react-runtime/react/esm-index-production.js";
var B6a,
  _6p = L({
    "PromptInputModelPicker.js"() {
      "use strict";

      E(), Nst(), CRp(), B6a = SVS(kVS(function (e, n) {
        const i = yVS(21);
        let r, s, o, a, l, c;
        i[0] !== e ? ({
          onClose: r,
          onOpenChange: s,
          open: o,
          placement: a,
          tooltipPlacement: c,
          ...l
        } = e, i[0] = e, i[1] = r, i[2] = s, i[3] = o, i[4] = a, i[5] = l, i[6] = c) : (r = i[1], s = i[2], o = i[3], a = i[4], l = i[5], c = i[6]);
        const {
            setMenuOpen: u,
            defaultModelPickerPlacement: d,
            isExpanded: h
          } = OGe("PromptInput.ModelPicker"),
          p = a ?? d,
          f = c ?? (h ? "right" : "top");
        let g;
        i[7] !== r || i[8] !== u ? (g = () => {
          u(!1), r?.();
        }, i[7] = r, i[8] = u, i[9] = g) : g = i[9];
        let _;
        i[10] !== s || i[11] !== u ? (_ = y => {
          u(y), s?.(y);
        }, i[10] = s, i[11] = u, i[12] = _) : _ = i[12];
        let b;
        return i[13] !== o || i[14] !== l || i[15] !== n || i[16] !== p || i[17] !== f || i[18] !== g || i[19] !== _ ? (b = bVS(iX, {
          ref: n,
          open: o,
          placement: p,
          tooltipPlacement: f,
          triggerAppearance: "prompt",
          onClose: g,
          onOpenChange: _,
          ...l
        }), i[13] = o, i[14] = l, i[15] = n, i[16] = p, i[17] = f, i[18] = g, i[19] = _, i[20] = b) : b = i[20], b;
      }));
    }
  });
import { jsx as Mwt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as b6p } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Dwt({
  variant: t,
  isExpanded: e,
  size: n,
  state: i,
  color: r
}) {
  const s = t !== "expanded";
  return [mFe.root, n === "md" ? mFe.sizeMd : mFe.sizeSm, i === "active" && mFe.active, i === "active" && r === "yellow" && mFe.activeYellow, i === "active" && r === "red" && mFe.activeRed, i === "active" && r === "green" && mFe.activeGreen, i === "disabled" && mFe.disabled, i === "stop" && mFe.stop, s && !e && mFe.compact];
}
function Azr(t) {
  const e = b6p(5),
    {
      kind: n,
      size: i
    } = t,
    r = i === void 0 ? "md" : i;
  if (n === "stop") {
    const l = r === "sm" ? "xl" : "2xl";
    let c;
    return e[0] !== l ? (c = Mwt($t, {
      "aria-hidden": !0,
      name: "stop-circle",
      size: l,
      variant: "filled"
    }), e[0] = l, e[1] = c) : c = e[1], c;
  }
  const s = n === "save" ? "check" : "arrow-up",
    o = r === "sm" ? "xs" : "sm";
  let a;
  return e[2] !== s || e[3] !== o ? (a = Mwt($t, {
    "aria-hidden": !0,
    name: s,
    size: o,
    variant: "filled"
  }), e[2] = s, e[3] = o, e[4] = a) : a = e[4], a;
}
function y6p(t) {
  const e = b6p(40),
    {
      hasContent: n,
      isRunning: i,
      onSubmit: r,
      onStop: s,
      color: o,
      tooltipTitle: a,
      tooltipShortcut: l,
      tooltipPlacement: c
    } = t,
    u = c === void 0 ? "bottom" : c,
    d = OGe("PromptInput.SubmitButton"),
    h = n ?? d.hasContent,
    p = i ?? d.isRunning,
    f = d.onSubmit,
    g = d.onStop,
    _ = d.getSubmitData,
    b = d.variant,
    y = d.isExpanded;
  let S;
  e[0] !== f || e[1] !== _ || e[2] !== r ? (S = () => {
    if (r) r();else if (f) {
      const z = performance.now(),
        K = _();
      K.submitEntry = "click", K.submitRequestedAt = z, f(K);
    }
  }, e[0] = f, e[1] = _, e[2] = r, e[3] = S) : S = e[3];
  const k = S;
  let w;
  e[4] !== g || e[5] !== s ? (w = () => {
    s ? s() : g?.();
  }, e[4] = g, e[5] = s, e[6] = w) : w = e[6];
  const T = w;
  if (p && !h) {
    let z;
    e[7] !== o || e[8] !== y || e[9] !== b ? (z = yr({
      rootClass: "ui-prompt-input-submit-button",
      stylexStyles: Dwt({
        variant: b,
        isExpanded: y,
        size: "md",
        state: "stop",
        color: o
      })
    }), e[7] = o, e[8] = y, e[9] = b, e[10] = z) : z = e[10];
    const K = z;
    let G;
    e[11] === Symbol.for("react.memo_cache_sentinel") ? (G = Mwt(Azr, {
      kind: "stop",
      size: "md"
    }), e[11] = G) : G = e[11];
    let Y;
    return e[12] !== o || e[13] !== T || e[14] !== K.className || e[15] !== K.style ? (Y = Mwt("button", {
      type: "button",
      onClick: T,
      className: K.className,
      style: K.style,
      "data-component": "prompt-input-submit-button",
      "data-state": "stop",
      "data-size": "md",
      "data-color": o,
      "aria-label": "Stop generation",
      children: G
    }), e[12] = o, e[13] = T, e[14] = K.className, e[15] = K.style, e[16] = Y) : Y = e[16], Y;
  }
  const I = !h,
    A = h ? "active" : "disabled";
  let P;
  e[17] !== A || e[18] !== o || e[19] !== y || e[20] !== b ? (P = yr({
    rootClass: "ui-prompt-input-submit-button",
    stylexStyles: Dwt({
      variant: b,
      isExpanded: y,
      size: "md",
      state: A,
      color: o
    })
  }), e[17] = A, e[18] = o, e[19] = y, e[20] = b, e[21] = P) : P = e[21];
  const M = P;
  let N;
  e[22] !== k || e[23] !== I ? (N = () => {
    I || k();
  }, e[22] = k, e[23] = I, e[24] = N) : N = e[24];
  const O = I || void 0;
  let U;
  e[25] === Symbol.for("react.memo_cache_sentinel") ? (U = Mwt(Azr, {
    kind: "send",
    size: "md"
  }), e[25] = U) : U = e[25];
  let j;
  e[26] !== A || e[27] !== o || e[28] !== M.className || e[29] !== M.style || e[30] !== N || e[31] !== O ? (j = Mwt("button", {
    type: "button",
    onClick: N,
    "aria-disabled": O,
    className: M.className,
    style: M.style,
    "data-component": "prompt-input-submit-button",
    "data-state": A,
    "data-size": "md",
    "data-color": o,
    "aria-label": "Send message",
    children: U
  }), e[26] = A, e[27] = o, e[28] = M.className, e[29] = M.style, e[30] = N, e[31] = O, e[32] = j) : j = e[32];
  const $ = j;
  if (!a && !l) return $;
  let H;
  e[33] !== l || e[34] !== a ? (H = Mwt(to, {
    title: a,
    shortcut: l
  }), e[33] = l, e[34] = a, e[35] = H) : H = e[35];
  let W;
  return e[36] !== $ || e[37] !== H || e[38] !== u ? (W = Mwt(Cs, {
    content: H,
    offset: 6,
    placement: u,
    sameAxisOnly: !0,
    children: $
  }), e[36] = $, e[37] = H, e[38] = u, e[39] = W) : W = e[39], W;
}
var mFe,
  S6p = L({
    "PromptInputSubmitButton.js"() {
      "use strict";

      E(), Nst(), xd(), Zu(), tL(), mFe = {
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
import { jsx as U6a } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as j6a } from "./react-runtime/react/esm-compiler-runtime-production.js";
function $6a({
  variant: t,
  isExpanded: e
}) {
  const n = t !== "expanded",
    i = n && !e;
  return {
    root: [fFe.root, i && fFe.compact],
    left: [fFe.slot, fFe.left, i && fFe.leftCollapsedHidesUntagged, i && fFe.compactSlot],
    right: [fFe.slot, fFe.right, i && fFe.compactSlot, n && e && fFe.expandedRightGap]
  };
}
function k6p(t) {
  const e = j6a(10),
    {
      children: n,
      className: i,
      onMouseDown: r
    } = t,
    {
      isDynamicIslandActive: s,
      isExpanded: o,
      variant: a
    } = OGe("PromptInput.Toolbar");
  if (a === "dynamic-island" && !s) return null;
  let l;
  if (e[0] !== i || e[1] !== o || e[2] !== a) {
    const d = $6a({
      variant: a,
      isExpanded: o
    });
    l = yr({
      rootClass: "ui-prompt-input-toolbar",
      stylexStyles: d.root,
      className: i
    }), e[0] = i, e[1] = o, e[2] = a, e[3] = l;
  } else l = e[3];
  const c = l;
  let u;
  return e[4] !== c.className || e[5] !== c.style || e[6] !== n || e[7] !== r || e[8] !== a ? (u = U6a("div", {
    className: c.className,
    "data-component": "prompt-input-toolbar",
    style: c.style,
    "data-variant": a,
    onMouseDown: r,
    children: n
  }), e[4] = c.className, e[5] = c.style, e[6] = n, e[7] = r, e[8] = a, e[9] = u) : u = e[9], u;
}
function w6p(t) {
  const e = j6a(10),
    {
      children: n,
      className: i,
      rootStyle: r
    } = t,
    {
      isExpanded: s,
      stylexStyles: o,
      variant: a
    } = OGe("PromptInput.Toolbar.Left");
  let l;
  if (e[0] !== i || e[1] !== s || e[2] !== r || e[3] !== o?.toolbarLeft || e[4] !== a) {
    const d = $6a({
      variant: a,
      isExpanded: s
    });
    l = yr({
      rootClass: "ui-prompt-input-toolbar__left",
      stylexStyles: [d.left, o?.toolbarLeft, r],
      className: i
    }), e[0] = i, e[1] = s, e[2] = r, e[3] = o?.toolbarLeft, e[4] = a, e[5] = l;
  } else l = e[5];
  const c = l;
  let u;
  return e[6] !== c.className || e[7] !== c.style || e[8] !== n ? (u = U6a("div", {
    className: c.className,
    "data-component": "prompt-input-toolbar-left",
    style: c.style,
    children: n
  }), e[6] = c.className, e[7] = c.style, e[8] = n, e[9] = u) : u = e[9], u;
}
function C6p(t) {
  const e = j6a(10),
    {
      children: n,
      className: i,
      rootStyle: r
    } = t,
    {
      isExpanded: s,
      stylexStyles: o,
      variant: a
    } = OGe("PromptInput.Toolbar.Right");
  let l;
  if (e[0] !== i || e[1] !== s || e[2] !== r || e[3] !== o?.toolbarRight || e[4] !== a) {
    const d = $6a({
      variant: a,
      isExpanded: s
    });
    l = yr({
      rootClass: "ui-prompt-input-toolbar__right",
      stylexStyles: [d.right, o?.toolbarRight, r],
      className: i
    }), e[0] = i, e[1] = s, e[2] = r, e[3] = o?.toolbarRight, e[4] = a, e[5] = l;
  } else l = e[5];
  const c = l;
  let u;
  return e[6] !== c.className || e[7] !== c.style || e[8] !== n ? (u = U6a("div", {
    className: c.className,
    "data-component": "prompt-input-toolbar-right",
    style: c.style,
    children: n
  }), e[6] = c.className, e[7] = c.style, e[8] = n, e[9] = u) : u = e[9], u;
}
var fFe,
  T6p = L({
    "PromptInputToolbar.js"() {
      "use strict";

      E(), Nst(), Zu(), fFe = {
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
function $Ge(t) {
  return pWS(t.state.doc);
}
var E6p = L({
  "prompt-input-editor-text.js"() {
    "use strict";

    E(), Fqr();
  }
});
import { c as wVS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as B1i, useRef as mGt, useEffect as I6p, useLayoutEffect as Rzr } from "./react-runtime/react/esm-index-production.js";
function x6p(t, e, n) {
  return t.animate([{
    height: `${e}px`,
    minHeight: `${e}px`
  }, {
    height: `${n}px`,
    minHeight: `${n}px`
  }], R6p);
}
function A6p(t, e, n, i) {
  let r = !1;
  const s = () => {
      r || t.current !== e || (r = !0, t.current = null, n?.());
    },
    o = () => {
      r || t.current !== e || (r = !0, t.current = null, i?.());
    };
  return e.addEventListener("finish", s), e.addEventListener("cancel", o), () => {
    e.removeEventListener("finish", s), e.removeEventListener("cancel", o), !(r || t.current !== e) && (r = !0, t.current = null, e.cancel(), i?.());
  };
}
function CVS(t) {
  t?.commands.blur();
}
function TVS(t) {
  const e = wVS(64),
    {
      activity: n,
      containerRef: i,
      editor: r,
      isExpanded: s,
      setIsFocused: o,
      variant: a
    } = t,
    [l, c] = B1i(!1),
    [u, d] = B1i(!1),
    [h, p] = B1i(null),
    [f, g] = B1i(!1),
    [_, b] = B1i(!1),
    y = mGt(null),
    S = mGt(null),
    k = mGt(null),
    w = mGt(!1),
    T = mGt(!1),
    I = mGt(null),
    A = mGt(!1),
    P = vWe();
  let M;
  e[0] !== i ? (M = () => {
    const Ce = i.current?.getBoundingClientRect().height,
      De = I.current;
    return Math.max(Ce ?? 0, De ?? 0) || null;
  }, e[0] = i, e[1] = M) : M = e[1];
  const N = M;
  let O;
  e[2] !== N ? (O = () => {
    p(N()), d(!0);
  }, e[2] = N, e[3] = O) : O = e[3];
  const U = O;
  let j;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (j = () => {
    b(!0);
  }, e[4] = j) : j = e[4];
  const $ = j;
  let H;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (H = () => {
    b(!1);
  }, e[5] = H) : H = e[5];
  const W = H;
  let z;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (z = () => {
    b(!1);
  }, e[6] = z) : z = e[6];
  const K = z,
    G = a === "dynamic-island",
    Y = G && !n.forceInactive && (n.focused || n.trayOpen || n.childMenuOpen || n.hostKeepActive || l),
    Q = G && u && s && !Y;
  let X;
  e[7] !== s || e[8] !== N || e[9] !== o || e[10] !== a ? (X = Ce => {
    a === "dynamic-island" && (Ce ? (c(!1), d(!1), p(null), A.current = !0) : A.current && (s && p(N()), c(!0))), o(Ce);
  }, e[7] = s, e[8] = N, e[9] = o, e[10] = a, e[11] = X) : X = e[11];
  const ee = X;
  let te, ie;
  e[12] !== n.focused || e[13] !== Y || e[14] !== s || e[15] !== a ? (te = () => {
    if (a !== "dynamic-island") {
      c(!1), d(!1), p(null), w.current = !1, g(!1), K(), A.current = n.focused;
      return;
    }
    if (s || (d(!1), p(null)), Y || (w.current = !1, g(!1)), n.focused) {
      c(!1), d(!1), p(null), A.current = !0;
      return;
    }
    A.current = !1;
  }, ie = [n.focused, K, Y, s, a], e[12] = n.focused, e[13] = Y, e[14] = s, e[15] = a, e[16] = te, e[17] = ie) : (te = e[16], ie = e[17]), I6p(te, ie);
  let re, se;
  e[18] !== Y || e[19] !== f || e[20] !== P ? (se = () => {
    if (!(!Y || !f)) return P.request(() => {
      w.current = !1, g(!1);
    }), P.dispose;
  }, re = [Y, f, P], e[18] = Y, e[19] = f, e[20] = P, e[21] = re, e[22] = se) : (re = e[21], se = e[22]), I6p(se, re);
  let oe;
  e[23] !== U || e[24] !== r || e[25] !== Y || e[26] !== s || e[27] !== o || e[28] !== a ? (oe = Ce => {
    a === "dynamic-island" && (!Y && !Ce?.force || (CVS(r), s && U(), c(!1), o(!1), w.current = !1, g(!1), A.current = !1));
  }, e[23] = U, e[24] = r, e[25] = Y, e[26] = s, e[27] = o, e[28] = a, e[29] = oe) : oe = e[29];
  const le = oe;
  let ce, ae;
  e[30] !== i || e[31] !== Y || e[32] !== s || e[33] !== a ? (ce = () => {
    if (a === "dynamic-island" && Y && s && i.current) {
      const Ce = i.current.getBoundingClientRect().height;
      Ce > 0 && (I.current = Ce);
    }
  }, ae = [i, Y, s, a], e[30] = i, e[31] = Y, e[32] = s, e[33] = a, e[34] = ce, e[35] = ae) : (ce = e[34], ae = e[35]), Rzr(ce, ae);
  let de, ue;
  e[36] !== h || e[37] !== i || e[38] !== Q || e[39] !== a ? (de = () => {
    const Ce = i.current;
    if (a !== "dynamic-island" || !Q || h === null || !Ce) return;
    const De = Ce.getBoundingClientRect().height;
    if (h <= De + 1) {
      d(!1), p(null);
      return;
    }
    y.current?.cancel(), $();
    const Re = x6p(Ce, h, De);
    return y.current = Re, A6p(y, Re, () => {
      d(!1), p(null), W();
    }, W);
  }, ue = [$, h, i, W, Q, a], e[36] = h, e[37] = i, e[38] = Q, e[39] = a, e[40] = de, e[41] = ue) : (de = e[40], ue = e[41]), Rzr(de, ue);
  let pe, me;
  e[42] !== i || e[43] !== Y || e[44] !== a ? (pe = () => {
    if (a !== "dynamic-island") {
      S.current?.cancel(), S.current = null, k.current = null, K();
      return;
    }
    const Ce = i.current,
      De = k.current;
    if (!Y || De === null || !Ce) {
      Y || (k.current = null);
      return;
    }
    k.current = null;
    const Re = Ce.getBoundingClientRect().height;
    if (Re <= De.height + 1) return;
    S.current?.cancel(), $();
    const Me = x6p(Ce, De.height, Re);
    return S.current = Me, A6p(S, Me, () => {
      W();
    }, W);
  }, me = [$, K, i, W, Y, a], e[42] = i, e[43] = Y, e[44] = a, e[45] = pe, e[46] = me) : (pe = e[45], me = e[46]), Rzr(pe, me);
  let fe, be;
  e[47] !== r || e[48] !== Y || e[49] !== a ? (fe = () => {
    if (a !== "dynamic-island") {
      T.current = !1;
      return;
    }
    if (!Y) {
      T.current = !1;
      return;
    }
    !T.current || !r || (T.current = !1, r.view.focus());
  }, be = [r, Y, a], e[47] = r, e[48] = Y, e[49] = a, e[50] = fe, e[51] = be) : (fe = e[50], be = e[51]), Rzr(fe, be);
  let ge;
  e[52] !== i ? (ge = Ce => {
    const De = i.current;
    if (Ce?.activation === "instant") S.current?.cancel(), k.current = null, w.current = !0, K(), g(!0);else {
      w.current = !1;
      const Re = De?.getBoundingClientRect();
      k.current = Re ? {
        height: Re.height
      } : null, g(!1);
    }
  }, e[52] = i, e[53] = ge) : ge = e[53];
  const _e = ge;
  let Ee;
  e[54] !== _e ? (Ee = Ce => {
    Ce?.activation === "instant" || k.current === null && !w.current ? _e(Ce) : g(w.current), T.current = !0, c(!0);
  }, e[54] = _e, e[55] = Ee) : Ee = e[55];
  const ye = Ee;
  let Te;
  return e[56] !== le || e[57] !== Y || e[58] !== Q || e[59] !== f || e[60] !== _ || e[61] !== ee || e[62] !== ye ? (Te = {
    deactivate: le,
    isActive: Y,
    isCollapsing: Q,
    isTransitionSuppressed: f,
    isTransitioning: _,
    setFocused: ee,
    startActivation: ye
  }, e[56] = le, e[57] = Y, e[58] = Q, e[59] = f, e[60] = _, e[61] = ee, e[62] = ye, e[63] = Te) : Te = e[63], Te;
}
var R6p,
  EVS = L({
    "use-dynamic-island-controller.js"() {
      "use strict";

      E(), MLr(), R6p = {
        duration: 150,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)"
      };
    }
  });
import { c as IVS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as U1i, useId as xVS } from "./react-runtime/react/esm-index-production.js";
function fGt() {
  const t = IVS(10),
    [e, n] = U1i(""),
    [i, r] = U1i(null),
    [s, o] = U1i(0),
    [a, l] = U1i(!1),
    [c, u] = U1i(AVS),
    d = xVS();
  let h;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (h = S => {
    l(!0), o(S);
  }, t[0] = h) : h = t[0];
  const p = h;
  let f;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (f = S => {
    S !== null && (l(!1), o(S));
  }, t[1] = f) : f = t[1];
  const g = f;
  let _;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (_ = S => {
    n(""), r(null), (S?.expandedSections ?? !0) && u(new Set());
  }, t[2] = _) : _ = t[2];
  const b = _;
  let y;
  return t[3] !== c || t[4] !== a || t[5] !== d || t[6] !== i || t[7] !== e || t[8] !== s ? (y = {
    query: e,
    setQuery: n,
    position: i,
    setPosition: r,
    selectedIndex: s,
    setSelectedIndexFromKeyboard: p,
    setSelectedIndexFromPointer: g,
    expandedSections: c,
    setExpandedSections: u,
    isKeyboardNav: a,
    listboxId: d,
    reset: b
  }, t[3] = c, t[4] = a, t[5] = d, t[6] = i, t[7] = e, t[8] = s, t[9] = y) : y = t[9], y;
}
function AVS() {
  return new Set();
}
var P6p = L({
  "use-prompt-input-suggestion-menu-state.js"() {
    "use strict";

    E();
  }
});
import { jsxs as RVS, Fragment as PVS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as MVS } from "./react-runtime/react/esm-compiler-runtime-production.js";