function nni(r) {
  const e = $At(105),
    {
      draft: a,
      automationOptions: s,
      environmentOptions: l,
      userOptions: u,
      automationsLoading: p,
      environmentsLoading: m,
      usersLoading: b,
      onChange: g,
      readOnly: _,
      scheduleReadOnly: k,
      errorMessage: x,
      footer: C
    } = r;
  let E;
  e[0] !== u ? (E = u === void 0 ? [] : u, e[0] = u, e[1] = E) : E = e[1];
  const A = E,
    $ = p === void 0 ? !1 : p,
    I = m === void 0 ? !1 : m,
    R = b === void 0 ? !1 : b,
    M = _ === void 0 ? !1 : _;
  let P;
  e[2] !== a.targetKind ? (P = Mze.find(Ie => Ie.id === a.targetKind) ?? Mze[0], e[2] = a.targetKind, e[3] = P) : P = e[3];
  const j = P;
  let L;
  e: {
    if (a.automationId === "") {
      L = null;
      break e;
    }
    let Ie;
    e[4] !== s || e[5] !== a.automationId ? (Ie = s.find(De => De.id === a.automationId) ?? null, e[4] = s, e[5] = a.automationId, e[6] = Ie) : Ie = e[6], L = Ie;
  }
  const z = L;
  let B;
  if (e[7] !== a.createdByUserIds || e[8] !== A) {
    let Ie;
    e[10] !== A ? (Ie = i(De => {
      const Ze = A.find(Ge => Ge.id === De);
      return Ze === void 0 ? [] : [Ze];
    }, "t10"), e[10] = A, e[11] = Ie) : Ie = e[11], B = a.createdByUserIds.flatMap(Ie), e[7] = a.createdByUserIds, e[8] = A, e[9] = B;
  } else B = e[9];
  const F = B;
  let q;
  if (e[12] !== a.environmentPublicIds || e[13] !== l) {
    let Ie;
    e[15] !== l ? (Ie = i(De => {
      const Ze = l.find(Ge => Ge.id === De);
      return Ze === void 0 ? [] : [Ze];
    }, "t11"), e[15] = l, e[16] = Ie) : Ie = e[16], q = a.environmentPublicIds.flatMap(Ie), e[12] = a.environmentPublicIds, e[13] = l, e[14] = q;
  } else q = e[14];
  const H = q;
  let Z;
  e[17] !== a.staticMetrics ? (Z = a.staticMetrics.flatMap(yni), e[17] = a.staticMetrics, e[18] = Z) : Z = e[18];
  const V = Z;
  let K;
  e[19] !== g ? (K = i(Ie => {
    g?.(Ie);
  }, "t12"), e[19] = g, e[20] = K) : K = e[20];
  const X = K;
  let J;
  e[21] !== X || e[22] !== a ? (J = i((Ie, De) => {
    X({
      ...a,
      judgedMetrics: a.judgedMetrics.map(Ze => Ze.clientKey === Ie ? {
        ...Ze,
        ...De
      } : Ze)
    });
  }, "t13"), e[21] = X, e[22] = a, e[23] = J) : J = e[23];
  const te = J;
  let ne;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (ne = Ea(bh.Label, {
    children: "Name"
  }), e[24] = ne) : ne = e[24];
  let ie;
  e[25] !== X || e[26] !== a ? (ie = i(Ie => X({
    ...a,
    name: Ie.target.value
  }), "t15"), e[25] = X, e[26] = a, e[27] = ie) : ie = e[27];
  let W;
  e[28] !== a.name || e[29] !== M || e[30] !== ie ? (W = Fu(bh.Root, {
    className: "ui-78zum5 ui-dt5ytf ui-11twubx ui-h8yej3 ui-euugli",
    children: [ne, Ea(B$, {
      disabled: M,
      onChange: ie,
      size: "md",
      value: a.name
    })]
  }), e[28] = a.name, e[29] = M, e[30] = ie, e[31] = W) : W = e[31];
  let oe;
  e[32] === Symbol.for("react.memo_cache_sentinel") ? (oe = Ea(bh.Label, {
    children: "Description"
  }), e[32] = oe) : oe = e[32];
  let le;
  e[33] !== X || e[34] !== a ? (le = i(Ie => X({
    ...a,
    description: Ie.target.value
  }), "t18"), e[33] = X, e[34] = a, e[35] = le) : le = e[35];
  let Q;
  e[36] !== a.description || e[37] !== M || e[38] !== le ? (Q = Fu(bh.Root, {
    className: "ui-78zum5 ui-dt5ytf ui-11twubx ui-h8yej3 ui-euugli",
    children: [oe, Ea(Xy, {
      layout: "textarea",
      size: "md",
      children: Ea(Xy.Textarea, {
        disabled: M,
        minRows: 3,
        onChange: le,
        value: a.description
      })
    })]
  }), e[36] = a.description, e[37] = M, e[38] = le, e[39] = Q) : Q = e[39];
  let ce;
  e[40] !== W || e[41] !== Q ? (ce = Fu(UP, {
    containerStyle: E0e.stack,
    title: "Definition",
    children: [W, Q]
  }), e[40] = W, e[41] = Q, e[42] = ce) : ce = e[42];
  let de;
  e[43] === Symbol.for("react.memo_cache_sentinel") ? (de = Ea(bh.Label, {
    children: "Target Type"
  }), e[43] = de) : de = e[43];
  let pe;
  e[44] !== X || e[45] !== a || e[46] !== M || e[47] !== j ? (pe = Fu(bh.Root, {
    className: "ui-78zum5 ui-dt5ytf ui-11twubx ui-h8yej3 ui-euugli",
    children: [de, M ? Ea(xo, {
      color: "secondary",
      size: "md",
      children: j?.label ?? ""
    }) : Fu(mn.Root, {
      items: Mze,
      itemToStringLabel: bni,
      mode: "selection",
      onValueChange: Ie => {
        Ie == null || !Jti(Ie.id) || X({
          ...a,
          targetKind: Ie.id
        });
      },
      value: j ?? null,
      children: [Ea(qee, {
        label: Bee(Mze, [a.targetKind], "Select target type", !1)
      }), Ea(mn.Content, {
        "aria-label": "Target type",
        minWidth: Fee,
        children: Ea(mn.List, {
          children: gni
        })
      })]
    })]
  }), e[44] = X, e[45] = a, e[46] = M, e[47] = j, e[48] = pe) : pe = e[48];
  let ye;
  e[49] !== s || e[50] !== $ || e[51] !== X || e[52] !== a || e[53] !== M || e[54] !== z || e[55] !== F || e[56] !== A || e[57] !== R ? (ye = a.targetKind === "automation" ? Fu(bh.Root, {
    className: "ui-78zum5 ui-dt5ytf ui-11twubx ui-h8yej3 ui-euugli",
    children: [Ea(bh.Label, {
      children: "Source Automation"
    }), M ? Ea(xo, {
      color: "secondary",
      size: "md",
      children: $ && a.automationId !== "" && !zee(s, a.automationId) ? "Loading\u2026" : a.automationId === "" ? "" : Oee(s, a.automationId).label
    }) : Fu(mn.Root, {
      disabled: $,
      items: s,
      itemToStringLabel: hni,
      mode: "selection",
      onValueChange: Ie => {
        Ie != null && X({
          ...a,
          automationId: Ie.id
        });
      },
      value: z,
      children: [Ea(qee, {
        disabled: $,
        label: Bee(s, a.automationId === "" ? [] : [a.automationId], "Select automation", $)
      }), Fu(mn.Content, {
        "aria-label": "Source automation",
        minWidth: Fee,
        children: [Ea(mn.Input, {
          "aria-label": "Search automations",
          placeholder: "Search automations"
        }), Ea(mn.List, {
          children: fni
        }), Ea(mn.EmptyState, {
          children: $ ? "Loading automations\u2026" : "No matching automations"
        })]
      })]
    })]
  }) : Fu(bh.Root, {
    className: "ui-78zum5 ui-dt5ytf ui-11twubx ui-h8yej3 ui-euugli",
    children: [Ea(bh.Label, {
      children: "Created By"
    }), M ? Ea(xo, {
      color: "secondary",
      size: "md",
      children: R && a.createdByUserIds.some(Ie => !zee(A, Ie)) ? "Loading\u2026" : a.createdByUserIds.map(Ie => Oee(A, Ie).label).join(", ")
    }) : Fu(mn.Root, {
      disabled: R,
      items: A,
      itemToStringLabel: mni,
      mode: "multiple",
      onValueChange: Ie => {
        Ie.length === 0 && a.createdByUserIds.length > 0 && (R || A.length === 0 || a.createdByUserIds.some(De => !zee(A, De))) || X({
          ...a,
          createdByUserIds: Ie.map(pni)
        });
      },
      value: F,
      children: [Ea(qee, {
        disabled: R,
        label: Bee(A, a.createdByUserIds, "Select teammates", R)
      }), Fu(mn.Content, {
        "aria-label": "Created by",
        minWidth: Fee,
        children: [Ea(mn.Input, {
          "aria-label": "Search teammates",
          placeholder: "Search teammates"
        }), Ea(mn.List, {
          children: dni
        }), Ea(mn.EmptyState, {
          children: R ? "Loading teammates\u2026" : "No matching teammates"
        })]
      })]
    })]
  }), e[49] = s, e[50] = $, e[51] = X, e[52] = a, e[53] = M, e[54] = z, e[55] = F, e[56] = A, e[57] = R, e[58] = ye) : ye = e[58];
  let ue;
  e[59] === Symbol.for("react.memo_cache_sentinel") ? (ue = Ea(bh.Label, {
    children: "Environments"
  }), e[59] = ue) : ue = e[59];
  let ge;
  e[60] !== X || e[61] !== a || e[62] !== l || e[63] !== I || e[64] !== M || e[65] !== H ? (ge = Fu(bh.Root, {
    className: "ui-78zum5 ui-dt5ytf ui-11twubx ui-h8yej3 ui-euugli",
    children: [ue, M ? Ea(xo, {
      color: "secondary",
      size: "md",
      children: I && a.environmentPublicIds.some(Ie => !zee(l, Ie)) ? "Loading\u2026" : a.environmentPublicIds.map(Ie => Oee(l, Ie).label).join(", ")
    }) : Fu(mn.Root, {
      disabled: I,
      items: l,
      itemToStringLabel: uni,
      mode: "multiple",
      onValueChange: Ie => {
        Ie.length === 0 && a.environmentPublicIds.length > 0 && (I || l.length === 0 || a.environmentPublicIds.some(De => !zee(l, De))) || X({
          ...a,
          environmentPublicIds: Ie.map(lni)
        });
      },
      value: H,
      children: [Ea(qee, {
        disabled: I,
        label: Bee(l, a.environmentPublicIds, "Select environments", I)
      }), Fu(mn.Content, {
        "aria-label": "Environments",
        minWidth: Fee,
        children: [Ea(mn.Input, {
          "aria-label": "Search environments",
          placeholder: "Search environments"
        }), Ea(mn.List, {
          children: cni
        }), Ea(mn.EmptyState, {
          children: I ? "Loading environments\u2026" : "No matching environments"
        })]
      })]
    })]
  }), e[60] = X, e[61] = a, e[62] = l, e[63] = I, e[64] = M, e[65] = H, e[66] = ge) : ge = e[66];
  let we;
  e[67] !== pe || e[68] !== ye || e[69] !== ge ? (we = Fu(UP, {
    containerStyle: E0e.stack,
    title: "Target",
    children: [pe, ye, ge]
  }), e[67] = pe, e[68] = ye, e[69] = ge, e[70] = we) : we = e[70];
  const Ce = k ?? M;
  let Ae;
  e[71] !== X || e[72] !== a || e[73] !== Ce ? (Ae = Ea(UP, {
    containerStyle: E0e.stack,
    description: "Run this eval automatically using the same UTC cron schedules as Automations.",
    title: "Schedule",
    children: Ea(tni, {
      draft: a,
      onChange: X,
      readOnly: Ce
    })
  }), e[71] = X, e[72] = a, e[73] = Ce, e[74] = Ae) : Ae = e[74];
  let Se;
  e[75] !== X || e[76] !== a || e[77] !== M ? (Se = M ? null : Ea("div", {
    className: "ui-78zum5 ui-13a6bvl ui-h8yej3",
    children: Ea($a, {
      onClick: () => X({
        ...a,
        judgedMetrics: [...a.judgedMetrics, {
          clientKey: Yti(),
          name: "",
          min: "0",
          max: "1",
          prompt: ""
        }]
      }),
      size: "md",
      variant: "outline",
      children: "Add Metric"
    })
  }), e[75] = X, e[76] = a, e[77] = M, e[78] = Se) : Se = e[78];
  let je;
  e[79] !== X || e[80] !== a || e[81] !== M || e[82] !== te ? (je = a.judgedMetrics.map((Ie, De) => Fu("div", {
    ...{
      0: {
        className: "ui-78zum5 ui-dt5ytf ui-1jlwbde ui-h8yej3 ui-euugli ui-t9g0qb ui-178xt8z ui-13fuv20 ui-1aeic0j"
      },
      1: {
        className: "ui-78zum5 ui-dt5ytf ui-1jlwbde ui-h8yej3 ui-euugli ui-13fuv20 ui-1aeic0j ui-exx8yu ui-972fbf"
      }
    }[(De === 0) << 0],
    children: [Fu("div", {
      className: "ui-78zum5 ui-6s0dn4 ui-1qughib ui-1oot3zn",
      children: [Ea(xo, {
        color: "secondary",
        size: "md",
        children: Ie.name === "" ? "Untitled metric" : Ie.name
      }), M ? null : Ea($a, {
        disabled: a.judgedMetrics.length === 1,
        onClick: () => X({
          ...a,
          judgedMetrics: a.judgedMetrics.filter(Ze => Ze.clientKey !== Ie.clientKey)
        }),
        size: "md",
        tone: "secondary",
        variant: "text",
        children: "Remove"
      })]
    }), Fu(bh.Root, {
      className: "ui-78zum5 ui-dt5ytf ui-11twubx ui-h8yej3 ui-euugli",
      children: [Ea(bh.Label, {
        children: "Name"
      }), Ea(B$, {
        disabled: M,
        onChange: Ze => te(Ie.clientKey, {
          name: Ze.target.value
        }),
        size: "md",
        value: Ie.name
      })]
    }), Fu("div", {
      className: "ui-rvj5dj ui-1oiragn ui-1oot3zn ui-h8yej3 ui-euugli",
      children: [Fu(bh.Root, {
        className: "ui-78zum5 ui-dt5ytf ui-11twubx ui-h8yej3 ui-euugli",
        children: [Ea(bh.Label, {
          children: "Min"
        }), Ea(B$, {
          disabled: M,
          inputMode: "decimal",
          onChange: Ze => te(Ie.clientKey, {
            min: Ze.target.value
          }),
          size: "md",
          type: "number",
          value: Ie.min
        })]
      }), Fu(bh.Root, {
        className: "ui-78zum5 ui-dt5ytf ui-11twubx ui-h8yej3 ui-euugli",
        children: [Ea(bh.Label, {
          children: "Max"
        }), Ea(B$, {
          disabled: M,
          inputMode: "decimal",
          onChange: Ze => te(Ie.clientKey, {
            max: Ze.target.value
          }),
          size: "md",
          type: "number",
          value: Ie.max
        })]
      })]
    }), Fu(bh.Root, {
      className: "ui-78zum5 ui-dt5ytf ui-11twubx ui-h8yej3 ui-euugli",
      children: [Ea(bh.Label, {
        children: "Prompt"
      }), Ea(Xy, {
        layout: "textarea",
        size: "md",
        children: Ea(Xy.Textarea, {
          disabled: M,
          minRows: 3,
          onChange: Ze => te(Ie.clientKey, {
            prompt: Ze.target.value
          }),
          value: Ie.prompt
        })
      })]
    })]
  }, Ie.clientKey)), e[79] = X, e[80] = a, e[81] = M, e[82] = te, e[83] = je) : je = e[83];
  let He;
  e[84] !== Se || e[85] !== je ? (He = Fu(UP, {
    containerStyle: E0e.stack,
    description: "Each metric scores a completed automation run.",
    title: "Judged Metrics",
    children: [Se, je]
  }), e[84] = Se, e[85] = je, e[86] = He) : He = e[86];
  let Ue;
  e[87] === Symbol.for("react.memo_cache_sentinel") ? (Ue = Ea(bh.Label, {
    children: "Metric keys"
  }), e[87] = Ue) : Ue = e[87];
  let et;
  e[88] !== X || e[89] !== a || e[90] !== M || e[91] !== V ? (et = Ea(UP, {
    containerStyle: E0e.stack,
    description: "Static metrics are computed from the selected run data and do not use judge capacity.",
    title: "Static Metrics",
    children: Fu(bh.Root, {
      className: "ui-78zum5 ui-dt5ytf ui-11twubx ui-h8yej3 ui-euugli",
      children: [Ue, M ? Ea(xo, {
        color: "secondary",
        size: "md",
        children: a.staticMetrics.map(sni).join(", ")
      }) : Fu(mn.Root, {
        items: S0e,
        itemToStringLabel: oni,
        mode: "multiple",
        onValueChange: Ie => X({
          ...a,
          staticMetrics: Ie.map(ani)
        }),
        value: V,
        children: [Ea(qee, {
          label: Bee(S0e, a.staticMetrics.map(ini), "Select static metrics", !1)
        }), Fu(mn.Content, {
          "aria-label": "Static metrics",
          minWidth: Fee,
          children: [Ea(mn.Input, {
            "aria-label": "Search static metrics",
            placeholder: "Search static metrics"
          }), Ea(mn.List, {
            children: rni
          }), Ea(mn.EmptyState, {
            children: "No matching static metrics"
          })]
        })]
      })]
    })
  }), e[88] = X, e[89] = a, e[90] = M, e[91] = V, e[92] = et) : et = e[92];
  let ut;
  e[93] !== x ? (ut = x !== void 0 && x !== "" ? Ea(xo, {
    color: "red",
    size: "sm",
    children: x
  }) : null, e[93] = x, e[94] = ut) : ut = e[94];
  let nt;
  e[95] !== C ? (nt = C !== void 0 ? Ea("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-ehausa",
    children: C
  }) : null, e[95] = C, e[96] = nt) : nt = e[96];
  let Ve;
  return e[97] !== ce || e[98] !== we || e[99] !== Ae || e[100] !== He || e[101] !== et || e[102] !== ut || e[103] !== nt ? (Ve = Fu(Hnn, {
    children: [ce, we, Ae, He, et, ut, nt]
  }), e[97] = ce, e[98] = we, e[99] = Ae, e[100] = He, e[101] = et, e[102] = ut, e[103] = nt, e[104] = Ve) : Ve = e[104], Ve;
}
i(nni, "CustomerEvalDefinitionForm");
function rni(r) {
  return Ea(mn.Item, {
    trailing: Ea(mn.ItemIndicator, {}),
    value: r,
    children: r.label
  }, r.id);
}
i(rni, "_temp14");
function ini(r) {
  return r.key;
}
i(ini, "_temp13");
function ani(r) {
  return {
    key: r.id
  };
}
i(ani, "_temp12");
function oni(r) {
  return r.label;
}
i(oni, "_temp11");
function sni(r) {
  return Oee(S0e, r.key).label;
}
i(sni, "_temp10");
function cni(r) {
  return Ea(mn.Item, {
    leading: Ea(mn.ItemIndicator, {
      variant: "checkbox"
    }),
    value: r,
    children: r.label
  }, r.id);
}
i(cni, "_temp1");
function lni(r) {
  return r.id;
}
i(lni, "_temp0");
function uni(r) {
  return r.label;
}
i(uni, "_temp9");
function dni(r) {
  return Ea(mn.Item, {
    leading: Ea(mn.ItemIndicator, {
      variant: "checkbox"
    }),
    value: r,
    children: r.label
  }, r.id);
}
i(dni, "_temp8");
function pni(r) {
  return r.id;
}
i(pni, "_temp7");
function mni(r) {
  return r.label;
}
i(mni, "_temp6");
function fni(r) {
  return Ea(mn.Item, {
    trailing: Ea(mn.ItemIndicator, {}),
    value: r,
    children: r.label
  }, r.id);
}
i(fni, "_temp5");
function hni(r) {
  return r.label;
}
i(hni, "_temp4");
function gni(r) {
  return Ea(mn.Item, {
    trailing: Ea(mn.ItemIndicator, {}),
    value: r,
    children: r.label
  }, r.id);
}
i(gni, "_temp3");
function bni(r) {
  return r.label;
}
i(bni, "_temp2");
function yni(r) {
  const e = S0e.find(a => a.id === r.key);
  return e === void 0 ? [] : [e];
}
i(yni, "_temp");
function wni(r) {
  const e = V_i(15),
    {
      title: a,
      tabs: s,
      activeTabId: l,
      onTabChange: u,
      trailing: p,
      children: m
    } = r;
  let b;
  e[0] !== a || e[1] !== p ? (b = ime(sVt, {
    title: a,
    trailing: p
  }), e[0] = a, e[1] = p, e[2] = b) : b = e[2];
  let g;
  e[3] !== s ? (g = s.map(_ni), e[3] = s, e[4] = g) : g = e[4];
  let _;
  e[5] !== g ? (_ = ime(n6.List, {
    "aria-label": "Eval detail",
    children: g
  }), e[5] = g, e[6] = _) : _ = e[6];
  let k;
  e[7] !== l || e[8] !== u || e[9] !== _ ? (k = ime(n6.Root, {
    onValueChange: u,
    size: "lg",
    value: l,
    children: _
  }), e[7] = l, e[8] = u, e[9] = _, e[10] = k) : k = e[10];
  let x;
  return e[11] !== m || e[12] !== b || e[13] !== k ? (x = ime(Wnn, {
    children: Z_i("div", {
      className: "ui-78zum5 ui-dt5ytf ui-1m87ff3 ui-h8yej3 ui-euugli",
      children: [b, k, m]
    })
  }), e[11] = m, e[12] = b, e[13] = k, e[14] = x) : x = e[14], x;
}
i(wni, "CustomerEvalDetailShell");
function _ni(r) {
  return ime(n6.Item, {
    value: r.id,
    children: r.label
  }, r.id);
}
i(_ni, "_temp"), zo(), $$t(), DIe(), g1();
var A0e = {
    base: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-1qjc9v5",
      kB7OPa: "ui-9f619",
      kVAEAm: "ui-1n2onr6",
      kzQI83: "ui-1iyjqo2",
      k7Eaqz: "ui-euugli",
      ks0D6T: "ui-193iq5w",
      $$css: !0
    },
    default: {
      kWkggS: "ui-flfp0o",
      $$css: !0
    },
    padded: {
      kLKAdn: "ui-493x5y",
      kpe85a: "ui-14ndyrl",
      kGO01o: "ui-b6dno7",
      kE3dHu: "ui-1e7ydrk",
      $$css: !0
    },
    rounded: {
      kaIpWk: "ui-1i4c3av",
      $$css: !0
    },
    outline: {
      kGVxlE: "ui-1u01kyz ui-1824fay",
      kLKAdn: "ui-1gv78wz",
      kpe85a: "ui-1jg1sa",
      kGO01o: "ui-1cea8gx",
      kE3dHu: "ui-1rplcre",
      $$css: !0
    }
  },
  sDi = {
    sm: {
      kZKoxP: "ui-1e94bgo",
      $$css: !0
    },
    md: {
      kZKoxP: "ui-170hpbr",
      $$css: !0
    },
    lg: {
      kZKoxP: "ui-t8t6p",
      $$css: !0
    },
    xl: {
      kZKoxP: "ui-12tj2o0",
      $$css: !0
    }
  },
  cDi = {
    sm: {
      kZKoxP: "ui-jmh96e",
      $$css: !0
    },
    md: {
      kZKoxP: "ui-17n66dt",
      $$css: !0
    },
    lg: {
      kZKoxP: "ui-y8quj6",
      $$css: !0
    },
    xl: {
      kZKoxP: "ui-1wl7iu6",
      $$css: !0
    }
  },
  lDi = {
    sm: {
      kaIpWk: "ui-1yjdzib",
      $$css: !0
    },
    md: {
      kaIpWk: "ui-17dxljr",
      $$css: !0
    },
    lg: {
      kaIpWk: "ui-172nrg4",
      $$css: !0
    },
    xl: {
      kaIpWk: "ui-1y34t1",
      $$css: !0
    }
  },
  uDi = {
    sm: {
      kaIpWk: "ui-13mijux",
      $$css: !0
    },
    md: {
      kaIpWk: "ui-1k9pyrz",
      $$css: !0
    },
    lg: {
      kaIpWk: "ui-1fkry76",
      $$css: !0
    },
    xl: {
      kaIpWk: "ui-126z3em",
      $$css: !0
    }
  },
  vni = {
    base: {
      kVAEAm: "ui-10l6tqk",
      kY2c9j: "ui-1ja2u2z",
      kfzvcC: "ui-47corl",
      kB7OPa: "ui-9f619",
      kbCHJM: "ui-vbikie",
      k87sOh: "ui-10uur0e",
      kzqmXN: "ui-offw1",
      kZKoxP: "ui-1gezbiy",
      kWkggS: "ui-i07v4r",
      k1ekBW: "ui-98hnz2",
      kIyJzY: "ui-1bqoo3p ui-sagj69",
      kAMwcw: "ui-1tkypeg",
      $$css: !0
    },
    rounded: {
      kaIpWk: "ui-1i4c3av",
      $$css: !0
    }
  },
  Pze = {
    base: {
      kysU6D: "ui-jyslct",
      kzQI83: "ui-1c4vz4f",
      kmuXW: "ui-2lah0s",
      kCS8Yb: "ui-dl72j9",
      kVAEAm: "ui-1n2onr6",
      kY2c9j: "ui-1vjfegm",
      kWkggS: "ui-jbqb8w",
      kMwMTN: "ui-19aaqeu ui-1qp4pc4 ui-1gfq6vl",
      k1ekBW: "ui-1gbuem2",
      kIyJzY: "ui-g3p6pi ui-sagj69",
      kAMwcw: "ui-6ekqhr",
      $$css: !0
    },
    fullWidth: {
      kzQI83: "ui-1iyjqo2",
      kCS8Yb: "ui-1r8uery",
      $$css: !0
    },
    compact: {
      kMwMTN: "ui-4b2ntj ui-1qp4pc4 ui-1gfq6vl",
      $$css: !0
    },
    rounded: {
      kaIpWk: "ui-1i4c3av",
      $$css: !0
    }
  };
