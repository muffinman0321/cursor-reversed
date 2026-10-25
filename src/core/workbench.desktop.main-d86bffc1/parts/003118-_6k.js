function _6k(e) {
  const t = g6k(67),
    {
      title: n,
      subtitle: i,
      periodStartMs: r,
      periodEndMs: s,
      data: o,
      previousPeriodStartMs: a,
      previousPeriodEndMs: c,
      previousData: l,
      spendingLimitCents: u
    } = e,
    [h, p] = FJn(void 0),
    [g, f] = FJn(pNa),
    [v, b] = FJn(null),
    [y, w] = FJn(null),
    [E, x] = FJn(0);
  let A;
  t[0] !== o || t[1] !== s || t[2] !== r ? (A = n4m({
    dailySpend: o,
    periodStartMs: r,
    periodEndMs: s
  }), t[0] = o, t[1] = s, t[2] = r, t[3] = A) : A = t[3];
  const M = A;
  let D;
  t[4] !== M.length || t[5] !== l || t[6] !== c || t[7] !== a ? (D = n4m({
    dailySpend: l,
    periodStartMs: a,
    periodEndMs: c,
    maxPointCount: M.length
  }), t[4] = M.length, t[5] = l, t[6] = c, t[7] = a, t[8] = D) : D = t[8];
  const L = D;
  let O;
  t[9] !== M || t[10] !== L ? (O = M.some(k6k) || L.some(S6k), t[9] = M, t[10] = L, t[11] = O) : O = t[11];
  const F = O;
  let H, B;
  t[12] !== v ? (H = () => {
    if (v === null) return;
    const Be = () => {
      f(v.clientWidth || pNa);
    };
    Be();
    const dt = new ResizeObserver(Be);
    return dt.observe(v), () => dt.disconnect();
  }, B = [v], t[12] = v, t[13] = H, t[14] = B) : (H = t[13], B = t[14]), s4m(H, B);
  const G = g > 0 ? g : pNa,
    j = M.length > 0 ? M[M.length - 1] : void 0,
    q = u !== void 0 && u > 0;
  let z;
  t[15] !== M || t[16] !== L ? (z = Math.max(...M.map(y6k), ...L.map(b6k), 0), t[15] = M, t[16] = L, t[17] = z) : z = t[17];
  let Y;
  t[18] !== u || t[19] !== z ? (Y = m6k({
    seriesMaxValue: z,
    spendingLimitCents: u
  }), t[18] = u, t[19] = z, t[20] = Y) : Y = t[20];
  const Z = Y,
    X = Z.maxValue,
    K = q && Z.showsSpendLimit,
    Q = K && (h !== void 0 || (j?.totalValue ?? 0) >= u * .72);
  let te;
  t[21] !== Z.maxValue || t[22] !== Z.tickStep ? (te = Math.round(Z.maxValue / Z.tickStep), t[21] = Z.maxValue, t[22] = Z.tickStep, t[23] = te) : te = t[23];
  const ee = Math.max(1, te);
  let ne;
  if (t[24] !== ee || t[25] !== Z.tickStep) {
    let Be;
    t[27] !== Z.tickStep ? (Be = (dt, et) => et * Z.tickStep, t[27] = Z.tickStep, t[28] = Be) : Be = t[28], ne = Array.from({
      length: ee + 1
    }, Be), t[24] = ee, t[25] = Z.tickStep, t[26] = ne;
  } else ne = t[26];
  const oe = ne;
  let ce, le;
  t[29] !== y ? (ce = () => {
    if (y === null) return;
    const Be = () => {
      x(Math.ceil(y.getBBox().width));
    };
    Be();
    const dt = new ResizeObserver(Be);
    return dt.observe(y), () => dt.disconnect();
  }, le = [y], t[29] = y, t[30] = ce, t[31] = le) : (ce = t[30], le = t[31]), s4m(ce, le);
  const ue = Math.max(v6k, E + o4m),
    de = Math.max(G - ue - pK.right, 1),
    pe = Math.max(2, Math.floor(de / 72)),
    fe = Math.max(1, Math.ceil(M.length / pe));
  let me;
  t[32] !== G || t[33] !== M.length || t[34] !== ue ? (me = Be => {
    const dt = G - ue - pK.right;
    return M.length <= 1 ? ue + dt / 2 : ue + Be / (M.length - 1) * dt;
  }, t[32] = G, t[33] = M.length, t[34] = ue, t[35] = me) : me = t[35];
  const Ce = me;
  let ye;
  t[36] !== X ? (ye = Be => {
    const dt = uDt - pK.top - pK.bottom;
    return pK.top + (1 - Be / X) * dt;
  }, t[36] = X, t[37] = ye) : ye = t[37];
  const ke = ye,
    Re = h === void 0 ? void 0 : M[h],
    Ne = h === void 0 ? void 0 : L[h],
    Ke = h === void 0 || M.length === 0 ? 0 : Ce(h) / G * 100;
  let qe;
  t[38] !== n ? (qe = XI("div", {
    className: "glass-4z9k3i glass-1yl5bsf glass-1wd3ewq",
    children: n
  }), t[38] = n, t[39] = qe) : qe = t[39];
  let je;
  t[40] !== i ? (je = i !== void 0 ? XI("div", {
    className: "glass-fifm61 glass-19aaqeu",
    children: i
  }) : null, t[40] = i, t[41] = je) : je = t[41];
  let it;
  t[42] !== qe || t[43] !== je ? (it = XI("div", {
    className: "glass-78zum5 glass-1a02dak glass-1cy8zhl glass-1qughib glass-1oot3zn glass-198axqt glass-usxwy5 glass-so031l glass-1q0q8m5 glass-17fyfba",
    children: T7("div", {
      className: "glass-78zum5 glass-12rczxh glass-dt5ytf glass-11twubx",
      children: [qe, je]
    })
  }), t[42] = qe, t[43] = je, t[44] = it) : it = t[44];
  let Ge;
  t[45] !== G || t[46] !== M || t[47] !== F || t[48] !== q || t[49] !== h || t[50] !== Re || t[51] !== Ne || t[52] !== fe || t[53] !== ue || t[54] !== L || t[55] !== Q || t[56] !== K || t[57] !== u || t[58] !== n || t[59] !== Ke || t[60] !== Ce || t[61] !== oe || t[62] !== ke ? (Ge = F ? T7(f6k, {
    children: [T7("div", {
      className: "glass-1n2onr6 glass-h8yej3 glass-6ikm8r glass-10wlt62",
      onMouseLeave: () => p(void 0),
      ref: b,
      children: [T7("svg", {
        className: "glass-qitzto glass-h8yej3",
        "aria-label": n,
        height: uDt,
        role: "img",
        width: G,
        children: [oe.map(Be => XI("line", {
          opacity: "0.45",
          stroke: "var(--cursor-stroke-tertiary)",
          strokeWidth: "1",
          x1: ue,
          x2: G - pK.right,
          y1: ke(Be),
          y2: ke(Be)
        }, Be)), XI("g", {
          ref: w,
          children: oe.map(Be => XI("text", {
            fill: "var(--cursor-text-secondary)",
            fontSize: "11",
            textAnchor: "end",
            x: ue - o4m,
            y: ke(Be) + 4,
            children: d6k(Be)
          }, Be))
        }), XI("path", {
          d: i4m({
            points: L,
            xForIndex: Ce,
            yForValue: ke
          }),
          fill: "none",
          opacity: "0.95",
          stroke: SRr,
          strokeDasharray: "6 6",
          strokeLinecap: "round",
          strokeWidth: "2"
        }), XI("path", {
          d: i4m({
            points: M,
            xForIndex: Ce,
            yForValue: ke
          }),
          fill: "none",
          opacity: "0.98",
          stroke: yRr,
          strokeLinecap: "round",
          strokeWidth: "2.5"
        }), K ? T7("g", {
          children: [XI("line", {
            opacity: "0.34",
            stroke: kRr,
            strokeWidth: "2.5",
            x1: ue,
            x2: G - pK.right,
            y1: ke(u),
            y2: ke(u)
          }), Q ? XI("text", {
            fill: kRr,
            fontSize: "10",
            opacity: "0.82",
            textAnchor: "end",
            x: G - pK.right,
            y: ke(u) - 6,
            children: `Limit ${con(u)}`
          }) : null]
        }) : null, h !== void 0 && Re !== void 0 ? T7("g", {
          children: [XI("line", {
            opacity: "0.45",
            stroke: "var(--cursor-text-primary)",
            strokeWidth: "1",
            x1: Ce(h),
            x2: Ce(h),
            y1: pK.top,
            y2: uDt - pK.bottom
          }), XI("circle", {
            cx: Ce(h),
            cy: ke(Re.totalValue),
            fill: yRr,
            r: "4",
            stroke: "var(--cursor-bg-primary)",
            strokeWidth: "1.5"
          }), Ne !== void 0 ? XI("circle", {
            cx: Ce(h),
            cy: ke(Ne.totalValue),
            fill: SRr,
            r: "3.5",
            stroke: "var(--cursor-bg-primary)",
            strokeWidth: "1.5"
          }) : null]
        }) : null, XI("line", {
          stroke: "var(--cursor-stroke-tertiary)",
          strokeWidth: "1",
          x1: ue,
          x2: G - pK.right,
          y1: uDt - pK.bottom,
          y2: uDt - pK.bottom
        }), M.map((Be, dt) => {
          const et = dt === 0 ? ue : (Ce(dt - 1) + Ce(dt)) / 2,
            Qe = dt === M.length - 1 ? G - pK.right : (Ce(dt + 1) + Ce(dt)) / 2;
          return T7("g", {
            children: [XI("rect", {
              fill: "transparent",
              height: uDt - pK.top - pK.bottom,
              onFocus: () => p(dt),
              onMouseEnter: () => p(dt),
              width: Math.max(Qe - et, 8),
              x: et,
              y: pK.top
            }), dt % fe === 0 ? XI("text", {
              fill: "var(--cursor-text-secondary)",
              fontSize: "11",
              textAnchor: dt === 0 ? "start" : dt === M.length - 1 ? "end" : "middle",
              x: Ce(dt),
              y: uDt - 16,
              children: Be.label
            }) : null]
          }, Be.dayKey);
        })]
      }), Re !== void 0 ? T7("div", {
        className: "glass-47corl glass-10l6tqk glass-e6tamo glass-1355qak glass-fb3i0g glass-ezivpi glass-1njmyyh glass-y7i79c glass-1talola glass-famn59 glass-13ly8rp glass-1jkygx glass-1xlntvz glass-1o7kk3e glass-dii262 glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1huqai glass-i1k74s glass-ihuoex glass-lwglyj glass-1r8d2zk",
        style: {
          left: `${Ke}%`,
          transform: Ke > 72 ? "translateX(calc(-100% + 12px))" : "translateX(-12px)"
        },
        children: [XI("div", {
          className: "glass-1qaq26d glass-fifm61 glass-1yl5bsf glass-1wd3ewq",
          children: Re.label
        }), T7("div", {
          className: "glass-78zum5 glass-dt5ytf glass-11twubx",
          children: [T7("div", {
            className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-1jlwbde glass-uxw1ft glass-1j6dyjg",
            children: [T7("div", {
              className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-uxw1ft glass-19aaqeu",
              children: [XI("div", {
                className: "glass-dk7pt glass-1xc55vz glass-38agcw glass-xi6wdo glass-790qc7 glass-1rr3jns",
                style: {
                  backgroundColor: yRr
                }
              }), XI("span", {
                children: "Current cycle"
              })]
            }), XI("div", {
              className: "glass-uxw1ft glass-1wd3ewq",
              children: con(Re.totalValue)
            })]
          }), T7("div", {
            className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-1jlwbde glass-uxw1ft glass-1j6dyjg",
            children: [T7("div", {
              className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-uxw1ft glass-19aaqeu",
              children: [XI("div", {
                className: "glass-qtp20y glass-smyaan glass-amhcws",
                style: {
                  borderTopColor: SRr,
                  borderTopStyle: "dashed"
                }
              }), XI("span", {
                children: "Previous cycle"
              })]
            }), XI("div", {
              className: "glass-uxw1ft glass-1wd3ewq",
              children: con(Ne?.totalValue ?? 0)
            })]
          }), q ? T7("div", {
            className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-1jlwbde glass-uxw1ft glass-1j6dyjg",
            children: [T7("div", {
              className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-uxw1ft glass-19aaqeu",
              children: [XI("div", {
                className: "glass-qtp20y glass-smyaan glass-amhcws",
                style: {
                  borderTopColor: kRr,
                  borderTopStyle: "solid",
                  opacity: .55
                }
              }), XI("span", {
                children: "Spend limit"
              })]
            }), XI("div", {
              className: "glass-uxw1ft glass-1wd3ewq",
              children: con(u)
            })]
          }) : null]
        })]
      }) : null]
    }), T7("div", {
      className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-1jlwbde glass-19snzy6 glass-1j6dyjg glass-19aaqeu",
      children: [T7("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
        children: [XI("div", {
          className: "glass-qtp20y glass-1kky2od glass-amhcws",
          style: {
            borderTopColor: yRr,
            borderTopStyle: "solid"
          }
        }), XI("span", {
          children: "Current cycle"
        })]
      }), T7("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
        children: [XI("div", {
          className: "glass-qtp20y glass-1kky2od glass-amhcws",
          style: {
            borderTopColor: SRr,
            borderTopStyle: "dashed"
          }
        }), XI("span", {
          children: "Previous cycle"
        })]
      }), q ? T7("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
        children: [K ? XI("div", {
          className: "glass-qtp20y glass-1kky2od glass-amhcws",
          style: {
            borderTopColor: kRr,
            borderTopStyle: "solid",
            opacity: .55
          }
        }) : null, XI("span", {
          children: K ? "Spend limit" : `Spend limit ${con(u)}`
        })]
      }) : null]
    })]
  }) : XI("div", {
    className: "glass-78zum5 glass-1isuwpm glass-6s0dn4 glass-l56j7k glass-fifm61 glass-19aaqeu",
    children: "No usage data found for this billing period."
  }), t[45] = G, t[46] = M, t[47] = F, t[48] = q, t[49] = h, t[50] = Re, t[51] = Ne, t[52] = fe, t[53] = ue, t[54] = L, t[55] = Q, t[56] = K, t[57] = u, t[58] = n, t[59] = Ke, t[60] = Ce, t[61] = oe, t[62] = ke, t[63] = Ge) : Ge = t[63];
  let Xe;
  return t[64] !== it || t[65] !== Ge ? (Xe = T7("div", {
    className: "glass-h8yej3 glass-kh2ocl glass-1t8xvyj glass-10cfkro glass-usxwy5 glass-193t4r6",
    "data-component": "enterprise-usage-chart",
    children: [it, Ge]
  }), t[64] = it, t[65] = Ge, t[66] = Xe) : Xe = t[66], Xe;
}
function b6k(e) {
  return e.totalValue;
}
function y6k(e) {
  return e.totalValue;
}
function S6k(e) {
  return e.totalValue > 0;
}
function k6k(e) {
  return e.totalValue > 0;
}
I(), $u();
import { useCallback as mNa, useEffect as gNa, useMemo as wRr, useRef as a4m, useState as YFe } from "./react-runtime/react/esm-index-production.js";
I();
var c4m = 300 * 1e3;
function CRr(e) {
  return e instanceof Error ? e : new Error(String(e));
}
function fNa(e) {
  return `${e.teamId}:${e.userId}`;
}
function vNa(e) {
  return [e.teamId, e.userId, e.periodStartMs, e.periodEndMs, e.spendType].join(":");
}
var w6k = class {
    constructor() {
      this.baseCache = new Map(), this.chartCache = new Map(), this.baseInFlight = new Map(), this.chartInFlight = new Map();
    }
    getCachedBaseData(e) {
      return this.baseCache.get(fNa(e))?.data;
    }
    getCachedChartData(e) {
      return this.chartCache.get(vNa(e))?.data;
    }
    isBaseDataFresh(e) {
      const t = this.baseCache.get(fNa(e));
      return t !== void 0 && Date.now() - t.fetchedAt < c4m;
    }
    isChartDataFresh(e) {
      const t = this.chartCache.get(vNa(e));
      return t !== void 0 && Date.now() - t.fetchedAt < c4m;
    }
    async refreshBaseData(e) {
      const t = fNa(e.scope),
        n = this.baseInFlight.get(t);
      if (n !== void 0) return n;
      const i = (async () => {
        const r = this.baseCache.get(t);
        try {
          const s = await e.fetchPeriod(),
            o = await e.fetchAggregatedUsage(s),
            a = {
              periodStartMs: s.periodStartMs,
              periodEndMs: s.periodEndMs,
              aggregatedUsage: o,
              fetchedAt: Date.now()
            };
          return this.baseCache.set(t, {
            data: a,
            fetchedAt: a.fetchedAt
          }), {
            data: a,
            isStale: !1
          };
        } catch (s) {
          return r !== void 0 ? {
            data: r.data,
            error: CRr(s),
            isStale: !0
          } : {
            error: CRr(s),
            isStale: !1
          };
        }
      })();
      this.baseInFlight.set(t, i);
      try {
        return await i;
      } finally {
        this.baseInFlight.delete(t);
      }
    }
    async refreshChartData(e) {
      const t = vNa(e.key),
        n = this.chartInFlight.get(t);
      if (n !== void 0) return n;
      const i = (async () => {
        const r = this.chartCache.get(t);
        try {
          const s = await e.fetchChartData();
          return this.chartCache.set(t, {
            data: s,
            fetchedAt: Date.now()
          }), {
            data: s,
            isStale: !1
          };
        } catch (s) {
          return r !== void 0 ? {
            data: r.data,
            error: CRr(s),
            isStale: !0
          } : {
            error: CRr(s),
            isStale: !1
          };
        }
      })();
      this.chartInFlight.set(t, i);
      try {
        return await i;
      } finally {
        this.chartInFlight.delete(t);
      }
    }
  },
  _Na;
