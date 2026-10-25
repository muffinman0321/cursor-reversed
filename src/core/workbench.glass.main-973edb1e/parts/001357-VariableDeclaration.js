var Bop,
  Uop,
  jop,
  $op,
  MD,
  Hop,
  Wop,
  Gop,
  qop,
  cTa,
  zop,
  Vop,
  Kop,
  Yop,
  S8r,
  Hvi,
  k8r,
  Xop = L({
    "EditToolCallView.js"() {
      "use strict";

      E(), Za(), $9r(), Qsp(), y2(), Hrt(), rv(), M5e(), Jsp(), yO(), aHt(), YaS(), $vi(), gae(), pHt(), w2e(), RSn(), Zu(), xd(), ort(), Bop = sTa(async () => ({
        default: (await Promise.resolve().then(() => (G_a(), N_a))).DefaultCode
      })), Uop = sTa(async () => ({
        default: (await Promise.resolve().then(() => (Rgi(), OSa))).DefaultDiffPreview
      })), jop = sTa(async () => ({
        default: (await Promise.resolve().then(() => (wop(), vop))).VirtualizedDiff
      })), $op = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, MD = {
        root: {
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          $$css: !0
        },
        cardHeader: {
          kGNEyG: "ui-6s0dn4",
          kZKoxP: "ui-1wl7iu6",
          kkrTdU: "ui-1ypdohk",
          $$css: !0
        },
        minimal: {
          kMwMTN: "ui-1heor9g",
          $$css: !0
        },
        deleteMinimal: {
          kMwMTN: "ui-1heor9g",
          $$css: !0
        },
        minimalHeader: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          k7Eaqz: "ui-euugli",
          kOIVth: "ui-11twubx",
          $$css: !0
        },
        minimalHeaderLine: {
          k7Eaqz: "ui-euugli",
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          $$css: !0
        },
        minimalHeaderLineDetails: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        planIcon: {
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        filename: {
          kMwMTN: "ui-19aaqeu",
          khDVqt: "ui-uxw1ft",
          k7Eaqz: "ui-euugli",
          kVQacm: "ui-b3r6kr",
          kg5iWk: "ui-lyipyv",
          kmuXW: "ui-s83m0k",
          $$css: !0
        },
        filenameMinimal: {
          kMwMTN: "ui-4b2ntj",
          k1ekBW: "ui-t3l3uh",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-1bt1wk1",
          $$css: !0
        },
        filenameMinimalHoverHighlight: {
          kMwMTN: "ui-4b2ntj ui-csdr9f",
          $$css: !0
        },
        filenameDelete: {
          kkrTdU: "ui-t0e3qv",
          $$css: !0
        },
        filenameButton: {
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          kWkggS: "ui-jbqb8w",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          kkrTdU: "ui-1ypdohk ui-tgyt42",
          kMnn75: "ui-krqix3 ui-1sur9pj ui-1f2jko9",
          k1TLXF: "ui-5gd9ij ui-1o1kmgy ui-1xymp8o",
          kNySMw: "ui-17yu7d4 ui-1yp5wxd ui-10hd9ah",
          kcSHmL: "ui-1ao7v8e ui-qyrhhy ui-c64ud2",
          $$css: !0
        },
        stats: {
          k1xSpc: "ui-3nfvp2",
          kOIVth: "ui-11twubx",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        statsMinimal: {
          koQZXg: "ui-v5sl7z",
          $$css: !0
        },
        additions: {
          kMwMTN: "ui-t1zr94",
          $$css: !0
        },
        deletions: {
          kMwMTN: "ui-r243le",
          $$css: !0
        },
        minimalExpandButton: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kzqmXN: "ui-1pwdyn5",
          kZKoxP: "ui-1vatr1o",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kMwMTN: "ui-4b2ntj ui-xs50az ui-pei9bn ui-csdr9f",
          kWkggS: "ui-jbqb8w",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          kkrTdU: "ui-1ypdohk",
          kSiTet: "ui-g01cxk ui-1o7uuvo ui-25t5g8 ui-hiulfz",
          k1ekBW: "ui-1a0aruy",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-1bt1wk1",
          $$css: !0
        },
        minimalExpandButtonExpanded: {
          kSiTet: "ui-1hc1fzr",
          $$css: !0
        },
        minimalExpandIcon: {
          k1ekBW: "ui-11xpdln",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-1bt1wk1",
          $$css: !0
        },
        minimalExpandIconExpanded: {
          k3aq6I: "ui-1iffjtl",
          $$css: !0
        },
        minimalContent: {
          keoZOQ: "ui-1om1abp",
          kaIpWk: "ui-1043rbw",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-2kampu",
          kWqL5O: "ui-s1s249",
          kSWEuD: "ui-32b0ac",
          k26BEO: "ui-hnkhp4",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-1jfuf7k",
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kaZRDh: "ui-1l09f48",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        },
        content: {
          kMwMTN: "ui-1heor9g",
          "--ui-default-code-line-inset": "ui-1kvp6j",
          $$css: !0
        },
        preview: {
          kVQacm: "ui-b3r6kr",
          $$css: !0
        },
        previewContentFill: {
          kzqmXN: "ui-h8yej3",
          k7Eaqz: "ui-gqtt45",
          $$css: !0
        },
        scrollArea: {
          kMwMTN: "ui-1heor9g",
          $$css: !0
        },
        scrollAreaContentUnbounded: {
          ks0D6T: "ui-1x1rfll",
          $$css: !0
        },
        scrollAreaViewportContainer: {
          k9g6sI: "ui-12h1iku",
          $$css: !0
        },
        hostScrolledDiffRoot: {
          kXHlph: "ui-1plvlek",
          kORKVm: "ui-ryxfnj",
          ktR8K2: "ui-awy1a7",
          k9g6sI: "ui-1hssuek",
          kzqmXN: "ui-eq5yr9",
          k7Eaqz: "ui-gqtt45",
          $$css: !0
        },
        expandedScrollArea: {
          kskxy: "ui-e91c59",
          $$css: !0
        }
      }, Hop = {
        root: MD.hostScrolledDiffRoot
      }, Wop = {
        content: MD.previewContentFill
      }, Gop = 80, qop = 50, cTa = 16, zop = "160px 0px 160px 0px", Vop = 18, Kop = 8, Yop = 2, S8r = null, Hvi = null, k8r = ycS(function ({
        path: e,
        beforeContent: n,
        afterContent: i,
        precomputedDiff: r,
        lineTokenizer: s,
        statsOverride: o,
        loading: a = !1,
        defaultExpanded: l = !1,
        collapsedHeight: c = Gop,
        onHeaderClick: u,
        onExpand: d,
        onFileClick: h,
        onFileContextMenu: p,
        conversationDensity: f = b0t,
        toolCallKind: g = "edit",
        isNewFile: _
      }) {
        const b = AWe(),
          {
            stableDiffGroupKeys: y
          } = VI(),
          S = wcS(e),
          k = yrp(f),
          w = g === "delete",
          T = Vrt(() => g === "edit" && (_ ?? KX1(n)), [n, _, g]),
          I = Lvi({
            toolCase: w ? "deleteToolCall" : "editToolCall",
            isNewFile: T
          }),
          A = a ? I.loading : I.completed,
          P = a && (!e.trim() || S === "" || S === "file"),
          M = Vrt(() => CcS(e), [e]),
          N = Vrt(() => r0n(e), [e]),
          O = ScS(null),
          {
            intersectionObserver: U,
            setRootRef: j
          } = Uvi({
            rootMargin: zop
          }),
          [$, H] = $he(l),
          W = C0t(qe => {
            O.current = qe, j(qe?.viewportElement ?? null);
          }, [j]),
          z = C0t(qe => {
            H(qe), qe && d?.();
          }, [d, H]),
          K = C0t(() => {
            z(!$);
          }, [$, z]),
          G = C0t(qe => {
            qe.stopPropagation(), z(!$), qe.detail > 0 && qe.currentTarget.blur();
          }, [$, z]),
          Y = Vrt(() => {
            if (a) return {
              kind: "loading"
            };
            if (T) return Art(i, VWe) ? {
              kind: "unavailable",
              reason: "line-limit"
            } : {
              kind: "ready",
              result: p2e("", i)
            };
            if (r) return {
              kind: "ready",
              result: r
            };
            const qe = cQh(n, i, {
              timeoutMs: qop
            });
            return qe === void 0 ? {
              kind: "unavailable",
              reason: "timeout"
            } : {
              kind: "ready",
              result: qe
            };
          }, [i, n, T, a, r]),
          Q = Y.kind === "ready" ? Y.result : null,
          X = Y.kind === "unavailable",
          ee = C0t(() => {
            a || h === void 0 || h(e, KaS(Q));
          }, [Q, a, h, e]),
          te = u ?? (a || h === void 0 ? void 0 : ee),
          ie = C0t(qe => {
            qe.stopPropagation(), ee();
          }, [ee]),
          re = C0t(qe => {
            a || p?.(qe, e);
          }, [a, p, e]),
          se = C0t(qe => {
            qe.stopPropagation();
          }, []),
          oe = Math.max(1, Math.floor(c / Ekn)),
          le = Vrt(() => Q !== null && xcS(Q.lines, 3) > oe, [oe, Q]),
          ce = Vrt(() => Y.kind === "ready" ? aQh(Y.result) : Y.kind === "unavailable" ? pSa(n, i, 0) : {
            additions: 0,
            deletions: 0
          }, [i, n, Y]),
          ae = Y.kind === "unavailable" && o !== void 0,
          de = ae ? o.additions : ce.additions,
          ue = T ? 0 : ae ? o.deletions : ce.deletions,
          pe = Vrt(() => {
            if (!Q) return 0;
            const qe = Ckn(Q.lines, 3);
            let Ue = 1 / 0;
            for (const Pe of qe) if (!kw(Pe) && Pe.content.trim().length !== 0 && (Ue = Math.min(Ue, EcS(Pe.content, 4)), Ue <= 8)) return Ue;
            return Ue === 1 / 0 ? 0 : Ue;
          }, [Q]);
        kcS(() => {
          if (a || !$) return;
          const qe = O.current?.viewportElement;
          if (!qe) return;
          if (pe <= 8) {
            qe.scrollLeft = 0;
            return;
          }
          const Ue = qe.querySelector(".ui-default-diff__line-content");
          if (!Ue) return;
          const Pe = TcS(Ue);
          Pe > 0 && (qe.scrollLeft = Math.max(0, (pe - 2) * Pe));
        }, [a, $, pe]);
        const me = Vrt(() => {
            const qe = Math.ceil(c / Vop);
            return Math.max(Kop, qe * Yop);
          }, [c]),
          fe = Vrt(() => a ? IcS(i, me) : "", [a, i, me]),
          be = a ? Fop(i) : 0,
          ge = !a && (de > 0 || ue > 0) ? vHt("span", {
            className: yn(Iop({
              minimal: k
            })).className,
            children: [de > 0 && vHt("span", {
              className: yn(xop()).className,
              children: ["+", de]
            }), ue > 0 && vHt("span", {
              className: yn(Aop()).className,
              children: ["-", ue]
            })]
          }) : null,
          _e = yn(Dop()).className,
          Ee = yr({
            rootClass: "ui-edit-tool-call__scroll-area",
            stylexStyles: Lop({
              expanded: !0
            }),
            className: "ui-edit-tool-call__expanded-scroll-area"
          }).className,
          ye = yn(Nop()).className,
          Te = {
            className: "ui-4b2ntj ui-13ly8rp ui-16b7oty ui-1xlntvz ui-o7x2bt"
          },
          Ce = i || n,
          De = a ? fe.length > 0 ? iL(Uf, {
            direction: "vertical",
            scrollbarVisibility: "hover",
            allowScrollChaining: !0,
            autoScrollToBottom: !0,
            scrollTrigger: be,
            maxHeight: c,
            className: _e,
            children: iL(oTa, {
              fallback: iL(lTa, {
                content: fe
              }),
              children: iL(Bop, {
                code: fe,
                language: N,
                showIndentGuides: !1,
                sync: !1,
                loading: !0
              })
            })
          }) : null : X ? iL("div", {
            className: Te.className,
            style: Te.style,
            children: "Diff too large to display"
          }) : $ ? iL(Uf, {
            ref: W,
            direction: "both",
            scrollbarVisibility: "hover",
            allowScrollChaining: !0,
            className: Ee,
            contentStyle: MD.scrollAreaContentUnbounded,
            viewportStyle: MD.scrollAreaViewportContainer,
            children: iL(oTa, {
              fallback: iL(lTa, {
                content: Ce
              }),
              children: iL(jop, {
                original: n,
                modified: i,
                language: N,
                precomputedDiff: Q ?? void 0,
                lineTokenizer: s,
                stylexStyles: Hop,
                contextLines: 3,
                initialVirtualizedLineCount: oe + cTa,
                virtualizationGroupSize: cTa,
                intersectionObserver: U,
                trackRootWidth: !1,
                stableGroupKeys: y ?? !1,
                showLineNumbers: "partial"
              })
            })
          }) : iL(oTa, {
            fallback: iL("div", {
              className: ye,
              children: iL(lTa, {
                content: Ce
              })
            }),
            children: iL(Uop, {
              original: n,
              modified: i,
              language: N,
              precomputedDiff: Q ?? void 0,
              lineTokenizer: s,
              contextLines: 1,
              previewLineCount: oe,
              className: ye,
              stylexStyles: Wop,
              showLineNumbers: "partial"
            })
          }),
          Re = Q?.hasChanges === !0 && Q.lines.length > 0,
          Me = a ? fe.length > 0 : X || Re,
          Fe = S || "file",
          we = a ? iL(tGe, {
            color: k ? "tertiary" : "secondary",
            children: Fe
          }) : Fe;
        if (k) {
          const qe = yr({
              rootClass: "ui-edit-tool-call",
              stylexStyles: aTa({
                minimal: !0,
                deleteKind: w
              }),
              className: pi("ui-edit-tool-call--minimal", w && "ui-edit-tool-call--delete")
            }),
            Ue = yn(Cop()),
            Pe = yn(y8r({
              minimal: !0,
              deleteKind: w
            })),
            Oe = yr({
              rootClass: "ui-edit-tool-call__filename",
              stylexStyles: [y8r({
                minimal: !0,
                deleteKind: !1
              }), Eop()],
              className: "ui-edit-tool-call__filename-button"
            }),
            Je = yr({
              rootClass: "ui-edit-tool-call__minimal-expand-button",
              stylexStyles: Rop({
                expanded: $
              })
            }),
            it = yn(Pop({
              expanded: $
            })),
            rt = yn(Mop());
          return vHt("div", {
            className: qe.className,
            style: qe.style,
            children: [vHt("div", {
              className: Ue.className,
              style: Ue.style,
              "data-edit-tool-call-marker": "minimal-header",
              children: [iL(DC, {
                action: A,
                loading: a,
                rootStyle: MD.minimalHeaderLine,
                detailsStyle: MD.minimalHeaderLineDetails,
                details: vHt(rTa, {
                  children: [w ? iL(rTa, {
                    children: iL("span", {
                      className: Pe.className,
                      style: Pe.style,
                      onContextMenu: p ? re : void 0,
                      children: we
                    })
                  }) : iL("button", {
                    type: "button",
                    className: Oe.className,
                    style: Oe.style,
                    onClick: ie,
                    onContextMenu: p ? re : void 0,
                    onKeyDown: se,
                    disabled: a || h === void 0,
                    children: we
                  }), ge]
                }),
                onClick: !w && Me ? K : void 0
              }), Me ? iL("button", {
                type: "button",
                className: Je.className,
                style: Je.style,
                "aria-label": $ ? "Collapse edit diff" : "Expand edit diff",
                "aria-expanded": $,
                onClick: G,
                children: iL($t, {
                  name: "chevron-right",
                  size: 10,
                  className: it.className,
                  style: it.style
                })
              }) : null]
            }), Me && $ ? iL("div", {
              className: rt.className,
              style: rt.style,
              children: De
            }) : null]
          });
        }
        const $e = yn(Top()).className,
          Le = yr({
            rootClass: "ui-edit-tool-call__filename",
            stylexStyles: y8r({
              minimal: !1,
              deleteKind: !1
            }),
            className: a ? "ui-edit-tool-call__filename--loading" : void 0
          });
        return iL(o0n, {
          onHeaderClick: te,
          expanded: $,
          onExpandChange: z,
          headerStyle: MD.cardHeader,
          rootStyle: aTa({
            minimal: !1,
            deleteKind: !1
          }),
          header: vHt(rTa, {
            children: [M ? iL($t, {
              name: "list-todo",
              size: "base",
              color: "yellow",
              className: $e
            }) : P ? iL($t, {
              name: "pencil",
              size: "base",
              color: "secondary",
              className: $e
            }) : b === "seti" ? iL(I4, {
              name: S || "file",
              size: "sm"
            }) : iL("span", {
              className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1pwdyn5 ui-1vatr1o ui-2lah0s",
              children: iL(I4, {
                name: S || "file",
                size: "sm"
              })
            }), iL("span", {
              className: Le.className,
              style: Le.style,
              onContextMenu: p ? re : void 0,
              children: we
            }), ge]
          }),
          headerTitle: e,
          loading: a,
          collapsedHeight: c,
          expandable: le,
          children: Me ? De : null
        });
      }, (t, e) => t.path === e.path && t.beforeContent === e.beforeContent && t.afterContent === e.afterContent && t.precomputedDiff === e.precomputedDiff && t.lineTokenizer === e.lineTokenizer && t.statsOverride?.additions === e.statsOverride?.additions && t.statsOverride?.deletions === e.statsOverride?.deletions && t.onFileClick === e.onFileClick && t.onFileContextMenu === e.onFileContextMenu && t.onExpand === e.onExpand && t.loading === e.loading && t.defaultExpanded === e.defaultExpanded && t.collapsedHeight === e.collapsedHeight && t.conversationDensity === e.conversationDensity && t.toolCallKind === e.toolCallKind);
    }
  });
