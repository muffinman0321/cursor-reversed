var gzi = {
    base: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kOIVth: "ui-1jlwbde",
      kLKAdn: "ui-1t8xvyj",
      kpe85a: "ui-1jkygx",
      kGO01o: "ui-usxwy5",
      kE3dHu: "ui-1o7kk3e",
      $$css: !0
    }
  },
  mli = {
    base: {
      keoZOQ: "ui-dj266r",
      km5ZXQ: "ui-1yf7rl7",
      k1K539: "ui-at24cr",
      koQZXg: "ui-j3b58b",
      kMwMTN: "ui-19aaqeu",
      kGuDYH: "ui-4z9k3i",
      k63SB2: "ui-20ajya",
      kLWn49: "ui-d4r4e8",
      $$css: !0
    }
  },
  fli = {
    base: {
      k1xSpc: "ui-78zum5",
      kzqmXN: "ui-w4jnvo",
      kZKoxP: "ui-1qx5ct2",
      kmuXW: "ui-2lah0s",
      kGNEyG: "ui-6s0dn4",
      kjj79g: "ui-l56j7k",
      $$css: !0
    }
  },
  hli = {
    base: {
      k1xSpc: "ui-78zum5",
      k7Eaqz: "ui-euugli",
      kGNEyG: "ui-1cy8zhl",
      kOIVth: "ui-ehausa",
      $$css: !0
    }
  },
  Wan = {
    base: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kOIVth: "ui-ehausa",
      $$css: !0
    }
  },
  gli = {
    base: {
      k1xSpc: "ui-1lliihq",
      k7Eaqz: "ui-euugli",
      kMwMTN: "ui-1wd3ewq",
      kGuDYH: "ui-4z9k3i",
      kLWn49: "ui-1fc57z9",
      $$css: !0
    }
  },
  bzi = {
    base: {
      k1xSpc: "ui-78zum5",
      k7Eaqz: "ui-euugli",
      kUk6DE: "ui-98rzlu",
      kwnvtZ: "ui-1a02dak",
      kGNEyG: "ui-1pha0wt",
      k1C7PZ: "ui-vptqrk",
      khm7nJ: "ui-lg1q0c",
      $$css: !0
    }
  },
  yzi = {
    base: {
      kzqmXN: "ui-6jxa94",
      kZKoxP: "ui-1v9usgg",
      kMwMTN: "ui-1mh7f6w",
      $$css: !0
    }
  },
  wzi = {
    base: {
      k7Eaqz: "ui-euugli",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kMwMTN: "ui-3i6niz",
      kGuDYH: "ui-fifm61",
      kLWn49: "ui-1fc57z9",
      kg5iWk: "ui-lyipyv",
      k8aIck: "ui-jlip5",
      kqG3fB: "ui-kyw5k8",
      $$css: !0
    }
  },
  _zi = {
    base: {
      kMwMTN: "ui-1heor9g",
      kybGjl: "ui-1bvjpef",
      k1TLXF: "ui-1c6spb6",
      kcSHmL: "ui-rys4gj",
      kmkexE: "ui-amu65i",
      kxOt8j: "ui-7tzsy9",
      $$css: !0
    }
  },
  vzi = {
    base: {
      kMwMTN: "ui-4b2ntj",
      $$css: !0
    }
  },
  kzi = {
    base: {
      kMwMTN: "ui-4b2ntj",
      $$css: !0
    }
  };
