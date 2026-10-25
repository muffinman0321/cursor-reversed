var nui = ["git", "slack", "microsoftTeams", "linear", "cron", "pagerduty", "sentry", "webhook"],
  EBi = ["prComment", "slack", "readSlack", "microsoftTeams", "readMicrosoftTeams", "gitPr", "requestReviewers", "mcp"],
  rui = [{
    value: "success",
    label: "Success"
  }, {
    value: "error",
    label: "Failed"
  }, {
    value: "pending",
    label: "Pending"
  }, {
    value: "skipped",
    label: "Skipped"
  }],
  ABi = ["running", "failed", "succeeded", "skipped"];
function iui(r) {
  const e = G$e(4),
    {
      status: a
    } = r;
  switch (a) {
    case "running":
      {
        let s;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = $l(Mn, {
          name: "clock",
          size: "sm",
          color: "yellow"
        }), e[0] = s) : s = e[0], s;
      }
    case "failed":
      {
        let s;
        return e[1] === Symbol.for("react.memo_cache_sentinel") ? (s = $l(Mn, {
          name: "exclamation-circle",
          size: "sm",
          color: "red"
        }), e[1] = s) : s = e[1], s;
      }
    case "succeeded":
      {
        let s;
        return e[2] === Symbol.for("react.memo_cache_sentinel") ? (s = $l(Mn, {
          name: "check-circle",
          size: "sm",
          color: "green"
        }), e[2] = s) : s = e[2], s;
      }
    case "skipped":
      {
        let s;
        return e[3] === Symbol.for("react.memo_cache_sentinel") ? (s = $l(Mn, {
          name: "chevrons-right-dotted-left",
          size: "sm",
          color: "tertiary"
        }), e[3] = s) : s = e[3], s;
      }
    default:
      return null;
  }
}
i(iui, "RunStatusIcon");
var rte = "__all__",
  oon = "__clear__";