function Vnn(r, e) {
  return r === "outline" ? uDi[e] : lDi[e];
}
i(Vnn, "segmentRadius");
function kni(r, e) {
  return r === "outline" ? cDi[e] : kC[e];
}
i(kni, "triggerHeight");
var xni = Y_i(null);
function Cni() {
  const r = J_i(xni);
  if (r === null) throw new Error("SegmentedControl.Item must be used within SegmentedControl");
  return r;
}
i(Cni, "useSegmentedControlContext");
function Sni(r) {
  const e = RYn(50);
  let a, s, l, u, p, m, b, g, _, k, x, C;
  e[0] !== r ? ({
    value: C,
    defaultValue: u,
    onValueChange: p,
    variant: b,
    size: g,
    rounded: _,
    disabled: k,
    fullWidth: x,
    children: l,
    "aria-label": a,
    "aria-labelledby": s,
    ...m
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g, e[9] = _, e[10] = k, e[11] = x, e[12] = C) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8], _ = e[9], k = e[10], x = e[11], C = e[12]);
  const E = b === void 0 ? "default" : b,
    A = g === void 0 ? "md" : g,
    $ = _ === void 0 ? !1 : _,
    I = k === void 0 ? !1 : k,
    R = x === void 0 ? !1 : x;
  let M;
  e[13] !== I || e[14] !== R || e[15] !== $ || e[16] !== A || e[17] !== E ? (M = {
    variant: E,
    size: A,
    rounded: $,
    disabled: I,
    fullWidth: R
  }, e[13] = I, e[14] = R, e[15] = $, e[16] = A, e[17] = E, e[18] = M) : M = e[18];
  const P = M,
    j = $ || void 0;
  let L;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (L = {
    0: {
      className: "ui-3nfvp2 ui-1qjc9v5 ui-9f619 ui-2lah0s ui-eq5yr9 ui-193iq5w"
    },
    1: {
      className: "ui-3nfvp2 ui-1qjc9v5 ui-9f619 ui-2lah0s ui-193iq5w ui-h8yej3"
    }
  }, e[19] = L) : L = e[19];
  const z = L[!!R << 0],
    B = I || void 0;
  let F;
  e[20] !== $ || e[21] !== A || e[22] !== E ? (F = _n(A0e.base, A0e.padded, sDi[A], E === "default" && A0e.default, E === "outline" && A0e.outline, $ ? A0e.rounded : BS[A]), e[20] = $, e[21] = A, e[22] = E, e[23] = F) : F = e[23];
  let q;
  e[24] !== $ || e[25] !== A || e[26] !== E ? (q = _n(vni.base, $ ? vni.rounded : Vnn(E, A)), e[24] = $, e[25] = A, e[26] = E, e[27] = q) : q = e[27];
  let H;
  e[28] !== q ? (H = _$e(h8.Indicator, {
    "data-component": "segmented-control-indicator",
    ...q
  }), e[28] = q, e[29] = H) : H = e[29];
  let Z;
  e[30] !== a || e[31] !== s || e[32] !== l || e[33] !== B || e[34] !== F || e[35] !== H ? (Z = Q_i(h8.List, {
    activateOnFocus: !0,
    "aria-label": a,
    "aria-labelledby": s,
    "data-component": "segmented-control-list",
    "data-disabled": B,
    ...F,
    children: [l, H]
  }), e[30] = a, e[31] = s, e[32] = l, e[33] = B, e[34] = F, e[35] = H, e[36] = Z) : Z = e[36];
  let V;
  e[37] !== u || e[38] !== p || e[39] !== m || e[40] !== A || e[41] !== Z || e[42] !== j || e[43] !== z || e[44] !== C || e[45] !== E ? (V = _$e(h8.Root, {
    ...m,
    value: C,
    defaultValue: u,
    onValueChange: p,
    "data-component": "segmented-control",
    "data-size": A,
    "data-variant": E,
    "data-rounded": j,
    ...z,
    children: Z
  }), e[37] = u, e[38] = p, e[39] = m, e[40] = A, e[41] = Z, e[42] = j, e[43] = z, e[44] = C, e[45] = E, e[46] = V) : V = e[46];
  let K;
  return e[47] !== P || e[48] !== V ? (K = _$e(xni.Provider, {
    value: P,
    children: V
  }), e[47] = P, e[48] = V, e[49] = K) : K = e[49], K;
}
i(Sni, "SegmentedControlRoot");
function Eni(r) {
  const e = RYn(19);
  let a, s, l, u;
  e[0] !== r ? ({
    value: u,
    disabled: l,
    children: a,
    ...s
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u) : (a = e[1], s = e[2], l = e[3], u = e[4]);
  const p = l === void 0 ? !1 : l,
    m = Cni(),
    b = m.disabled || p,
    g = m.size,
    _ = m.variant,
    k = m.rounded || void 0;
  let x;
  e[5] !== m.fullWidth || e[6] !== m.rounded || e[7] !== m.size || e[8] !== m.variant ? (x = _n(AVt.root, GC.content, LY.root, m.rounded ? Pze.rounded : Vnn(m.variant, m.size), kni(m.variant, m.size), GC.size[m.size], m.size === "sm" ? Fy.root : GC.typography[m.size], Pze.base, m.variant === "compact" && Pze.compact, m.fullWidth && Pze.fullWidth), e[5] = m.fullWidth, e[6] = m.rounded, e[7] = m.size, e[8] = m.variant, e[9] = x) : x = e[9];
  let C;
  return e[10] !== a || e[11] !== m.size || e[12] !== m.variant || e[13] !== s || e[14] !== b || e[15] !== k || e[16] !== x || e[17] !== u ? (C = _$e(h8.Tab, {
    ...s,
    value: u,
    disabled: b,
    "data-component": "segmented-control-item",
    "data-size": g,
    "data-variant": _,
    "data-rounded": k,
    ...x,
    children: a
  }), e[10] = a, e[11] = m.size, e[12] = m.variant, e[13] = s, e[14] = b, e[15] = k, e[16] = x, e[17] = u, e[18] = C) : C = e[18], C;
}
i(Eni, "SegmentedControlItem");
var Znn = Object.assign(Sni, {
  Item: Eni
});
function T0e(r) {
  return r.toFixed(2);
}
i(T0e, "formatCustomerEvalMetricValue");
var jze = 480,
  Uee = 180,
  $3 = {
    top: 16,
    right: 12,
    bottom: 32,
    left: 36
  };
function $0e(r) {
  const e = r.completedAt ?? r.startedAt;
  if (e === void 0) return;
  const a = Date.parse(e);
  return Number.isFinite(a) ? a : void 0;
}
i($0e, "timestampMsForRun");
function Ani(r) {
  const e = $0e(r);
  return e === void 0 ? r.runId : new Date(e).toISOString().slice(0, 16).replace("T", " ");
}
i(Ani, "labelForRun");
function Tni(r) {
  const e = [...r].sort((l, u) => {
      const p = $0e(l),
        m = $0e(u);
      return p === void 0 && m === void 0 ? l.runId.localeCompare(u.runId) : p === void 0 ? 1 : m === void 0 ? -1 : p - m;
    }),
    a = new Map(),
    s = e.filter(l => l.metrics.length > 0).length;
  for (const l of e) for (const u of l.metrics) {
    const p = u.name.trim() === "" ? "Unnamed metric" : u.name;
    if (!Number.isFinite(u.avg)) continue;
    const m = a.get(p) ?? [];
    m.push({
      runId: l.runId,
      label: Ani(l),
      timestampMs: $0e(l),
      avg: u.avg,
      failureCount: u.failureCount,
      reason: u.reason
    }), a.set(p, m);
  }
  return [...a.entries()].map(([l, u]) => ({
    name: l,
    points: u,
    missingRunCount: s - u.length
  })).sort((l, u) => l.name.localeCompare(u.name));
}
i(Tni, "buildCustomerEvalMetricHistory");
function $ni(r) {
  const e = Math.min(...r),
    a = Math.max(...r),
    s = e === a ? Math.max(Math.abs(e) * .1, 1) : 0,
    l = e - s,
    u = a + s,
    p = u - l,
    m = jze - $3.left - $3.right,
    b = Uee - $3.top - $3.bottom,
    g = i(k => r.length === 1 ? $3.left + m / 2 : $3.left + k / (r.length - 1) * m, "xForIndex"),
    _ = i(k => $3.top + (u - k) / p * b, "yForValue");
  return r.map((k, x) => `${g(x)},${_(k)}`).join(" ");
}
i($ni, "buildLinePoints");
function Ini(r) {
  const e = r.reason?.trim() ?? "";
  return e !== "" ? e : `${r.label}: avg ${T0e(r.avg)} \xB7 ${r.failureCount} failed`;
}
i(Ini, "tooltipForPoint");
function Nni(r) {
  const e = MYn(28),
    {
      points: a
    } = r;
  let s;
  e[0] !== a ? (s = a.map(Mni), e[0] = a, e[1] = s) : s = e[1];
  const l = s;
  let u, p, m, b, g, _, k, x;
  if (e[2] !== l || e[3] !== a) {
    const I = a.map(Rni),
      R = $ni(I),
      M = R.split(" ").map((P, j) => {
        const [L, z] = P.split(","),
          B = a[j];
        return {
          cx: Number(L),
          cy: Number(z),
          key: `${B?.runId ?? "point"}-${P}`,
          tooltip: B !== void 0 ? Ini(B) : T0e(I[j]),
          value: I[j]
        };
      });
    u = l[l.length - 1] ?? "", p = "Metric chart", m = "img", b = `0 0 ${jze} ${Uee}`, g = "ui-1lliihq ui-h8yej3 ui-1b51vyi ui-1rea2x4", e[12] === Symbol.for("react.memo_cache_sentinel") ? (_ = Vk("line", {
      stroke: "var(--cursor-stroke-tertiary)",
      strokeWidth: "1",
      x1: $3.left,
      x2: jze - $3.right,
      y1: Uee - $3.bottom,
      y2: Uee - $3.bottom
    }), e[12] = _) : _ = e[12], k = I.length > 1 ? Vk("polyline", {
      fill: "none",
      points: R,
      stroke: "var(--cursor-accent)",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      strokeWidth: "2"
    }) : null, x = M.map(P => v$e("g", {
      children: [Vk("title", {
        children: P.tooltip
      }), Vk("circle", {
        cx: P.cx,
        cy: P.cy,
        fill: "var(--cursor-accent)",
        r: "3"
      }), I.length <= 8 ? Vk("text", {
        textAnchor: "middle",
        x: P.cx,
        y: Math.max(P.cy - 8, 10),
        className: "ui-1rb1y1k ui-1k6wstc",
        children: T0e(P.value)
      }) : null]
    }, P.key)), e[2] = l, e[3] = a, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g, e[9] = _, e[10] = k, e[11] = x;
  } else u = e[4], p = e[5], m = e[6], b = e[7], g = e[8], _ = e[9], k = e[10], x = e[11];
  const C = l[0] ?? "";
  let E;
  e[13] !== C ? (E = Vk("text", {
    textAnchor: "start",
    x: $3.left,
    y: Uee - 8,
    className: "ui-q0xrp8 ui-1k6wstc",
    children: C
  }), e[13] = C, e[14] = E) : E = e[14];
  let A;
  e[15] !== l[0] || e[16] !== u ? (A = u !== l[0] ? Vk("text", {
    textAnchor: "end",
    x: jze - $3.right,
    y: Uee - 8,
    className: "ui-q0xrp8 ui-1k6wstc",
    children: u
  }) : null, e[15] = l[0], e[16] = u, e[17] = A) : A = e[17];
  let $;
  return e[18] !== E || e[19] !== A || e[20] !== p || e[21] !== m || e[22] !== b || e[23] !== g || e[24] !== _ || e[25] !== k || e[26] !== x ? ($ = v$e("svg", {
    "aria-label": p,
    role: m,
    viewBox: b,
    className: g,
    children: [_, k, x, E, A]
  }), e[18] = E, e[19] = A, e[20] = p, e[21] = m, e[22] = b, e[23] = g, e[24] = _, e[25] = k, e[26] = x, e[27] = $) : $ = e[27], $;
}
i(Nni, "MetricLineChart");
function Rni(r) {
  return r.avg;
}
i(Rni, "_temp2");
function Mni(r) {
  return r.label;
}
i(Mni, "_temp");
function Pni(r) {
  const e = MYn(8),
    {
      aggregates: a
    } = r;
  let s, l, u;
  if (e[0] !== a) {
    u = Symbol.for("react.early_return_sentinel");
    e: {
      const m = Tni(a);
      if (m.length === 0) {
        let b;
        e[4] === Symbol.for("react.memo_cache_sentinel") ? (b = Vk(xo, {
          color: "tertiary",
          size: "md",
          children: "No metric history to chart yet."
        }), e[4] = b) : b = e[4], u = b;
        break e;
      }
      s = "ui-78zum5 ui-dt5ytf ui-1jlwbde ui-h8yej3 ui-euugli", l = m.map(jni);
    }
    e[0] = a, e[1] = s, e[2] = l, e[3] = u;
  } else s = e[1], l = e[2], u = e[3];
  if (u !== Symbol.for("react.early_return_sentinel")) return u;
  let p;
  return e[5] !== s || e[6] !== l ? (p = Vk("div", {
    className: s,
    children: l
  }), e[5] = s, e[6] = l, e[7] = p) : p = e[7], p;
}
i(Pni, "CustomerEvalRunHistoryChart");
function jni(r) {
  return v$e("div", {
    className: "ui-78zum5 ui-dt5ytf ui-ehausa ui-15wvsb0 ui-mkeg23 ui-1y0btm7 ui-qz0629 ui-1043rbw ui-euugli",
    children: [v$e("div", {
      className: "ui-78zum5 ui-1pha0wt ui-1qughib ui-1oot3zn",
      children: [Vk(xo, {
        color: "primary",
        size: "md",
        children: r.name
      }), Vk(xo, {
        color: "tertiary",
        size: "sm",
        children: `${r.points.length} point${r.points.length === 1 ? "" : "s"}`
      })]
    }), Vk(Nni, {
      points: r.points
    }), r.missingRunCount > 0 ? Vk(xo, {
      color: "tertiary",
      size: "sm",
      children: `Missing in ${r.missingRunCount} run${r.missingRunCount === 1 ? "" : "s"}; omitted from this line.`
    }) : null]
  }, r.name);
}
i(jni, "_temp3");
function Knn(r) {
  const e = r.completedAt ?? r.startedAt;
  if (e === void 0) return;
  const a = Date.parse(e);
  if (!Number.isFinite(a)) return;
  const s = new Date(a).toISOString().slice(0, 16).replace("T", " ");
  return `${r.completedAt === void 0 ? "Started" : "Completed"} ${s} UTC`;
}
i(Knn, "runDateLabel");
function Lni(r) {
  const e = K_i(27),
    {
      aggregates: a,
      isLoading: s,
      errorMessage: l,
      onRefresh: u,
      hasMoreRuns: p,
      isLoadingMore: m,
      onLoadMore: b
    } = r,
    g = s === void 0 ? !1 : s,
    _ = p === void 0 ? !1 : p,
    k = m === void 0 ? !1 : m,
    [x, C] = X_i("charts");
  let E;
  e[0] !== u ? (E = u !== void 0 ? b0($a, {
    onClick: u,
    size: "md",
    variant: "outline",
    children: "Refresh"
  }) : null, e[0] = u, e[1] = E) : E = e[1];
  let A;
  e[2] !== E ? (A = b0("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-ehausa",
    children: E
  }), e[2] = E, e[3] = A) : A = e[3];
  let $;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? ($ = i(F => {
    (F === "list" || F === "charts") && C(F);
  }, "t6"), e[4] = $) : $ = e[4];
  let I, R;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (I = b0(Znn.Item, {
    value: "list",
    children: "List"
  }), R = b0(Znn.Item, {
    value: "charts",
    children: "Charts"
  }), e[5] = I, e[6] = R) : (I = e[5], R = e[6]);
  let M;
  e[7] !== x ? (M = XM(Znn, {
    "aria-label": "Run history display",
    onValueChange: $,
    size: "sm",
    value: x,
    variant: "compact",
    children: [I, R]
  }), e[7] = x, e[8] = M) : M = e[8];
  let P;
  e[9] !== A || e[10] !== M ? (P = XM("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-1qughib ui-ehausa",
    children: [A, M]
  }), e[9] = A, e[10] = M, e[11] = P) : P = e[11];
  let j;
  e[12] !== l ? (j = l !== void 0 && l !== "" ? b0(xo, {
    color: "red",
    size: "sm",
    children: l
  }) : null, e[12] = l, e[13] = j) : j = e[13];
  let L;
  e[14] !== a || e[15] !== x || e[16] !== g ? (L = g ? b0(xo, {
    color: "tertiary",
    size: "md",
    children: "Loading runs"
  }) : a.length === 0 ? b0(xo, {
    color: "tertiary",
    size: "md",
    children: "No runs yet"
  }) : x === "charts" ? b0(Pni, {
    aggregates: a
  }) : a.map(Dni), e[14] = a, e[15] = x, e[16] = g, e[17] = L) : L = e[17];
  let z;
  e[18] !== _ || e[19] !== k || e[20] !== b ? (z = _ && b !== void 0 ? b0("div", {
    className: "ui-qcrz7y",
    children: b0($a, {
      disabled: k,
      onClick: b,
      size: "md",
      variant: "outline",
      children: k ? "Loading\u2026" : "Load More"
    })
  }) : null, e[18] = _, e[19] = k, e[20] = b, e[21] = z) : z = e[21];
  let B;
  return e[22] !== P || e[23] !== j || e[24] !== L || e[25] !== z ? (B = XM("div", {
    className: "ui-78zum5 ui-dt5ytf ui-1jlwbde ui-h8yej3 ui-euugli",
    children: [P, j, L, z]
  }), e[22] = P, e[23] = j, e[24] = L, e[25] = z, e[26] = B) : B = e[26], B;
}
i(Lni, "CustomerEvalRunHistory");
function Dni(r, e) {
  return XM("div", {
    ...{
      0: {
        className: "ui-78zum5 ui-dt5ytf ui-ehausa ui-h8yej3 ui-euugli ui-t9g0qb ui-178xt8z ui-13fuv20 ui-1aeic0j"
      },
      1: {
        className: "ui-78zum5 ui-dt5ytf ui-ehausa ui-h8yej3 ui-euugli ui-13fuv20 ui-1aeic0j ui-exx8yu ui-972fbf"
      }
    }[(e === 0) << 0],
    children: [XM("div", {
      className: "ui-78zum5 ui-1pha0wt ui-1qughib ui-1oot3zn",
      children: [XM("div", {
        children: [b0(xo, {
          color: "primary",
          size: "md",
          children: r.runId
        }), Knn(r) !== void 0 ? b0(xo, {
          color: "tertiary",
          size: "sm",
          children: Knn(r)
        }) : null]
      }), b0(xo, {
        color: "tertiary",
        size: "sm",
        children: r.status
      })]
    }), r.metrics.map(Fni)]
  }, r.runId);
}
i(Dni, "_temp2");
function Fni(r) {
  return XM("div", {
    children: [XM("div", {
      className: "ui-78zum5 ui-1pha0wt ui-1qughib ui-1oot3zn",
      children: [b0(xo, {
        color: "secondary",
        size: "md",
        children: r.name
      }), b0(xo, {
        color: "tertiary",
        size: "sm",
        children: `avg ${T0e(r.avg)} \xB7 ${r.failureCount} failed`
      })]
    }), r.reason !== void 0 && r.reason !== "" ? b0("div", {
      className: "ui-f6zju3",
      children: b0(xo, {
        color: "tertiary",
        size: "sm",
        children: r.reason
      })
    }) : null]
  }, r.name);
}
i(Fni, "_temp"), Li(), td();