function Han() {
  return Ne({
    rootClass: "ui-automations-run-trigger-activity__action-icon",
    stylexStyles: yzi.base,
    className: "automations-run-trigger-activity__action-icon"
  }).className;
}
i(Han, "activityActionIconClassName");
function Van(r) {
  const e = JAt(21),
    {
      desc: a,
      url: s,
      metadata: l,
      muted: u
    } = r,
    p = u === !0,
    m = p && kzi.base;
  let b;
  e[0] !== p || e[1] !== m ? (b = Ne({
    rootClass: "ui-automations-run-trigger-activity__text",
    stylexStyles: [gli.base, m],
    className: p ? "automations-run-trigger-activity__text automations-run-trigger-activity__text--muted" : "automations-run-trigger-activity__text"
  }), e[0] = p, e[1] = m, e[2] = b) : b = e[2];
  const g = b.className;
  if (s !== null) {
    let k;
    if (e[3] !== a || e[4] !== l || e[5] !== g || e[6] !== s) {
      k = Symbol.for("react.early_return_sentinel");
      e: {
        const x = Gan(a, l);
        if (x !== null) {
          const C = a.slice(0, x.index),
            E = a.slice(x.index + x.text.length);
          let A;
          e[8] === Symbol.for("react.memo_cache_sentinel") ? (A = Ne({
            rootClass: "ui-automations-run-trigger-activity__link",
            stylexStyles: _zi.base,
            className: "automations-run-trigger-activity__link"
          }), e[8] = A) : A = e[8];
          let $;
          e[9] !== x || e[10] !== A.className || e[11] !== s ? ($ = Qk("a", {
            href: s,
            target: "_blank",
            rel: "noopener noreferrer",
            className: A.className,
            children: x.text
          }), e[9] = x, e[10] = A.className, e[11] = s, e[12] = $) : $ = e[12];
          let I;
          e[13] !== E || e[14] !== C || e[15] !== $ || e[16] !== g ? (I = yC("span", {
            className: g,
            children: [C, $, E]
          }), e[13] = E, e[14] = C, e[15] = $, e[16] = g, e[17] = I) : I = e[17], k = I;
          break e;
        }
      }
      e[3] = a, e[4] = l, e[5] = g, e[6] = s, e[7] = k;
    } else k = e[7];
    if (k !== Symbol.for("react.early_return_sentinel")) return k;
  }
  let _;
  return e[18] !== a || e[19] !== g ? (_ = Qk("span", {
    className: g,
    children: a
  }), e[18] = a, e[19] = g, e[20] = _) : _ = e[20], _;
}
i(Van, "LinkedDescription");
function bli(r) {
  const e = JAt(5),
    {
      actionStatus: a,
      desc: s,
      actionUrl: l,
      enrichedMetadata: u
    } = r,
    p = a === "success" ? l : null,
    m = a === "error";
  let b;
  return e[0] !== s || e[1] !== u || e[2] !== p || e[3] !== m ? (b = Qk(Van, {
    desc: s,
    url: p,
    metadata: u,
    muted: m
  }), e[0] = s, e[1] = u, e[2] = p, e[3] = m, e[4] = b) : b = e[4], b;
}
i(bli, "ActionDescription");
function FBe(r) {
  const e = JAt(35),
    {
      runVm: a,
      slackChannelNames: s
    } = r;
  let l;
  e[0] !== a || e[1] !== s ? (l = tte(a, s), e[0] = a, e[1] = s, e[2] = l) : l = e[2];
  const u = l;
  let p;
  e: {
    const z = a.createdAtSeconds;
    if (z === 0) {
      p = null;
      break e;
    }
    const B = z * 1e3;
    let F;
    e[3] !== B ? (F = new Date(B), e[3] = B, e[4] = F) : F = e[4], p = F;
  }
  const m = p,
    b = a.triggers[0];
  let g;
  e[5] !== b ? (g = b === void 0 ? null : Uan(b), e[5] = b, e[6] = g) : g = e[6];
  const _ = g;
  let k;
  e: {
    const z = a.triggers[0];
    if (z === void 0) {
      let F;
      e[7] === Symbol.for("react.memo_cache_sentinel") ? (F = {}, e[7] = F) : F = e[7], k = F;
      break e;
    }
    let B;
    if (e[8] !== s || e[9] !== z.metadata) {
      if (B = {
        ...z.metadata
      }, B.channel_name === void 0 && B.channel !== void 0) {
        const F = s.get(B.channel);
        F !== void 0 && (B.channel_name = F);
      }
      e[8] = s, e[9] = z.metadata, e[10] = B;
    } else B = e[10];
    k = B;
  }
  const x = k;
  let C;
  if (e[11] !== a.actions || e[12] !== s) {
    let z;
    e[14] !== s ? (z = i(B => {
      const F = B.status === "skipped" ? A1[B.actionType]?.label ?? B.actionType : B.status === "error" ? Dan(B) : MBe(B, s);
      return {
        actionType: B.actionType,
        status: B.status,
        errorMessage: B.status === "error" ? B.errorMessage : "",
        metadata: B.metadata,
        timestampSeconds: B.timestampSeconds,
        description: F,
        actionUrl: B.status === "success" ? qan(B) : null
      };
    }, "t6"), e[14] = s, e[15] = z) : z = e[15], C = PBe(a.actions).map(z), e[11] = a.actions, e[12] = s, e[13] = C;
  } else C = e[13];
  const E = C;
  let A;
  e[16] !== a ? (A = Oan(a), e[16] = a, e[17] = A) : A = e[17];
  const $ = A,
    I = u !== null,
    R = E.length > 0;
  if (!I && !R) return null;
  let M;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (M = Ne({
    rootClass: "ui-automations-run-trigger-activity",
    stylexStyles: gzi.base,
    className: "automations-run-trigger-activity"
  }), e[18] = M) : M = e[18];
  let P;
  e[19] !== I || e[20] !== m || e[21] !== a.triggers[0]?.triggerType || e[22] !== u || e[23] !== x || e[24] !== _ ? (P = I && yC("div", {
    className: Ne({
      rootClass: "ui-automations-run-trigger-activity__section",
      stylexStyles: Wan.base,
      className: "automations-run-trigger-activity__section"
    }).className,
    children: [yC("h3", {
      className: Ne({
        rootClass: "ui-automations-run-trigger-activity__heading",
        stylexStyles: mli.base,
        className: "automations-run-trigger-activity__heading"
      }).className,
      children: ["Trigger", m !== null && yC("span", {
        children: [" \xB7 ", m.toLocaleString(void 0, {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit"
        })]
      })]
    }), yC("div", {
      className: Ne({
        rootClass: "ui-automations-run-trigger-activity__row",
        stylexStyles: hli.base,
        className: "automations-run-trigger-activity__row"
      }).className,
      children: [Qk("div", {
        className: Ne({
          rootClass: "ui-automations-run-trigger-activity__icon-cell",
          stylexStyles: fli.base,
          className: "automations-run-trigger-activity__icon-cell"
        }).className,
        children: Qk(N8, {
          triggerType: a.triggers[0]?.triggerType ?? null,
          className: Han()
        })
      }), Qk(Van, {
        desc: u,
        url: _,
        metadata: x
      })]
    })]
  }), e[19] = I, e[20] = m, e[21] = a.triggers[0]?.triggerType, e[22] = u, e[23] = x, e[24] = _, e[25] = P) : P = e[25];
  let j;
  e[26] !== R || e[27] !== $ || e[28] !== s || e[29] !== E ? (j = R && yC("div", {
    className: Ne({
      rootClass: "ui-automations-run-trigger-activity__section",
      stylexStyles: Wan.base,
      className: "automations-run-trigger-activity__section"
    }).className,
    children: [Qk("h3", {
      className: Ne({
        rootClass: "ui-automations-run-trigger-activity__heading",
        stylexStyles: mli.base,
        className: "automations-run-trigger-activity__heading"
      }).className,
      children: "Tools"
    }), Qk("div", {
      className: Ne({
        rootClass: "ui-automations-run-trigger-activity__section",
        stylexStyles: Wan.base,
        className: "automations-run-trigger-activity__section"
      }).className,
      children: E.map((z, B) => {
        const F = `${z.actionType}-${z.timestampSeconds}-${B}`,
          q = z.status === "skipped",
          H = z.status === "error" && z.errorMessage !== "",
          Z = {
            ...z.metadata
          };
        if (Z.channel !== void 0 && Z.channel_name === void 0) {
          const V = s.get(Z.channel);
          V !== void 0 && (Z.channel_name = V);
        }
        return yC("div", {
          className: Ne({
            rootClass: "ui-automations-run-trigger-activity__row",
            stylexStyles: hli.base,
            className: "automations-run-trigger-activity__row"
          }).className,
          children: [Qk("div", {
            className: Ne({
              rootClass: "ui-automations-run-trigger-activity__icon-cell",
              stylexStyles: fli.base,
              className: "automations-run-trigger-activity__icon-cell"
            }).className,
            children: Qk(Can, {
              actionType: z.actionType,
              className: Han(),
              isOrigin: $
            })
          }), yC("div", {
            className: Ne({
              rootClass: "ui-automations-run-trigger-activity__action-content",
              stylexStyles: bzi.base,
              className: "automations-run-trigger-activity__action-content"
            }).className,
            children: [q ? yC("span", {
              className: Ne({
                rootClass: "ui-automations-run-trigger-activity__text",
                stylexStyles: gli.base,
                className: "automations-run-trigger-activity__text"
              }).className,
              children: [z.description, yC("span", {
                className: Ne({
                  rootClass: "ui-automations-run-trigger-activity__skipped-suffix",
                  stylexStyles: vzi.base,
                  className: "automations-run-trigger-activity__skipped-suffix"
                }).className,
                children: [" ", "\u2014 Skipped"]
              })]
            }) : Qk(bli, {
              actionStatus: z.status,
              desc: z.description,
              actionUrl: z.actionUrl,
              enrichedMetadata: Z
            }), H && Qk(hm, {
              content: z.errorMessage,
              placement: "top",
              openDelay: 200,
              children: Qk("span", {
                className: Ne({
                  rootClass: "ui-automations-run-trigger-activity__error",
                  stylexStyles: wzi.base,
                  className: "automations-run-trigger-activity__error"
                }).className,
                children: z.errorMessage
              })
            })]
          })]
        }, F);
      })
    })]
  }), e[26] = R, e[27] = $, e[28] = s, e[29] = E, e[30] = j) : j = e[30];
  let L;
  return e[31] !== M.className || e[32] !== P || e[33] !== j ? (L = yC("div", {
    className: M.className,
    children: [P, j]
  }), e[31] = M.className, e[32] = P, e[33] = j, e[34] = L) : L = e[34], L;
}
i(FBe, "RunTriggerActivity");
var xzi = {
    base: {
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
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
      kWkggS: "ui-f1vpex",
      $$css: !0
    }
  },
  Czi = {
    base: {
      keoZOQ: "ui-gwa8ej",
      $$css: !0
    }
  },
  Szi = {
    base: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kjj79g: "ui-l56j7k",
      kOIVth: "ui-pkkfsy",
      kzqmXN: "ui-eq5yr9",
      kmuXW: "ui-2lah0s",
      kZKoxP: "ui-xk0z11",
      kLKAdn: "ui-exx8yu",
      kpe85a: "ui-1yxiud8",
      kGO01o: "ui-18d9i69",
      kE3dHu: "ui-yab65l",
      kaIpWk: "ui-1043rbw",
      kGuDYH: "ui-4z9k3i",
      k63SB2: "ui-1yl5bsf",
      kLWn49: "ui-d4r4e8",
      k8aIck: "ui-jlip5",
      kqG3fB: "ui-kyw5k8",
      kMwMTN: "ui-1wd3ewq",
      kWkggS: "ui-i07v4r",
      kmkexE: "ui-10lrs0c",
      kybGjl: "ui-1hl2dhg",
      kGzVvX: "ui-1hs1b22",
      k5T3Qt: "ui-1uvtmcs",
      kJA4h5: "ui-9kvfbb",
      $$css: !0
    }
  },
  Ezi = {
    base: {
      k1xSpc: "ui-78zum5",
      kGNEyG: "ui-6s0dn4",
      kjj79g: "ui-1qughib",
      kOIVth: "ui-1oot3zn",
      kt9PQ7: "ui-so031l",
      kfdmCh: "ui-1q0q8m5",
      kL6WhQ: "ui-17fyfba",
      kLKAdn: "ui-oyc9vk",
      kpe85a: "ui-1jkygx",
      kGO01o: "ui-2lprc",
      kE3dHu: "ui-1o7kk3e",
      $$css: !0
    }
  },
  Azi = {
    base: {
      kskxy: "ui-uyqlj2",
      kORKVm: "ui-1odjw0f",
      $$css: !0
    }
  },
  Tzi = {
    base: {
      k7Eaqz: "ui-euugli",
      kMwMTN: "ui-1wd3ewq",
      kGuDYH: "ui-4z9k3i",
      kLWn49: "ui-d4r4e8",
      $$css: !0
    }
  },
  $zi = new Map();
