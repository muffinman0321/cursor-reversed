function Vjw(t) {
  const e = qjw(67),
    {
      title: n,
      subtitle: i,
      periodStartMs: r,
      periodEndMs: s,
      data: o,
      previousPeriodStartMs: a,
      previousPeriodEndMs: l,
      previousData: c,
      spendingLimitCents: u
    } = t,
    [d, h] = U9i(void 0),
    [p, f] = U9i(UDs),
    [g, _] = U9i(null),
    [b, y] = U9i(null),
    [S, k] = U9i(0);
  let w;
  e[0] !== o || e[1] !== s || e[2] !== r ? (w = sOv({
    dailySpend: o,
    periodStartMs: r,
    periodEndMs: s
  }), e[0] = o, e[1] = s, e[2] = r, e[3] = w) : w = e[3];
  const T = w;
  let I;
  e[4] !== T.length || e[5] !== c || e[6] !== l || e[7] !== a ? (I = sOv({
    dailySpend: c,
    periodStartMs: a,
    periodEndMs: l,
    maxPointCount: T.length
  }), e[4] = T.length, e[5] = c, e[6] = l, e[7] = a, e[8] = I) : I = e[8];
  const A = I;
  let P;
  e[9] !== T || e[10] !== A ? (P = T.some(Qjw) || A.some(Xjw), e[9] = T, e[10] = A, e[11] = P) : P = e[11];
  const M = P;
  let N, O;
  e[12] !== g ? (N = () => {
    if (g === null) return;
    const Ce = () => {
      f(g.clientWidth || UDs);
    };
    Ce();
    const De = new ResizeObserver(Ce);
    return De.observe(g), () => De.disconnect();
  }, O = [g], e[12] = g, e[13] = N, e[14] = O) : (N = e[13], O = e[14]), uOv(N, O);
  const U = p > 0 ? p : UDs,
    j = T.length > 0 ? T[T.length - 1] : void 0,
    $ = u !== void 0 && u > 0;
  let H;
  e[15] !== T || e[16] !== A ? (H = Math.max(...T.map(Yjw), ...A.map(Kjw), 0), e[15] = T, e[16] = A, e[17] = H) : H = e[17];
  let W;
  e[18] !== u || e[19] !== H ? (W = Gjw({
    seriesMaxValue: H,
    spendingLimitCents: u
  }), e[18] = u, e[19] = H, e[20] = W) : W = e[20];
  const z = W,
    K = z.maxValue,
    G = $ && z.showsSpendLimit,
    Y = G && (d !== void 0 || (j?.totalValue ?? 0) >= u * .72);
  let Q;
  e[21] !== z.maxValue || e[22] !== z.tickStep ? (Q = Math.round(z.maxValue / z.tickStep), e[21] = z.maxValue, e[22] = z.tickStep, e[23] = Q) : Q = e[23];
  const X = Math.max(1, Q);
  let ee;
  if (e[24] !== X || e[25] !== z.tickStep) {
    let Ce;
    e[27] !== z.tickStep ? (Ce = (De, Re) => Re * z.tickStep, e[27] = z.tickStep, e[28] = Ce) : Ce = e[28], ee = Array.from({
      length: X + 1
    }, Ce), e[24] = X, e[25] = z.tickStep, e[26] = ee;
  } else ee = e[26];
  const te = ee;
  let ie, re;
  e[29] !== b ? (ie = () => {
    if (b === null) return;
    const Ce = () => {
      k(Math.ceil(b.getBBox().width));
    };
    Ce();
    const De = new ResizeObserver(Ce);
    return De.observe(b), () => De.disconnect();
  }, re = [b], e[29] = b, e[30] = ie, e[31] = re) : (ie = e[30], re = e[31]), uOv(ie, re);
  const se = Math.max(dOv, S + Brc),
    oe = Math.max(U - se - lee.right, 1),
    le = Math.max(2, Math.floor(oe / 72)),
    ce = Math.max(1, Math.ceil(T.length / le));
  let ae;
  e[32] !== U || e[33] !== T.length || e[34] !== se ? (ae = Ce => {
    const De = U - se - lee.right;
    return T.length <= 1 ? se + De / 2 : se + Ce / (T.length - 1) * De;
  }, e[32] = U, e[33] = T.length, e[34] = se, e[35] = ae) : ae = e[35];
  const de = ae;
  let ue;
  e[36] !== K ? (ue = Ce => {
    const De = m2t - lee.top - lee.bottom;
    return lee.top + (1 - Ce / K) * De;
  }, e[36] = K, e[37] = ue) : ue = e[37];
  const pe = ue,
    me = d === void 0 ? void 0 : T[d],
    fe = d === void 0 ? void 0 : A[d],
    be = d === void 0 || T.length === 0 ? 0 : de(d) / U * 100;
  let ge;
  e[38] !== n ? (ge = OP("div", {
    className: "glass-4z9k3i glass-1yl5bsf glass-1wd3ewq",
    children: n
  }), e[38] = n, e[39] = ge) : ge = e[39];
  let _e;
  e[40] !== i ? (_e = i !== void 0 ? OP("div", {
    className: "glass-fifm61 glass-19aaqeu",
    children: i
  }) : null, e[40] = i, e[41] = _e) : _e = e[41];
  let Ee;
  e[42] !== ge || e[43] !== _e ? (Ee = OP("div", {
    className: "glass-78zum5 glass-1a02dak glass-1cy8zhl glass-1qughib glass-1oot3zn glass-198axqt glass-usxwy5 glass-so031l glass-1q0q8m5 glass-17fyfba",
    children: oK("div", {
      className: "glass-78zum5 glass-12rczxh glass-dt5ytf glass-11twubx",
      children: [ge, _e]
    })
  }), e[42] = ge, e[43] = _e, e[44] = Ee) : Ee = e[44];
  let ye;
  e[45] !== U || e[46] !== T || e[47] !== M || e[48] !== $ || e[49] !== d || e[50] !== me || e[51] !== fe || e[52] !== ce || e[53] !== se || e[54] !== A || e[55] !== Y || e[56] !== G || e[57] !== u || e[58] !== n || e[59] !== be || e[60] !== de || e[61] !== te || e[62] !== pe ? (ye = M ? oK(zjw, {
    children: [oK("div", {
      className: "glass-1n2onr6 glass-h8yej3 glass-6ikm8r glass-10wlt62",
      onMouseLeave: () => h(void 0),
      ref: _,
      children: [oK("svg", {
        className: "glass-qitzto glass-h8yej3",
        "aria-label": n,
        height: m2t,
        role: "img",
        width: U,
        children: [te.map(Ce => OP("line", {
          opacity: "0.45",
          stroke: "var(--cursor-stroke-tertiary)",
          strokeWidth: "1",
          x1: se,
          x2: U - lee.right,
          y1: pe(Ce),
          y2: pe(Ce)
        }, Ce)), OP("g", {
          ref: y,
          children: te.map(Ce => OP("text", {
            fill: "var(--cursor-text-secondary)",
            fontSize: "11",
            textAnchor: "end",
            x: se - Brc,
            y: pe(Ce) + 4,
            children: Hjw(Ce)
          }, Ce))
        }), OP("path", {
          d: oOv({
            points: A,
            xForIndex: de,
            yForValue: pe
          }),
          fill: "none",
          opacity: "0.95",
          stroke: $9i,
          strokeDasharray: "6 6",
          strokeLinecap: "round",
          strokeWidth: "2"
        }), OP("path", {
          d: oOv({
            points: T,
            xForIndex: de,
            yForValue: pe
          }),
          fill: "none",
          opacity: "0.98",
          stroke: j9i,
          strokeLinecap: "round",
          strokeWidth: "2.5"
        }), G ? oK("g", {
          children: [OP("line", {
            opacity: "0.34",
            stroke: H9i,
            strokeWidth: "2.5",
            x1: se,
            x2: U - lee.right,
            y1: pe(u),
            y2: pe(u)
          }), Y ? OP("text", {
            fill: H9i,
            fontSize: "10",
            opacity: "0.82",
            textAnchor: "end",
            x: U - lee.right,
            y: pe(u) - 6,
            children: `Limit ${z6n(u)}`
          }) : null]
        }) : null, d !== void 0 && me !== void 0 ? oK("g", {
          children: [OP("line", {
            opacity: "0.45",
            stroke: "var(--cursor-text-primary)",
            strokeWidth: "1",
            x1: de(d),
            x2: de(d),
            y1: lee.top,
            y2: m2t - lee.bottom
          }), OP("circle", {
            cx: de(d),
            cy: pe(me.totalValue),
            fill: j9i,
            r: "4",
            stroke: "var(--cursor-bg-primary)",
            strokeWidth: "1.5"
          }), fe !== void 0 ? OP("circle", {
            cx: de(d),
            cy: pe(fe.totalValue),
            fill: $9i,
            r: "3.5",
            stroke: "var(--cursor-bg-primary)",
            strokeWidth: "1.5"
          }) : null]
        }) : null, OP("line", {
          stroke: "var(--cursor-stroke-tertiary)",
          strokeWidth: "1",
          x1: se,
          x2: U - lee.right,
          y1: m2t - lee.bottom,
          y2: m2t - lee.bottom
        }), T.map((Ce, De) => {
          const Re = De === 0 ? se : (de(De - 1) + de(De)) / 2,
            Me = De === T.length - 1 ? U - lee.right : (de(De + 1) + de(De)) / 2;
          return oK("g", {
            children: [OP("rect", {
              fill: "transparent",
              height: m2t - lee.top - lee.bottom,
              onFocus: () => h(De),
              onMouseEnter: () => h(De),
              width: Math.max(Me - Re, 8),
              x: Re,
              y: lee.top
            }), De % ce === 0 ? OP("text", {
              fill: "var(--cursor-text-secondary)",
              fontSize: "11",
              textAnchor: De === 0 ? "start" : De === T.length - 1 ? "end" : "middle",
              x: de(De),
              y: m2t - 16,
              children: Ce.label
            }) : null]
          }, Ce.dayKey);
        })]
      }), me !== void 0 ? oK("div", {
        className: "glass-47corl glass-10l6tqk glass-e6tamo glass-1355qak glass-fb3i0g glass-ezivpi glass-1njmyyh glass-y7i79c glass-1talola glass-famn59 glass-13ly8rp glass-1jkygx glass-1xlntvz glass-1o7kk3e glass-dii262 glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1huqai glass-i1k74s glass-ihuoex glass-lwglyj glass-1r8d2zk",
        style: {
          left: `${be}%`,
          transform: be > 72 ? "translateX(calc(-100% + 12px))" : "translateX(-12px)"
        },
        children: [OP("div", {
          className: "glass-1qaq26d glass-fifm61 glass-1yl5bsf glass-1wd3ewq",
          children: me.label
        }), oK("div", {
          className: "glass-78zum5 glass-dt5ytf glass-11twubx",
          children: [oK("div", {
            className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-1jlwbde glass-uxw1ft glass-1j6dyjg",
            children: [oK("div", {
              className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-uxw1ft glass-19aaqeu",
              children: [OP("div", {
                className: "glass-dk7pt glass-1xc55vz glass-38agcw glass-xi6wdo glass-790qc7 glass-1rr3jns",
                style: {
                  backgroundColor: j9i
                }
              }), OP("span", {
                children: "Current cycle"
              })]
            }), OP("div", {
              className: "glass-uxw1ft glass-1wd3ewq",
              children: z6n(me.totalValue)
            })]
          }), oK("div", {
            className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-1jlwbde glass-uxw1ft glass-1j6dyjg",
            children: [oK("div", {
              className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-uxw1ft glass-19aaqeu",
              children: [OP("div", {
                className: "glass-qtp20y glass-smyaan glass-amhcws",
                style: {
                  borderTopColor: $9i,
                  borderTopStyle: "dashed"
                }
              }), OP("span", {
                children: "Previous cycle"
              })]
            }), OP("div", {
              className: "glass-uxw1ft glass-1wd3ewq",
              children: z6n(fe?.totalValue ?? 0)
            })]
          }), $ ? oK("div", {
            className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-1jlwbde glass-uxw1ft glass-1j6dyjg",
            children: [oK("div", {
              className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-uxw1ft glass-19aaqeu",
              children: [OP("div", {
                className: "glass-qtp20y glass-smyaan glass-amhcws",
                style: {
                  borderTopColor: H9i,
                  borderTopStyle: "solid",
                  opacity: .55
                }
              }), OP("span", {
                children: "Spend limit"
              })]
            }), OP("div", {
              className: "glass-uxw1ft glass-1wd3ewq",
              children: z6n(u)
            })]
          }) : null]
        })]
      }) : null]
    }), oK("div", {
      className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-1jlwbde glass-19snzy6 glass-1j6dyjg glass-19aaqeu",
      children: [oK("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
        children: [OP("div", {
          className: "glass-qtp20y glass-1kky2od glass-amhcws",
          style: {
            borderTopColor: j9i,
            borderTopStyle: "solid"
          }
        }), OP("span", {
          children: "Current cycle"
        })]
      }), oK("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
        children: [OP("div", {
          className: "glass-qtp20y glass-1kky2od glass-amhcws",
          style: {
            borderTopColor: $9i,
            borderTopStyle: "dashed"
          }
        }), OP("span", {
          children: "Previous cycle"
        })]
      }), $ ? oK("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
        children: [G ? OP("div", {
          className: "glass-qtp20y glass-1kky2od glass-amhcws",
          style: {
            borderTopColor: H9i,
            borderTopStyle: "solid",
            opacity: .55
          }
        }) : null, OP("span", {
          children: G ? "Spend limit" : `Spend limit ${z6n(u)}`
        })]
      }) : null]
    })]
  }) : OP("div", {
    className: "glass-78zum5 glass-1isuwpm glass-6s0dn4 glass-l56j7k glass-fifm61 glass-19aaqeu",
    children: "No usage data found for this billing period."
  }), e[45] = U, e[46] = T, e[47] = M, e[48] = $, e[49] = d, e[50] = me, e[51] = fe, e[52] = ce, e[53] = se, e[54] = A, e[55] = Y, e[56] = G, e[57] = u, e[58] = n, e[59] = be, e[60] = de, e[61] = te, e[62] = pe, e[63] = ye) : ye = e[63];
  let Te;
  return e[64] !== Ee || e[65] !== ye ? (Te = oK("div", {
    className: "glass-h8yej3 glass-kh2ocl glass-1t8xvyj glass-10cfkro glass-usxwy5 glass-193t4r6",
    "data-component": "enterprise-usage-chart",
    children: [Ee, ye]
  }), e[64] = Ee, e[65] = ye, e[66] = Te) : Te = e[66], Te;
}
function Kjw(t) {
  return t.totalValue;
}
function Yjw(t) {
  return t.totalValue;
}
function Xjw(t) {
  return t.totalValue > 0;
}
function Qjw(t) {
  return t.totalValue > 0;
}
var j9i,
  $9i,
  H9i,
  UDs,
  m2t,
  lee,
  dOv,
  Brc,
  Zjw = L({
    "enterprise-usage-chart.react.js"() {
      "use strict";

      E(), Frc(), j9i = "var(--cursor-text-accent)", $9i = "var(--cursor-text-tertiary)", H9i = "var(--cursor-orange)", UDs = 760, m2t = 280, lee = {
        top: 18,
        right: 28,
        bottom: 44
      }, dOv = 56, Brc = 8;
    }
  });