function C6k() {
  return _Na === void 0 && (_Na = new w6k()), _Na;
}
wo(), Ec();
var l4m = "Showing cached usage data because the latest refresh failed.",
  u4m = "Showing cached chart data because the latest refresh failed.";
function mlt(e, t) {
  return e?.teamId === t?.teamId && e?.userId === t?.userId;
}
function bNa(e, t) {
  return mlt(e, t) && e?.periodStartMs === t?.periodStartMs && e?.periodEndMs === t?.periodEndMs && e?.spendType === t?.spendType;
}
function d4m(e) {
  switch (e) {
    case "all":
      return djt.ALL;
    case "included":
      return djt.INCLUDED;
    case "on_demand":
      return djt.ON_DEMAND;
    default:
      return e;
  }
}
function T6k(e, t) {
  const n = qi(Xs),
    i = wRr(() => C6k(), []),
    [r, s] = YFe(void 0),
    [o, a] = YFe(void 0),
    [c, l] = YFe({
      key: void 0,
      epoch: 0,
      isLoading: !0
    }),
    [u, h] = YFe({
      key: void 0,
      epoch: 0,
      isLoading: !0
    }),
    [p, g] = YFe(void 0),
    [f, v] = YFe(void 0),
    [b, y] = YFe(void 0),
    [w, E] = YFe(void 0),
    x = a4m(0),
    A = a4m(0);
  gNa(() => () => {
    x.current += 1;
  }, []);
  const M = wRr(() => e === void 0 || t === void 0 ? void 0 : {
      teamId: e,
      userId: t
    }, [t, e]),
    [D, L] = YFe(0),
    [O, F] = YFe(M);
  mlt(O, M) || (F(M), L(pe => pe + 1));
  const H = mNa(async ({
      key: pe,
      forceRefresh: fe,
      generation: me,
      epoch: Ce
    }) => {
      const ye = () => x.current === me,
        ke = i.getCachedBaseData(pe);
      if (!(!fe && i.isBaseDataFresh(pe))) try {
        const Re = await n.dashboardClient(),
          Ne = await i.refreshBaseData({
            scope: pe,
            fetchPeriod: async () => {
              const Ke = await Re.getMonthlyBillingCycle(new clo({}));
              return {
                periodStartMs: Number(Ke.startDateEpochMillis),
                periodEndMs: Number(Ke.endDateEpochMillis)
              };
            },
            fetchAggregatedUsage: async Ke => Re.getAggregatedUsageEvents(new klo({
              teamId: pe.teamId,
              userId: pe.userId,
              startDate: BigInt(Ke.periodStartMs),
              endDate: BigInt(Ke.periodEndMs)
            }))
          });
        if (!ye()) return;
        Ne.data !== void 0 && s({
          scope: pe,
          data: Ne.data
        }), g({
          scope: pe,
          epoch: Ce,
          message: Ne.error !== void 0 && Ne.data === void 0 ? Ne.error.message : void 0
        }), y({
          scope: pe,
          epoch: Ce,
          message: Ne.isStale ? l4m : void 0
        });
      } catch (Re) {
        if (!ye()) return;
        g({
          scope: pe,
          epoch: Ce,
          message: ke === void 0 ? t4m(Re, "Failed to load usage data.") : void 0
        }), y({
          scope: pe,
          epoch: Ce,
          message: ke !== void 0 ? l4m : void 0
        });
      } finally {
        ye() && l({
          key: pe,
          epoch: Ce,
          isLoading: !1
        });
      }
    }, [n, i]),
    B = mNa(async ({
      key: pe,
      forceRefresh: fe,
      generation: me,
      epoch: Ce
    }) => {
      const ye = ++A.current,
        ke = () => x.current === me && A.current === ye,
        Re = {
          ...pe,
          periodStartMs: lon(pe.periodStartMs, -1),
          periodEndMs: lon(pe.periodEndMs, -1)
        },
        Ne = i.getCachedChartData(pe),
        Ke = i.getCachedChartData(Re);
      if (!(!fe && i.isChartDataFresh(pe) && i.isChartDataFresh(Re))) try {
        const qe = await n.dashboardClient(),
          [je, it] = await Promise.all([i.refreshChartData({
            key: pe,
            fetchChartData: () => qe.getDailySpendByCategory(new QVi({
              teamId: pe.teamId,
              userId: pe.userId,
              periodStartMs: BigInt(pe.periodStartMs),
              periodEndMs: BigInt(pe.periodEndMs),
              groupBy: J2n.MODEL,
              spendType: d4m(pe.spendType)
            }))
          }), i.refreshChartData({
            key: Re,
            fetchChartData: () => qe.getDailySpendByCategory(new QVi({
              teamId: Re.teamId,
              userId: Re.userId,
              periodStartMs: BigInt(Re.periodStartMs),
              periodEndMs: BigInt(Re.periodEndMs),
              groupBy: J2n.MODEL,
              spendType: d4m(Re.spendType)
            }))
          })]);
        if (!ke()) return;
        a({
          key: pe,
          data: je.data,
          previousData: je.data !== void 0 || it.isStale ? it.data : void 0
        }), v({
          scope: pe,
          epoch: Ce,
          message: je.error !== void 0 && je.data === void 0 ? je.error.message : void 0
        }), E({
          scope: pe,
          epoch: Ce,
          message: je.isStale || it.isStale ? u4m : void 0
        });
      } catch (qe) {
        if (!ke()) return;
        const je = Ne !== void 0 || Ke !== void 0;
        v({
          scope: pe,
          epoch: Ce,
          message: je ? void 0 : t4m(qe, "Failed to load chart data.")
        }), E({
          scope: pe,
          epoch: Ce,
          message: je ? u4m : void 0
        });
      } finally {
        ke() && h({
          key: pe,
          epoch: Ce,
          isLoading: !1
        });
      }
    }, [n, i]);
  gNa(() => {
    if (M === void 0) return;
    const pe = ++x.current;
    H({
      key: M,
      forceRefresh: !1,
      generation: pe,
      epoch: D
    });
  }, [H, M, D]);
  const G = M ? i.getCachedBaseData(M) : void 0,
    j = mlt(r?.scope, M) ? r?.data : G,
    q = j?.aggregatedUsage.totalRequestCost !== void 0,
    z = (j?.periodStartMs ?? 0) >= e4m,
    Y = wRr(() => {
      if (!(j === void 0 || M === void 0)) return {
        teamId: M.teamId,
        userId: M.userId,
        periodStartMs: j.periodStartMs,
        periodEndMs: j.periodEndMs,
        spendType: q ? "on_demand" : "all"
      };
    }, [j, q, M]);
  gNa(() => {
    Y === void 0 || !z || B({
      key: Y,
      forceRefresh: !1,
      generation: x.current,
      epoch: D
    });
  }, [Y, z, B, D]);
  const Z = wRr(() => Y === void 0 ? void 0 : {
      ...Y,
      periodStartMs: lon(Y.periodStartMs, -1),
      periodEndMs: lon(Y.periodEndMs, -1)
    }, [Y]),
    X = Y === void 0 ? void 0 : i.getCachedChartData(Y),
    K = Z === void 0 ? void 0 : i.getCachedChartData(Z),
    Q = bNa(o?.key, Y) ? o?.data : X,
    te = bNa(o?.key, Y) ? o?.previousData : K,
    ee = mNa(() => {
      const pe = x.current;
      (async () => {
        if (M === void 0 || (await H({
          key: M,
          forceRefresh: !0,
          generation: pe,
          epoch: D
        }), x.current !== pe)) return;
        const fe = i.getCachedBaseData(M);
        fe === void 0 || fe.periodStartMs < e4m || (await B({
          key: {
            teamId: M.teamId,
            userId: M.userId,
            periodStartMs: fe.periodStartMs,
            periodEndMs: fe.periodEndMs,
            spendType: fe.aggregatedUsage.totalRequestCost !== void 0 ? "on_demand" : "all"
          },
          forceRefresh: !0,
          generation: pe,
          epoch: D
        }));
      })();
    }, [i, H, B, M, D]),
    ne = Q?.effectiveLimitCents,
    oe = M !== void 0 && G === void 0 && (!mlt(c.key, M) || c.epoch !== D || c.isLoading),
    ce = Y !== void 0 && z && (X === void 0 || K === void 0) && (!bNa(u.key, Y) || u.epoch !== D || u.isLoading),
    le = p?.epoch === D && mlt(p.scope, M) ? p.message : void 0,
    ue = f?.epoch === D && mlt(f.scope, M) ? f.message : void 0,
    de = (b?.epoch === D && mlt(b.scope, M) ? b.message : void 0) ?? (w?.epoch === D && mlt(w.scope, M) ? w.message : void 0);
  return {
    scope: M,
    baseData: j,
    chartData: Q,
    previousChartData: te,
    isLoadingBase: oe,
    isLoadingChart: ce,
    baseError: le,
    chartError: ue,
    staleMessage: de,
    isClickhouseUsageAvailable: z,
    isRequestBasedPricing: q,
    spendingLimitCents: ne === void 0 || ne <= 0 ? void 0 : ne,
    retryRefresh: ee
  };
}
Ec(), lo(), U5o();
import { jsx as YH, jsxs as glt } from "./react-runtime/react/esm-jsx-runtime-production.js";
var E6k = "/dashboard",
  I6k = "/dashboard/analytics";