function yli(r) {
  const e = _Jn(4),
    {
      href: a,
      className: s,
      children: l
    } = r;
  let u;
  return e[0] !== l || e[1] !== s || e[2] !== a ? (u = bme("a", {
    href: a,
    className: s,
    children: l
  }), e[0] = l, e[1] = s, e[2] = a, e[3] = u) : u = e[3], u;
}
i(yli, "DefaultLink");
function wli(r) {
  const e = _Jn(32),
    {
      runVm: a,
      slackChannelNames: s,
      LinkComponent: l,
      viewLink: u,
      variant: p
    } = r,
    m = s === void 0 ? $zi : s,
    b = l === void 0 ? yli : l,
    g = p === void 0 ? "inline" : p;
  let _;
  e[0] !== a ? (_ = rye(a), e[0] = a, e[1] = _) : _ = e[1];
  const k = _;
  let x;
  e[2] !== k?.ctaPath ? (x = i(() => NBe(k?.ctaPath), "t5"), e[2] = k?.ctaPath, e[3] = x) : x = e[3], k?.ctaPath;
  let C;
  e[4] !== x ? (C = x(), e[4] = x, e[5] = C) : C = e[5];
  const E = C,
    A = g === "inline",
    $ = A && Czi.base;
  let I;
  e[6] !== A || e[7] !== $ ? (I = Ne({
    rootClass: "ui-automations-run-summary",
    stylexStyles: [xzi.base, $],
    className: A ? "automations-run-summary automations-run-summary--inline" : "automations-run-summary"
  }), e[6] = A, e[7] = $, e[8] = I) : I = e[8];
  const R = I.className;
  let M;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (M = Ne({
    rootClass: "ui-automations-run-summary__header",
    stylexStyles: Ezi.base,
    className: "automations-run-summary__header"
  }), e[9] = M) : M = e[9];
  let P;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (P = bme("div", {
    className: Ne({
      rootClass: "ui-automations-run-summary__title",
      stylexStyles: Tzi.base,
      className: "automations-run-summary__title"
    }).className,
    children: "Summary"
  }), e[10] = P) : P = e[10];
  let j;
  e[11] !== b || e[12] !== u ? (j = u != null && bme(b, {
    href: u.href,
    className: Ne({
      rootClass: "ui-automations-run-summary-view-link",
      stylexStyles: Szi.base,
      className: "automations-run-summary-view-link"
    }).className,
    children: u.label
  }), e[11] = b, e[12] = u, e[13] = j) : j = e[13];
  let L;
  e[14] !== j ? (L = QAt("div", {
    className: M.className,
    children: [P, j]
  }), e[14] = j, e[15] = L) : L = e[15];
  let z;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (z = Ne({
    rootClass: "ui-automations-run-summary__scroll",
    stylexStyles: Azi.base,
    className: "automations-run-summary__scroll"
  }), e[16] = z) : z = e[16];
  let B;
  e[17] !== a || e[18] !== m ? (B = bme(FBe, {
    runVm: a,
    slackChannelNames: m
  }), e[17] = a, e[18] = m, e[19] = B) : B = e[19];
  let F;
  e[20] !== b || e[21] !== E || e[22] !== k || e[23] !== a ? (F = bme($Be, {
    runVm: a,
    failureDisplay: k,
    ctaHref: E,
    LinkComponent: b
  }), e[20] = b, e[21] = E, e[22] = k, e[23] = a, e[24] = F) : F = e[24];
  let q;
  e[25] !== B || e[26] !== F ? (q = QAt("div", {
    className: z.className,
    children: [B, F]
  }), e[25] = B, e[26] = F, e[27] = q) : q = e[27];
  let H;
  return e[28] !== L || e[29] !== q || e[30] !== I.className ? (H = QAt("div", {
    className: R,
    children: [L, q]
  }), e[28] = L, e[29] = q, e[30] = I.className, e[31] = H) : H = e[31], H;
}
i(wli, "AutomationRunSummaryBody"), Li();
var Izi = {
    base: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kOIVth: "ui-1jlwbde",
      $$css: !0
    }
  },
  Nzi = {
    base: {
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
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
      kWkggS: "ui-f1vpex",
      $$css: !0
    }
  },
  Rzi = new Map();