function jDs(t) {
  return t instanceof Error ? t : new Error(String(t));
}
function Urc(t) {
  return `${t.teamId}:${t.userId}`;
}
function jrc(t) {
  return [t.teamId, t.userId, t.periodStartMs, t.periodEndMs, t.spendType].join(":");
}
function Jjw() {
  return Hrc === void 0 && (Hrc = new hOv()), Hrc;
}
var $rc,
  hOv,
  Hrc,
  e$w = L({
    "enterprisePlanUsageDataService.js"() {
      "use strict";

      E(), $rc = 300 * 1e3, hOv = class {
        constructor() {
          this.baseCache = new Map(), this.chartCache = new Map(), this.baseInFlight = new Map(), this.chartInFlight = new Map();
        }
        getCachedBaseData(t) {
          return this.baseCache.get(Urc(t))?.data;
        }
        getCachedChartData(t) {
          return this.chartCache.get(jrc(t))?.data;
        }
        isBaseDataFresh(t) {
          const e = this.baseCache.get(Urc(t));
          return e !== void 0 && Date.now() - e.fetchedAt < $rc;
        }
        isChartDataFresh(t) {
          const e = this.chartCache.get(jrc(t));
          return e !== void 0 && Date.now() - e.fetchedAt < $rc;
        }
        async refreshBaseData(t) {
          const e = Urc(t.scope),
            n = this.baseInFlight.get(e);
          if (n !== void 0) return n;
          const i = (async () => {
            const r = this.baseCache.get(e);
            try {
              const s = await t.fetchPeriod(),
                o = await t.fetchAggregatedUsage(s),
                a = {
                  periodStartMs: s.periodStartMs,
                  periodEndMs: s.periodEndMs,
                  aggregatedUsage: o,
                  fetchedAt: Date.now()
                };
              return this.baseCache.set(e, {
                data: a,
                fetchedAt: a.fetchedAt
              }), {
                data: a,
                isStale: !1
              };
            } catch (s) {
              return r !== void 0 ? {
                data: r.data,
                error: jDs(s),
                isStale: !0
              } : {
                error: jDs(s),
                isStale: !1
              };
            }
          })();
          this.baseInFlight.set(e, i);
          try {
            return await i;
          } finally {
            this.baseInFlight.delete(e);
          }
        }
        async refreshChartData(t) {
          const e = jrc(t.key),
            n = this.chartInFlight.get(e);
          if (n !== void 0) return n;
          const i = (async () => {
            const r = this.chartCache.get(e);
            try {
              const s = await t.fetchChartData();
              return this.chartCache.set(e, {
                data: s,
                fetchedAt: Date.now()
              }), {
                data: s,
                isStale: !1
              };
            } catch (s) {
              return r !== void 0 ? {
                data: r.data,
                error: jDs(s),
                isStale: !0
              } : {
                error: jDs(s),
                isStale: !1
              };
            }
          })();
          this.chartInFlight.set(e, i);
          try {
            return await i;
          } finally {
            this.chartInFlight.delete(e);
          }
        }
      };
    }
  });