function x6k(e) {
  const t = J6m(10),
    n = qi(Yo),
    i = l6k(!1);
  let r, s;
  t[0] !== n ? (r = () => {
    n.trackEvent("ide_settings.enterprise_usage_chart_viewed");
  }, s = [n], t[0] = n, t[1] = r, t[2] = s) : (r = t[1], s = t[2]), c6k(r, s);
  let o;
  t[3] !== n ? (o = () => {
    i.current || (i.current = !0, n.trackEvent("ide_settings.enterprise_usage_chart_render_failed"));
  }, t[3] = n, t[4] = o) : o = t[4];
  const a = o;
  let c;
  t[5] !== e ? (c = YH(R6k, {
    ...e
  }), t[5] = e, t[6] = c) : c = t[6];
  let l;
  return t[7] !== a || t[8] !== c ? (l = YH(Vv, {
    title: "Personal Usage",
    children: YH(ylr, {
      boundaryName: "glass-settings-enterprise-plan-usage",
      fallback: A6k,
      onError: a,
      children: c
    })
  }), t[7] = a, t[8] = c, t[9] = l) : l = t[9], l;
}
function A6k() {
  return YH("div", {
    className: "glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx glass-59yu97 glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6 glass-fifm61 glass-19aaqeu",
    children: "We were unable to load your usage metrics. Please try again later."
  });
}
function R6k(e) {
  const t = J6m(25),
    {
      teamId: n,
      dashboardUserId: i
    } = e,
    r = qi(zs),
    s = qi(D1),
    o = T6k(n, i);
  let a;
  t[0] !== s ? (a = s.getWebsiteUrl(), t[0] = s, t[1] = a) : a = t[1];
  const c = a,
    l = `${c}${E6k}`,
    u = `${c}${I6k}`;
  let h;
  t[2] !== r ? (h = b => y => {
    y.preventDefault(), r.open(b, {
      allowContributedOpeners: !0,
      fromUserGesture: !0
    });
  }, t[2] = r, t[3] = h) : h = t[3];
  const p = h;
  let g;
  t[4] !== o.retryRefresh || t[5] !== o.staleMessage ? (g = o.staleMessage !== void 0 ? glt("div", {
    className: "glass-78zum5 glass-1cy8zhl glass-1qughib glass-1oot3zn glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-277ym3 glass-ll6302 glass-wg964r glass-tmx68m glass-1jqavom glass-1t8xvyj glass-10cfkro glass-usxwy5 glass-193t4r6",
    children: [glt("div", {
      className: "glass-78zum5 glass-1cy8zhl glass-ehausa glass-fifm61 glass-1wd3ewq",
      children: [YH(ki, {
        "aria-hidden": !0,
        name: "warning",
        size: "sm"
      }), glt("div", {
        children: [YH("div", {
          className: "glass-1yl5bsf",
          children: "Showing cached usage data"
        }), YH("div", {
          className: "glass-19aaqeu",
          children: "The latest refresh failed. Retry to fetch the newest usage."
        })]
      })]
    }), YH(Sr, {
      onClick: o.retryRefresh,
      size: "md",
      variant: "outline",
      children: "Retry"
    })]
  }) : null, t[4] = o.retryRefresh, t[5] = o.staleMessage, t[6] = g) : g = t[6];
  let f;
  t[7] !== u || t[8] !== l || t[9] !== p || t[10] !== o.baseData || t[11] !== o.baseError || t[12] !== o.chartData || t[13] !== o.chartError || t[14] !== o.isClickhouseUsageAvailable || t[15] !== o.isLoadingBase || t[16] !== o.isLoadingChart || t[17] !== o.isRequestBasedPricing || t[18] !== o.previousChartData || t[19] !== o.scope || t[20] !== o.spendingLimitCents ? (f = o.scope === void 0 ? glt("div", {
    className: "glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx glass-59yu97 glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6 glass-fifm61 glass-19aaqeu",
    children: ["We could not determine your primary enterprise team or dashboard user ID. You can still review usage in the", " ", YH("a", {
      className: "glass-l1v4ol glass-krqix3 glass-1sur9pj glass-1ypdohk",
      href: l,
      onClick: p(l),
      children: "web dashboard"
    }), "."]
  }) : o.isLoadingBase ? glt("div", {
    className: "glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx glass-59yu97 glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6",
    children: [YH("div", {
      className: "glass-1rlb8dw glass-tg4lcy glass-10zfh2d glass-ipogy4 glass-i07v4r glass-1275mey glass-1aquc0h glass-1c74tu6 glass-w1l40g glass-a4qsjk glass-lup9mm glass-q1dxzn"
    }), YH("div", {
      className: "glass-1rlb8dw glass-tg4lcy glass-10zfh2d glass-ipogy4 glass-i07v4r glass-1275mey glass-1aquc0h glass-1c74tu6 glass-w1l40g glass-a4qsjk glass-1isuwpm glass-1x419k1"
    })]
  }) : o.baseError !== void 0 ? YH("div", {
    className: "glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6 glass-fifm61 glass-ba0thp glass-9l7qxf glass-1mtvujf glass-1ng99pn glass-69dssk glass-1wd3ewq",
    children: o.baseError
  }) : o.isClickhouseUsageAvailable ? o.isLoadingChart ? YH("div", {
    className: "glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx glass-59yu97 glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6",
    children: YH("div", {
      className: "glass-1rlb8dw glass-tg4lcy glass-10zfh2d glass-ipogy4 glass-i07v4r glass-1275mey glass-1aquc0h glass-1c74tu6 glass-w1l40g glass-a4qsjk glass-qitzto"
    })
  }) : o.baseData === void 0 || o.chartData === void 0 && o.previousChartData === void 0 ? YH("div", {
    className: "glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6 glass-fifm61 glass-ba0thp glass-9l7qxf glass-1mtvujf glass-1ng99pn glass-69dssk glass-1wd3ewq",
    children: o.chartError ?? "Failed to load chart data."
  }) : glt("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1oot3zn",
    children: [YH(_6k, {
      data: o.chartData?.dailySpend ?? [],
      periodEndMs: o.baseData.periodEndMs,
      periodStartMs: o.baseData.periodStartMs,
      previousData: o.previousChartData?.dailySpend ?? [],
      previousPeriodEndMs: lon(o.baseData.periodEndMs, -1),
      previousPeriodStartMs: lon(o.baseData.periodStartMs, -1),
      spendingLimitCents: o.spendingLimitCents,
      subtitle: o.spendingLimitCents !== void 0 ? "Track your spend against last month and your limit." : "Track your spend against last month.",
      title: "Cumulative Spend"
    }), o.isRequestBasedPricing ? YH("div", {
      className: "glass-10cfkro glass-20eq2h glass-193t4r6 glass-fifm61 glass-19aaqeu",
      children: "This chart shows on-demand usage only for request-based users. Included usage is not shown."
    }) : null, glt("div", {
      className: "glass-10cfkro glass-20eq2h glass-193t4r6 glass-fifm61 glass-19aaqeu",
      children: ["View more advanced analytics in the", " ", YH("a", {
        className: "glass-l1v4ol glass-krqix3 glass-1sur9pj glass-1ypdohk",
        href: u,
        onClick: p(u),
        children: "web dashboard"
      }), "."]
    })]
  }) : YH("div", {
    className: "glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx glass-59yu97 glass-t9g0qb glass-10cfkro glass-20eq2h glass-193t4r6 glass-fifm61 glass-19aaqeu",
    children: "Daily usage charts are only available for billing periods starting on or after Nov 20, 2025."
  }), t[7] = u, t[8] = l, t[9] = p, t[10] = o.baseData, t[11] = o.baseError, t[12] = o.chartData, t[13] = o.chartError, t[14] = o.isClickhouseUsageAvailable, t[15] = o.isLoadingBase, t[16] = o.isLoadingChart, t[17] = o.isRequestBasedPricing, t[18] = o.previousChartData, t[19] = o.scope, t[20] = o.spendingLimitCents, t[21] = f) : f = t[21];
  let v;
  return t[22] !== g || t[23] !== f ? (v = glt("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1m87ff3",
    children: [g, f]
  }), t[22] = g, t[23] = f, t[24] = v) : v = t[24], v;
}
I(), mi(), Jt(), j$e();
import { c as h4m } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as M6k, useEffect as p4m, useState as yNa } from "./react-runtime/react/esm-index-production.js";
I(), qp(), wo();
import { c as m4m } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useSyncExternalStore as D6k } from "./react-runtime/react/esm-index-production.js";
Ec();
function g4m() {
  const e = m4m(4),
    {
      authId: t,
      membershipType: n
    } = ton(),
    i = f4m();
  let r;
  return e[0] !== t || e[1] !== n || e[2] !== i ? (r = t !== void 0 && i === void 0 && P6k(n), e[0] = t, e[1] = n, e[2] = i, e[3] = r) : r = e[3], r;
}
function f4m() {
  const e = m4m(5),
    t = qi(Xs);
  let n;
  e[0] !== t ? (n = s => {
    const o = t.onDidChangeActiveTeamId(s);
    return () => o.dispose();
  }, e[0] = t, e[1] = n) : n = e[1];
  let i, r;
  return e[2] !== t ? (i = () => t.getTeamId(), r = () => t.getTeamId(), e[2] = t, e[3] = i, e[4] = r) : (i = e[3], r = e[4]), D6k(n, i, r);
}
function P6k(e) {
  return e !== Ji.ENTERPRISE;
}
Ec();
import { jsx as TRr } from "./react-runtime/react/esm-jsx-runtime-production.js";
var L6k = "Credits",
  v4m = "en";