function _li(r) {
  const e = eTt(4),
    {
      href: a,
      className: s,
      children: l
    } = r;
  let u;
  return e[0] !== l || e[1] !== s || e[2] !== a ? (u = D4("a", {
    href: a,
    className: s,
    children: l
  }), e[0] = l, e[1] = s, e[2] = a, e[3] = u) : u = e[3], u;
}
i(_li, "DefaultLink");
function vli(r) {
  const e = eTt(5),
    {
      tooltip: a,
      children: s
    } = r;
  if (a === void 0) return s;
  let l;
  e[0] !== s ? (l = D4("span", {
    children: s
  }), e[0] = s, e[1] = l) : l = e[1];
  let u;
  return e[2] !== l || e[3] !== a ? (u = D4(hm, {
    content: a,
    placement: "top",
    openDelay: 200,
    children: l
  }), e[2] = l, e[3] = a, e[4] = u) : u = e[4], u;
}
i(vli, "RetryTooltipTarget");
function kli(r) {
  const e = eTt(42),
    {
      runVm: a,
      onClose: s,
      slackChannelNames: l,
      LinkComponent: u,
      viewLink: p,
      retry: m
    } = r,
    b = l === void 0 ? Rzi : l,
    g = u === void 0 ? _li : u;
  let _;
  e[0] !== a ? (_ = rye(a), e[0] = a, e[1] = _) : _ = e[1];
  const k = _;
  let x;
  e[2] !== k?.ctaPath ? (x = i(() => NBe(k?.ctaPath), "t4"), e[2] = k?.ctaPath, e[3] = x) : x = e[3], k?.ctaPath;
  let C;
  e[4] !== x ? (C = x(), e[4] = x, e[5] = C) : C = e[5];
  const E = C;
  let A;
  e[6] !== a ? (A = DBe(a), e[6] = a, e[7] = A) : A = e[7];
  const $ = A,
    I = m?.isPending === !0 || !$.canSelectRetry;
  let R;
  e[8] !== s ? (R = i(J => {
    J || s();
  }, "t7"), e[8] = s, e[9] = R) : R = e[9];
  let M;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (M = D4(u3, {
    title: "Run summary"
  }), e[10] = M) : M = e[10];
  let P;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (P = Ne({
    rootClass: "ui-automations-run-summary-dialog__body",
    stylexStyles: Izi.base,
    className: "automations-run-summary-dialog__body"
  }), e[11] = P) : P = e[11];
  const j = P.className;
  let L;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (L = Ne({
    rootClass: "ui-automations-run-summary-dialog__card",
    stylexStyles: Nzi.base,
    className: "automations-run-summary-dialog__card"
  }), e[12] = L) : L = e[12];
  let z;
  e[13] !== a || e[14] !== b ? (z = D4(FBe, {
    runVm: a,
    slackChannelNames: b
  }), e[13] = a, e[14] = b, e[15] = z) : z = e[15];
  let B;
  e[16] !== g || e[17] !== E || e[18] !== k || e[19] !== a ? (B = D4($Be, {
    runVm: a,
    failureDisplay: k,
    ctaHref: E,
    LinkComponent: g
  }), e[16] = g, e[17] = E, e[18] = k, e[19] = a, e[20] = B) : B = e[20];
  let F;
  e[21] !== z || e[22] !== B ? (F = D4(l3, {
    children: D4("div", {
      className: j,
      children: tTt("div", {
        className: L.className,
        children: [z, B]
      })
    })
  }), e[21] = z, e[22] = B, e[23] = F) : F = e[23];
  const q = m?.isPending === !0;
  let H;
  e[24] !== s || e[25] !== q ? (H = D4($a, {
    disabled: q,
    onClick: s,
    size: "md",
    variant: "outline",
    children: "Close"
  }), e[24] = s, e[25] = q, e[26] = H) : H = e[26];
  let Z;
  e[27] !== m || e[28] !== I || e[29] !== $ ? (Z = m != null && $.shouldShowRetry && D4(vli, {
    tooltip: $.tooltip,
    children: D4($a, {
      disabled: I,
      onClick: () => {
        m.onClick();
      },
      size: "md",
      variant: "secondary",
      children: m.isPending === !0 ? "Retrying\u2026" : "Retry"
    })
  }), e[27] = m, e[28] = I, e[29] = $, e[30] = Z) : Z = e[30];
  let V;
  e[31] !== s || e[32] !== p ? (V = p != null && D4($a, {
    onClick: () => {
      s(), p.onClick();
    },
    size: "md",
    variant: "secondary",
    children: p.label
  }), e[31] = s, e[32] = p, e[33] = V) : V = e[33];
  let K;
  e[34] !== H || e[35] !== Z || e[36] !== V ? (K = tTt(q4, {
    children: [H, Z, V]
  }), e[34] = H, e[35] = Z, e[36] = V, e[37] = K) : K = e[37];
  let X;
  return e[38] !== F || e[39] !== K || e[40] !== R ? (X = tTt(rd, {
    onOpenChange: R,
    open: !0,
    size: "md",
    children: [M, F, K]
  }), e[38] = F, e[39] = K, e[40] = R, e[41] = X) : X = e[41], X;
}
i(kli, "AutomationRunSummaryDialog"), Aa(), Li();
var Mzi = {
  base: {
    k1xSpc: "ui-3nfvp2",
    kGNEyG: "ui-6s0dn4",
    $$css: !0
  }
};
function Zan(r) {
  const e = o3i(36),
    {
      row: a,
      onSelectRun: s,
      onEditAutomation: l,
      onCancel: u,
      onRetry: p
    } = r;
  let m;
  e[0] !== a.runVm ? (m = DBe(a.runVm), e[0] = a.runVm, e[1] = m) : m = e[1];
  const b = m;
  let g;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (g = hB(Mn, {
    name: "eye",
    size: "base"
  }), e[2] = g) : g = e[2];
  let _;
  e[3] !== s || e[4] !== a ? (_ = {
    label: "View details",
    icon: g,
    onSelect: i(() => s(a), "onSelect")
  }, e[3] = s, e[4] = a, e[5] = _) : _ = e[5];
  let k;
  if (e[6] !== u || e[7] !== l || e[8] !== p || e[9] !== b.canSelectRetry || e[10] !== b.shouldShowRetry || e[11] !== b.tooltip || e[12] !== a || e[13] !== _) {
    if (k = [_], l !== void 0) {
      let A;
      e[15] === Symbol.for("react.memo_cache_sentinel") ? (A = hB(Mn, {
        name: "pencil-square",
        size: "base"
      }), e[15] = A) : A = e[15];
      let $;
      e[16] !== l || e[17] !== a ? ($ = {
        label: "Edit Automation",
        icon: A,
        onSelect: i(() => l(a), "onSelect")
      }, e[16] = l, e[17] = a, e[18] = $) : $ = e[18], k.push($);
    }
    if (p !== void 0 && b.shouldShowRetry) {
      let A;
      e[19] !== b.tooltip ? (A = b.tooltip === void 0 ? void 0 : hB("span", {
        children: b.tooltip
      }), e[19] = b.tooltip, e[20] = A) : A = e[20];
      const $ = A;
      let I;
      e[21] === Symbol.for("react.memo_cache_sentinel") ? (I = hB(Mn, {
        name: "refresh",
        size: "base"
      }), e[21] = I) : I = e[21];
      const R = !b.canSelectRetry;
      let M;
      e[22] !== p || e[23] !== a ? (M = i(() => p(a), "t7"), e[22] = p, e[23] = a, e[24] = M) : M = e[24];
      let P;
      e[25] !== $ || e[26] !== R || e[27] !== M ? (P = {
        label: "Retry",
        icon: I,
        disabled: R,
        onSelect: M,
        tooltip: $
      }, e[25] = $, e[26] = R, e[27] = M, e[28] = P) : P = e[28], k.push(P);
    }
    if (u !== void 0 && a.runVm.status === "running") {
      let A;
      e[29] === Symbol.for("react.memo_cache_sentinel") ? (A = hB(Mn, {
        name: "stop-circle",
        size: "base"
      }), e[29] = A) : A = e[29];
      let $;
      e[30] !== u || e[31] !== a ? ($ = {
        label: "Cancel Run",
        icon: A,
        onSelect: i(() => u(a), "onSelect"),
        destructive: !0
      }, e[30] = u, e[31] = a, e[32] = $) : $ = e[32], k.push($);
    }
    e[6] = u, e[7] = l, e[8] = p, e[9] = b.canSelectRetry, e[10] = b.shouldShowRetry, e[11] = b.tooltip, e[12] = a, e[13] = _, e[14] = k;
  } else k = e[14];
  const x = k;
  let C;
  e[33] === Symbol.for("react.memo_cache_sentinel") ? (C = Ne({
    rootClass: "ui-automations-run-actions-cell",
    stylexStyles: Mzi.base,
    className: "automations-run-actions-cell"
  }), e[33] = C) : C = e[33];
  let E;
  return e[34] !== x ? (E = hB("div", {
    className: C.className,
    onClick: Cli,
    onKeyDown: xli,
    children: hB(s1e, {
      items: x
    })
  }), e[34] = x, e[35] = E) : E = e[35], E;
}
i(Zan, "RowActionsCell");
function xli(r) {
  return r.stopPropagation();
}
i(xli, "_temp2");
function Cli(r) {
  return r.stopPropagation();
}
i(Cli, "_temp"), Li();
var Sli = {
  empty: {
    kMwMTN: "ui-4b2ntj",
    kGuDYH: "ui-4z9k3i",
    $$css: !0
  },
  textSecondary: {
    kMwMTN: "ui-19aaqeu",
    kGuDYH: "ui-4z9k3i",
    kLWn49: "ui-d4r4e8",
    $$css: !0
  }
};
function OBe() {
  return Sli.empty;
}
i(OBe, "runCellEmptyStyleForProps");
function zBe() {
  return Sli.textSecondary;
}
i(zBe, "runCellTextSecondaryStyleForProps");
function Kan(r) {
  const e = s3i(16),
    {
      runVm: a,
      slackChannelNames: s
    } = r,
    l = a.createdAtSeconds;
  let u;
  e[0] !== a || e[1] !== s ? (u = tte(a, s), e[0] = a, e[1] = s, e[2] = u) : u = e[2];
  const p = u;
  if (l === 0) {
    let A;
    e[3] === Symbol.for("react.memo_cache_sentinel") ? (A = Ne({
      rootClass: "ui-automations-run-cell-empty",
      stylexStyles: OBe(),
      className: "automations-run-cell-empty"
    }), e[3] = A) : A = e[3];
    let $;
    return e[4] !== A.className ? ($ = nTt("span", {
      className: A.className,
      children: "\u2014"
    }), e[4] = A.className, e[5] = $) : $ = e[5], $;
  }
  let m, b;
  if (e[6] !== l) {
    const A = new Date(l * 1e3),
      $ = new Date(),
      I = A.getFullYear() === $.getFullYear();
    m = A.toLocaleDateString([], {
      month: "short",
      day: "numeric",
      ...(!I && {
        year: "numeric"
      })
    }), b = A.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit"
    }), e[6] = l, e[7] = m, e[8] = b;
  } else m = e[7], b = e[8];
  const _ = `${m}, ${b}`;
  let k;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (k = Ne({
    rootClass: "ui-automations-run-cell-text-secondary",
    stylexStyles: zBe(),
    className: "automations-run-cell-text-secondary"
  }), e[9] = k) : k = e[9];
  let x;
  e[10] !== _ || e[11] !== k.className ? (x = nTt("span", {
    className: k.className,
    children: _
  }), e[10] = _, e[11] = k.className, e[12] = x) : x = e[12];
  const C = x;
  if (p === null) return C;
  let E;
  return e[13] !== C || e[14] !== p ? (E = nTt(hm, {
    content: p,
    placement: "top",
    openDelay: 100,
    children: C
  }), e[13] = C, e[14] = p, e[15] = E) : E = e[15], E;
}
i(Kan, "RowDateCell"), Li();
function Eli(r, e, a) {
  if (r === 0) return "\u2014";
  const s = a ? Math.floor(Date.now() / 1e3) : Math.max(e, r),
    l = Math.max(0, s - r);
  if (l < 60) return "< 1m";
  const u = Math.floor(l / 60),
    p = Math.floor(u / 60),
    m = u % 60;
  return p === 0 ? `${u}m` : m === 0 ? `${p}h` : `${p}h ${m}m`;
}
i(Eli, "formatDuration");
function Ali(r) {
  const e = kJn(12),
    {
      createdAtSeconds: a,
      endAtSeconds: s,
      isRunning: l
    } = r,
    [, u] = l3i(0);
  let p;
  e[0] !== u || e[1] !== l ? (p = i(() => {
    if (!l) return;
    const x = setInterval(() => u(Tli), 6e4);
    return () => clearInterval(x);
  }, "t1"), e[0] = u, e[1] = l, e[2] = p) : p = e[2];
  let m;
  e[3] !== l ? (m = [l], e[3] = l, e[4] = m) : m = e[4], c3i(p, m);
  let b;
  e[5] !== a || e[6] !== s || e[7] !== l ? (b = Eli(a, s, l), e[5] = a, e[6] = s, e[7] = l, e[8] = b) : b = e[8];
  const g = b;
  let _;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (_ = Ne({
    rootClass: "ui-automations-run-cell-text-secondary",
    stylexStyles: zBe(),
    className: "automations-run-cell-text-secondary"
  }), e[9] = _) : _ = e[9];
  let k;
  return e[10] !== g ? (k = xJn("span", {
    className: _.className,
    children: g
  }), e[10] = g, e[11] = k) : k = e[11], k;
}
i(Ali, "DurationCell");
function Tli(r) {
  return r + 1;
}
i(Tli, "_temp");
function Xan(r) {
  const e = kJn(4),
    {
      runVm: a
    } = r,
    s = a.createdAtSeconds,
    l = a.completedAtSeconds ?? 0,
    u = a.updatedAtSeconds,
    p = l > 0 ? l : u,
    m = a.status === "running";
  let b;
  return e[0] !== s || e[1] !== p || e[2] !== m ? (b = xJn(Ali, {
    createdAtSeconds: s,
    endAtSeconds: p,
    isRunning: m
  }), e[0] = s, e[1] = p, e[2] = m, e[3] = b) : b = e[3], b;
}
i(Xan, "RowDurationCell"), Li();
function Yan(r) {
  const e = u3i(10),
    {
      runVm: a,
      getModelDisplayName: s
    } = r,
    l = a.model;
  if (l === void 0 || l === "") {
    let g;
    e[0] === Symbol.for("react.memo_cache_sentinel") ? (g = Ne({
      rootClass: "ui-automations-run-cell-empty",
      stylexStyles: OBe(),
      className: "automations-run-cell-empty"
    }), e[0] = g) : g = e[0];
    let _;
    return e[1] !== g.className ? (_ = CJn("span", {
      className: g.className,
      children: "\u2014"
    }), e[1] = g.className, e[2] = _) : _ = e[2], _;
  }
  let u;
  e[3] !== s || e[4] !== l ? (u = s?.(l) ?? l, e[3] = s, e[4] = l, e[5] = u) : u = e[5];
  const p = u;
  let m;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (m = Ne({
    rootClass: "ui-automations-run-cell-text-secondary",
    stylexStyles: zBe(),
    className: "automations-run-cell-text-secondary"
  }), e[6] = m) : m = e[6];
  let b;
  return e[7] !== p || e[8] !== m.className ? (b = CJn("span", {
    className: m.className,
    title: p,
    children: p
  }), e[7] = p, e[8] = m.className, e[9] = b) : b = e[9], b;
}
i(Yan, "RowModelCell");
var Pzi = {
  succeeded: "success",
  failed: "danger",
  running: "warn",
  skipped: "neutral"
};
function Jan(r) {
  const e = d3i(23),
    {
      runVm: a
    } = r;
  let s, l, u, p, m, b;
  if (e[0] !== a) {
    l = rye(a), m = Ian(a), p = IBe(a);
    const M = a.status;
    s = p ? "neutral" : Pzi[M], u = M === "failed" && l !== null, b = l?.rawErrorMessage?.trim(), e[0] = a, e[1] = s, e[2] = l, e[3] = u, e[4] = p, e[5] = m, e[6] = b;
  } else s = e[1], l = e[2], u = e[3], p = e[4], m = e[5], b = e[6];
  const g = b,
    _ = u && l?.isUncategorizedFailure === !0 && g !== void 0 && g !== "" && g !== l?.message,
    k = p && l !== null ? l.title : l !== null ? `${m}: ${l.title}` : m;
  let x;
  e[7] !== a ? (x = Nan(a), e[7] = a, e[8] = x) : x = e[8];
  const C = x,
    E = u ? _ ? `${k}. Error message: ${g}` : k : C !== null ? `${m}: ${C}` : m;
  let A;
  e[9] !== k || e[10] !== u || e[11] !== g || e[12] !== _ || e[13] !== C || e[14] !== m ? (A = u ? iTt(rTt, {
    children: [k, _ && iTt(rTt, {
      children: [U$e("br", {}), "Error message: ", g]
    })]
  }) : C !== null ? iTt(rTt, {
    children: [m, U$e("br", {}), C]
  }) : m, e[9] = k, e[10] = u, e[11] = g, e[12] = _, e[13] = C, e[14] = m, e[15] = A) : A = e[15];
  const $ = A;
  let I;
  e[16] !== s || e[17] !== m ? (I = U$e(Ein, {
    variant: s,
    pill: !0,
    children: m
  }), e[16] = s, e[17] = m, e[18] = I) : I = e[18];
  let R;
  return e[19] !== I || e[20] !== E || e[21] !== $ ? (R = U$e(hm, {
    content: $,
    "aria-label": E,
    placement: "top",
    openDelay: 100,
    children: I
  }), e[19] = I, e[20] = E, e[21] = $, e[22] = R) : R = e[22], R;
}
i(Jan, "RowStatusBadge"), Li();
var jzi = {
    base: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-pkkfsy",
      k7Eaqz: "ui-euugli",
      ks0D6T: "ui-193iq5w",
      $$css: !0
    }
  },
  Lzi = {
    base: {
      k7Eaqz: "ui-euugli",
      kUk6DE: "ui-12lumcd",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kg5iWk: "ui-lyipyv",
      k8aIck: "ui-jlip5",
      kqG3fB: "ui-kyw5k8",
      kMwMTN: "ui-19aaqeu",
      kGuDYH: "ui-4z9k3i",
      kLWn49: "ui-d4r4e8",
      $$css: !0
    }
  },
  Dzi = {
    base: {
      kUk6DE: "ui-3psx0u",
      kMwMTN: "ui-4b2ntj",
      kGuDYH: "ui-4z9k3i",
      kLWn49: "ui-d4r4e8",
      $$css: !0
    }
  },
  Fzi = {
    base: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kOIVth: "ui-11twubx",
      $$css: !0
    }
  },
  Ozi = {
    base: {
      kMwMTN: "ui-19aaqeu",
      $$css: !0
    }
  },
  zzi = {
    base: {
      kMwMTN: "ui-4b2ntj",
      kGuDYH: "ui-fifm61",
      $$css: !0
    }
  },
  Bzi = {
    base: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-pkkfsy",
      k8aIck: "ui-jlip5",
      kqG3fB: "ui-kyw5k8",
      $$css: !0
    }
  },
  $li = 8;