function WBe(r) {
  return r === oon ? "Clear trigger filters" : GBe(r);
}
i(WBe, "triggerRowLabel");
function son(r, e, a) {
  return r.some(s => s.actionType === e && s.status === a);
}
i(son, "hasActionFilter");
function aui(r, e, a) {
  return son(r, e, a) ? r.filter(s => !(s.actionType === e && s.status === a)) : [...r, {
    actionType: e,
    status: a
  }];
}
i(aui, "toggleActionFilter");
function con(r, e) {
  return r.includes(e) ? r.filter(a => a !== e) : [...r, e];
}
i(con, "toggleInArray");
function oui(r) {
  const e = G$e(36),
    {
      agents: a,
      currentLabel: s,
      onAgentChange: l,
      selectedAgentId: u
    } = r,
    [p, m] = EJn("");
  let b;
  e[0] !== a ? (b = new Map(a.map(lui)), e[0] = a, e[1] = b) : b = e[1];
  const g = b;
  let _;
  if (e[2] !== a || e[3] !== p) {
    const H = p.toLowerCase();
    _ = a.filter(Z => H === "" || (Z.name || "Untitled").toLowerCase().includes(H)).map(cui), e[2] = a, e[3] = p, e[4] = _;
  } else _ = e[4];
  const k = _;
  let x;
  e[5] !== g ? (x = i(H => H === rte ? "All Automations" : g.get(H) ?? H, "t3"), e[5] = g, e[6] = x) : x = e[6];
  const C = x;
  let E;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (E = i(H => {
    H || m("");
  }, "t4"), e[7] = E) : E = e[7];
  let A;
  e[8] !== s ? (A = $l(ln.SubMenuTrigger, {
    trailing: s,
    children: "Automation"
  }), e[8] = s, e[9] = A) : A = e[9];
  let $;
  e[10] !== k || e[11] !== p ? ($ = p === "" ? [rte, ...k] : [...k, rte], e[10] = k, e[11] = p, e[12] = $) : $ = e[12];
  let I;
  e[13] !== a ? (I = [rte, ...a.map(sui)], e[13] = a, e[14] = I) : I = e[14];
  let R;
  e[15] !== l ? (R = i(H => l(H === null || H === rte ? null : H), "t8"), e[15] = l, e[16] = R) : R = e[16];
  const M = u ?? rte;
  let P;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (P = $l(mn.Input, {
    "aria-label": "Search automation",
    placeholder: "Search automation\u2026"
  }), e[17] = P) : P = e[17];
  const j = k.length === 0 ? "No automations found" : null;
  let L;
  e[18] !== j ? (L = $l(mn.Status, {
    children: j
  }), e[18] = j, e[19] = L) : L = e[19];
  let z;
  e[20] !== C ? (z = $l(mn.List, {
    children: H => $l(mn.Item, {
      value: H,
      children: C(H)
    }, H)
  }), e[20] = C, e[21] = z) : z = e[21];
  let B;
  e[22] !== L || e[23] !== z ? (B = F4(mn.SubMenuSearchContent, {
    "aria-label": "Automation",
    children: [P, L, z]
  }), e[22] = L, e[23] = z, e[24] = B) : B = e[24];
  let F;
  e[25] !== p || e[26] !== C || e[27] !== B || e[28] !== $ || e[29] !== I || e[30] !== R || e[31] !== M ? (F = $l(mn.Root, {
    filteredItems: $,
    inputValue: p,
    itemToStringLabel: C,
    items: I,
    mode: "selection",
    onInputValueChange: m,
    onValueChange: R,
    value: M,
    children: B
  }), e[25] = p, e[26] = C, e[27] = B, e[28] = $, e[29] = I, e[30] = R, e[31] = M, e[32] = F) : F = e[32];
  let q;
  return e[33] !== F || e[34] !== A ? (q = F4(mn.MenuSubMenu, {
    onOpenChange: E,
    children: [A, F]
  }), e[33] = F, e[34] = A, e[35] = q) : q = e[35], q;
}
i(oui, "AutomationSubMenu");
function sui(r) {
  return r.id;
}
i(sui, "_temp3");
function cui(r) {
  return r.id;
}
i(cui, "_temp2");
function lui(r) {
  return [r.id, r.name || "Untitled Agent"];
}
i(lui, "_temp");
function uui(r) {
  const e = G$e(18),
    {
      currentLabel: a,
      onTriggerTypesChange: s,
      triggerTypes: l
    } = r;
  let u;
  e[0] !== l.length ? (u = l.length > 0 ? [...nui, oon] : nui, e[0] = l.length, e[1] = u) : u = e[1];
  const p = u;
  let m;
  e[2] !== a ? (m = $l(ln.SubMenuTrigger, {
    trailing: a,
    children: "Trigger"
  }), e[2] = a, e[3] = m) : m = e[3];
  let b;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (b = $l(mn.Input, {
    "aria-label": "Search trigger",
    placeholder: "Search trigger\u2026"
  }), e[4] = b) : b = e[4];
  let g;
  e[5] !== s || e[6] !== l ? (g = $l(mn.List, {
    children: E => E === oon ? $l(mn.Item, {
      onSelect: A => {
        A.preventDefault(), s([]);
      },
      priority: "tertiary",
      value: E,
      children: WBe(E)
    }, E) : $l(mn.Item, {
      leading: $l(N8, {
        triggerType: E
      }),
      onSelect: A => {
        A.preventDefault(), s(con(l, E));
      },
      trailing: $l(mn.ItemIndicator, {}),
      value: E,
      children: WBe(E)
    }, E)
  }), e[5] = s, e[6] = l, e[7] = g) : g = e[7];
  let _;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (_ = $l(mn.EmptyState, {
    children: "No triggers found"
  }), e[8] = _) : _ = e[8];
  let k;
  e[9] !== g ? (k = F4(mn.SubMenuSearchContent, {
    "aria-label": "Trigger",
    children: [b, g, _]
  }), e[9] = g, e[10] = k) : k = e[10];
  let x;
  e[11] !== p || e[12] !== k || e[13] !== l ? (x = $l(mn.Root, {
    itemToStringLabel: WBe,
    items: p,
    mode: "multiple",
    value: l,
    children: k
  }), e[11] = p, e[12] = k, e[13] = l, e[14] = x) : x = e[14];
  let C;
  return e[15] !== m || e[16] !== x ? (C = F4(mn.MenuSubMenu, {
    children: [m, x]
  }), e[15] = m, e[16] = x, e[17] = C) : C = e[17], C;
}
i(uui, "TriggerSubMenu");
function dui(r) {
  const e = G$e(73),
    {
      agents: a,
      selectedAgentId: s,
      onAgentChange: l,
      triggerTypes: u,
      onTriggerTypesChange: p,
      actionFilters: m,
      onActionFiltersChange: b,
      runStatuses: g,
      onRunStatusesChange: _,
      onClearAll: k
    } = r,
    [x, C] = EJn(!1),
    E = a !== void 0 && l !== void 0;
  let A = 0;
  E && s !== null && s !== void 0 && A++, u.length > 0 && A++, m.length > 0 && A++, g.length > 0 && A++;
  const $ = A;
  let I;
  e: {
    if (!E || s === null || s === void 0) {
      I = void 0;
      break e;
    }
    let we;
    e[0] !== a || e[1] !== s ? (we = a.find(Ce => Ce.id === s)?.name, e[0] = a, e[1] = s, e[2] = we) : we = e[2], I = we;
  }
  const R = I;
  let M;
  e: {
    if (u.length === 0) {
      M = void 0;
      break e;
    }
    if (u.length === 1) {
      let we;
      e[3] !== u[0] ? (we = GBe(u[0]), e[3] = u[0], e[4] = we) : we = e[4], M = we;
      break e;
    }
    M = `${u.length} types`;
  }
  const P = M;
  let j;
  e: {
    if (m.length === 0) {
      j = void 0;
      break e;
    }
    if (m.length === 1) {
      const we = m[0];
      let Ce;
      e[5] !== we.status ? (Ce = rui.find(je => je.value === we.status)?.label ?? we.status, e[5] = we.status, e[6] = Ce) : Ce = e[6];
      const Ae = Ce;
      let Se;
      e[7] !== we.actionType ? (Se = aye(we.actionType), e[7] = we.actionType, e[8] = Se) : Se = e[8], j = `${Se}: ${Ae}`;
      break e;
    }
    j = `${m.length} filters`;
  }
  const L = j;
  let z;
  e: {
    if (g.length === 0) {
      z = void 0;
      break e;
    }
    if (g.length === 1) {
      let we;
      e[9] !== g[0] ? (we = UBe(g[0]), e[9] = g[0], e[10] = we) : we = e[10], z = we;
      break e;
    }
    z = `${g.length} statuses`;
  }
  const B = z;
  let F;
  e[11] !== b || e[12] !== l || e[13] !== k || e[14] !== _ || e[15] !== p ? (F = i(() => {
    k !== void 0 ? k() : (l !== void 0 && l(null), p([]), b([]), _([])), C(!1);
  }, "t5"), e[11] = b, e[12] = l, e[13] = k, e[14] = _, e[15] = p, e[16] = F) : F = e[16];
  const q = F,
    H = $ === 0 ? void 0 : $,
    Z = $ > 0 ? "true" : void 0;
  let V;
  e[17] !== H || e[18] !== Z ? (V = $l(ln.Trigger, {
    children: $l($b, {
      "aria-label": "Filter runs",
      badge: H,
      badgeColor: "blue",
      "data-has-filters": Z,
      icon: "funnel-simple",
      size: "md",
      variant: "ghost"
    })
  }), e[17] = H, e[18] = Z, e[19] = V) : V = e[19];
  let K;
  e[20] !== a || e[21] !== R || e[22] !== l || e[23] !== s || e[24] !== E ? (K = E ? $l(oui, {
    agents: a,
    currentLabel: R,
    onAgentChange: l,
    selectedAgentId: s
  }) : null, e[20] = a, e[21] = R, e[22] = l, e[23] = s, e[24] = E, e[25] = K) : K = e[25];
  let X;
  e[26] !== B ? (X = $l(ln.SubMenuTrigger, {
    trailing: B,
    children: "Status"
  }), e[26] = B, e[27] = X) : X = e[27];
  let J;
  e[28] !== _ || e[29] !== g ? (J = ABi.map(we => $l(ln.CheckboxItem, {
    checked: g.includes(we),
    indicator: "check",
    leading: $l(iui, {
      status: we
    }),
    onChange: () => _(con(g, we)),
    children: UBe(we)
  }, we)), e[28] = _, e[29] = g, e[30] = J) : J = e[30];
  let te;
  e[31] !== _ || e[32] !== g.length ? (te = g.length > 0 && $l(ln.Item, {
    closeOnSelect: !1,
    onSelect: () => _([]),
    priority: "tertiary",
    children: "Clear status filters"
  }), e[31] = _, e[32] = g.length, e[33] = te) : te = e[33];
  let ne;
  e[34] !== J || e[35] !== te ? (ne = F4(ln.SubMenuContent, {
    "aria-label": "Status",
    children: [J, te]
  }), e[34] = J, e[35] = te, e[36] = ne) : ne = e[36];
  let ie;
  e[37] !== X || e[38] !== ne ? (ie = F4(ln.SubMenu, {
    children: [X, ne]
  }), e[37] = X, e[38] = ne, e[39] = ie) : ie = e[39];
  let W;
  e[40] !== p || e[41] !== P || e[42] !== u ? (W = $l(uui, {
    currentLabel: P,
    onTriggerTypesChange: p,
    triggerTypes: u
  }), e[40] = p, e[41] = P, e[42] = u, e[43] = W) : W = e[43];
  let oe;
  e[44] !== L ? (oe = $l(ln.SubMenuTrigger, {
    trailing: L,
    children: "Tools"
  }), e[44] = L, e[45] = oe) : oe = e[45];
  let le;
  e[46] !== m || e[47] !== b ? (le = EBi.map(we => {
    const Ce = m.filter(Ae => Ae.actionType === we).length;
    return F4(ln.SubMenu, {
      children: [$l(ln.SubMenuTrigger, {
        leading: $l(Can, {
          actionType: we
        }),
        trailing: Ce > 0 ? `(${Ce})` : void 0,
        children: aye(we)
      }), $l(ln.SubMenuContent, {
        "aria-label": aye(we),
        children: rui.map(Ae => {
          const {
            value: Se,
            label: je
          } = Ae;
          return $l(ln.CheckboxItem, {
            checked: son(m, we, Se),
            indicator: "check",
            leading: $l(R0e, {
              status: Se
            }),
            onChange: () => b(aui(m, we, Se)),
            children: je
          }, Se);
        })
      })]
    }, we);
  }), e[46] = m, e[47] = b, e[48] = le) : le = e[48];
  let Q;
  e[49] !== m.length || e[50] !== b ? (Q = m.length > 0 && $l(ln.Item, {
    closeOnSelect: !1,
    onSelect: () => b([]),
    priority: "tertiary",
    children: "Clear tool filters"
  }), e[49] = m.length, e[50] = b, e[51] = Q) : Q = e[51];
  let ce;
  e[52] !== le || e[53] !== Q ? (ce = F4(ln.SubMenuContent, {
    "aria-label": "Tools",
    children: [le, Q]
  }), e[52] = le, e[53] = Q, e[54] = ce) : ce = e[54];
  let de;
  e[55] !== oe || e[56] !== ce ? (de = F4(ln.SubMenu, {
    children: [oe, ce]
  }), e[55] = oe, e[56] = ce, e[57] = de) : de = e[57];
  let pe;
  e[58] !== ie || e[59] !== W || e[60] !== de || e[61] !== K ? (pe = F4(ln.Section, {
    title: "Filter by",
    children: [K, ie, W, de]
  }), e[58] = ie, e[59] = W, e[60] = de, e[61] = K, e[62] = pe) : pe = e[62];
  let ye;
  e[63] !== $ || e[64] !== q ? (ye = $ > 0 && $l(ln.Section, {
    children: $l(ln.Item, {
      leading: $l(Mn, {
        name: "x",
        size: "sm",
        color: "tertiary"
      }),
      onSelect: q,
      priority: "tertiary",
      children: "Clear all filters"
    })
  }), e[63] = $, e[64] = q, e[65] = ye) : ye = e[65];
  let ue;
  e[66] !== pe || e[67] !== ye ? (ue = F4(ln.Content, {
    "aria-label": "Filter runs",
    maxHeight: 360,
    placement: "bottom-end",
    children: [pe, ye]
  }), e[66] = pe, e[67] = ye, e[68] = ue) : ue = e[68];
  let ge;
  return e[69] !== x || e[70] !== ue || e[71] !== V ? (ge = F4(ln, {
    onOpenChange: C,
    open: x,
    children: [V, ue]
  }), e[69] = x, e[70] = ue, e[71] = V, e[72] = ge) : ge = e[72], ge;
}
i(dui, "RunsFilterDropdown");
var TBi = ["running", "failed", "succeeded", "skipped"],
  $Bi = ["running", "failed", "succeeded", "skipped", "cancelled"],
  IBi = ["git", "slack", "slackChannelCreated", "slackReactionAdded", "microsoftTeams", "microsoftTeamsChannelCreated", "linear", "cron", "webhook", "pagerduty", "sentry", "unknown"],
  NBi = ["success", "error", "pending", "skipped"];
