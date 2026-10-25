var _Ge,
  x_p = L({
    "breadcrumb-primitives.js"() {
      "use strict";

      E(), Za(), Zu(), xd(), _Ge = {
        navRoot: {
          k1xSpc: "ui-1lliihq",
          k7Eaqz: "ui-euugli",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          ks0D6T: "ui-193iq5w",
          $$css: !0
        },
        list: {
          k1xSpc: "ui-78zum5",
          k7Eaqz: "ui-euugli",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kH6xsr: "ui-3ct3a4",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          ks0D6T: "ui-193iq5w",
          kGNEyG: "ui-6s0dn4",
          $$css: !0
        },
        listCompound: {
          kOIVth: "ui-pkkfsy",
          kzqmXN: "ui-h8yej3",
          $$css: !0
        },
        item: {
          k1xSpc: "ui-3nfvp2",
          k7Eaqz: "ui-euugli",
          kGNEyG: "ui-6s0dn4",
          $$css: !0
        },
        link: {
          kMwMTN: "ui-1heor9g",
          kMnn75: "ui-krqix3 ui-1sur9pj",
          k1ekBW: "ui-19991ni",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-6tor67",
          $$css: !0
        },
        page: {
          k63SB2: "ui-20ajya",
          kMwMTN: "ui-1heor9g",
          $$css: !0
        },
        separator: {
          k1xSpc: "ui-3nfvp2",
          kmuXW: "ui-2lah0s",
          kGNEyG: "ui-6s0dn4",
          $$css: !0
        },
        ellipsis: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          $$css: !0
        },
        srOnly: {
          kVAEAm: "ui-10l6tqk",
          kzqmXN: "ui-1i1rx1s",
          kZKoxP: "ui-jm9jq1",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          keoZOQ: "ui-1y332i5",
          km5ZXQ: "ui-1y7amh",
          k1K539: "ui-1jyxor1",
          koQZXg: "ui-h9i6ac",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          kMcinP: "ui-zpqnlu",
          khDVqt: "ui-uxw1ft",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          $$css: !0
        }
      };
    }
  });