function Ili(r) {
  const e = aTt(11),
    {
      actions: a
    } = r;
  let s, l, u;
  if (e[0] !== a) {
    const b = a.slice(0, $li);
    s = a.length - $li;
    let g;
    e[4] === Symbol.for("react.memo_cache_sentinel") ? (g = Ne({
      rootClass: "ui-automations-run-tools-tooltip",
      stylexStyles: Fzi.base,
      className: "automations-run-tools-tooltip"
    }), e[4] = g) : g = e[4], l = g.className, u = b.map(Nli), e[0] = a, e[1] = s, e[2] = l, e[3] = u;
  } else s = e[1], l = e[2], u = e[3];
  let p;
  e[5] !== s ? (p = s > 0 && yme("span", {
    className: Ne({
      rootClass: "ui-automations-run-tools-tooltip__more",
      stylexStyles: zzi.base,
      className: "automations-run-tools-tooltip__more"
    }).className,
    children: ["+", s, " more"]
  }), e[5] = s, e[6] = p) : p = e[6];
  let m;
  return e[7] !== l || e[8] !== u || e[9] !== p ? (m = yme("span", {
    className: l,
    children: [u, p]
  }), e[7] = l, e[8] = u, e[9] = p, e[10] = m) : m = e[10], m;
}
i(Ili, "ToolsTooltipContent");
function Nli(r, e) {
  return yme("span", {
    className: Ne({
      rootClass: "ui-automations-run-tools-tooltip__row",
      stylexStyles: Bzi.base,
      className: "automations-run-tools-tooltip__row"
    }).className,
    children: [JM(R0e, {
      status: r.status,
      variant: "plain"
    }), JM("span", {
      className: Ne({
        rootClass: "ui-automations-run-tools-tooltip__label",
        stylexStyles: Ozi.base,
        className: "automations-run-tools-tooltip__label"
      }).className,
      children: r.label
    })]
  }, `${r.actionType}-${r.timestampSeconds}-${e}`);
}
i(Nli, "_temp");