import { isValidElement as AcS } from "./react-runtime/react/esm-index-production.js";
function H5e(t) {
  return typeof t == "string" || typeof t == "number" ? String(t) : Array.isArray(t) ? t.map(H5e).join("") : AcS(t) ? H5e(t.props.children) : "";
}
var Qop = L({
  "reactNodeToPlainText.js"() {
    "use strict";

    E();
  }
});
import { jsx as T0t } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Zop } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as RcS, useRef as PcS, isValidElement as McS, Children as DcS, cloneElement as NcS } from "./react-runtime/react/esm-index-production.js";
function Jop(t, e) {
  const n = typeof t.node == "object" && t.node !== null ? t.node : void 0;
  for (const i of [t, n?.properties]) {
    const r = i?.[e];
    if (typeof r == "string") return r.trim();
  }
  return "";
}
function uTa(t) {
  const e = Zop(20),
    {
      children: n,
      grouped: i,
      onPromptButtonSubmit: r
    } = t,
    s = i === void 0 ? !1 : i,
    o = VI().onPromptButtonSubmit,
    a = r ?? o,
    [l, c] = RcS(!1),
    u = PcS(!1);
  let d;
  e[0] !== t ? (d = Jop(t, "prompt"), e[0] = t, e[1] = d) : d = e[1];
  const h = d,
    p = Jop(t, "variant").toLowerCase();
  let f;
  e[2] !== n ? (f = H5e(n).trim(), e[2] = n, e[3] = f) : f = e[3];
  const g = f;
  let _;
  e[4] !== g || e[5] !== a || e[6] !== h ? (_ = () => {
    u.current || !a || (u.current = !0, c(!0), (async () => {
      try {
        await a(h, g);
      } catch {}
      u.current = !1, c(!1);
    })());
  }, e[4] = g, e[5] = a, e[6] = h, e[7] = _) : _ = e[7];
  const b = _;
  if (!a || h === "" || g === "") {
    let A;
    return e[8] !== n ? (A = T0t("span", {
      children: n
    }), e[8] = n, e[9] = A) : A = e[9], A;
  }
  const y = p === "secondary";
  let S;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (S = {
    0: {
      className: "ui-1cy8zhl ui-3nfvp2 ui-t7dq6l ui-7s6d6 ui-wbqysy ui-xymvpz ui-1qggtgv"
    },
    1: {
      className: "ui-1cy8zhl ui-3nfvp2 ui-t7dq6l ui-7s6d6 ui-xymvpz ui-1qggtgv ui-14z9mp"
    }
  }, e[10] = S) : S = e[10];
  const k = S[!!s << 0],
    w = y ? "secondary" : "primary";
  let T;
  e[11] !== n || e[12] !== b || e[13] !== l || e[14] !== h || e[15] !== w ? (T = T0t("span", {
    "data-md-prompt-button-first-line": "",
    className: "ui-6s0dn4 ui-3nfvp2 ui-t7dq6l ui-gcijp5",
    children: T0t(Fn, {
      disabled: l,
      onClick: b,
      size: "md",
      title: h,
      variant: w,
      children: n
    })
  }), e[11] = n, e[12] = b, e[13] = l, e[14] = h, e[15] = w, e[16] = T) : T = e[16];
  let I;
  return e[17] !== k || e[18] !== T ? (I = T0t("span", {
    "data-md-prompt-button": "",
    ...k,
    children: T
  }), e[17] = k, e[18] = T, e[19] = I) : I = e[19], I;
}
function eap(t) {
  if (!McS(t)) return !1;
  const e = t.props.node;
  return typeof e == "object" && e !== null && e.tagName === "promptbutton";
}
function tap(t) {
  const e = Zop(19);
  let n, i;
  e[0] !== t ? ({
    children: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  let r, s, o, a, l, c;
  if (e[3] !== n || e[4] !== i) {
    c = Symbol.for("react.early_return_sentinel");
    e: {
      const h = DcS.toArray(n),
        p = h.filter(OcS);
      if (!(p.length > 1 && p.every(eap))) {
        c = T0t(lBr, {
          ...i,
          children: n
        });
        break e;
      }
      r = lBr, l = i, s = "", o = "ui-78zum5 ui-6s0dn4 ui-1a02dak ui-10iwvqk ui-fbz45d ui-1e66mq1 ui-1vnbkiq", a = h.map(LcS);
    }
    e[3] = n, e[4] = i, e[5] = r, e[6] = s, e[7] = o, e[8] = a, e[9] = l, e[10] = c;
  } else r = e[5], s = e[6], o = e[7], a = e[8], l = e[9], c = e[10];
  if (c !== Symbol.for("react.early_return_sentinel")) return c;
  let u;
  e[11] !== s || e[12] !== o || e[13] !== a ? (u = T0t("span", {
    "data-md-prompt-button-group": s,
    className: o,
    children: a
  }), e[11] = s, e[12] = o, e[13] = a, e[14] = u) : u = e[14];
  let d;
  return e[15] !== r || e[16] !== l || e[17] !== u ? (d = T0t(r, {
    ...l,
    children: u
  }), e[15] = r, e[16] = l, e[17] = u, e[18] = d) : d = e[18], d;
}
function LcS(t) {
  return eap(t) ? NcS(t, {
    grouped: !0
  }) : t;
}
function OcS(t) {
  return typeof t != "string" || t.trim() !== "";
}
function w8r(t) {
  return t === void 0 ? nap : {
    p: tap,
    promptbutton: e => T0t(uTa, {
      ...e,
      onPromptButtonSubmit: t
    })
  };
}
var nap,
  dTa = L({
    "MarkdownPromptButton.js"() {
      "use strict";

      E(), Sw(), zz(), Qop(), yO(), nap = {
        p: tap,
        promptbutton: uTa
      };
    }
  });
import { jsxs as c0n, jsx as I_e } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as hTa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as iap, useRef as FcS, useLayoutEffect as BcS } from "./react-runtime/react/esm-index-production.js";
function rap(t) {
  const e = [];
  for (const [n, i] of t.perFile) {
    const {
      additions: r,
      deletions: s
    } = i.stats;
    r === 0 && s === 0 && !i.isDeleted || e.push({
      path: n,
      linesAdded: r,
      linesRemoved: s,
      status: i.isDeleted ? "deleted" : i.originalContent === void 0 || i.originalContent.length === 0 ? "added" : "modified"
    });
  }
  return e;
}
function UcS(t) {
  const e = hTa(7),
    {
      linesAdded: n,
      linesRemoved: i
    } = t;
  if (n === 0 && i === 0) return null;
  let r;
  e[0] !== n ? (r = n > 0 ? c0n("span", {
    "data-kind": "additions",
    className: "ui-t1zr94",
    children: ["+", n]
  }) : null, e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = i > 0 ? c0n("span", {
    "data-kind": "deletions",
    className: "ui-r243le",
    children: ["\u2212", i]
  }) : null, e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = c0n("span", {
    className: "ui-3nfvp2 ui-2lah0s ui-ehausa ui-ss6m8b",
    children: [r, s]
  }), e[4] = r, e[5] = s, e[6] = o) : o = e[6], o;
}
function jcS(t) {
  const e = hTa(25),
    {
      file: n,
      onFileClick: i,
      onFileContextMenu: r
    } = t;
  let s;
  e[0] !== n.path ? (s = T2e(n.path), e[0] = n.path, e[1] = s) : s = e[1];
  const o = s;
  let a;
  e[2] !== n.path ? (a = I_e(to, {
    title: n.path
  }), e[2] = n.path, e[3] = a) : a = e[3];
  let l;
  e[4] !== n.path ? (l = I_e(I4, {
    name: n.path,
    size: "base"
  }), e[4] = n.path, e[5] = l) : l = e[5];
  let c;
  e[6] !== n.linesAdded || e[7] !== n.linesRemoved ? (c = I_e(UcS, {
    linesAdded: n.linesAdded,
    linesRemoved: n.linesRemoved
  }), e[6] = n.linesAdded, e[7] = n.linesRemoved, e[8] = c) : c = e[8];
  let u;
  e[9] !== n.path || e[10] !== i ? (u = i ? () => i(n.path) : void 0, e[9] = n.path, e[10] = i, e[11] = u) : u = e[11];
  let d;
  e[12] !== n.path || e[13] !== r ? (d = r ? g => r(g, n.path) : void 0, e[12] = n.path, e[13] = r, e[14] = d) : d = e[14];
  const h = n.status ? `${o}, ${n.status}` : o;
  let p;
  e[15] !== o || e[16] !== l || e[17] !== c || e[18] !== u || e[19] !== d || e[20] !== h ? (p = I_e(Bd.Row, {
    leading: l,
    trailing: c,
    onClick: u,
    onContextMenu: d,
    ariaLabel: h,
    children: o
  }), e[15] = o, e[16] = l, e[17] = c, e[18] = u, e[19] = d, e[20] = h, e[21] = p) : p = e[21];
  let f;
  return e[22] !== a || e[23] !== p ? (f = I_e(Cs, {
    content: a,
    placement: "top",
    children: p
  }), e[22] = a, e[23] = p, e[24] = f) : f = e[24], f;
}
function sap(t) {
  const e = hTa(43),
    {
      files: n,
      briefMarkdown: i,
      onReview: r,
      onFileClick: s,
      initialVisibleCount: o
    } = t,
    a = o === void 0 ? lap : o,
    [l, c] = iap(!1),
    {
      onFileReferenceContextMenu: u,
      onBeforeTranscriptDisclosureChange: d,
      onPromptButtonSubmit: h
    } = VI();
  let p;
  e[0] !== h ? (p = h === void 0 ? void 0 : w8r(), e[0] = h, e[1] = p) : p = e[1];
  const f = p,
    [g, _] = iap(!1);
  let b;
  e[2] !== u ? (b = u ? (ee, te) => {
    u(ee.nativeEvent, te);
  } : void 0, e[2] = u, e[3] = b) : b = e[3];
  const y = b;
  let S;
  e[4] !== i ? (S = i?.trim(), e[4] = i, e[5] = S) : S = e[5];
  const k = S,
    w = FcS(null);
  let T, I;
  if (e[6] !== n.length || e[7] !== k ? (T = () => {
    const ee = w.current;
    if (ee === null || n.length > 0 || !k) {
      _(!1);
      return;
    }
    const te = () => {
      const re = ee.scrollHeight > ee.clientHeight + 1;
      _(se => se === re ? se : re);
    };
    te();
    const ie = new ResizeObserver(te);
    return ie.observe(ee), () => ie.disconnect();
  }, I = [n.length, k], e[6] = n.length, e[7] = k, e[8] = T, e[9] = I) : (T = e[8], I = e[9]), BcS(T, I), n.length === 0 && !k) return null;
  const A = n.length > a,
    P = a - 1;
  let M;
  e[10] !== P || e[11] !== l || e[12] !== n || e[13] !== A ? (M = A && !l ? n.slice(0, P) : n, e[10] = P, e[11] = l, e[12] = n, e[13] = A, e[14] = M) : M = e[14];
  const N = M,
    O = n.length - P;
  let U;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (U = {
    0: {
      className: "ui-f6zju3 ui-1jkygx ui-cnij5n ui-1o7kk3e"
    },
    4: {
      className: "ui-f6zju3 ui-1jkygx ui-cnij5n ui-1o7kk3e ui-1hyak1l ui-1odjw0f ui-xqldzo"
    },
    2: {
      className: "ui-f6zju3 ui-1jkygx ui-cnij5n ui-1o7kk3e ui-kd0mra"
    },
    6: {
      className: "ui-f6zju3 ui-1jkygx ui-cnij5n ui-1o7kk3e ui-1hyak1l ui-1odjw0f ui-xqldzo ui-kd0mra"
    },
    1: {
      className: "ui-f6zju3 ui-1jkygx ui-cnij5n ui-1o7kk3e ui-178xt8z ui-13fuv20 ui-1aeic0j ui-1om1abp ui-1qaq26d"
    },
    5: {
      className: "ui-f6zju3 ui-1jkygx ui-cnij5n ui-1o7kk3e ui-1hyak1l ui-1odjw0f ui-xqldzo ui-178xt8z ui-13fuv20 ui-1aeic0j ui-1om1abp ui-1qaq26d"
    },
    3: {
      className: "ui-f6zju3 ui-1jkygx ui-cnij5n ui-1o7kk3e ui-kd0mra ui-178xt8z ui-13fuv20 ui-1aeic0j ui-1om1abp ui-1qaq26d"
    },
    7: {
      className: "ui-f6zju3 ui-1jkygx ui-cnij5n ui-1o7kk3e ui-1hyak1l ui-1odjw0f ui-xqldzo ui-kd0mra ui-178xt8z ui-13fuv20 ui-1aeic0j ui-1om1abp ui-1qaq26d"
    }
  }, e[15] = U) : U = e[15];
  const j = U[(n.length === 0) << 2 | !!(n.length === 0 && g) << 1 | (n.length > 0) << 0],
    $ = n.length > 0 ? `${n.length} ${n.length === 1 ? "File" : "Files"} Changed` : "Notes",
    H = n.length > 0 && !l && !k ? oap.collapsedSafetyCap : void 0,
    W = n.length === 0;
  let z;
  e[16] !== $ ? (z = I_e(Bd.HeaderContent, {
    children: I_e(Bd.HeaderTitle, {
      children: $
    })
  }), e[16] = $, e[17] = z) : z = e[17];
  let K;
  e[18] !== n.length || e[19] !== r ? (K = r ? I_e(Bd.HeaderTrailing, {
    children: I_e(Fn, {
      frame: "content",
      variant: "text",
      tone: "secondary",
      size: "sm",
      onClick: r,
      children: n.length > 0 ? "Review" : "Open"
    })
  }) : null, e[18] = n.length, e[19] = r, e[20] = K) : K = e[20];
  let G;
  e[21] !== W || e[22] !== z || e[23] !== K ? (G = c0n(Bd.Header, {
    variant: "flat",
    inset: 12,
    paddingBottom: W,
    children: [z, K]
  }), e[21] = W, e[22] = z, e[23] = K, e[24] = G) : G = e[24];
  let Y;
  e[25] !== l || e[26] !== n.length || e[27] !== y || e[28] !== A || e[29] !== O || e[30] !== d || e[31] !== s || e[32] !== N ? (Y = n.length > 0 ? c0n(Bd.Rows, {
    children: [N.map(ee => I_e(jcS, {
      file: ee,
      onFileClick: s,
      onFileContextMenu: y
    }, ee.path)), A && !l ? I_e(Bd.Row, {
      leading: I_e($t, {
        name: "ellipsis",
        size: "base"
      }),
      ariaLabel: `Show ${O} more`,
      ariaExpanded: !1,
      rootStyle: aap.root,
      onClick: () => {
        d?.(), c(!0);
      },
      children: `Show ${O} more`
    }) : null]
  }) : null, e[25] = l, e[26] = n.length, e[27] = y, e[28] = A, e[29] = O, e[30] = d, e[31] = s, e[32] = N, e[33] = Y) : Y = e[33];
  let Q;
  e[34] !== j || e[35] !== f || e[36] !== k ? (Q = k ? I_e("div", {
    ref: w,
    "data-component": "end-of-turn-summary-brief",
    ...j,
    children: I_e(hT, {
      allowHtml: f !== void 0,
      customComponents: f,
      size: "sm",
      normalized: !0,
      normalizedHeadingSpacing: "sectioned",
      children: k
    })
  }) : null, e[34] = j, e[35] = f, e[36] = k, e[37] = Q) : Q = e[37];
  let X;
  return e[38] !== G || e[39] !== Y || e[40] !== Q || e[41] !== H ? (X = c0n(Bd.Root, {
    outdent: !1,
    rootStyle: H,
    children: [G, Y, Q]
  }), e[38] = G, e[39] = Y, e[40] = Q, e[41] = H, e[42] = X) : X = e[42], X;
}
var oap,
  aap,
  lap,
  $cS = L({
    "EndOfTurnSummary.js"() {
      "use strict";

      E(), Pvi(), yO(), dTa(), tL(), ort(), fwe(), Sw(), xd(), zz(), oap = {
        collapsedSafetyCap: {
          kskxy: "ui-19aweqf",
          $$css: !0
        }
      }, aap = {
        root: {
          kMwMTN: "ui-4b2ntj ui-xs50az",
          $$css: !0
        }
      }, lap = 5;
    }
  });
import { jsx as HcS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as WcS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function C8r(t) {
  const e = WcS(3),
    {
      message: n,
      details: i
    } = t,
    r = n ?? "Planning next moves";
  let s;
  return e[0] !== i || e[1] !== r ? (s = HcS(ZY, {
    action: r,
    details: i,
    shimmerDetails: !1,
    expandable: !1,
    loading: !0
  }), e[0] = i, e[1] = r, e[2] = s) : s = e[2], s;
}
var pTa = L({
  "SimulatedThinking.js"() {
    "use strict";

    E(), pwe();
  }
});
import { jsx as cap } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as GcS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useMemo as uap, useCallback as dap } from "./react-runtime/react/esm-index-production.js";
function T8r(t) {
  return t.replace(/^[.][/\\]/u, "");
}
function hap(t, e) {
  const n = Number(t),
    i = e ? Number(e) : n;
  if (!(!Number.isSafeInteger(n) || !Number.isSafeInteger(i) || n <= 0 || i <= 0)) return {
    line: Math.min(n, i),
    endLine: Math.max(n, i)
  };
}
function mTa(t) {
  const e = t.trim();
  if (!e || /[\s`]/u.test(e) || I8r.test(e) || gTa.test(e)) return;
  let n = e,
    i,
    r;
  const s = gap.exec(e);
  if (s) {
    n = e.slice(0, s.index);
    const a = hap(s[1], s[2]);
    a && (i = a.line, r = a.endLine);
  } else {
    const a = vap.exec(e);
    if (a) {
      n = e.slice(0, a.index);
      const l = hap(a[1], a[2]);
      l && (i = l.line, r = l.endLine);
    }
  }
  if (!n) return;
  if (map.test(n)) return {
    path: n,
    line: i,
    endLine: r
  };
  if (vTa.test(n)) return {
    path: n,
    line: i,
    endLine: r
  };
  if (!pap.test(n)) return;
  const o = Math.max(n.lastIndexOf("/"), n.lastIndexOf("\\"));
  return vTa.test(n.slice(o + 1)) ? {
    path: n,
    line: i,
    endLine: r
  } : void 0;
}
function qcS(t, e) {
  const n = t.trim(),
    i = e.trim();
  if (!n || !i) return !1;
  if (n === i) return !0;
  const r = T8r(n),
    s = T8r(i);
  if (r === s) return !0;
  const o = mTa(n),
    a = mTa(i);
  return o !== void 0 && a !== void 0 && T8r(o.path) === T8r(a.path) && o.line === a.line && o.endLine === a.endLine;
}
function zcS(t) {
  const e = t.trim();
  return !e || e.startsWith("#") || /[\s`]/u.test(e) || I8r.test(e) ? !1 : gTa.test(e) ? !0 : mTa(e) !== void 0;
}
function fTa() {
  const t = GcS(17),
    e = VI(),
    n = e.onFileReferenceContextMenu,
    i = e.onUrlContextMenu,
    r = e.onLinkTargetContextMenu,
    s = e.onCitationClick;
  let o;
  t[0] !== n || t[1] !== i ? (o = (k, w) => {
    const T = w.trim();
    if (i && (I8r.test(T) || fap.test(T))) {
      i(k.nativeEvent, T);
      return;
    }
    n?.(k.nativeEvent, w);
  }, t[0] = n, t[1] = i, t[2] = o) : o = t[2];
  const a = o;
  let l;
  t[3] !== n ? (l = (k, w) => {
    n?.(k.nativeEvent, w.filePath);
  }, t[3] = n, t[4] = l) : l = t[4];
  const c = l;
  let u;
  t[5] !== s || t[6] !== n || t[7] !== r ? (u = (k, w) => {
    if (w.type === "terminal") {
      w.href && r?.(k.nativeEvent, {
        kind: "terminal",
        sessionId: w.href,
        open: s ? () => s(w) : void 0
      }) === !0 && (k.preventDefault(), k.stopPropagation());
      return;
    }
    w.type === "file" && (k.preventDefault(), k.stopPropagation(), !(!w.href || !qcS(k.currentTarget.textContent ?? "", w.href)) && n?.(k.nativeEvent, w.href));
  }, t[5] = s, t[6] = n, t[7] = r, t[8] = u) : u = t[8];
  const d = u;
  let h;
  t[9] !== n || t[10] !== i ? (h = (k, w) => {
    if (n && zcS(w)) {
      n(k.nativeEvent, w);
      return;
    }
    i?.(k.nativeEvent, w);
  }, t[9] = n, t[10] = i, t[11] = h) : h = t[11];
  const p = h,
    f = n !== void 0 || i !== void 0,
    g = n || r ? d : void 0,
    _ = n ? c : void 0,
    b = f ? a : void 0,
    y = f ? p : void 0;
  let S;
  return t[12] !== g || t[13] !== _ || t[14] !== b || t[15] !== y ? (S = {
    onCitationContextMenu: g,
    onCodeBlockHeaderContextMenu: _,
    onInlineCodeContextMenu: b,
    onLinkContextMenu: y
  }, t[12] = g, t[13] = _, t[14] = b, t[15] = y, t[16] = S) : S = t[16], S;
}