function lon(r) {
  return Object.keys(r).filter(e => r[e] !== void 0);
}
i(lon, "ownDefinedKeys");
function HBe(r, e) {
  if (r === e) return !0;
  if (r === null || e === null) return !1;
  if (typeof r != "object" || typeof e != "object") return Object.is(r, e);
  const a = Array.isArray(r);
  if (a !== Array.isArray(e)) return !1;
  if (a) {
    const m = r,
      b = e;
    if (m.length !== b.length) return !1;
    for (let g = 0; g < m.length; g++) if (!HBe(m[g], b[g])) return !1;
    return !0;
  }
  const s = r,
    l = e,
    u = lon(s),
    p = new Set(lon(l));
  if (u.length !== p.size) return !1;
  for (const m of u) if (!p.has(m) || !HBe(s[m], l[m])) return !1;
  return !0;
}
i(HBe, "automationRunViewModelEquals"), Li();
var RBi = {
    base: {
      k1xSpc: "ui-1rg5ohu",
      k7Eaqz: "ui-euugli",
      ks0D6T: "ui-193iq5w",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      k8aIck: "ui-jlip5",
      kqG3fB: "ui-kyw5k8",
      kg5iWk: "ui-lyipyv",
      $$css: !0
    }
  },
  oye = {
    minWidth: "120px",
    grow: 1.75
  },
  MBi = oye,
  PBi = oye;