function N6k(e) {
  const t = h4m(3),
    {
      hostThemeType: n
    } = e,
    i = g4m(),
    {
      authId: r
    } = ton(),
    s = f4m();
  if (!i) return null;
  const o = `${r ?? "signed-out"}/${s ?? "personal"}`;
  let a;
  return t[0] !== n || t[1] !== o ? (a = TRr(F6k, {
    hostThemeType: n
  }, o), t[0] = n, t[1] = o, t[2] = a) : a = t[2], a;
}
function O6k(e) {
  const t = h4m(3),
    [n, i] = yNa(!1);
  let r, s;
  return t[0] !== e ? (r = () => {
    if (e === null) return;
    const o = () => i(e.querySelector('[role="dialog"]') !== null);
    o();
    const a = new (Ii(e).MutationObserver)(o);
    return a.observe(e, {
      childList: !0,
      subtree: !0
    }), () => a.disconnect();
  }, s = [e], t[0] = e, t[1] = r, t[2] = s) : (r = t[1], s = t[2]), p4m(r, s), n;
}
function F6k({
  hostThemeType: e
}) {
  const t = qi(_2e),
    n = e ?? "light",
    [i, r] = yNa({
      kind: "loading"
    }),
    [s, o] = yNa(null),
    a = O6k(s);
  p4m(() => {
    let h = !0;
    return t.getPrepaidClient().then(async p => {
      const g = await import("./workbench.xai-commerce-prepaid.js");
      return await g.applyCursorCommerceCopy(v4m, g.CURSOR_DASHBOARD_COPY), {
        prepaidClient: p,
        commerce: g
      };
    }).then(({
      prepaidClient: p,
      commerce: g
    }) => {
      h && r({
        kind: "ready",
        prepaidClient: p,
        CursorCreditsCard: g.CursorCreditsCard
      });
    }, () => {
      h && r({
        kind: "hidden"
      });
    }), () => {
      h = !1;
    };
  }, [t]);
  const c = M6k(h => {
    t.openBillingEdgeUrl(h);
  }, [t]);
  if (i.kind !== "ready") return null;
  const {
    CursorCreditsCard: l,
    prepaidClient: u
  } = i;
  return TRr(Vv, {
    bodyBackground: "none",
    title: L6k,
    children: TRr("div", {
      "data-block-global-shortcuts": a ? "Escape" : void 0,
      "data-component": "plan-usage-credits-card",
      ref: o,
      children: TRr(l, {
        locale: v4m,
        onOpenUrl: c,
        prepaidClient: u,
        returnUrl: t.billingDashboardUrl(),
        themeType: n
      })
    })
  });
}
I(), mi();
import { c as SNa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as B6k } from "./react-runtime/react/esm-index-production.js";
I();