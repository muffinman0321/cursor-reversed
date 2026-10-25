var _bp,
  ORa,
  w$r,
  FRa,
  hwn,
  C$r,
  nTS = L({
    "compact-file-tree.js"() {
      "use strict";

      E(), wRa(), V_p(), ebp(), d$r(), NRa(), Zu(), y2(), _bp = {
        kJcbqH: "ui-16fucec",
        kn1fP1: "ui-3b2oae",
        $$css: !0
      }, ORa = 12, w$r = "var(--ui-file-tree-sticky-fade, 12px)", FRa = {
        base: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-gt1mqo",
          kaRX1h: "ui-hlp2gg",
          k7shQP: "ui-i5y0ii",
          $$css: !0
        },
        virtualized: {
          kZKoxP: "ui-5yr21d",
          kAzted: "ui-2lwn1j",
          kVAEAm: "ui-1n2onr6",
          kOIVth: "ui-xhr3t",
          $$css: !0
        }
      }, hwn = {
        spacerContainer: {
          kAzted: "ui-1us19tq",
          $$css: !0
        },
        spacer: {
          kVAEAm: "ui-1n2onr6",
          kAzted: "ui-1us19tq",
          $$css: !0
        },
        stickyContainer: {
          kVAEAm: "ui-10l6tqk",
          k87sOh: "ui-13vifvy",
          kbCHJM: "ui-7emjjn",
          kCIrl2: "ui-1se5ioe",
          kY2c9j: "ui-htitgo",
          kZKoxP: "ui-qtp20y",
          kfzvcC: "ui-47corl",
          $$css: !0
        },
        stickyRow: {
          kVAEAm: "ui-10l6tqk",
          kbCHJM: "ui-u96u03",
          kCIrl2: "ui-3m8u43",
          kfzvcC: "ui-67bb7w",
          $$css: !0
        },
        stickyOcclusionMask: t => [_bp, {
          kX1K2I: t != null ? "ui-wjwp01" : t,
          kAExgp: t != null ? "ui-11jd449" : t,
          $$css: !0
        }, {
          "--x-maskImage": t ?? void 0,
          "--x-WebkitMaskImage": t ?? void 0
        }]
      }, C$r = QCS(function ({
        files: e,
        tone: n = "default",
        stylexStyles: i,
        activeFilePath: r,
        maxHeight: s,
        onFileClick: o,
        getFileHref: a,
        onVisibleRowCountChange: l,
        onItemContextMenu: c,
        draggable: u,
        getDragData: d,
        onItemRefChange: h,
        indentStep: p,
        rowHeightPx: f = dwn,
        fileIconVariant: g,
        collapseSingleChildDirectories: _ = !0,
        renderLeadingAccessory: b,
        renderTrailingAccessory: y,
        renderTrailingAction: S,
        isRowDisabled: k,
        pathLabelTooltip: w = "tooltip",
        stickyHeaders: T = !0,
        animateFolderToggles: I = !1
      }) {
        const A = f + ZHt,
          P = gbp(() => new J_p(), []);
        S$r(() => P.setFiles(e, {
          collapseSingleChildDirectories: _
        })), k$r(() => {
          P.setFiles(e, {
            collapseSingleChildDirectories: _
          });
        }, [P, e, _]);
        const M = yGe(qe => P.subscribe(qe), [P]),
          N = ZCS(M, () => P.getVisibleRows());
        k$r(() => {
          l?.(P.getVisibleRows().length);
        }, [P, l, N.length, e, _]);
        const O = JCS(),
          U = LRa(null),
          j = LRa(null),
          [$, H] = S$r(0),
          [W, z] = S$r(0),
          K = LRa({
            scrollTop: 0,
            viewportHeight: 0
          });
        k$r(() => {
          K.current = {
            scrollTop: $,
            viewportHeight: W
          };
        }, [$, W]);
        const [G, Y] = S$r({
          isAtTop: !0,
          isAtBottom: !0
        });
        k$r(() => {
          const qe = U.current?.viewportElement;
          if (!qe) return;
          const Ue = () => {
              H(qe.scrollTop), z(qe.clientHeight);
            },
            Pe = () => {
              H(qe.scrollTop);
            };
          Ue(), qe.addEventListener("scroll", Pe, {
            passive: !0
          });
          const Oe = new ResizeObserver(Ue);
          return Oe.observe(qe), () => {
            qe.removeEventListener("scroll", Pe), Oe.disconnect();
          };
        }, []), vbp(() => {
          const qe = N.length * A,
            Ue = K.current;
          if (Ue.scrollTop <= Math.max(0, qe - Ue.viewportHeight)) return;
          const Pe = U.current?.viewportElement;
          if (!Pe) return;
          const Oe = Math.max(0, Math.max(qe, Pe.scrollHeight) - Pe.clientHeight);
          Pe.scrollTop > Oe && (Pe.scrollTop = Oe, H(Oe));
        }, [A, N.length]);
        const {
            startIndex: Q,
            endIndex: X,
            totalHeight: ee
          } = tTS({
            rowCount: N.length,
            scrollTop: $,
            viewportHeight: W > 0 ? W : A * 24,
            rowHeight: A,
            overscan: ORa
          }),
          {
            animation: te,
            attachRun: ie,
            attachSpacer: re,
            onWillToggle: se
          } = W_p({
            enabled: I,
            rowPitch: A,
            visibleRows: N
          }),
          oe = te !== null && te.runStartIndex >= Q ? te : null,
          le = oe?.kind === "expand" ? Math.min(N.length, X + oe.runLength) : X,
          ce = N.slice(Q, le),
          ae = gbp(() => T ? F_p({
            visibleRows: N,
            scrollTop: $,
            viewportHeight: W,
            rowHeight: A,
            isExpanded: qe => P.isOpen(qe)
          }) : [], [P, A, $, T, W, N]),
          de = ae.length > 0 ? Math.max(...ae.map(qe => qe.top)) + A : 0,
          ue = yGe(qe => {
            Y(Ue => Ue.isAtTop === qe.isAtTop && Ue.isAtBottom === qe.isAtBottom ? Ue : {
              isAtTop: qe.isAtTop,
              isAtBottom: qe.isAtBottom
            });
          }, []),
          pe = yGe(qe => {
            const Ue = U.current?.viewportElement;
            if (!qe || !Ue) return;
            const Pe = ({
                deltaY: xe,
                deltaX: lt
              }) => {
                const He = Ue.scrollHeight - Ue.clientHeight;
                if (He <= 0 || xe === 0) return !1;
                const Ne = Ue.scrollTop,
                  tt = Ne <= 0 && xe < 0,
                  ot = Ne >= He - .5 && xe > 0;
                return tt || ot ? !1 : (Ue.scrollBy({
                  top: xe,
                  left: lt
                }), !0);
              },
              Oe = xe => {
                switch (xe.deltaMode) {
                  case WheelEvent.DOM_DELTA_LINE:
                    return A;
                  case WheelEvent.DOM_DELTA_PAGE:
                    return Ue.clientHeight;
                  default:
                    return 1;
                }
              },
              Je = xe => {
                const lt = Oe(xe);
                Pe({
                  deltaY: xe.deltaY * lt,
                  deltaX: xe.deltaX * lt
                }) && xe.preventDefault();
              },
              it = 8;
            let rt = null,
              Ke = null,
              nt = !1;
            const ze = xe => {
                rt = xe.touches[0]?.clientY ?? null, Ke = rt, nt = !1;
              },
              ct = xe => {
                const lt = xe.touches[0]?.clientY;
                if (rt === null || Ke === null || lt === void 0 || !nt && Math.abs(lt - rt) < it) return;
                nt = !0;
                const He = Ke - lt;
                Ke = lt, Pe({
                  deltaY: He,
                  deltaX: 0
                }) && xe.preventDefault();
              },
              ht = () => {
                rt = null, Ke = null, nt = !1;
              };
            return qe.addEventListener("wheel", Je, {
              passive: !1
            }), qe.addEventListener("touchstart", ze, {
              passive: !0
            }), qe.addEventListener("touchmove", ct, {
              passive: !1
            }), qe.addEventListener("touchend", ht, {
              passive: !0
            }), () => {
              qe.removeEventListener("wheel", Je), qe.removeEventListener("touchstart", ze), qe.removeEventListener("touchmove", ct), qe.removeEventListener("touchend", ht);
            };
          }, [A]),
          me = yGe(qe => {
            const Ue = U.current?.viewportElement;
            if (!Ue) return;
            const Pe = qe * A,
              Oe = Pe + A;
            Pe < Ue.scrollTop ? Ue.scrollTop = Pe : Oe > Ue.scrollTop + Ue.clientHeight && (Ue.scrollTop = Oe - Ue.clientHeight), H(Ue.scrollTop);
          }, [A]),
          fe = yGe(qe => {
            if (P.focusPath(qe)) {
              j.current = null;
              return;
            }
            j.current = qe, requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                const Ue = j.current;
                Ue === qe && (P.focusPath(Ue), j.current = null);
              });
            });
          }, [P]);
        vbp(() => {
          const qe = j.current;
          qe && (N.some(Ue => Ue.node.path === qe) || (j.current = null));
        }, [N]);
        const be = yGe((qe, Ue) => {
            h?.(qe, Ue), Ue ? (P.register(qe, Ue), j.current === qe && P.focusPath(qe) && (j.current = null)) : P.unregister(qe);
          }, [P, h]),
          ge = yGe(qe => {
            const Ue = P.getAdjacentVisiblePath(qe, 1);
            Ue && (me(Ue.index), fe(Ue.path));
          }, [P, fe, me]),
          _e = yGe(qe => {
            const Ue = P.getAdjacentVisiblePath(qe, -1);
            Ue && (me(Ue.index), fe(Ue.path));
          }, [P, fe, me]),
          Ee = yGe(qe => {
            se(qe), P.toggleOpen(qe);
          }, [P, se]),
          ye = yGe((qe, Ue, Pe) => {
            Ue ? (se(qe), P.toggleOpen(qe)) : o?.(qe, Pe);
          }, [P, o, se]),
          Te = (qe, Ue) => {
            const {
                node: Pe,
                depth: Oe
              } = qe,
              Je = !!Pe.children,
              it = Je ? P.isOpen(Pe.path) : !1,
              rt = k?.(Pe.path, Je) ?? !1,
              Ke = d?.(Pe.path, Je),
              nt = {
                node: Pe,
                depth: Oe,
                isDirectory: Je,
                isOpen: it
              };
            return Y0t(eWt, {
              node: Pe,
              tone: n,
              status: Pe.status,
              ignored: Pe.ignored,
              depth: Oe,
              indentStep: p,
              rowHeightPx: f,
              fileIconVariant: g,
              fileHref: Je ? void 0 : a?.(Pe.path),
              leadingAccessory: b?.(nt),
              trailingAccessory: y?.(nt),
              trailingAction: S?.(nt),
              disabled: rt,
              isActive: r === Pe.path,
              isOpen: it,
              onRowClick: ye,
              onToggle: Je ? Ee : void 0,
              onContextMenu: c,
              draggable: !rt && Ue?.register !== !1 && !!u && (d === void 0 || Ke !== void 0),
              dragData: Ke,
              treeId: O,
              onFocusNext: ge,
              onFocusPrev: _e,
              onRegister: Ue?.register === !1 ? void 0 : be,
              pathLabelTooltip: w
            }, Ue?.keyPrefix ? `${Ue.keyPrefix}-${Pe.path}` : Pe.path);
          },
          Ce = yr({
            rootClass: "ui-compact-file-tree",
            stylexStyles: [FRa.base, FRa.virtualized, i?.root]
          }),
          De = yr({
            rootClass: "ui-compact-file-tree__virtual-spacer-container",
            stylexStyles: [hwn.spacerContainer, i?.spacerContainer]
          }),
          Re = yr({
            rootClass: "ui-compact-file-tree__virtual-spacer",
            stylexStyles: hwn.spacer,
            style: {
              height: ee
            }
          }),
          Me = {
            className: "ui-10l6tqk ui-u96u03 ui-3m8u43 ui-13vifvy ui-78zum5 ui-dt5ytf ui-gt1mqo ui-hlp2gg ui-i5y0ii"
          },
          Fe = yr({
            rootClass: "ui-compact-file-tree__sticky-container",
            stylexStyles: [hwn.stickyContainer, i?.stickyContainer]
          }),
          we = yr({
            rootClass: "ui-compact-file-tree__sticky-row",
            stylexStyles: hwn.stickyRow
          }),
          $e = yr({
            rootClass: "ui-compact-file-tree__toggle-run",
            stylexStyles: H_p()
          }),
          Le = () => {
            if (!oe) return null;
            const qe = oe.runStartIndex,
              Ue = Math.min(qe, le),
              Pe = oe.kind === "collapse",
              Oe = Math.ceil(($ + (W > 0 ? W : A * 24)) / A) + ORa,
              Je = Pe ? oe.exitRows.slice(0, Math.max(0, Oe - qe)) : N.slice(Ue, Math.min(qe + oe.runLength, le)),
              it = Pe ? N.slice(Ue, le) : N.slice(Math.min(qe + oe.runLength, le), le);
            return YCS(XCS, {
              children: [N.slice(Q, Ue).map(rt => Te(rt)), Y0t("div", {
                ref: ie,
                "aria-hidden": Pe || void 0,
                className: $e.className,
                style: $e.style,
                children: Je.map(rt => Te(rt, Pe ? {
                  keyPrefix: "exit-row",
                  register: !1
                } : void 0))
              }), it.map(rt => Te(rt))]
            });
          };
        return Y0t(Uf, {
          className: Ce.className,
          contentStyle: i?.scrollContent,
          "data-tone": n === "default" ? void 0 : n,
          height: s !== void 0 ? "auto" : "100%",
          maxHeight: s,
          allowScrollChaining: s === "none",
          overlay: ae.length > 0 ? Y0t("div", {
            ref: pe,
            className: Fe.className,
            style: Fe.style,
            children: ae.map((qe, Ue) => {
              const Pe = Math.max(0, Ue * A - qe.top),
                Oe = Pe > 0 ? `linear-gradient(to bottom, transparent ${Pe}px, black ${Pe + 8}px)` : void 0;
              return Y0t("div", {
                className: we.className,
                style: {
                  ...we.style,
                  top: qe.top,
                  height: A,
                  clipPath: Pe > 0 ? `inset(${Pe}px 0 0 0)` : void 0,
                  maskImage: Oe,
                  WebkitMaskImage: Oe
                },
                children: Te(qe.row, {
                  keyPrefix: "sticky-row",
                  register: !1
                })
              }, `sticky-${qe.row.node.path}`);
            })
          }) : void 0,
          ref: U,
          style: Ce.style,
          onScrollStateChange: ue,
          viewportStyle: [de > 0 || !G.isAtTop && $ > 5 || !G.isAtBottom ? hwn.stickyOcclusionMask(eTS({
            stackBottom: de,
            topFade: !G.isAtTop && $ > 5,
            bottomFade: !G.isAtBottom
          })) : null, i?.scrollViewport],
          children: Y0t("div", {
            className: De.className,
            style: De.style,
            children: Y0t("div", {
              ref: re,
              className: Re.className,
              style: Re.style,
              children: Y0t("div", {
                className: Me.className,
                role: "tree",
                onMouseLeave: () => {
                  const qe = document.activeElement;
                  qe instanceof HTMLElement && qe.classList.contains("ui-file-tree-entry") && qe.blur();
                },
                style: {
                  ...Me.style,
                  transform: `translateY(${Q * A}px)`
                },
                children: oe ? Le() : ce.map(qe => Te(qe))
              })
            })
          })
        });
      });
    }
  });