import { useCallback as Wrc, useEffect as Grc, useMemo as $Ds, useRef as pOv, useState as sYe } from "./react-runtime/react/esm-index-production.js";
function f2t(t, e) {
  return t?.teamId === e?.teamId && t?.userId === e?.userId;
}
function qrc(t, e) {
  return f2t(t, e) && t?.periodStartMs === e?.periodStartMs && t?.periodEndMs === e?.periodEndMs && t?.spendType === e?.spendType;
}
function mOv(t) {
  switch (t) {
    case "all":
      return aIn.ALL;
    case "included":
      return aIn.INCLUDED;
    case "on_demand":
      return aIn.ON_DEMAND;
    default:
      return t;
  }
}
function t$w(t, e) {
  const n = Qe(ts),
    i = $Ds(() => Jjw(), []),
    [r, s] = sYe(void 0),
    [o, a] = sYe(void 0),
    [l, c] = sYe({
      key: void 0,
      epoch: 0,
      isLoading: !0
    }),
    [u, d] = sYe({
      key: void 0,
      epoch: 0,
      isLoading: !0
    }),
    [h, p] = sYe(void 0),
    [f, g] = sYe(void 0),
    [_, b] = sYe(void 0),
    [y, S] = sYe(void 0),
    k = pOv(0),
    w = pOv(0);
  Grc(() => () => {
    k.current += 1;
  }, []);
  const T = $Ds(() => t === void 0 || e === void 0 ? void 0 : {
      teamId: t,
      userId: e
    }, [e, t]),
    [I, A] = sYe(0),
    [P, M] = sYe(T);
  f2t(P, T) || (M(T), A(le => le + 1));
  const N = Wrc(async ({
      key: le,
      forceRefresh: ce,
      generation: ae,
      epoch: de
    }) => {
      const ue = () => k.current === ae,
        pe = i.getCachedBaseData(le);
      if (!(!ce && i.isBaseDataFresh(le))) try {
        const me = await n.dashboardClient(),
          fe = await i.refreshBaseData({
            scope: le,
            fetchPeriod: async () => {
              const be = await me.getMonthlyBillingCycle(new aqa({}));
              return {
                periodStartMs: Number(be.startDateEpochMillis),
                periodEndMs: Number(be.endDateEpochMillis)
              };
            },
            fetchAggregatedUsage: async be => me.getAggregatedUsageEvents(new yqa({
              teamId: le.teamId,
              userId: le.userId,
              startDate: BigInt(be.periodStartMs),
              endDate: BigInt(be.periodEndMs)
            }))
          });
        if (!ue()) return;
        fe.data !== void 0 && s({
          scope: le,
          data: fe.data
        }), p({
          scope: le,
          epoch: de,
          message: fe.error !== void 0 && fe.data === void 0 ? fe.error.message : void 0
        }), b({
          scope: le,
          epoch: de,
          message: fe.isStale ? zrc : void 0
        });
      } catch (me) {
        if (!ue()) return;
        p({
          scope: le,
          epoch: de,
          message: pe === void 0 ? rOv(me, "Failed to load usage data.") : void 0
        }), b({
          scope: le,
          epoch: de,
          message: pe !== void 0 ? zrc : void 0
        });
      } finally {
        ue() && c({
          key: le,
          epoch: de,
          isLoading: !1
        });
      }
    }, [n, i]),
    O = Wrc(async ({
      key: le,
      forceRefresh: ce,
      generation: ae,
      epoch: de
    }) => {
      const ue = ++w.current,
        pe = () => k.current === ae && w.current === ue,
        me = {
          ...le,
          periodStartMs: V6n(le.periodStartMs, -1),
          periodEndMs: V6n(le.periodEndMs, -1)
        },
        fe = i.getCachedChartData(le),
        be = i.getCachedChartData(me);
      if (!(!ce && i.isChartDataFresh(le) && i.isChartDataFresh(me))) try {
        const ge = await n.dashboardClient(),
          [_e, Ee] = await Promise.all([i.refreshChartData({
            key: le,
            fetchChartData: () => ge.getDailySpendByCategory(new JZr({
              teamId: le.teamId,
              userId: le.userId,
              periodStartMs: BigInt(le.periodStartMs),
              periodEndMs: BigInt(le.periodEndMs),
              groupBy: gwi.MODEL,
              spendType: mOv(le.spendType)
            }))
          }), i.refreshChartData({
            key: me,
            fetchChartData: () => ge.getDailySpendByCategory(new JZr({
              teamId: me.teamId,
              userId: me.userId,
              periodStartMs: BigInt(me.periodStartMs),
              periodEndMs: BigInt(me.periodEndMs),
              groupBy: gwi.MODEL,
              spendType: mOv(me.spendType)
            }))
          })]);
        if (!pe()) return;
        a({
          key: le,
          data: _e.data,
          previousData: _e.data !== void 0 || Ee.isStale ? Ee.data : void 0
        }), g({
          scope: le,
          epoch: de,
          message: _e.error !== void 0 && _e.data === void 0 ? _e.error.message : void 0
        }), S({
          scope: le,
          epoch: de,
          message: _e.isStale || Ee.isStale ? Vrc : void 0
        });
      } catch (ge) {
        if (!pe()) return;
        const _e = fe !== void 0 || be !== void 0;
        g({
          scope: le,
          epoch: de,
          message: _e ? void 0 : rOv(ge, "Failed to load chart data.")
        }), S({
          scope: le,
          epoch: de,
          message: _e ? Vrc : void 0
        });
      } finally {
        pe() && d({
          key: le,
          epoch: de,
          isLoading: !1
        });
      }
    }, [n, i]);
  Grc(() => {
    if (T === void 0) return;
    const le = ++k.current;
    N({
      key: T,
      forceRefresh: !1,
      generation: le,
      epoch: I
    });
  }, [N, T, I]);
  const U = T ? i.getCachedBaseData(T) : void 0,
    j = f2t(r?.scope, T) ? r?.data : U,
    $ = j?.aggregatedUsage.totalRequestCost !== void 0,
    H = (j?.periodStartMs ?? 0) >= Orc,
    W = $Ds(() => {
      if (!(j === void 0 || T === void 0)) return {
        teamId: T.teamId,
        userId: T.userId,
        periodStartMs: j.periodStartMs,
        periodEndMs: j.periodEndMs,
        spendType: $ ? "on_demand" : "all"
      };
    }, [j, $, T]);
  Grc(() => {
    W === void 0 || !H || O({
      key: W,
      forceRefresh: !1,
      generation: k.current,
      epoch: I
    });
  }, [W, H, O, I]);
  const z = $Ds(() => W === void 0 ? void 0 : {
      ...W,
      periodStartMs: V6n(W.periodStartMs, -1),
      periodEndMs: V6n(W.periodEndMs, -1)
    }, [W]),
    K = W === void 0 ? void 0 : i.getCachedChartData(W),
    G = z === void 0 ? void 0 : i.getCachedChartData(z),
    Y = qrc(o?.key, W) ? o?.data : K,
    Q = qrc(o?.key, W) ? o?.previousData : G,
    X = Wrc(() => {
      const le = k.current;
      (async () => {
        if (T === void 0 || (await N({
          key: T,
          forceRefresh: !0,
          generation: le,
          epoch: I
        }), k.current !== le)) return;
        const ce = i.getCachedBaseData(T);
        ce === void 0 || ce.periodStartMs < Orc || (await O({
          key: {
            teamId: T.teamId,
            userId: T.userId,
            periodStartMs: ce.periodStartMs,
            periodEndMs: ce.periodEndMs,
            spendType: ce.aggregatedUsage.totalRequestCost !== void 0 ? "on_demand" : "all"
          },
          forceRefresh: !0,
          generation: le,
          epoch: I
        }));
      })();
    }, [i, N, O, T, I]),
    ee = Y?.effectiveLimitCents,
    te = T !== void 0 && U === void 0 && (!f2t(l.key, T) || l.epoch !== I || l.isLoading),
    ie = W !== void 0 && H && (K === void 0 || G === void 0) && (!qrc(u.key, W) || u.epoch !== I || u.isLoading),
    re = h?.epoch === I && f2t(h.scope, T) ? h.message : void 0,
    se = f?.epoch === I && f2t(f.scope, T) ? f.message : void 0,
    oe = (_?.epoch === I && f2t(_.scope, T) ? _.message : void 0) ?? (y?.epoch === I && f2t(y.scope, T) ? y.message : void 0);
  return {
    scope: T,
    baseData: j,
    chartData: Y,
    previousChartData: Q,
    isLoadingBase: te,
    isLoadingChart: ie,
    baseError: re,
    chartError: se,
    staleMessage: oe,
    isClickhouseUsageAvailable: H,
    isRequestBasedPricing: $,
    spendingLimitCents: ee === void 0 || ee <= 0 ? void 0 : ee,
    retryRefresh: X
  };
}
var zrc,
  Vrc,
  n$w = L({
    "use-enterprise-plan-usage.react.js"() {
      "use strict";

      E(), Mu(), Frc(), e$w(), Rs(), Nc(), zrc = "Showing cached usage data because the latest refresh failed.", Vrc = "Showing cached chart data because the latest refresh failed.";
    }
  });
