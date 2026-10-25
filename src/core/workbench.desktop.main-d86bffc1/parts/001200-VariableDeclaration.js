var gtu,
  ftu,
  vtu,
  _tu,
  TA,
  btu,
  ytu,
  Stu,
  ktu,
  I2s,
  wtu,
  Ctu,
  Ttu,
  Etu,
  s3i,
  Nxn,
  x2s,
  Sqf = W({
    "EditToolCallView.js"() {
      "use strict";

      I(), Ac(), wDs(), _jf(), RM(), zQe(), Tf(), j4e(), yjf(), yN(), Nyt(), kjf(), Lxn(), Yse(), j8t(), M_e(), wUt(), yh(), ip(), AUt(), gtu = w2s(async () => ({
        default: (await Promise.resolve().then(() => (r7l(), jxs))).DefaultCode
      })), ftu = w2s(async () => ({
        default: (await Promise.resolve().then(() => (WDs(), PDs))).DefaultDiffPreview
      })), vtu = w2s(async () => ({
        default: (await Promise.resolve().then(() => (ZVf(), atu))).VirtualizedDiff
      })), _tu = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, TA = {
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
      }, btu = {
        root: TA.hostScrolledDiffRoot
      }, ytu = {
        content: TA.previewContentFill
      }, Stu = 80, ktu = 50, I2s = 16, wtu = "160px 0px 160px 0px", Ctu = 18, Ttu = 8, Etu = 2, s3i = null, Nxn = null, x2s = JVf(function ({
        path: t,
        beforeContent: n,
        afterContent: i,
        precomputedDiff: r,
        lineTokenizer: s,
        statsOverride: o,
        loading: a = !1,
        defaultExpanded: c = !1,
        collapsedHeight: l = Stu,
        onHeaderClick: u,
        onExpand: h,
        onFileClick: p,
        onFileContextMenu: g,
        conversationDensity: f = U8t,
        toolCallKind: v = "edit",
        isNewFile: b
      }) {
        const y = iQe(),
          {
            stableDiffGroupKeys: w
          } = HE(),
          E = mqf(t),
          x = CWf(f),
          A = v === "delete",
          M = iUe(() => v === "edit" && (b ?? DBf(n)), [n, b, v]),
          D = XFi({
            toolCase: A ? "deleteToolCall" : "editToolCall",
            isNewFile: M
          }),
          L = a ? D.loading : D.completed,
          O = a && (!t.trim() || E === "" || E === "file"),
          F = iUe(() => fqf(t), [t]),
          H = iUe(() => bjf(t), [t]),
          B = eqf(null),
          {
            intersectionObserver: G,
            setRootRef: j
          } = vjf({
            rootMargin: wtu
          }),
          [q, z] = Kse(c),
          Y = JQe(mt => {
            B.current = mt, j(mt?.viewportElement ?? null);
          }, [j]),
          Z = JQe(mt => {
            z(mt), mt && h?.();
          }, [h, z]),
          X = JQe(() => {
            Z(!q);
          }, [q, Z]),
          K = JQe(mt => {
            mt.stopPropagation(), Z(!q), mt.detail > 0 && mt.currentTarget.blur();
          }, [q, Z]),
          Q = iUe(() => {
            if (a) return {
              kind: "loading"
            };
            if (M) return hDs(i, X2i) ? {
              kind: "unavailable",
              reason: "line-limit"
            } : {
              kind: "ready",
              result: pDs("", i)
            };
            if (r) return {
              kind: "ready",
              result: r
            };
            const mt = PBf(n, i, {
              timeoutMs: ktu
            });
            return mt === void 0 ? {
              kind: "unavailable",
              reason: "timeout"
            } : {
              kind: "ready",
              result: mt
            };
          }, [i, n, M, a, r]),
          te = Q.kind === "ready" ? Q.result : null,
          ee = Q.kind === "unavailable",
          ne = JQe(() => {
            a || p === void 0 || p(t, Sjf(te));
          }, [te, a, p, t]),
          oe = u ?? (a || p === void 0 ? void 0 : ne),
          ce = JQe(mt => {
            mt.stopPropagation(), ne();
          }, [ne]),
          le = JQe(mt => {
            a || g?.(mt, t);
          }, [a, g, t]),
          ue = JQe(mt => {
            mt.stopPropagation();
          }, []),
          de = Math.max(1, Math.floor(l / NIn)),
          pe = iUe(() => te !== null && yqf(te.lines, 3) > de, [de, te]),
          fe = iUe(() => Q.kind === "ready" ? Eql(Q.result) : Q.kind === "unavailable" ? Iql(n, i, 0) : {
            additions: 0,
            deletions: 0
          }, [i, n, Q]),
          me = Q.kind === "unavailable" && o !== void 0,
          Ce = me ? o.additions : fe.additions,
          ye = M ? 0 : me ? o.deletions : fe.deletions,
          ke = iUe(() => {
            if (!te) return 0;
            const mt = gDs(te.lines, 3);
            let at = 1 / 0;
            for (const Je of mt) if (!$E(Je) && Je.content.trim().length !== 0 && (at = Math.min(at, _qf(Je.content, 4)), at <= 8)) return at;
            return at === 1 / 0 ? 0 : at;
          }, [te]);
        tqf(() => {
          if (a || !q) return;
          const mt = B.current?.viewportElement;
          if (!mt) return;
          if (ke <= 8) {
            mt.scrollLeft = 0;
            return;
          }
          const at = mt.querySelector(".ui-default-diff__line-content");
          if (!at) return;
          const Je = vqf(at);
          Je > 0 && (mt.scrollLeft = Math.max(0, (ke - 2) * Je));
        }, [a, q, ke]);
        const Re = iUe(() => {
            const mt = Math.ceil(l / Ctu);
            return Math.max(Ttu, mt * Etu);
          }, [l]),
          Ne = iUe(() => a ? bqf(i, Re) : "", [a, i, Re]),
          Ke = a ? mtu(i) : 0,
          qe = !a && (Ce > 0 || ye > 0) ? Wyt("span", {
            className: Pn(sqf({
              minimal: x
            })).className,
            children: [Ce > 0 && Wyt("span", {
              className: Pn(oqf()).className,
              children: ["+", Ce]
            }), ye > 0 && Wyt("span", {
              className: Pn(aqf()).className,
              children: ["-", ye]
            })]
          }) : null,
          je = Pn(dqf()).className,
          it = qr({
            rootClass: "ui-edit-tool-call__scroll-area",
            stylexStyles: pqf({
              expanded: !0
            }),
            className: "ui-edit-tool-call__expanded-scroll-area"
          }).className,
          Ge = Pn(hqf()).className,
          Xe = {
            className: "ui-4b2ntj ui-13ly8rp ui-16b7oty ui-1xlntvz ui-o7x2bt"
          },
          Be = i || n,
          dt = a ? Ne.length > 0 ? MM(n0, {
            direction: "vertical",
            scrollbarVisibility: "hover",
            allowScrollChaining: !0,
            autoScrollToBottom: !0,
            scrollTrigger: Ke,
            maxHeight: l,
            className: je,
            children: MM(C2s, {
              fallback: MM(E2s, {
                content: Ne
              }),
              children: MM(gtu, {
                code: Ne,
                language: H,
                showIndentGuides: !1,
                sync: !1,
                loading: !0
              })
            })
          }) : null : ee ? MM("div", {
            className: Xe.className,
            style: Xe.style,
            children: "Diff too large to display"
          }) : q ? MM(n0, {
            ref: Y,
            direction: "both",
            scrollbarVisibility: "hover",
            allowScrollChaining: !0,
            className: it,
            contentStyle: TA.scrollAreaContentUnbounded,
            viewportStyle: TA.scrollAreaViewportContainer,
            children: MM(C2s, {
              fallback: MM(E2s, {
                content: Be
              }),
              children: MM(vtu, {
                original: n,
                modified: i,
                language: H,
                precomputedDiff: te ?? void 0,
                lineTokenizer: s,
                stylexStyles: btu,
                contextLines: 3,
                initialVirtualizedLineCount: de + I2s,
                virtualizationGroupSize: I2s,
                intersectionObserver: G,
                trackRootWidth: !1,
                stableGroupKeys: w ?? !1,
                showLineNumbers: "partial"
              })
            })
          }) : MM(C2s, {
            fallback: MM("div", {
              className: Ge,
              children: MM(E2s, {
                content: Be
              })
            }),
            children: MM(ftu, {
              original: n,
              modified: i,
              language: H,
              precomputedDiff: te ?? void 0,
              lineTokenizer: s,
              contextLines: 1,
              previewLineCount: de,
              className: Ge,
              stylexStyles: ytu,
              showLineNumbers: "partial"
            })
          }),
          et = te?.hasChanges === !0 && te.lines.length > 0,
          Qe = a ? Ne.length > 0 : ee || et,
          lt = E || "file",
          xe = a ? MM(Oyt, {
            color: x ? "tertiary" : "secondary",
            children: lt
          }) : lt;
        if (x) {
          const mt = qr({
              rootClass: "ui-edit-tool-call",
              stylexStyles: ptu({
                minimal: !0,
                deleteKind: A
              }),
              className: ri("ui-edit-tool-call--minimal", A && "ui-edit-tool-call--delete")
            }),
            at = Pn(nqf()),
            Je = Pn(T2s({
              minimal: !0,
              deleteKind: A
            })),
            ht = qr({
              rootClass: "ui-edit-tool-call__filename",
              stylexStyles: [T2s({
                minimal: !0,
                deleteKind: !1
              }), rqf()],
              className: "ui-edit-tool-call__filename-button"
            }),
            Ot = qr({
              rootClass: "ui-edit-tool-call__minimal-expand-button",
              stylexStyles: cqf({
                expanded: q
              })
            }),
            Tt = Pn(lqf({
              expanded: q
            })),
            Wt = Pn(uqf());
          return Wyt("div", {
            className: mt.className,
            style: mt.style,
            children: [Wyt("div", {
              className: at.className,
              style: at.style,
              "data-edit-tool-call-marker": "minimal-header",
              children: [MM(r0, {
                action: L,
                loading: a,
                rootStyle: TA.minimalHeaderLine,
                detailsStyle: TA.minimalHeaderLineDetails,
                details: Wyt(k2s, {
                  children: [A ? MM(k2s, {
                    children: MM("span", {
                      className: Je.className,
                      style: Je.style,
                      onContextMenu: g ? le : void 0,
                      children: xe
                    })
                  }) : MM("button", {
                    type: "button",
                    className: ht.className,
                    style: ht.style,
                    onClick: ce,
                    onContextMenu: g ? le : void 0,
                    onKeyDown: ue,
                    disabled: a || p === void 0,
                    children: xe
                  }), qe]
                }),
                onClick: !A && Qe ? X : void 0
              }), Qe ? MM("button", {
                type: "button",
                className: Ot.className,
                style: Ot.style,
                "aria-label": q ? "Collapse edit diff" : "Expand edit diff",
                "aria-expanded": q,
                onClick: K,
                children: MM(ki, {
                  name: "chevron-right",
                  size: 10,
                  className: Tt.className,
                  style: Tt.style
                })
              }) : null]
            }), Qe && q ? MM("div", {
              className: Wt.className,
              style: Wt.style,
              children: dt
            }) : null]
          });
        }
        const rt = Pn(iqf()).className,
          Ue = qr({
            rootClass: "ui-edit-tool-call__filename",
            stylexStyles: T2s({
              minimal: !1,
              deleteKind: !1
            }),
            className: a ? "ui-edit-tool-call__filename--loading" : void 0
          });
        return MM(q8t, {
          onHeaderClick: oe,
          expanded: q,
          onExpandChange: Z,
          headerStyle: TA.cardHeader,
          rootStyle: ptu({
            minimal: !1,
            deleteKind: !1
          }),
          header: Wyt(k2s, {
            children: [F ? MM(ki, {
              name: "list-todo",
              size: "base",
              color: "yellow",
              className: rt
            }) : O ? MM(ki, {
              name: "pencil",
              size: "base",
              color: "secondary",
              className: rt
            }) : y === "seti" ? MM(GDe, {
              name: E || "file",
              size: "sm"
            }) : MM("span", {
              className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-1pwdyn5 ui-1vatr1o ui-2lah0s",
              children: MM(GDe, {
                name: E || "file",
                size: "sm"
              })
            }), MM("span", {
              className: Ue.className,
              style: Ue.style,
              onContextMenu: g ? le : void 0,
              children: xe
            }), qe]
          }),
          headerTitle: t,
          loading: a,
          collapsedHeight: l,
          expandable: pe,
          children: Qe ? dt : null
        });
      }, (e, t) => e.path === t.path && e.beforeContent === t.beforeContent && e.afterContent === t.afterContent && e.precomputedDiff === t.precomputedDiff && e.lineTokenizer === t.lineTokenizer && e.statsOverride?.additions === t.statsOverride?.additions && e.statsOverride?.deletions === t.statsOverride?.deletions && e.onFileClick === t.onFileClick && e.onFileContextMenu === t.onFileContextMenu && e.onExpand === t.onExpand && e.loading === t.loading && e.defaultExpanded === t.defaultExpanded && e.collapsedHeight === t.collapsedHeight && e.conversationDensity === t.conversationDensity && e.toolCallKind === t.toolCallKind);
    }
  });