function pui(r) {
  const e = y3i(24),
    {
      onSelectRun: a,
      onEditAutomation: s,
      onCancel: l,
      onRetry: u,
      slackChannelNames: p,
      showTriggerColumn: m,
      nameColumnHeader: b,
      getModelDisplayName: g
    } = r;
  let _;
  e[0] !== b || e[1] !== m || e[2] !== p ? (_ = m === !0 ? {
    key: "trigger",
    header: "Trigger",
    flexWidth: oye,
    render: i(M => eP(eon, {
      runVm: M.runVm,
      slackChannelNames: p
    }), "render")
  } : {
    key: "name",
    header: b ?? "Automation",
    flexWidth: oye,
    tintColor: "primary",
    render: hui
  }, e[0] = b, e[1] = m, e[2] = p, e[3] = _) : _ = e[3];
  let k;
  e[4] !== g ? (k = g !== void 0 ? [{
    key: "model",
    header: "Model",
    flexWidth: MBi,
    render: i(M => eP(Yan, {
      runVm: M.runVm,
      getModelDisplayName: g
    }), "render")
  }] : [], e[4] = g, e[5] = k) : k = e[5];
  let x;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (x = {
    minWidth: "120px",
    grow: 1.5
  }, e[6] = x) : x = e[6];
  let C;
  e[7] !== p ? (C = {
    key: "date",
    header: "Triggered",
    flexWidth: x,
    render: i(M => eP(Kan, {
      runVm: M.runVm,
      slackChannelNames: p
    }), "render")
  }, e[7] = p, e[8] = C) : C = e[8];
  let E;
  e[9] !== p ? (E = {
    key: "tools",
    header: "Tools",
    flexWidth: PBi,
    render: i(M => eP(Qan, {
      runVm: M.runVm,
      slackChannelNames: p
    }), "render")
  }, e[9] = p, e[10] = E) : E = e[10];
  let A;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (A = {
    key: "status",
    header: "Status",
    flexWidth: {
      minWidth: "80px",
      grow: 1
    },
    render: fui
  }, e[11] = A) : A = e[11];
  let $;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? ($ = {
    key: "duration",
    header: "Duration",
    flexWidth: {
      minWidth: "60px",
      grow: 1
    },
    align: "right",
    render: mui
  }, e[12] = $) : $ = e[12];
  let I;
  e[13] !== l || e[14] !== s || e[15] !== u || e[16] !== a ? (I = {
    key: "actions",
    header: "",
    fixedWidth: "40px",
    align: "right",
    excludeFromRowLink: !0,
    render: i(M => eP(Zan, {
      row: M,
      onSelectRun: a,
      onEditAutomation: M.workflowUuid !== "" ? s : void 0,
      onCancel: l,
      onRetry: u
    }), "render")
  }, e[13] = l, e[14] = s, e[15] = u, e[16] = a, e[17] = I) : I = e[17];
  let R;
  return e[18] !== _ || e[19] !== k || e[20] !== C || e[21] !== E || e[22] !== I ? (R = [_, ...k, C, E, A, $, I], e[18] = _, e[19] = k, e[20] = C, e[21] = E, e[22] = I, e[23] = R) : R = e[23], R;
}
i(pui, "useRunHistoryColumns");
function mui(r) {
  return eP(Xan, {
    runVm: r.runVm
  });
}
i(mui, "_temp3");
function fui(r) {
  return eP(Jan, {
    runVm: r.runVm
  });
}
i(fui, "_temp2");
function hui(r) {
  return eP("span", {
    className: Ne({
      rootClass: "ui-automations-run-name-cell",
      stylexStyles: RBi.base,
      className: "automations-run-name-cell"
    }).className,
    title: r.workflowName || "Run",
    children: r.workflowName || "Run"
  });
}
i(hui, "_temp");
var jBi = new Map([["slack", ["message_ts"]], ["microsoftTeams", ["activity_id"]]]);
function gui(r) {
  const e = jBi.get(r.triggerType);
  if (e !== void 0) for (const a of e) {
    const s = r.metadata[a];
    if (s !== void 0 && s !== "") return s;
  }
}
i(gui, "extractEventId");
function VBe(r) {
  if (r.triggers.length === 0) return;
  const e = [];
  for (const a of r.triggers) {
    const s = gui(a);
    if (s === void 0) return;
    e.push(`${a.triggerType}:${s}`);
  }
  return e.join(";;");
}
i(VBe, "chainFingerprint");
function bui(r) {
  const e = new Map();
  for (const l of r) {
    const u = VBe(l.runVm);
    if (u === void 0) continue;
    const p = e.get(u);
    p !== void 0 ? p.push(l) : e.set(u, [l]);
  }
  const a = new Set(),
    s = [];
  for (const l of r) {
    const u = VBe(l.runVm);
    if (u === void 0) {
      s.push({
        row: l,
        chainPosition: "only",
        chainKey: void 0,
        chainSize: 1
      });
      continue;
    }
    const p = e.get(u);
    if (p === void 0 || p.length === 1) {
      s.push({
        row: l,
        chainPosition: "only",
        chainKey: u,
        chainSize: 1
      });
      continue;
    }
    if (!a.has(u)) {
      a.add(u);
      for (let m = 0; m < p.length; m++) {
        const b = m === 0 ? "first" : m === p.length - 1 ? "last" : "middle",
          g = p[m];
        g !== void 0 && s.push({
          row: g,
          chainPosition: b,
          chainKey: u,
          chainSize: p.length
        });
      }
    }
  }
  return s;
}
i(bui, "groupRunsByChain");
function yui(r) {
  const e = Number(r) * 1e3;
  return !Number.isFinite(e) || e <= 0 ? "\u2014" : new Date(e).toLocaleString([], {
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}
i(yui, "formatTimestamp");
var wui = 3600 * 1e3,
  _ui = 24 * wui,
  uon = [{
    key: "1h",
    label: "Last 1h",
    durationMs: wui
  }, {
    key: "24h",
    label: "Last 24h",
    durationMs: _ui
  }, {
    key: "7d",
    label: "Last 7d",
    durationMs: 7 * _ui
  }],
  vui = {
    windows: uon.map(r => ({
      key: r.key,
      label: r.label,
      succeeded: null,
      failed: null
    })),
    hasAnyFailedRuns: !1
  };
function don(r) {
  const e = Date.now(),
    a = uon.map(l => ({
      ...l,
      succeeded: 0,
      failed: 0
    }));
  for (const {
    runVm: l
  } of r) {
    const u = l.createdAtSeconds * 1e3;
    if (!Number.isFinite(u) || u <= 0) continue;
    const p = e - u;
    if (!(p < 0)) for (const m of a) p > m.durationMs || (l.status === "succeeded" ? m.succeeded++ : l.status === "failed" && m.failed++);
  }
  const s = a.some(l => l.failed > 0);
  return {
    windows: a,
    hasAnyFailedRuns: s
  };
}
i(don, "computeSummaryFromRuns");
function kui(r) {
  const e = w3i(2);
  let a;
  e: {
    if (r.filteredRuns.length === 0 && !r.isFullyLoaded) {
      a = vui;
      break e;
    }
    let s;
    e[0] !== r.filteredRuns ? (s = don(r.filteredRuns), e[0] = r.filteredRuns, e[1] = s) : s = e[1], a = s;
  }
  return a;
}
i(kui, "useRunSummary");
function xui(r, e) {
  return r.filter(a => e.has(a.workflowUuid));
}
i(xui, "filterRunsForVisibleWorkflows");
function fv(r) {
  return {
    data: r,
    isLoading: !1,
    isFetching: !1,
    error: null,
    refetch: i(() => Promise.resolve(void 0), "refetch")
  };
}
i(fv, "createEmptyQueryResult");
function R3() {
  return {
    mutate: i(() => {}, "mutate"),
    mutateAsync: i(() => Promise.reject(new Error("Mutation called on stub runtime")), "mutateAsync"),
    isPending: !1,
    error: null,
    reset: i(() => {}, "reset")
  };
}
i(R3, "createNoopMutation");
var LBi = {
    useAutomationViews: i(() => fv([]), "useAutomationViews"),
    useAutomationDetailView: i(() => fv(), "useAutomationDetailView"),
    useTemplateViews: i(() => fv([]), "useTemplateViews"),
    useTemplateView: i(() => fv(null), "useTemplateView"),
    useCreateAutomationFromDraft: i(() => R3(), "useCreateAutomationFromDraft"),
    useUpdateAutomationFromDraft: i(() => R3(), "useUpdateAutomationFromDraft"),
    useUpdateAutomationManagedByKind: i(() => R3(), "useUpdateAutomationManagedByKind"),
    useValidateAutomationDraftTools: i(() => R3(), "useValidateAutomationDraftTools"),
    useCreateAutomationFromTemplate: i(() => R3(), "useCreateAutomationFromTemplate"),
    useRunViewModels: i(() => ({
      runsWithWorkflow: [],
      isFullyLoaded: !0,
      budgetReached: !1,
      isLoading: !1,
      refetch: i(() => Promise.resolve(), "refetch")
    }), "useRunViewModels"),
    useRepositoryOptions: i(() => fv({
      installations: []
    }), "useRepositoryOptions"),
    useAdditionalRepositoryOptions: i(() => fv([]), "useAdditionalRepositoryOptions"),
    useInstallationRepositoryOptions: i(() => fv([]), "useInstallationRepositoryOptions"),
    useRepositoryOptionSearch: i(() => fv([]), "useRepositoryOptionSearch"),
    useSlackConversationOptions: i(() => fv({
      conversations: []
    }), "useSlackConversationOptions")
  },
  DBi = i(() => !1, "stubGateHook"),
  FBi = i(() => {}, "stubNavigateTo");
function Cui(r) {
  const e = _3i(16),
    {
      children: a,
      overrides: s,
      useGate: l,
      navigateTo: u
    } = r,
    p = l === void 0 ? DBi : l,
    m = u === void 0 ? FBi : u;
  let b, g;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    authId: "stub-user",
    email: "stub@cursor.com"
  }, g = {
    teamId: void 0,
    isTeamAdmin: !1
  }, e[0] = b, e[1] = g) : (b = e[0], g = e[1]);
  let _;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    hasSlackAuth: !1,
    hasMicrosoftTeamsAuth: !1,
    githubConnected: !1,
    linearConnected: !1,
    pagerdutyConnected: !1,
    sentryConnected: !1,
    refetchGithub: Iui,
    onConnect: $ui
  }, e[2] = _) : _ = e[2];
  let k, x;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (k = {
    isMobileDevice: !1,
    hasGitlabIntegration: !1
  }, x = {
    success: Eui,
    error: Sui
  }, e[3] = k, e[4] = x) : (k = e[3], x = e[4]);
  let C;
  e[5] !== s ? (C = {
    user: b,
    team: g,
    useDeleteAutomation: zui,
    useTestAutomation: Oui,
    useAutomationMemories: Fui,
    useAutomationMemory: Dui,
    useUpdateAutomationMemory: Lui,
    useDeleteAutomationMemory: jui,
    useRunSummary: Pui,
    useCancelAutomationRun: Mui,
    useCancelAllAutomationRuns: Rui,
    useRetryAutomationRun: Nui,
    integrationAuth: _,
    useRepositoryBranches: Tui,
    useVerifyRepositoryBranch: Aui,
    ...LBi,
    capabilities: k,
    toast: x,
    ...s
  }, e[5] = s, e[6] = C) : C = e[6];
  const E = C;
  let A;
  e[7] !== a || e[8] !== m ? (A = cTt(cKt, {
    navigateTo: m,
    children: a
  }), e[7] = a, e[8] = m, e[9] = A) : A = e[9];
  let $;
  e[10] !== A || e[11] !== p ? ($ = cTt(sKt, {
    useGate: p,
    children: A
  }), e[10] = A, e[11] = p, e[12] = $) : $ = e[12];
  let I;
  return e[13] !== $ || e[14] !== E ? (I = cTt(lKt, {
    value: E,
    children: $
  }), e[13] = $, e[14] = E, e[15] = I) : I = e[15], I;
}
i(Cui, "AutomationsRuntimeStub");
function Sui() {}
i(Sui, "_temp14");
function Eui() {}
i(Eui, "_temp13");
function Aui() {
  return fv(!0);
}
i(Aui, "_temp12");
function Tui() {
  return fv({
    branches: []
  });
}
i(Tui, "_temp11");
function $ui() {}
i($ui, "_temp10");
function Iui() {
  return Promise.resolve();
}
i(Iui, "_temp1");
function Nui() {
  return R3();
}
i(Nui, "_temp0");
function Rui() {
  return R3();
}
i(Rui, "_temp9");
function Mui() {
  return R3();
}
i(Mui, "_temp8");
function Pui() {
  return {
    windows: [],
    histogram: [],
    histogramBuckets: [],
    isLoading: !1
  };
}
i(Pui, "_temp7");
function jui() {
  return R3();
}
i(jui, "_temp6");
function Lui() {
  return R3();
}
i(Lui, "_temp5");
function Dui() {
  return fv();
}
i(Dui, "_temp4");
function Fui() {
  return fv();
}
i(Fui, "_temp3");
function Oui() {
  return R3();
}
i(Oui, "_temp2");
function zui() {
  return R3();
}
i(zui, "_temp");
function pon(r) {
  return r.team.teamId !== void 0;
}
i(pon, "isTeamScopedRuntime");
function Bui(r) {
  return pon(r) ? "team" : "private";
}
i(Bui, "deriveDefaultScope"), Aa(), Li();
var OBi = {
  base: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-1jlwbde",
    $$css: !0
  }
};
function qui() {
  return OBi.base;
}
i(qui, "automationsTemplateGalleryStyleForProps");
var zBi = {
  base: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-1m87ff3",
    $$css: !0
  }
};
function Uui() {
  return zBi.base;
}
i(Uui, "automationsTemplateGalleryBodyStyleForProps");
var BBi = {
  base: {
    kLKAdn: "ui-exx8yu",
    kpe85a: "ui-1yxiud8",
    kGO01o: "ui-18d9i69",
    kE3dHu: "ui-yab65l",
    kMwMTN: "ui-4b2ntj",
    kGuDYH: "ui-4z9k3i",
    kLWn49: "ui-d4r4e8",
    $$css: !0
  }
};
function Gui() {
  return BBi.base;
}
i(Gui, "automationsTemplateGalleryEmptyStyleForProps");
var qBi = {
  base: {
    k1xSpc: "ui-78zum5",
    kGNEyG: "ui-6s0dn4",
    k7Eaqz: "ui-euugli",
    kLKAdn: "ui-exx8yu",
    kpe85a: "ui-1yxiud8",
    kGO01o: "ui-18d9i69",
    kE3dHu: "ui-yab65l",
    $$css: !0
  }
};
function Wui() {
  return qBi.base;
}
i(Wui, "automationsTemplateGalleryHeaderStyleForProps");
var UBi = {
  base: {
    k7Eaqz: "ui-euugli",
    kUk6DE: "ui-98rzlu",
    kXHlph: "ui-w2csxc",
    kORKVm: "ui-10wlt62",
    kuHK5b: "ui-5lxg6s",
    $$css: !0
  }
};
function Hui() {
  return UBi.base;
}
i(Hui, "automationsTemplateGalleryFiltersStyleForProps");
var GBi = {
  base: {
    k1xSpc: "ui-78zum5",
    kzqmXN: "ui-ezivpi",
    k7Eaqz: "ui-gqtt45",
    kjj79g: "ui-1nhvcw1",
    $$css: !0
  }
};
function Vui() {
  return GBi.base;
}
i(Vui, "automationsTemplateGalleryFiltersInnerStyleForProps");
var WBi = {
  base: {
    k1xSpc: "ui-rvj5dj",
    kumcoG: "ui-185a7wo",
    kOIVth: "ui-1oot3zn",
    kSdkd3: "ui-1c0t91c",
    kgpmG7: "ui-b2s05o",
    $$css: !0
  }
};
function Zui() {
  return WBi.base;
}
i(Zui, "automationsTemplateGalleryGridStyleForProps");
var HBi = {
  base: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-ehausa",
    $$css: !0
  }
};
function mon() {
  return HBi.base;
}
i(mon, "automationsTemplateGallerySectionStyleForProps");
var VBi = {
  base: {
    kLKAdn: "ui-exx8yu",
    kpe85a: "ui-1yxiud8",
    kGO01o: "ui-18d9i69",
    kE3dHu: "ui-yab65l",
    kMwMTN: "ui-19aaqeu",
    kGuDYH: "ui-fifm61",
    k63SB2: "ui-20ajya",
    kLWn49: "ui-1d3mw78",
    $$css: !0
  }
};
function Kui() {
  return VBi.base;
}
i(Kui, "automationsTemplateGalleryTitleStyleForProps");
var ZBi = {
  base: {
    kysU6D: "ui-jyslct",
    k1xSpc: "ui-78zum5",
    kGNEyG: "ui-6s0dn4",
    kSGwAc: "ui-qcrz7y",
    kOIVth: "ui-11twubx",
    kEafiO: "ui-972fbf",
    kPef9Z: "ui-1ejq31n",
    kWqL5O: "ui-gfja2r",
    kSWEuD: "ui-11pwa6s",
    kt9PQ7: "ui-1qhh985",
    kfdmCh: "ui-1sy0etr",
    kZ1KPB: "ui-yj58a3",
    k4WBpm: "ui-1b16gh4",
    kWkggS: "ui-jbqb8w",
    kLKAdn: "ui-exx8yu",
    kpe85a: "ui-1yxiud8",
    kGO01o: "ui-18d9i69",
    kE3dHu: "ui-yab65l",
    kMwMTN: "ui-19aaqeu",
    kkrTdU: "ui-1ypdohk",
    kGuDYH: "ui-fifm61",
    k63SB2: "ui-20ajya",
    kLWn49: "ui-1d3mw78",
    kmkexE: "ui-po99wt",
    kDPRdz: "ui-7gh5u8",
    kXgLb9: "ui-108grip",
    $$css: !0
  }
};
function Xui() {
  return ZBi.base;
}
i(Xui, "automationsTemplateGalleryToggleStyleForProps");
var KBi = {
  base: {
    kmkexE: "ui-1i2ukjd",
    $$css: !0
  }
};
function Yui() {
  return KBi.base;
}
i(Yui, "automationsTemplateGalleryToggleIconStyleForProps");
var XBi = ["Find critical bugs", "Summarize changes daily", "Scan codebase for vulnerabilities", "Investigate top Datadog errors"],
  ZBe = ["find-bugs", "scan-codebase-vulnerabilities", "generate-docs", "add-test-coverage", "daily-digest", "find-vulnerabilities"],
  Jui = ["fix-slack-bugs", "assign-pr-reviewers", "ci-autofix", "triage-github-workflow-failures", "autofix-pr-review-comments", "linear-issue-triage", "slack-digest-agent", "investigate-sentry-issues", "investigate-datadog-errors", "clean-up-feature-flags"];