import { c as fOv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as i$w, useRef as r$w } from "./react-runtime/react/esm-index-production.js";
import { jsx as YX, jsxs as g2t } from "./react-runtime/react/esm-jsx-runtime-production.js";
function s$w(t) {
  const e = fOv(10),
    n = Qe(Zr),
    i = r$w(!1);
  let r, s;
  e[0] !== n ? (r = () => {
    n.trackEvent("ide_settings.enterprise_usage_chart_viewed");
  }, s = [n], e[0] = n, e[1] = r, e[2] = s) : (r = e[1], s = e[2]), i$w(r, s);
  let o;
  e[3] !== n ? (o = () => {
    i.current || (i.current = !0, n.trackEvent("ide_settings.enterprise_usage_chart_render_failed"));
  }, e[3] = n, e[4] = o) : o = e[4];
  const a = o;
  let l;
  e[5] !== t ? (l = YX(a$w, {
    ...t
  }), e[5] = t, e[6] = l) : l = e[6];
  let c;
  return e[7] !== a || e[8] !== l ? (c = YX(Cg, {
    title: "Personal Usage",
    children: YX(UJ, {
      boundaryName: "glass-settings-enterprise-plan-usage",
      fallback: o$w,
      onError: a,
      children: l
    })
  }), e[7] = a, e[8] = l, e[9] = c) : c = e[9], c;
}
function o$w() {
  return YX("div", {
    className: "glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx glass-59yu97 glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6 glass-fifm61 glass-19aaqeu",
    children: "We were unable to load your usage metrics. Please try again later."
  });
}
function a$w(t) {
  const e = fOv(25),
    {
      teamId: n,
      dashboardUserId: i
    } = t,
    r = Qe(oc),
    s = Qe(Fv),
    o = t$w(n, i);
  let a;
  e[0] !== s ? (a = s.getWebsiteUrl(), e[0] = s, e[1] = a) : a = e[1];
  const l = a,
    c = `${l}${gOv}`,
    u = `${l}${vOv}`;
  let d;
  e[2] !== r ? (d = _ => b => {
    b.preventDefault(), r.open(_, {
      allowContributedOpeners: !0,
      fromUserGesture: !0
    });
  }, e[2] = r, e[3] = d) : d = e[3];
  const h = d;
  let p;
  e[4] !== o.retryRefresh || e[5] !== o.staleMessage ? (p = o.staleMessage !== void 0 ? g2t("div", {
    className: "glass-78zum5 glass-1cy8zhl glass-1qughib glass-1oot3zn glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-277ym3 glass-ll6302 glass-wg964r glass-tmx68m glass-1jqavom glass-1t8xvyj glass-10cfkro glass-usxwy5 glass-193t4r6",
    children: [g2t("div", {
      className: "glass-78zum5 glass-1cy8zhl glass-ehausa glass-fifm61 glass-1wd3ewq",
      children: [YX($t, {
        "aria-hidden": !0,
        name: "warning",
        size: "sm"
      }), g2t("div", {
        children: [YX("div", {
          className: "glass-1yl5bsf",
          children: "Showing cached usage data"
        }), YX("div", {
          className: "glass-19aaqeu",
          children: "The latest refresh failed. Retry to fetch the newest usage."
        })]
      })]
    }), YX(Fn, {
      onClick: o.retryRefresh,
      size: "md",
      variant: "outline",
      children: "Retry"
    })]
  }) : null, e[4] = o.retryRefresh, e[5] = o.staleMessage, e[6] = p) : p = e[6];
  let f;
  e[7] !== u || e[8] !== c || e[9] !== h || e[10] !== o.baseData || e[11] !== o.baseError || e[12] !== o.chartData || e[13] !== o.chartError || e[14] !== o.isClickhouseUsageAvailable || e[15] !== o.isLoadingBase || e[16] !== o.isLoadingChart || e[17] !== o.isRequestBasedPricing || e[18] !== o.previousChartData || e[19] !== o.scope || e[20] !== o.spendingLimitCents ? (f = o.scope === void 0 ? g2t("div", {
    className: "glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx glass-59yu97 glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6 glass-fifm61 glass-19aaqeu",
    children: ["We could not determine your primary enterprise team or dashboard user ID. You can still review usage in the", " ", YX("a", {
      className: "glass-l1v4ol glass-krqix3 glass-1sur9pj glass-1ypdohk",
      href: c,
      onClick: h(c),
      children: "web dashboard"
    }), "."]
  }) : o.isLoadingBase ? g2t("div", {
    className: "glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx glass-59yu97 glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6",
    children: [YX("div", {
      className: "glass-1rlb8dw glass-tg4lcy glass-10zfh2d glass-ipogy4 glass-i07v4r glass-1275mey glass-1aquc0h glass-1c74tu6 glass-w1l40g glass-a4qsjk glass-lup9mm glass-q1dxzn"
    }), YX("div", {
      className: "glass-1rlb8dw glass-tg4lcy glass-10zfh2d glass-ipogy4 glass-i07v4r glass-1275mey glass-1aquc0h glass-1c74tu6 glass-w1l40g glass-a4qsjk glass-1isuwpm glass-1x419k1"
    })]
  }) : o.baseError !== void 0 ? YX("div", {
    className: "glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6 glass-fifm61 glass-ba0thp glass-9l7qxf glass-1mtvujf glass-1ng99pn glass-69dssk glass-1wd3ewq",
    children: o.baseError
  }) : o.isClickhouseUsageAvailable ? o.isLoadingChart ? YX("div", {
    className: "glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx glass-59yu97 glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6",
    children: YX("div", {
      className: "glass-1rlb8dw glass-tg4lcy glass-10zfh2d glass-ipogy4 glass-i07v4r glass-1275mey glass-1aquc0h glass-1c74tu6 glass-w1l40g glass-a4qsjk glass-qitzto"
    })
  }) : o.baseData === void 0 || o.chartData === void 0 && o.previousChartData === void 0 ? YX("div", {
    className: "glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6 glass-fifm61 glass-ba0thp glass-9l7qxf glass-1mtvujf glass-1ng99pn glass-69dssk glass-1wd3ewq",
    children: o.chartError ?? "Failed to load chart data."
  }) : g2t("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1oot3zn",
    children: [YX(Vjw, {
      data: o.chartData?.dailySpend ?? [],
      periodEndMs: o.baseData.periodEndMs,
      periodStartMs: o.baseData.periodStartMs,
      previousData: o.previousChartData?.dailySpend ?? [],
      previousPeriodEndMs: V6n(o.baseData.periodEndMs, -1),
      previousPeriodStartMs: V6n(o.baseData.periodStartMs, -1),
      spendingLimitCents: o.spendingLimitCents,
      subtitle: o.spendingLimitCents !== void 0 ? "Track your spend against last month and your limit." : "Track your spend against last month.",
      title: "Cumulative Spend"
    }), o.isRequestBasedPricing ? YX("div", {
      className: "glass-10cfkro glass-20eq2h glass-193t4r6 glass-fifm61 glass-19aaqeu",
      children: "This chart shows on-demand usage only for request-based users. Included usage is not shown."
    }) : null, g2t("div", {
      className: "glass-10cfkro glass-20eq2h glass-193t4r6 glass-fifm61 glass-19aaqeu",
      children: ["View more advanced analytics in the", " ", YX("a", {
        className: "glass-l1v4ol glass-krqix3 glass-1sur9pj glass-1ypdohk",
        href: u,
        onClick: h(u),
        children: "web dashboard"
      }), "."]
    })]
  }) : YX("div", {
    className: "glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx glass-59yu97 glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6 glass-fifm61 glass-19aaqeu",
    children: "Daily usage charts are only available for billing periods starting on or after Nov 20, 2025."
  }), e[7] = u, e[8] = c, e[9] = h, e[10] = o.baseData, e[11] = o.baseError, e[12] = o.chartData, e[13] = o.chartError, e[14] = o.isClickhouseUsageAvailable, e[15] = o.isLoadingBase, e[16] = o.isLoadingChart, e[17] = o.isRequestBasedPricing, e[18] = o.previousChartData, e[19] = o.scope, e[20] = o.spendingLimitCents, e[21] = f) : f = e[21];
  let g;
  return e[22] !== p || e[23] !== f ? (g = g2t("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1m87ff3",
    children: [p, f]
  }), e[22] = p, e[23] = f, e[24] = g) : g = e[24], g;
}
var gOv,
  vOv,
  l$w = L({
    "enterprise-plan-usage-section.react.js"() {
      "use strict";

      E(), Rt(), Frc(), Ss(), s_(), Zjw(), n$w(), Nc(), kc(), Jbe(), gOv = "/dashboard", vOv = "/dashboard/analytics";
    }
  });