import { isValidElement as kqf } from "./react-runtime/react/esm-index-production.js";
function gPe(e) {
  return typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map(gPe).join("") : kqf(e) ? gPe(e.props.children) : "";
}
var Itu = W({
  "reactNodeToPlainText.js"() {
    "use strict";

    I();
  }
});
import { jsx as eJe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as xtu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as wqf, useRef as Cqf, isValidElement as Tqf, Children as Eqf, cloneElement as Iqf } from "./react-runtime/react/esm-index-production.js";
function Atu(e, t) {
  const n = typeof e.node == "object" && e.node !== null ? e.node : void 0;
  for (const i of [e, n?.properties]) {
    const r = i?.[t];
    if (typeof r == "string") return r.trim();
  }
  return "";
}
function Rtu(e) {
  const t = xtu(20),
    {
      children: n,
      grouped: i,
      onPromptButtonSubmit: r
    } = e,
    s = i === void 0 ? !1 : i,
    o = HE().onPromptButtonSubmit,
    a = r ?? o,
    [c, l] = wqf(!1),
    u = Cqf(!1);
  let h;
  t[0] !== e ? (h = Atu(e, "prompt"), t[0] = e, t[1] = h) : h = t[1];
  const p = h,
    g = Atu(e, "variant").toLowerCase();
  let f;
  t[2] !== n ? (f = gPe(n).trim(), t[2] = n, t[3] = f) : f = t[3];
  const v = f;
  let b;
  t[4] !== v || t[5] !== a || t[6] !== p ? (b = () => {
    u.current || !a || (u.current = !0, l(!0), (async () => {
      try {
        await a(p, v);
      } catch {}
      u.current = !1, l(!1);
    })());
  }, t[4] = v, t[5] = a, t[6] = p, t[7] = b) : b = t[7];
  const y = b;
  if (!a || p === "" || v === "") {
    let L;
    return t[8] !== n ? (L = eJe("span", {
      children: n
    }), t[8] = n, t[9] = L) : L = t[9], L;
  }
  const w = g === "secondary";
  let E;
  t[10] === Symbol.for("react.memo_cache_sentinel") ? (E = {
    0: {
      className: "ui-1cy8zhl ui-3nfvp2 ui-t7dq6l ui-7s6d6 ui-wbqysy ui-xymvpz ui-1qggtgv"
    },
    1: {
      className: "ui-1cy8zhl ui-3nfvp2 ui-t7dq6l ui-7s6d6 ui-xymvpz ui-1qggtgv ui-14z9mp"
    }
  }, t[10] = E) : E = t[10];
  const x = E[!!s << 0],
    A = w ? "secondary" : "primary";
  let M;
  t[11] !== n || t[12] !== y || t[13] !== c || t[14] !== p || t[15] !== A ? (M = eJe("span", {
    "data-md-prompt-button-first-line": "",
    className: "ui-6s0dn4 ui-3nfvp2 ui-t7dq6l ui-gcijp5",
    children: eJe(Sr, {
      disabled: c,
      onClick: y,
      size: "md",
      title: p,
      variant: A,
      children: n
    })
  }), t[11] = n, t[12] = y, t[13] = c, t[14] = p, t[15] = A, t[16] = M) : M = t[16];
  let D;
  return t[17] !== x || t[18] !== M ? (D = eJe("span", {
    "data-md-prompt-button": "",
    ...x,
    children: M
  }), t[17] = x, t[18] = M, t[19] = D) : D = t[19], D;
}
function Mtu(e) {
  if (!Tqf(e)) return !1;
  const t = e.props.node;
  return typeof t == "object" && t !== null && t.tagName === "promptbutton";
}
function Dtu(e) {
  const t = xtu(19);
  let n, i;
  t[0] !== e ? ({
    children: n,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  let r, s, o, a, c, l;
  if (t[3] !== n || t[4] !== i) {
    l = Symbol.for("react.early_return_sentinel");
    e: {
      const p = Eqf.toArray(n),
        g = p.filter(Aqf);
      if (!(g.length > 1 && g.every(Mtu))) {
        l = eJe(VDs, {
          ...i,
          children: n
        });
        break e;
      }
      r = VDs, c = i, s = "", o = "ui-78zum5 ui-6s0dn4 ui-1a02dak ui-10iwvqk ui-fbz45d ui-1e66mq1 ui-1vnbkiq", a = p.map(xqf);
    }
    t[3] = n, t[4] = i, t[5] = r, t[6] = s, t[7] = o, t[8] = a, t[9] = c, t[10] = l;
  } else r = t[5], s = t[6], o = t[7], a = t[8], c = t[9], l = t[10];
  if (l !== Symbol.for("react.early_return_sentinel")) return l;
  let u;
  t[11] !== s || t[12] !== o || t[13] !== a ? (u = eJe("span", {
    "data-md-prompt-button-group": s,
    className: o,
    children: a
  }), t[11] = s, t[12] = o, t[13] = a, t[14] = u) : u = t[14];
  let h;
  return t[15] !== r || t[16] !== c || t[17] !== u ? (h = eJe(r, {
    ...c,
    children: u
  }), t[15] = r, t[16] = c, t[17] = u, t[18] = h) : h = t[18], h;
}
function xqf(e) {
  return Mtu(e) ? Iqf(e, {
    grouped: !0
  }) : e;
}
function Aqf(e) {
  return typeof e != "string" || e.trim() !== "";
}
function Ptu(e) {
  return e === void 0 ? Ltu : {
    p: Dtu,
    promptbutton: t => eJe(Rtu, {
      ...t,
      onPromptButtonSubmit: e
    })
  };
}
var Ltu,
  Ntu = W({
    "MarkdownPromptButton.js"() {
      "use strict";

      I(), pw(), xX(), Itu(), yN(), Ltu = {
        p: Dtu,
        promptbutton: Rtu
      };
    }
  });
import { jsxs as Y8t, jsx as Xse } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as A2s } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Otu, useRef as Rqf, useLayoutEffect as Mqf } from "./react-runtime/react/esm-index-production.js";
function Dqf(e) {
  const t = [];
  for (const [n, i] of e.perFile) {
    const {
      additions: r,
      deletions: s
    } = i.stats;
    r === 0 && s === 0 && !i.isDeleted || t.push({
      path: n,
      linesAdded: r,
      linesRemoved: s,
      status: i.isDeleted ? "deleted" : i.originalContent === void 0 || i.originalContent.length === 0 ? "added" : "modified"
    });
  }
  return t;
}
function Pqf(e) {
  const t = A2s(7),
    {
      linesAdded: n,
      linesRemoved: i
    } = e;
  if (n === 0 && i === 0) return null;
  let r;
  t[0] !== n ? (r = n > 0 ? Y8t("span", {
    "data-kind": "additions",
    className: "ui-t1zr94",
    children: ["+", n]
  }) : null, t[0] = n, t[1] = r) : r = t[1];
  let s;
  t[2] !== i ? (s = i > 0 ? Y8t("span", {
    "data-kind": "deletions",
    className: "ui-r243le",
    children: ["\u2212", i]
  }) : null, t[2] = i, t[3] = s) : s = t[3];
  let o;
  return t[4] !== r || t[5] !== s ? (o = Y8t("span", {
    className: "ui-3nfvp2 ui-2lah0s ui-ehausa ui-ss6m8b",
    children: [r, s]
  }), t[4] = r, t[5] = s, t[6] = o) : o = t[6], o;
}
function Lqf(e) {
  const t = A2s(25),
    {
      file: n,
      onFileClick: i,
      onFileContextMenu: r
    } = e;
  let s;
  t[0] !== n.path ? (s = L_e(n.path), t[0] = n.path, t[1] = s) : s = t[1];
  const o = s;
  let a;
  t[2] !== n.path ? (a = Xse(cy, {
    title: n.path
  }), t[2] = n.path, t[3] = a) : a = t[3];
  let c;
  t[4] !== n.path ? (c = Xse(GDe, {
    name: n.path,
    size: "base"
  }), t[4] = n.path, t[5] = c) : c = t[5];
  let l;
  t[6] !== n.linesAdded || t[7] !== n.linesRemoved ? (l = Xse(Pqf, {
    linesAdded: n.linesAdded,
    linesRemoved: n.linesRemoved
  }), t[6] = n.linesAdded, t[7] = n.linesRemoved, t[8] = l) : l = t[8];
  let u;
  t[9] !== n.path || t[10] !== i ? (u = i ? () => i(n.path) : void 0, t[9] = n.path, t[10] = i, t[11] = u) : u = t[11];
  let h;
  t[12] !== n.path || t[13] !== r ? (h = r ? v => r(v, n.path) : void 0, t[12] = n.path, t[13] = r, t[14] = h) : h = t[14];
  const p = n.status ? `${o}, ${n.status}` : o;
  let g;
  t[15] !== o || t[16] !== c || t[17] !== l || t[18] !== u || t[19] !== h || t[20] !== p ? (g = Xse(Qu.Row, {
    leading: c,
    trailing: l,
    onClick: u,
    onContextMenu: h,
    ariaLabel: p,
    children: o
  }), t[15] = o, t[16] = c, t[17] = l, t[18] = u, t[19] = h, t[20] = p, t[21] = g) : g = t[21];
  let f;
  return t[22] !== a || t[23] !== g ? (f = Xse(Zh, {
    content: a,
    placement: "top",
    children: g
  }), t[22] = a, t[23] = g, t[24] = f) : f = t[24], f;
}
function Nqf(e) {
  const t = A2s(43),
    {
      files: n,
      briefMarkdown: i,
      onReview: r,
      onFileClick: s,
      initialVisibleCount: o
    } = e,
    a = o === void 0 ? Utu : o,
    [c, l] = Otu(!1),
    {
      onFileReferenceContextMenu: u,
      onBeforeTranscriptDisclosureChange: h,
      onPromptButtonSubmit: p
    } = HE();
  let g;
  t[0] !== p ? (g = p === void 0 ? void 0 : Ptu(), t[0] = p, t[1] = g) : g = t[1];
  const f = g,
    [v, b] = Otu(!1);
  let y;
  t[2] !== u ? (y = u ? (ne, oe) => {
    u(ne.nativeEvent, oe);
  } : void 0, t[2] = u, t[3] = y) : y = t[3];
  const w = y;
  let E;
  t[4] !== i ? (E = i?.trim(), t[4] = i, t[5] = E) : E = t[5];
  const x = E,
    A = Rqf(null);
  let M, D;
  if (t[6] !== n.length || t[7] !== x ? (M = () => {
    const ne = A.current;
    if (ne === null || n.length > 0 || !x) {
      b(!1);
      return;
    }
    const oe = () => {
      const le = ne.scrollHeight > ne.clientHeight + 1;
      b(ue => ue === le ? ue : le);
    };
    oe();
    const ce = new ResizeObserver(oe);
    return ce.observe(ne), () => ce.disconnect();
  }, D = [n.length, x], t[6] = n.length, t[7] = x, t[8] = M, t[9] = D) : (M = t[8], D = t[9]), Mqf(M, D), n.length === 0 && !x) return null;
  const L = n.length > a,
    O = a - 1;
  let F;
  t[10] !== O || t[11] !== c || t[12] !== n || t[13] !== L ? (F = L && !c ? n.slice(0, O) : n, t[10] = O, t[11] = c, t[12] = n, t[13] = L, t[14] = F) : F = t[14];
  const H = F,
    B = n.length - O;
  let G;
  t[15] === Symbol.for("react.memo_cache_sentinel") ? (G = {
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
  }, t[15] = G) : G = t[15];
  const j = G[(n.length === 0) << 2 | !!(n.length === 0 && v) << 1 | (n.length > 0) << 0],
    q = n.length > 0 ? `${n.length} ${n.length === 1 ? "File" : "Files"} Changed` : "Notes",
    z = n.length > 0 && !c && !x ? Ftu.collapsedSafetyCap : void 0,
    Y = n.length === 0;
  let Z;
  t[16] !== q ? (Z = Xse(Qu.HeaderContent, {
    children: Xse(Qu.HeaderTitle, {
      children: q
    })
  }), t[16] = q, t[17] = Z) : Z = t[17];
  let X;
  t[18] !== n.length || t[19] !== r ? (X = r ? Xse(Qu.HeaderTrailing, {
    children: Xse(Sr, {
      frame: "content",
      variant: "text",
      tone: "secondary",
      size: "sm",
      onClick: r,
      children: n.length > 0 ? "Review" : "Open"
    })
  }) : null, t[18] = n.length, t[19] = r, t[20] = X) : X = t[20];
  let K;
  t[21] !== Y || t[22] !== Z || t[23] !== X ? (K = Y8t(Qu.Header, {
    variant: "flat",
    inset: 12,
    paddingBottom: Y,
    children: [Z, X]
  }), t[21] = Y, t[22] = Z, t[23] = X, t[24] = K) : K = t[24];
  let Q;
  t[25] !== c || t[26] !== n.length || t[27] !== w || t[28] !== L || t[29] !== B || t[30] !== h || t[31] !== s || t[32] !== H ? (Q = n.length > 0 ? Y8t(Qu.Rows, {
    children: [H.map(ne => Xse(Lqf, {
      file: ne,
      onFileClick: s,
      onFileContextMenu: w
    }, ne.path)), L && !c ? Xse(Qu.Row, {
      leading: Xse(ki, {
        name: "ellipsis",
        size: "base"
      }),
      ariaLabel: `Show ${B} more`,
      ariaExpanded: !1,
      rootStyle: Btu.root,
      onClick: () => {
        h?.(), l(!0);
      },
      children: `Show ${B} more`
    }) : null]
  }) : null, t[25] = c, t[26] = n.length, t[27] = w, t[28] = L, t[29] = B, t[30] = h, t[31] = s, t[32] = H, t[33] = Q) : Q = t[33];
  let te;
  t[34] !== j || t[35] !== f || t[36] !== x ? (te = x ? Xse("div", {
    ref: A,
    "data-component": "end-of-turn-summary-brief",
    ...j,
    children: Xse(nB, {
      allowHtml: f !== void 0,
      customComponents: f,
      size: "sm",
      normalized: !0,
      normalizedHeadingSpacing: "sectioned",
      children: x
    })
  }) : null, t[34] = j, t[35] = f, t[36] = x, t[37] = te) : te = t[37];
  let ee;
  return t[38] !== K || t[39] !== Q || t[40] !== te || t[41] !== z ? (ee = Y8t(Qu.Root, {
    outdent: !1,
    rootStyle: z,
    children: [K, Q, te]
  }), t[38] = K, t[39] = Q, t[40] = te, t[41] = z, t[42] = ee) : ee = t[42], ee;
}
var Ftu,
  Btu,
  Utu,
  Oqf = W({
    "EndOfTurnSummary.js"() {
      "use strict";

      I(), KFi(), yN(), Ntu(), C2(), AUt(), Ade(), pw(), ip(), xX(), Ftu = {
        collapsedSafetyCap: {
          kskxy: "ui-19aweqf",
          $$css: !0
        }
      }, Btu = {
        root: {
          kMwMTN: "ui-4b2ntj ui-xs50az",
          $$css: !0
        }
      }, Utu = 5;
    }
  });