import { jsx as BRa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as iTS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as rTS, useState as sTS, useId as oTS } from "./react-runtime/react/esm-index-production.js";
function bbp(t) {
  const e = iTS(50);
  let n, i, r, s, o, a, l, c, u, d, h, p, f;
  e[0] !== t ? ({
    variant: c,
    divider: u,
    size: d,
    open: h,
    onOpenChange: r,
    stickyHeader: p,
    stickyTop: f,
    rootStyle: a,
    className: i,
    style: l,
    children: n,
    ref: o,
    ...s
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p, e[13] = f) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12], f = e[13]);
  const g = c === void 0 ? "default" : c,
    _ = u === void 0 ? "none" : u,
    b = d === void 0 ? "base" : d,
    y = h === void 0 ? "always" : h,
    S = p === void 0 ? !1 : p,
    k = f === void 0 ? 0 : f,
    w = y !== "always",
    T = typeof y == "boolean",
    [I, A] = sTS(!0),
    P = oTS(),
    M = w ? T ? y : I : !0,
    N = g === "borderless" ? T$r.borderless : null,
    O = _ === "bottom" ? T$r.dividerBottom : null;
  let U;
  e[14] !== i || e[15] !== a || e[16] !== l || e[17] !== N || e[18] !== O ? (U = yr({
    rootClass: "ui-card",
    stylexStyles: [T$r.base, N, O, a],
    className: i,
    style: l
  }), e[14] = i, e[15] = a, e[16] = l, e[17] = N, e[18] = O, e[19] = U) : U = e[19];
  const j = U;
  let $;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? ($ = {
    className: "ui-9f619 ui-1n2onr6"
  }, e[20] = $) : $ = e[20];
  const H = $;
  let W;
  e[21] !== w || e[22] !== T || e[23] !== M || e[24] !== r ? (W = () => {
    if (!w) return;
    const re = !M;
    T || A(re), r?.(re);
  }, e[21] = w, e[22] = T, e[23] = M, e[24] = r, e[25] = W) : W = e[25];
  const z = W,
    K = w ? P : void 0;
  let G;
  e[26] !== w || e[27] !== M || e[28] !== b || e[29] !== S || e[30] !== k || e[31] !== K || e[32] !== z || e[33] !== g ? (G = {
    isOpen: M,
    collapsible: w,
    contentId: K,
    toggle: z,
    size: b,
    variant: g,
    stickyHeader: S,
    stickyTop: k
  }, e[26] = w, e[27] = M, e[28] = b, e[29] = S, e[30] = k, e[31] = K, e[32] = z, e[33] = g, e[34] = G) : G = e[34];
  const Y = g ?? "default",
    Q = w || void 0,
    X = w ? String(M) : void 0;
  let ee;
  e[35] !== n ? (ee = BRa("div", {
    className: H.className,
    style: H.style,
    children: n
  }), e[35] = n, e[36] = ee) : ee = e[36];
  let te;
  e[37] !== s || e[38] !== o || e[39] !== j.className || e[40] !== j.style || e[41] !== b || e[42] !== Y || e[43] !== Q || e[44] !== X || e[45] !== ee ? (te = BRa("div", {
    ...s,
    ref: o,
    className: j.className,
    style: j.style,
    "data-variant": Y,
    "data-size": b,
    "data-collapsible": Q,
    "data-open": X,
    children: ee
  }), e[37] = s, e[38] = o, e[39] = j.className, e[40] = j.style, e[41] = b, e[42] = Y, e[43] = Q, e[44] = X, e[45] = ee, e[46] = te) : te = e[46];
  let ie;
  return e[47] !== G || e[48] !== te ? (ie = BRa(URa.Provider, {
    value: G,
    children: te
  }), e[47] = G, e[48] = te, e[49] = ie) : ie = e[49], ie;
}
var T$r,
  URa,
  ybp = L({
    "card-root.js"() {
      "use strict";

      E(), Zu(), T$r = {
        base: {
          kB7OPa: "ui-9f619",
          kWkggS: "ui-1ua6jya",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1aeic0j",
          kWqL5O: "ui-s1s249",
          kSWEuD: "ui-32b0ac",
          k26BEO: "ui-141kqco",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-17fyfba",
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-1arpupx",
          kaIpWk: "ui-1m7fhj7",
          kVQacm: "ui-7giv3",
          $$css: !0
        },
        borderless: {
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kLZC3w: "ui-1b4hy2t",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          k26BEO: "ui-1ws9gjp",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kL6WhQ: "ui-1tnzt7h",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          kaZRDh: "ui-1pjslub",
          kaIpWk: "ui-2u8bby",
          $$css: !0
        },
        dividerBottom: {
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-17fyfba",
          $$css: !0
        }
      }, URa = rTS({
        isOpen: !0,
        collapsible: !1,
        contentId: void 0,
        toggle: () => {},
        size: "base",
        variant: "default",
        stickyHeader: !1,
        stickyTop: 0
      });
    }
  });