import { c as _Ov } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as c$w } from "./react-runtime/react/esm-index-production.js";
function Krc() {
  const t = _Ov(4),
    {
      authId: e,
      membershipType: n
    } = c2t(),
    i = bOv();
  let r;
  return t[0] !== e || t[1] !== n || t[2] !== i ? (r = e !== void 0 && i === void 0 && u$w(n), t[0] = e, t[1] = n, t[2] = i, t[3] = r) : r = t[3], r;
}
function bOv() {
  const t = _Ov(5),
    e = Qe(ts);
  let n;
  t[0] !== e ? (n = s => {
    const o = e.onDidChangeActiveTeamId(s);
    return () => o.dispose();
  }, t[0] = e, t[1] = n) : n = t[1];
  let i, r;
  return t[2] !== e ? (i = () => e.getTeamId(), r = () => e.getTeamId(), t[2] = e, t[3] = i, t[4] = r) : (i = t[3], r = t[4]), c$w(n, i, r);
}
function u$w(t) {
  return t !== Ur.ENTERPRISE;
}
var Yrc = L({
  "use-unified-sku-credits-card-eligibility.react.js"() {
    "use strict";

    E(), Hm(), Rs(), yen(), Nc();
  }
});
import { c as yOv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as d$w, useEffect as SOv, useState as Xrc } from "./react-runtime/react/esm-index-production.js";
import { jsx as HDs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function h$w(t) {
  const e = yOv(3),
    {
      hostThemeType: n
    } = t,
    i = Krc(),
    {
      authId: r
    } = c2t(),
    s = bOv();
  if (!i) return null;
  const o = `${r ?? "signed-out"}/${s ?? "personal"}`;
  let a;
  return e[0] !== n || e[1] !== o ? (a = HDs(m$w, {
    hostThemeType: n
  }, o), e[0] = n, e[1] = o, e[2] = a) : a = e[2], a;
}
function p$w(t) {
  const e = yOv(3),
    [n, i] = Xrc(!1);
  let r, s;
  return e[0] !== t ? (r = () => {
    if (t === null) return;
    const o = () => i(t.querySelector('[role="dialog"]') !== null);
    o();
    const a = new (Qr(t).MutationObserver)(o);
    return a.observe(t, {
      childList: !0,
      subtree: !0
    }), () => a.disconnect();
  }, s = [t], e[0] = t, e[1] = r, e[2] = s) : (r = e[1], s = e[2]), SOv(r, s), n;
}