function Qui({
  agents: r,
  includeAllVisibleAgents: e = !1,
  userId: a
}) {
  if (a === null && !e) return new Set();
  const s = r.flatMap(l => {
    const u = l.templateId;
    return u === void 0 || u === "" ? [] : e || l.userId === a || l.userId === 0 ? [u] : [];
  });
  return new Set(s);
}
i(Qui, "getUsedTemplateIdsForCurrentUser");
function edi({
  group: r,
  usedTemplateIds: e
}) {
  if (r === "control") return ZBe;
  const a = [...ZBe, ...Jui],
    s = ZBe.length,
    l = [];
  for (const u of a) if (!e.has(u) && (l.push(u), l.length === s)) break;
  if (l.length < s) for (const u of a) {
    if (l.length === s) break;
    l.includes(u) || l.push(u);
  }
  return l;
}
i(edi, "getDynamicPopularTemplateIds");
function fon({
  error: r,
  isLoading: e,
  templates: a
}) {
  return !e && r === null && a !== void 0 && a.length > 0;
}
i(fon, "isTemplateGalleryCatalogReady");
function tdi({
  defaultMoreSectionOpen: r = !1,
  themeTypeMapping: e,
  sectionTitles: a,
  buildSections: s,
  filters: l = uKt,
  onTemplateSelected: u,
  onTemplateStartBuilding: p,
  onPrepareTemplateNavigation: m,
  platform: b
}) {
  const g = L0(),
    _ = c1e(),
    {
      data: k,
      isLoading: x,
      error: C
    } = g.useTemplateViews(),
    E = a?.suggested ?? "Suggested",
    A = a?.more ?? "More",
    [$, I] = lTt(() => l[0]?.value ?? ""),
    R = $Jn(null),
    M = $Jn(0),
    P = vme(J => {
      if (J <= 0) return;
      const te = Math.max(M.current, Math.ceil(J));
      if (te === M.current) return;
      M.current = te;
      const ne = R.current;
      ne !== null && (ne.style.minHeight = `${te}px`);
    }, []),
    j = vme((J, te) => {
      u?.(J, te), p?.(J);
      let ne;
      try {
        ne = b.buildTemplatePrefillWorkflowData(J);
      } catch {
        _({
          kind: "new",
          templateId: J.id
        });
        return;
      }
      if (ne === null) return;
      m?.(J);
      let ie;
      try {
        ie = b.persistPrefillWorkflowData(ne);
      } catch {
        _({
          kind: "new",
          templateId: J.id
        });
        return;
      }
      _({
        kind: "new",
        prefillKey: ie
      });
    }, [u, p, m, b, _]),
    L = vme(() => {
      P(R.current?.offsetHeight ?? 0);
    }, [P]),
    z = vme(J => {
      L(), I(J);
    }, [L]);
  v3i(() => {
    const J = R.current;
    if (J === null || typeof ResizeObserver > "u") return;
    P(J.getBoundingClientRect().height);
    const te = new ResizeObserver(ne => {
      const ie = ne[0];
      ie !== void 0 && P(ie.contentRect.height);
    });
    return te.observe(J), () => te.disconnect();
  }, [P]);
  const B = l.find(J => J.value === $) ?? l[0],
    F = B?.value ?? "",
    q = $ === F ? null : F,
    H = vme(() => {
      q !== null && z(q);
    }, [z, q]),
    Z = TJn(() => k === void 0 || B !== void 0 ? [] : s !== void 0 ? s(k) : gon({
      templates: k,
      sectionTitles: {
        suggested: E,
        more: A
      },
      defaultMoreSectionOpen: r
    }), [k, B, s, E, A, r]),
    V = TJn(() => k === void 0 || B === void 0 ? [] : B.value === "popular" ? (s?.(k) ?? gon({
      templates: k,
      sectionTitles: {
        suggested: E,
        more: A
      },
      defaultMoreSectionOpen: r
    })).find(te => te.kind === "suggested")?.templates ?? [] : COr(dKt(k, B)), [B, s, r, A, E, k]);
  if (!fon({
    error: C,
    isLoading: x,
    templates: k
  })) return null;
  const K = l.length > 0,
    X = K && V.length > 0;
  return Z.length === 0 && !K ? null : W$e("div", {
    className: Ne({
      rootClass: "ui-automations-template-gallery",
      stylexStyles: qui(),
      className: "automations-template-gallery"
    }).className,
    children: [K ? fw("div", {
      className: Ne({
        rootClass: "ui-automations-template-gallery__header",
        stylexStyles: Wui(),
        className: "automations-template-gallery__header"
      }).className,
      children: fw("div", {
        className: Ne({
          rootClass: "ui-automations-template-gallery__filters",
          stylexStyles: Hui(),
          className: "automations-template-gallery__filters"
        }).className,
        children: fw("div", {
          className: Ne({
            rootClass: "ui-automations-template-gallery__filters-inner",
            stylexStyles: Vui(),
            className: "automations-template-gallery__filters-inner"
          }).className,
          children: fw(n6.Root, {
            value: F,
            onValueChange: z,
            size: "lg",
            children: fw(n6.List, {
              "aria-label": "Automation template filters",
              onClick: L,
              children: l.map(J => fw(n6.Item, {
                value: J.value,
                onClick: J.value === q ? H : void 0,
                children: J.label
              }, J.value))
            })
          })
        })
      })
    }) : null, fw("div", {
      className: Ne({
        rootClass: "ui-automations-template-gallery__body",
        stylexStyles: Uui(),
        className: "automations-template-gallery__body"
      }).className,
      ref: R,
      children: K ? X ? fw(hon, {
        sectionKind: F === "popular" ? "suggested" : "more",
        templates: V,
        activeGalleryFilter: F,
        onSelectTemplate: j,
        themeTypeMapping: e
      }) : fw("div", {
        className: Ne({
          rootClass: "ui-automations-template-gallery__empty",
          stylexStyles: Gui(),
          className: "automations-template-gallery__empty"
        }).className,
        children: "No templates match this filter."
      }) : Z.length > 0 ? Z.map(J => fw(idi, {
        section: J,
        onSelectTemplate: j,
        themeTypeMapping: e
      }, J.kind)) : null
    })]
  });
}
i(tdi, "TemplateGallery");
function hon(r) {
  const e = AJn(14),
    {
      templates: a,
      sectionKind: s,
      activeGalleryFilter: l,
      onSelectTemplate: u,
      themeTypeMapping: p
    } = r;
  let m;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (m = Ne({
    rootClass: "ui-automations-template-gallery__grid",
    stylexStyles: Zui(),
    className: "automations-template-gallery__grid"
  }), e[0] = m) : m = e[0];
  const b = m.className;
  let g;
  if (e[1] !== l || e[2] !== u || e[3] !== s || e[4] !== a || e[5] !== p) {
    let k;
    e[7] !== l || e[8] !== u || e[9] !== s || e[10] !== p ? (k = i(x => fw(FKt, {
      template: x,
      section: s,
      activeGalleryFilter: l,
      onSelect: u,
      themeTypeMapping: p
    }, x.id), "t4"), e[7] = l, e[8] = u, e[9] = s, e[10] = p, e[11] = k) : k = e[11], g = a.map(k), e[1] = l, e[2] = u, e[3] = s, e[4] = a, e[5] = p, e[6] = g;
  } else g = e[6];
  let _;
  return e[12] !== g ? (_ = fw("div", {
    className: b,
    children: g
  }), e[12] = g, e[13] = _) : _ = e[13], _;
}
i(hon, "TemplateGalleryGrid");