import { jsx as Sae, jsxs as E$r } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as jRa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as aTS, useContext as Sbp } from "./react-runtime/react/esm-index-production.js";
function lTS(t) {
  const e = jRa(3),
    {
      children: n,
      presentation: i
    } = t;
  let r;
  return e[0] !== n || e[1] !== i ? (r = Sae($Ra.Provider, {
    value: i,
    children: n
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function cTS({
  collapsible: t,
  diffPresentation: e,
  isOpen: n,
  size: i,
  stickyHeader: r,
  stickyTop: s,
  variant: o
}) {
  return [M2e.base, i === "lg" ? M2e.sizeLg : null, r ? M2e.sticky : null, r && s > 0 ? M2e.stickyTop(s) : null, t ? M2e.collapsible : null, n ? M2e.withDivider : null, e === "unified-diff" ? M2e.unifiedDiffFrameGeometry : null, o === "sticky-boundary" ? M2e.stickyBoundary : null, o === "sticky-boundary" && n ? M2e.stickyBoundaryOpen : null, o === "sticky-boundary" && !n ? M2e.stickyBoundaryClosed : null, e ? wbp : null, e === "unified-diff" && n ? M2e.unifiedDiffOpen : null];
}
function uTS({
  diffPresentation: t,
  hoverTarget: e,
  inset: n,
  size: i
}) {
  return [tWt.base, i === "lg" ? tWt.sizeLg : null, e ? tWt.hoverTarget : null, t ? tWt.diffCard : null, t === "unified-diff" ? tWt.unifiedDiff : null, n === "none" ? tWt.insetNone : null];
}
function dTS(t) {
  return [I$r.base, t ? I$r.diffCard : null, t === "unified-diff" ? I$r.unifiedDiff : null];
}
function hTS(t, e) {
  return [x$r.base, t ? x$r.diffCard : null, e === "avatar" ? x$r.sizeAvatar : null];
}
function pTS(t, e = !1) {
  return [HRa.base, HRa.focusVisible, A$r.base, e ? A$r.withLeading : null, t === "unified-diff" ? A$r.unifiedDiff : null];
}
function mTS(t, e, n) {
  return [pwn.base, t === "lg" ? pwn.sizeLg : null, e ? pwn.diffCard : null, e === "unified-diff" ? pwn.unifiedDiff : null, n === "none" ? pwn.insetNone : null];
}
function fTS(t, e) {
  return [R$r.base, t ? R$r.diffCard : null, e === "avatar" ? R$r.sizeAvatar : null];
}
function gTS(t, e) {
  return [WRa.base, t && e ? WRa.diffCard : null];
}
function vTS(t, e) {
  return [P$r.base, e ? P$r.diffCard : null, t ? P$r.always : null];
}
function _TS() {
  return Cbp.base;
}
function kbp() {
  return Sbp(URa);
}
function bTS(t) {
  const e = jRa(77),
    {
      icon: n,
      trailing: i,
      onTitleClick: r,
      onContextMenu: s,
      rootStyle: o,
      inset: a,
      leadingSize: l,
      titleTextStyle: c,
      className: u,
      children: d
    } = t,
    h = a === void 0 ? "default" : a,
    p = l === void 0 ? "default" : l,
    f = Sbp($Ra),
    {
      collapsible: g,
      contentId: _,
      toggle: b,
      isOpen: y,
      size: S,
      variant: k,
      stickyHeader: w,
      stickyTop: T
    } = kbp();
  let I;
  e[0] !== u || e[1] !== g || e[2] !== f || e[3] !== y || e[4] !== o || e[5] !== S || e[6] !== w || e[7] !== T || e[8] !== k ? (I = yr({
    rootClass: "ui-card__header",
    stylexStyles: [cTS({
      collapsible: g,
      diffPresentation: f,
      isOpen: y,
      size: S,
      stickyHeader: w,
      stickyTop: T,
      variant: k
    }), o],
    className: u
  }), e[0] = u, e[1] = g, e[2] = f, e[3] = y, e[4] = o, e[5] = S, e[6] = w, e[7] = T, e[8] = k, e[9] = I) : I = e[9];
  const A = I;
  let P;
  e[10] !== g || e[11] !== f || e[12] !== h || e[13] !== r || e[14] !== S ? (P = yr({
    rootClass: "ui-card__title",
    stylexStyles: uTS({
      diffPresentation: f,
      hoverTarget: g && r == null,
      inset: h,
      size: S
    })
  }), e[10] = g, e[11] = f, e[12] = h, e[13] = r, e[14] = S, e[15] = P) : P = e[15];
  const M = P;
  let N;
  e[16] !== f || e[17] !== p ? (N = yr({
    rootClass: "ui-card__icon-area",
    stylexStyles: fTS(f, p)
  }), e[16] = f, e[17] = p, e[18] = N) : N = e[18];
  const O = N;
  let U;
  e[19] !== g || e[20] !== f ? (U = yr({
    rootClass: "ui-card__icon",
    stylexStyles: gTS(f, g)
  }), e[19] = g, e[20] = f, e[21] = U) : U = e[21];
  const j = U;
  let $;
  e[22] !== f || e[23] !== n ? ($ = yr({
    rootClass: "ui-card__chevron",
    stylexStyles: vTS(n == null, f)
  }), e[22] = f, e[23] = n, e[24] = $) : $ = e[24];
  const H = $;
  let W;
  e[25] !== f || e[26] !== p ? (W = yr({
    rootClass: "ui-card__leading",
    stylexStyles: hTS(f, p)
  }), e[25] = f, e[26] = p, e[27] = W) : W = e[27];
  const z = W;
  let K;
  e[28] !== f || e[29] !== c ? (K = yr({
    rootClass: "ui-card__title-text",
    stylexStyles: [dTS(f), c]
  }), e[28] = f, e[29] = c, e[30] = K) : K = e[30];
  const G = K;
  let Y;
  e[31] !== f || e[32] !== h || e[33] !== S ? (Y = yr({
    rootClass: "ui-card__trailing",
    stylexStyles: mTS(S, f, h)
  }), e[31] = f, e[32] = h, e[33] = S, e[34] = Y) : Y = e[34];
  const Q = Y,
    X = f ? 14 : "sm",
    ee = f === "unified-diff" ? 12 : X;
  let te;
  e[35] !== H || e[36] !== g || e[37] !== ee || e[38] !== X || e[39] !== n || e[40] !== O || e[41] !== j || e[42] !== y || e[43] !== S ? (te = n != null || g ? E$r("span", {
    className: O.className,
    style: O.style,
    "aria-hidden": "true",
    children: [n != null && Sae("span", {
      className: j.className,
      style: j.style,
      children: typeof n == "object" && "seti" in n ? Sae(ova, {
        name: n.seti,
        size: GRa[S]
      }) : typeof n == "object" && "cursorFile" in n ? Sae(I4, {
        name: n.cursorFile,
        size: GRa[S],
        variant: n.variant ?? "cursor"
      }) : typeof n == "string" ? Sae($t, {
        name: n,
        size: X
      }) : null
    }), g && Sae("span", {
      className: H.className,
      style: H.style,
      children: Sae($t, {
        name: y ? "chevron-down" : "chevron-right",
        size: ee
      })
    })]
  }) : null, e[35] = H, e[36] = g, e[37] = ee, e[38] = X, e[39] = n, e[40] = O, e[41] = j, e[42] = y, e[43] = S, e[44] = te) : te = e[44];
  const ie = te;
  let re;
  e[45] !== g || e[46] !== f || e[47] !== ie ? (re = yr({
    rootClass: "ui-card__title-button",
    stylexStyles: pTS(f, g && ie != null)
  }), e[45] = g, e[46] = f, e[47] = ie, e[48] = re) : re = e[48];
  const se = re;
  let oe;
  e[49] !== r || e[50] !== b ? (oe = pe => {
    r?.(pe), pe.defaultPrevented || b();
  }, e[49] = r, e[50] = b, e[51] = oe) : oe = e[51];
  const le = oe,
    ce = f ?? void 0;
  let ae;
  e[52] !== d || e[53] !== g || e[54] !== _ || e[55] !== le || e[56] !== y || e[57] !== z || e[58] !== ie || e[59] !== s || e[60] !== r || e[61] !== M.className || e[62] !== M.style || e[63] !== se || e[64] !== G.className || e[65] !== G.style ? (ae = g ? Sae("div", {
    className: M.className,
    style: M.style,
    "data-icon-hover-target": r == null ? "title" : void 0,
    children: E$r("button", {
      type: "button",
      className: se.className,
      style: se.style,
      onContextMenu: s,
      onClick: le,
      "aria-expanded": y,
      "aria-controls": y ? _ : void 0,
      children: [ie != null && Sae("span", {
        className: z.className,
        style: z.style,
        children: ie
      }), Sae("span", {
        className: G.className,
        style: G.style,
        children: d
      })]
    })
  }) : E$r("div", {
    className: M.className,
    style: M.style,
    children: [ie, r ? Sae("button", {
      type: "button",
      className: se.className,
      style: se.style,
      onContextMenu: s,
      onClick: r,
      children: Sae("span", {
        className: G.className,
        style: G.style,
        children: d
      })
    }) : Sae("span", {
      className: G.className,
      style: G.style,
      children: d
    })]
  }), e[52] = d, e[53] = g, e[54] = _, e[55] = le, e[56] = y, e[57] = z, e[58] = ie, e[59] = s, e[60] = r, e[61] = M.className, e[62] = M.style, e[63] = se, e[64] = G.className, e[65] = G.style, e[66] = ae) : ae = e[66];
  let de;
  e[67] !== S || e[68] !== i || e[69] !== Q ? (de = i != null && Sae(yw, {
    iconButtonSize: Tbp[S],
    iconButtonIconSize: Ebp[S],
    buttonSize: Ibp[S],
    children: Sae("div", {
      className: Q.className,
      style: Q.style,
      children: i
    })
  }), e[67] = S, e[68] = i, e[69] = Q, e[70] = de) : de = e[70];
  let ue;
  return e[71] !== A.className || e[72] !== A.style || e[73] !== ce || e[74] !== ae || e[75] !== de ? (ue = E$r("div", {
    className: A.className,
    style: A.style,
    "data-diff-card-header": ce,
    children: [ae, de]
  }), e[71] = A.className, e[72] = A.style, e[73] = ce, e[74] = ae, e[75] = de, e[76] = ue) : ue = e[76], ue;
}
function yTS(t) {
  const e = jRa(8),
    {
      rootStyle: n,
      className: i,
      children: r
    } = t,
    {
      contentId: s,
      isOpen: o
    } = kbp();
  if (!o) return null;
  let a;
  e[0] !== i || e[1] !== n ? (a = yr({
    rootClass: "ui-card__content",
    stylexStyles: [_TS(), n],
    className: i
  }), e[0] = i, e[1] = n, e[2] = a) : a = e[2];
  const l = a;
  let c;
  return e[3] !== r || e[4] !== l.className || e[5] !== l.style || e[6] !== s ? (c = Sae("div", {
    id: s,
    className: l.className,
    style: l.style,
    children: r
  }), e[3] = r, e[4] = l.className, e[5] = l.style, e[6] = s, e[7] = c) : c = e[7], c;
}