import { jsxs as bGe, Fragment as SRa, jsx as yP } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as aCS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as lCS, useEffect as cCS } from "./react-runtime/react/esm-index-production.js";
function uCS(t) {
  return [eX.root, t.tabLayout === "multi" ? eX.rootMulti : null];
}
function dCS(t) {
  const e = aCS(65),
    {
      connected: n,
      contextMenuContent: i,
      icon: r,
      isActive: s,
      envInlineLabel: o,
      hoverCardCloseDelayMs: a,
      hoverCardContent: l,
      hoverCardMaxHeight: c,
      hoverCardOpenDelayMs: u,
      hoverCardWidth: d,
      parentTitle: h,
      subtitle: p,
      subagentTitle: f,
      title: g,
      onClick: _,
      onSubagentBreadcrumbClick: b,
      tabLayout: y,
      titleTooltipContent: S,
      titleTooltipOpenDelayMs: k,
      className: w
    } = t,
    T = n === void 0 ? !0 : n,
    I = a === void 0 ? 150 : a,
    A = u === void 0 ? kjt : u,
    P = y === void 0 ? "single" : y,
    M = k === void 0 ? 700 : k,
    [N, O] = lCS(!1);
  let U, j;
  e[0] !== T ? (U = () => {
    if (T) {
      O(!1);
      return;
    }
    const Ce = setTimeout(() => {
      O(!0);
    }, R_p);
    return () => {
      clearTimeout(Ce);
    };
  }, j = [T], e[0] = T, e[1] = U, e[2] = j) : (U = e[1], j = e[2]), cCS(U, j);
  const $ = P === "multi",
    H = !!(h && f),
    W = !!(H && b);
  let z;
  e[3] !== b ? (z = () => {
    b?.();
  }, e[3] = b, e[4] = z) : z = e[4];
  const K = z,
    G = s && $,
    Y = $ ? s ? "secondary" : "tertiary" : "secondary",
    Q = $ ? s ? "secondary" : "tertiary" : "secondary";
  let X;
  e[5] !== w || e[6] !== P ? (X = yr({
    rootClass: "ui-breadcrumb",
    stylexStyles: uCS({
      tabLayout: P
    }),
    className: w
  }), e[5] = w, e[6] = P, e[7] = X) : X = e[7];
  const ee = X;
  let te;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (te = {
    className: "ui-2lah0s"
  }, e[8] = te) : te = e[8];
  const ie = te;
  let re;
  e[9] !== o || e[10] !== r || e[11] !== N ? (re = r || N ? bGe(SRa, {
    children: [r ? bGe("span", {
      className: "ui-3nfvp2 ui-2lah0s ui-euugli ui-16q51m2 ui-6s0dn4 ui-11twubx",
      children: [yP($t, {
        color: "tertiary",
        name: r,
        size: "sm"
      }), o ? yP(Jt, {
        color: "tertiary",
        truncate: !0,
        className: "ui-1lliihq ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-190dgpg",
        children: o
      }) : null]
    }) : null, N ? bGe(SRa, {
      children: [yP("span", {
        "aria-hidden": "true",
        className: "ui-1rg5ohu ui-19j8p08 ui-1feg4er ui-2lah0s ui-1i4c3av ui-kt9w7z"
      }), yP("span", {
        className: "ui-10l6tqk ui-1i1rx1s ui-jm9jq1 ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-1y332i5 ui-1y7amh ui-1jyxor1 ui-h9i6ac ui-6ikm8r ui-10wlt62 ui-zpqnlu ui-uxw1ft ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1ejq31n ui-11pwa6s ui-1sy0etr ui-1b16gh4",
        children: "Agent disconnected"
      })]
    }) : null]
  }) : null, e[9] = o, e[10] = r, e[11] = N, e[12] = re) : re = e[12];
  const se = re;
  let oe;
  e[13] !== H || e[14] !== $ || e[15] !== h || e[16] !== f || e[17] !== Q || e[18] !== p || e[19] !== g || e[20] !== Y ? (oe = H ? bGe("div", {
    className: "ui-78zum5 ui-5yr21d ui-euugli ui-1iyjqo2 ui-s83m0k ui-dl72j9 ui-6s0dn4 ui-11twubx",
    children: [yP(Jt, {
      color: "tertiary",
      truncate: !0,
      ...{
        0: {
          className: "ui-1lliihq ui-1c4vz4f ui-s83m0k ui-dl72j9 ui-euugli ui-qzi5kj"
        },
        1: {
          className: "ui-1lliihq ui-1c4vz4f ui-s83m0k ui-dl72j9 ui-euugli ui-193iq5w"
        }
      }[!!$ << 0],
      children: yP("span", {
        className: "ui-1rg5ohu ui-193iq5w ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-1e1y6u3 ui-5pb957 ui-14ndyrl ui-1mmyrcj ui-1e7ydrk ui-xymvpz ui-15406qy ui-g3p6pi ui-6tor67 ui-jbqb8w ui-1iuyybk",
        children: h
      })
    }), yP($t, {
      color: "tertiary",
      name: "chevron-right",
      size: 10,
      className: ie.className,
      style: ie.style
    }), yP(Jt, {
      color: Q,
      truncate: !0,
      ...{
        0: {
          className: "ui-1lliihq ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli"
        },
        1: {
          className: "ui-1lliihq ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-193iq5w"
        }
      }[!!$ << 0],
      children: yP("span", {
        className: "ui-1rg5ohu ui-193iq5w ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-1e1y6u3 ui-5pb957 ui-14ndyrl ui-1mmyrcj ui-1e7ydrk ui-xymvpz ui-15406qy ui-g3p6pi ui-6tor67 ui-jbqb8w ui-1iuyybk",
        children: f
      })
    })]
  }) : bGe("div", {
    ...{
      0: {
        className: "ui-3nfvp2 ui-euugli ui-1ncir08 ui-1c4vz4f ui-s83m0k ui-dl72j9 ui-6s0dn4 ui-pkkfsy"
      },
      1: {
        className: "ui-3nfvp2 ui-euugli ui-1c4vz4f ui-s83m0k ui-dl72j9 ui-6s0dn4 ui-pkkfsy ui-193iq5w"
      }
    }[!!$ << 0],
    children: [yP(Jt, {
      color: Y,
      truncate: !0,
      ...{
        0: {
          className: "ui-1lliihq ui-euugli ui-1c4vz4f ui-s83m0k ui-dl72j9 ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft"
        },
        1: {
          className: "ui-1lliihq ui-euugli ui-1c4vz4f ui-s83m0k ui-dl72j9 ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-193iq5w"
        }
      }[!!$ << 0],
      children: yP("span", {
        children: g
      })
    }), p ? yP(Jt, {
      color: "tertiary",
      truncate: !0,
      className: "ui-1lliihq ui-euugli ui-1c4vz4f ui-s83m0k ui-dl72j9 ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft",
      children: yP("span", {
        children: p
      })
    }) : null]
  }), e[13] = H, e[14] = $, e[15] = h, e[16] = f, e[17] = Q, e[18] = p, e[19] = g, e[20] = Y, e[21] = oe) : oe = e[21];
  let le;
  e[22] !== se || e[23] !== oe ? (le = bGe(SRa, {
    children: [oe, se]
  }), e[22] = se, e[23] = oe, e[24] = le) : le = e[24];
  const ce = le;
  let ae;
  if (e[25] !== se || e[26] !== K || e[27] !== H || e[28] !== $ || e[29] !== _ || e[30] !== h || e[31] !== G || e[32] !== ce || e[33] !== f || e[34] !== Q || e[35] !== W) {
    const Ce = A_p(G ?? !1, !1),
      De = A_p(G ?? !1, !0);
    let Re;
    e[37] === Symbol.for("react.memo_cache_sentinel") ? (Re = {
      0: {},
      1: {
        className: "ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-eq5yr9 ui-16q51m2"
      }
    }, e[37] = Re) : Re = e[37];
    const Me = Re[!!$ << 0];
    ae = W ? yP(bRa, {
      children: bGe(yRa, {
        compound: !0,
        className: Me.className,
        style: Me.style,
        children: [yP(o$r, {
          children: yP("button", {
            "aria-label": h ? `Open parent conversation: ${h}` : "Open parent conversation",
            onClick: K,
            type: "button",
            ...yn(eX.trigger, Ce, eX.triggerCompound, eX.triggerCompoundParent, $ && eX.triggerMulti),
            children: yP(Jt, {
              color: "tertiary",
              truncate: !0,
              className: "ui-1lliihq ui-euugli",
              children: h
            })
          })
        }), yP(o$r, {
          children: bGe("button", {
            "aria-label": "Chat title. Right-click for more actions.",
            "data-active": G || void 0,
            onClick: _,
            type: "button",
            ...yn(eX.trigger, De, eX.triggerCompound, eX.triggerCompoundMain, eX.triggerHasBreadcrumbsPadding, $ && eX.triggerMulti),
            children: [bGe("div", {
              className: "ui-78zum5 ui-5yr21d ui-euugli ui-1iyjqo2 ui-s83m0k ui-dl72j9 ui-6s0dn4 ui-11twubx",
              children: [yP($t, {
                color: "tertiary",
                name: "chevron-right",
                size: 10,
                className: ie.className,
                style: ie.style
              }), yP(Jt, {
                color: Q,
                truncate: !0,
                ...{
                  0: {
                    className: "ui-1lliihq ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli"
                  },
                  1: {
                    className: "ui-1lliihq ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli ui-193iq5w"
                  }
                }[!!$ << 0],
                children: yP("span", {
                  className: "ui-1rg5ohu ui-193iq5w ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft ui-1e1y6u3 ui-5pb957 ui-14ndyrl ui-1mmyrcj ui-1e7ydrk ui-xymvpz ui-15406qy ui-g3p6pi ui-6tor67 ui-jbqb8w ui-1iuyybk",
                  children: f
                })
              })]
            }), se]
          })
        })]
      })
    }) : yP(bRa, {
      children: yP(yRa, {
        children: yP(o$r, {
          children: yP("button", {
            "aria-label": "Chat title. Right-click for more actions.",
            "data-active": G || void 0,
            onClick: _,
            type: "button",
            ...yn(eX.trigger, H ? De : Ce, H && eX.triggerHasBreadcrumbsPadding, $ && eX.triggerMulti),
            children: ce
          })
        })
      })
    }), e[25] = se, e[26] = K, e[27] = H, e[28] = $, e[29] = _, e[30] = h, e[31] = G, e[32] = ce, e[33] = f, e[34] = Q, e[35] = W, e[36] = ae;
  } else ae = e[36];
  const de = ae,
    ue = S != null,
    pe = l != null;
  let me;
  e[38] !== de ? (me = yP(vl.Trigger, {
    children: de
  }), e[38] = de, e[39] = me) : me = e[39];
  const fe = me;
  let be;
  e[40] !== ue || e[41] !== de || e[42] !== S || e[43] !== M ? (be = ue ? yP(Cs, {
    content: S,
    openDelay: M,
    placement: "bottom-start",
    children: de
  }) : de, e[40] = ue, e[41] = de, e[42] = S, e[43] = M, e[44] = be) : be = e[44];
  const ge = be;
  let _e;
  e[45] !== i || e[46] !== fe || e[47] !== pe || e[48] !== ue || e[49] !== I || e[50] !== l || e[51] !== c || e[52] !== A || e[53] !== d || e[54] !== $ || e[55] !== de || e[56] !== S || e[57] !== M || e[58] !== ge ? (_e = i ? bGe(vl, {
    children: [pe ? yP(vB, {
      closeDelay: I,
      content: l,
      contentStyle: Q_i.content,
      maxHeight: c,
      openDelay: A,
      placement: "bottom-start",
      surfaceStyle: Q_i.base,
      width: d,
      children: yP("span", {
        ...{
          0: {
            className: "ui-78zum5 ui-euugli ui-1iyjqo2 ui-s83m0k ui-dl72j9 ui-193iq5w"
          },
          1: {
            className: "ui-78zum5 ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-15x72sd ui-16q51m2"
          }
        }[!!$ << 0],
        children: fe
      })
    }) : ue ? yP(Cs, {
      content: S,
      openDelay: M,
      placement: "bottom-start",
      children: yP("span", {
        ...{
          0: {
            className: "ui-78zum5 ui-euugli ui-1iyjqo2 ui-s83m0k ui-dl72j9 ui-193iq5w"
          },
          1: {
            className: "ui-78zum5 ui-1c4vz4f ui-2lah0s ui-dl72j9 ui-15x72sd ui-16q51m2"
          }
        }[!!$ << 0],
        children: fe
      })
    }) : fe, i]
  }) : pe ? yP(vB, {
    closeDelay: I,
    content: l,
    contentStyle: Q_i.content,
    maxHeight: c,
    openDelay: A,
    placement: "bottom-start",
    surfaceStyle: Q_i.base,
    width: d,
    children: de
  }) : ge, e[45] = i, e[46] = fe, e[47] = pe, e[48] = ue, e[49] = I, e[50] = l, e[51] = c, e[52] = A, e[53] = d, e[54] = $, e[55] = de, e[56] = S, e[57] = M, e[58] = ge, e[59] = _e) : _e = e[59];
  const Ee = _e,
    ye = P === "multi" ? "multi" : void 0;
  let Te;
  return e[60] !== ee.className || e[61] !== ee.style || e[62] !== ye || e[63] !== Ee ? (Te = yP("div", {
    className: ee.className,
    "data-tab-layout": ye,
    style: ee.style,
    children: Ee
  }), e[60] = ee.className, e[61] = ee.style, e[62] = ye, e[63] = Ee, e[64] = Te) : Te = e[64], Te;
}
function A_p(t, e) {
  return t && e ? eX.triggerBgActiveHasBreadcrumbs : t ? eX.triggerBgActive : e ? eX.triggerBgHasBreadcrumbs : eX.triggerBgDefault;
}
var eX,
  Q_i,
  R_p,
  P_p,
  hCS = L({
    "Breadcrumb.js"() {
      "use strict";

      E(), Za(), VwS(), x_p(), bOr(), Zu(), xd(), Ob(), fvi(), tL(), skt(), eX = {
        root: {
          k1xSpc: "ui-78zum5",
          k7Eaqz: "ui-euugli",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          ks0D6T: "ui-193iq5w",
          kGNEyG: "ui-6s0dn4",
          $$css: !0
        },
        rootMulti: {
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-2lah0s",
          kCS8Yb: "ui-dl72j9",
          k7Eaqz: "ui-15x72sd",
          ks0D6T: "ui-16q51m2",
          kzqmXN: "ui-ezivpi",
          $$css: !0
        },
        trigger: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-3nfvp2",
          kZKoxP: "ui-1e94bgo",
          kAzted: "ui-t6xkjb",
          kB7OPa: "ui-9f619",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-1nhvcw1",
          kOIVth: "ui-ehausa",
          k7Eaqz: "ui-euugli",
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          ks0D6T: "ui-193iq5w",
          kzqmXN: "ui-h8yej3",
          kysU6D: "ui-jyslct",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          kaIpWk: "ui-1043rbw",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-17v7654",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1lfpczk",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          kKX8nH: "ui-1t35e8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          kMwMTN: "ui-1heor9g",
          kkrTdU: "ui-1ypdohk",
          k1ekBW: "ui-15406qy",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-6tor67",
          kMeerF: "ui-1k57tk5 ui-784prv",
          k3XXqK: "ui-1t137rt ui-9v5kkp",
          kjBf7l: "ui-1uczgqu ui-dt7ydb",
          kInvED: "ui-1wfwxd8 ui-7s97pk",
          $$css: !0
        },
        triggerCompound: {
          kE3dHu: "ui-1uhho1l",
          kpe85a: "ui-1xpa7k",
          kzqmXN: "ui-14atkfc",
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        triggerCompoundParent: {
          ks0D6T: "ui-1ncir08",
          $$css: !0
        },
        triggerCompoundMain: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-dl72j9",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        triggerHasBreadcrumbsPadding: {
          kE3dHu: "ui-1uhho1l",
          kpe85a: "ui-1xpa7k",
          $$css: !0
        },
        triggerMulti: {
          kzQI83: "ui-1c4vz4f",
          kmuXW: "ui-2lah0s",
          kCS8Yb: "ui-dl72j9",
          k7Eaqz: "ui-15x72sd",
          kzqmXN: "ui-eq5yr9",
          ks0D6T: "ui-16q51m2",
          $$css: !0
        },
        triggerBgDefault: {
          kWkggS: "ui-jbqb8w ui-qjnua1 ui-1p6j26l",
          $$css: !0
        },
        triggerBgActive: {
          kWkggS: "ui-flfp0o ui-1iuyybk ui-1p6j26l",
          $$css: !0
        },
        triggerBgHasBreadcrumbs: {
          kWkggS: "ui-jbqb8w",
          $$css: !0
        },
        triggerBgActiveHasBreadcrumbs: {
          kWkggS: "ui-flfp0o",
          $$css: !0
        }
      }, Q_i = {
        base: {
          kEafiO: "ui-178xt8z",
          ke9TFa: "ui-1lun4ml",
          kt9PQ7: "ui-so031l",
          k2ei4v: "ui-pilrb4",
          kPef9Z: "ui-13fuv20",
          k8ry5P: "ui-18b5jzi",
          kfdmCh: "ui-1q0q8m5",
          kVhnKS: "ui-1t7ytsu",
          kLZC3w: "ui-p9pnto",
          kBCPoo: "ui-gtm274",
          kL6WhQ: "ui-16gzn2n",
          kGJrpR: "ui-fysgsd",
          kWkggS: "ui-1baer3o",
          k6WDB: "ui-1qb2erx",
          kGVxlE: "ui-3t1j80",
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-10wlt62",
          $$css: !0
        },
        content: {
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          $$css: !0
        }
      }, R_p = 4e3, P_p = Object.assign(dCS, {
        HoverCard: I_p
      });
    }
  }),
  M_p,
  D_p,
  Z_i,
  kRa,
  N_p = L({
    "file-tree-selection.js"() {
      "use strict";

      E(), M_p = Object.defineProperty, D_p = (t, e, n) => e in t ? M_p(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, Z_i = (t, e, n) => D_p(t, typeof e != "symbol" ? e + "" : e, n), kRa = class {
        constructor() {
          Z_i(this, "_selected", new Set()), Z_i(this, "_anchor", null), Z_i(this, "_listeners", new Set()), Z_i(this, "_version", 0);
        }
        get selectedPaths() {
          return this._selected;
        }
        get version() {
          return this._version;
        }
        subscribe(t) {
          return this._listeners.add(t), () => {
            this._listeners.delete(t);
          };
        }
        toggle(t) {
          this._selected.has(t) ? this._selected.delete(t) : (this._selected.add(t), this._anchor = t), this._notify();
        }
        rangeTo(t, e) {
          if (!this._anchor) {
            this.select(t);
            return;
          }
          const n = new Map();
          for (let d = 0; d < e.length; d++) n.set(e[d], d);
          const i = n.get(this._anchor) ?? -1,
            r = n.get(t) ?? -1;
          if (i < 0 || r < 0) {
            this.select(t);
            return;
          }
          const s = new Set(this._selected);
          s.add(this._anchor);
          let o = i;
          for (; o > 0 && s.has(e[o - 1]);) o--;
          let a = i;
          for (; a + 1 < e.length && s.has(e[a + 1]);) a++;
          const l = Math.min(i, r),
            c = Math.max(i, r),
            u = new Set();
          for (const d of this._selected) {
            const h = n.get(d);
            (h === void 0 || h < o || h > a) && u.add(d);
          }
          for (let d = l; d <= c; d++) u.add(e[d]);
          this._selected = u, this._notify();
        }
        selectAll(t) {
          this._selected.clear();
          for (const e of t) this._selected.add(e);
          this._anchor = t[0] ?? null, this._notify();
        }
        select(t) {
          if (this._selected.size === 1 && this._selected.has(t)) {
            this._anchor = t;
            return;
          }
          this._selected.clear(), this._selected.add(t), this._anchor = t, this._notify();
        }
        clear() {
          const t = this._selected.size > 0;
          this._selected.clear(), this._anchor = null, t && this._notify();
        }
        setAnchor(t) {
          this._anchor = t;
        }
        setSelection(t) {
          this._selected = new Set(t), this._notify();
        }
        pruneToValid(t) {
          const e = [];
          for (const n of this._selected) t.has(n) || e.push(n);
          if (this._anchor && !t.has(this._anchor) && (this._anchor = null), e.length > 0) {
            for (const n of e) this._selected.delete(n);
            this._notify();
          }
        }
        _notify() {
          this._version++;
          for (const t of this._listeners) t();
        }
      };
    }
  });
function a$r(t, e) {
  return e === "resolver" ? [...t] : [...t].sort((n, i) => !!n.children != !!i.children ? n.children ? -1 : 1 : (n.segments[0] ?? "").localeCompare(i.segments[0] ?? ""));
}
function lwn(t) {
  let e = !1;
  for (const n of t) {
    if (!n.children || n.children.length === 0) continue;
    lwn(n.children) && (e = !0);
    const i = n.children.every(r => r.ignored);
    n.ignored !== i && (n.ignored = i, e = !0);
  }
  return e;
}
function L_p(t) {
  return t.map(e => {
    const n = {
      segments: [e.name],
      path: e.path,
      ignored: !!e.ignored,
      status: e.status
    };
    return e.isDirectory && (n.children = []), n;
  });
}
function J_i(t) {
  return t.children !== void 0;
}
function O_p(t, e) {
  const n = t[e];
  if (n) {
    for (let i = e - 1; i >= 0; i--) if (t[i].depth < n.depth) return i;
  }
}
function pCS(t, e, n) {
  let i = e,
    r = O_p(t, i);
  for (; r !== void 0;) {
    if (r === n) return i;
    i = r, r = O_p(t, i);
  }
  return n === void 0 ? i : void 0;
}
function mCS(t, e) {
  const n = t[e];
  if (!n) return e;
  for (let i = e + 1; i < t.length; i++) if (t[i].depth <= n.depth) return i - 1;
  return t.length - 1;
}
function fCS({
  rowCount: t,
  rowHeight: e,
  scrollTop: n,
  offset: i
}) {
  if (t === 0 || e <= 0) return;
  const r = Math.floor((n + i) / e);
  if (!(r < 0 || r >= t)) return r;
}
function gCS({
  lastDescendantIndex: t,
  rowHeight: e,
  scrollTop: n,
  stickyTop: i
}) {
  const s = t * e - n + e;
  return i + e > s && i <= s ? s - e : i;
}
function F_p({
  visibleRows: t,
  scrollTop: e,
  viewportHeight: n,
  rowHeight: i,
  isExpanded: r,
  maxItemCount: s = j_p,
  maxViewRatio: o = $_p
}) {
  if (e <= 0 || n <= 0 || i <= 0 || t.length === 0) return [];
  const a = [];
  let l = 0,
    c;
  for (; a.length < s;) {
    const d = fCS({
      rowCount: t.length,
      rowHeight: i,
      scrollTop: e,
      offset: l
    });
    if (d === void 0) break;
    const h = pCS(t, d, c);
    if (h === void 0) break;
    const p = t[h];
    if (!p) break;
    if (h === d) {
      const g = !!p.node.children && r(p.node.path),
        _ = h * i;
      if (!g || e === _ - l) break;
    }
    const f = gCS({
      lastDescendantIndex: mCS(t, h),
      rowHeight: i,
      scrollTop: e,
      stickyTop: l
    });
    a.push({
      row: p,
      index: h,
      top: f
    }), l += i, c = h;
  }
  const u = n * o;
  for (let d = 0; d < a.length; d++) if (a[d].top + i > u) return a.slice(0, d);
  return a;
}