import { jsx as Fqf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Bqf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function R2s(e) {
  const t = Bqf(3),
    {
      message: n,
      details: i
    } = e,
    r = n ?? "Planning next moves";
  let s;
  return t[0] !== i || t[1] !== r ? (s = Fqf(Qee, {
    action: r,
    details: i,
    shimmerDetails: !1,
    expandable: !1,
    loading: !0
  }), t[0] = i, t[1] = r, t[2] = s) : s = t[2], s;
}
var M2s = W({
  "SimulatedThinking.js"() {
    "use strict";

    I(), P_e();
  }
});
import { jsx as $tu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Uqf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useMemo as Htu, useCallback as Wtu } from "./react-runtime/react/esm-index-production.js";
function o3i(e) {
  return e.replace(/^[.][/\\]/u, "");
}
function Gtu(e, t) {
  const n = Number(e),
    i = t ? Number(t) : n;
  if (!(!Number.isSafeInteger(n) || !Number.isSafeInteger(i) || n <= 0 || i <= 0)) return {
    line: Math.min(n, i),
    endLine: Math.max(n, i)
  };
}
function D2s(e) {
  const t = e.trim();
  if (!t || /[\s`]/u.test(t) || a3i.test(t) || L2s.test(t)) return;
  let n = t,
    i,
    r;
  const s = Ktu.exec(t);
  if (s) {
    n = t.slice(0, s.index);
    const a = Gtu(s[1], s[2]);
    a && (i = a.line, r = a.endLine);
  } else {
    const a = Ytu.exec(t);
    if (a) {
      n = t.slice(0, a.index);
      const c = Gtu(a[1], a[2]);
      c && (i = c.line, r = c.endLine);
    }
  }
  if (!n) return;
  if (qtu.test(n)) return {
    path: n,
    line: i,
    endLine: r
  };
  if (N2s.test(n)) return {
    path: n,
    line: i,
    endLine: r
  };
  if (!Vtu.test(n)) return;
  const o = Math.max(n.lastIndexOf("/"), n.lastIndexOf("\\"));
  return N2s.test(n.slice(o + 1)) ? {
    path: n,
    line: i,
    endLine: r
  } : void 0;
}
function $qf(e, t) {
  const n = e.trim(),
    i = t.trim();
  if (!n || !i) return !1;
  if (n === i) return !0;
  const r = o3i(n),
    s = o3i(i);
  if (r === s) return !0;
  const o = D2s(n),
    a = D2s(i);
  return o !== void 0 && a !== void 0 && o3i(o.path) === o3i(a.path) && o.line === a.line && o.endLine === a.endLine;
}
function Hqf(e) {
  const t = e.trim();
  return !t || t.startsWith("#") || /[\s`]/u.test(t) || a3i.test(t) ? !1 : L2s.test(t) ? !0 : D2s(t) !== void 0;
}
function P2s() {
  const e = Uqf(17),
    t = HE(),
    n = t.onFileReferenceContextMenu,
    i = t.onUrlContextMenu,
    r = t.onLinkTargetContextMenu,
    s = t.onCitationClick;
  let o;
  e[0] !== n || e[1] !== i ? (o = (x, A) => {
    const M = A.trim();
    if (i && (a3i.test(M) || ztu.test(M))) {
      i(x.nativeEvent, M);
      return;
    }
    n?.(x.nativeEvent, A);
  }, e[0] = n, e[1] = i, e[2] = o) : o = e[2];
  const a = o;
  let c;
  e[3] !== n ? (c = (x, A) => {
    n?.(x.nativeEvent, A.filePath);
  }, e[3] = n, e[4] = c) : c = e[4];
  const l = c;
  let u;
  e[5] !== s || e[6] !== n || e[7] !== r ? (u = (x, A) => {
    if (A.type === "terminal") {
      A.href && r?.(x.nativeEvent, {
        kind: "terminal",
        sessionId: A.href,
        open: s ? () => s(A) : void 0
      }) === !0 && (x.preventDefault(), x.stopPropagation());
      return;
    }
    A.type === "file" && (x.preventDefault(), x.stopPropagation(), !(!A.href || !$qf(x.currentTarget.textContent ?? "", A.href)) && n?.(x.nativeEvent, A.href));
  }, e[5] = s, e[6] = n, e[7] = r, e[8] = u) : u = e[8];
  const h = u;
  let p;
  e[9] !== n || e[10] !== i ? (p = (x, A) => {
    if (n && Hqf(A)) {
      n(x.nativeEvent, A);
      return;
    }
    i?.(x.nativeEvent, A);
  }, e[9] = n, e[10] = i, e[11] = p) : p = e[11];
  const g = p,
    f = n !== void 0 || i !== void 0,
    v = n || r ? h : void 0,
    b = n ? l : void 0,
    y = f ? a : void 0,
    w = f ? g : void 0;
  let E;
  return e[12] !== v || e[13] !== b || e[14] !== y || e[15] !== w ? (E = {
    onCitationContextMenu: v,
    onCodeBlockHeaderContextMenu: b,
    onInlineCodeContextMenu: y,
    onLinkContextMenu: w
  }, e[12] = v, e[13] = b, e[14] = y, e[15] = w, e[16] = E) : E = e[16], E;
}