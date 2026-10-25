i(mFe, "automationsListTableRowsStyleForProps");
var JTi = {
  base: {
    k1xSpc: "ui-1lliihq",
    kZKoxP: "ui-1qx5ct2",
    kaIpWk: "ui-1e1y6u3",
    kWkggS: "ui-flfp0o",
    kKVMdj: "ui-15527fg",
    k44tkh: "ui-1c74tu6",
    kyAemX: "ui-w1l40g",
    ko0y90: "ui-a4qsjk",
    kjO2d4: "ui-1aquc0h",
    $$css: !0
  }
};
function rj() {
  return JTi.base;
}
i(rj, "automationsListTableSkeletonStyleForProps");
var QTi = {
  base: {
    kzqmXN: "ui-3hqpx7",
    $$css: !0
  }
};
function QKt() {
  return QTi.base;
}
i(QKt, "automationsListTableSkeletonMediumStyleForProps");
var e$i = {
  base: {
    kzqmXN: "ui-1td3qas",
    $$css: !0
  }
};
function fFe() {
  return e$i.base;
}
i(fFe, "automationsListTableSkeletonShortStyleForProps");
var t$i = {
  base: {
    kzqmXN: "ui-g0jo4d",
    $$css: !0
  }
};
function Szr() {
  return t$i.base;
}
i(Szr, "automationsListTableSkeletonWideStyleForProps");
var n$i = {
  base: {
    kzqmXN: "ui-1eu7oa3",
    kZKoxP: "ui-1e94bgo",
    kaIpWk: "ui-1e1y6u3",
    $$css: !0
  }
};
function Ezr() {
  return n$i.base;
}
i(Ezr, "automationsListTableSkeletonActionStyleForProps");
var r$i = {
  base: {
    k7Eaqz: "ui-euugli",
    kXHlph: "ui-6ikm8r",
    kORKVm: "ui-10wlt62",
    kg5iWk: "ui-lyipyv",
    k8aIck: "ui-jlip5",
    kqG3fB: "ui-kyw5k8",
    $$css: !0
  }
};
function hFe() {
  return r$i.base;
}
i(hFe, "automationsListTableTruncateStyleForProps");
var i$i = 22,
  a$i = 8;
function Azr(r) {
  return i$i + a$i * `+${r}`.length;
}
i(Azr, "overflowPillWidthPx");
var o$i = 25,
  s$i = ["first", "second", "third", "fourth"],
  Tzr = {
    emptyTitle: "No Automations Yet",
    emptyDescription: "Run agents on a schedule or automatically in response to events. Billed at plan rates.",
    nameColumn: "Automations"
  };
function eXt(r) {
  return r === void 0 || r === "Add Automation" ? "New Automation" : r;
}
i(eXt, "resolveAsyncAgentsListCreateButtonLabel");
function $zr(r) {
  switch (r) {
    case "gitPr":
    case "prComment":
    case "manageCheckRun":
    case "requestReviewers":
      return "github";
    case "slack":
    case "readSlack":
      return "slack";
    case "mcp":
      return "mcp";
    default:
      return null;
  }
}
i($zr, "actionCaseNameToIconType");
function Izr(r) {
  return $zr(r.kind === "unknown" ? r.wireCase : r.kind);
}
i(Izr, "actionDraftToIconType");
function Nzr(r) {
  const e = Izr(r);
  return e === null ? null : e !== "mcp" ? qOr(e) : $Kt(r.kind === "mcp" ? r.server?.name : void 0);
}
i(Nzr, "actionDraftToToolLogo");
function Rzr(r) {
  const e = new Set(),
    a = [];
  for (const s of r) {
    const l = Nzr(s);
    if (l === null) continue;
    const u = l.kind === "mcp" ? `mcp:${l.label.toLowerCase()}` : l.kind;
    e.has(u) || (e.add(u), a.push(l));
  }
  return a;
}
i(Rzr, "getActionToolLogos");
function Mzr(r) {
  const e = zM(47),
    {
      agent: a,
      themeTypeMapping: s
    } = r;
  let l;
  e[0] !== a.access || e[1] !== a.workflow?.actions ? (l = a.access === "full" ? a.workflow?.actions ?? [] : [], e[0] = a.access, e[1] = a.workflow?.actions, e[2] = l) : l = e[2];
  const u = l;
  let p;
  e[3] !== u ? (p = Rzr(u), e[3] = u, e[4] = p) : p = e[4];
  const m = p;
  let b;
  e[5] !== u ? (b = zOr(u), e[5] = u, e[6] = b) : b = e[6];
  const g = b;
  let _;
  e[7] !== m ? (_ = m.map(Pzr).join("|"), e[7] = m, e[8] = _) : _ = e[8];
  const k = _;
  let x;
  e[9] !== m.length ? (x = Azr(m.length), e[9] = m.length, e[10] = x) : x = e[10];
  let C;
  e[11] !== k || e[12] !== x ? (C = {
    itemsKey: k,
    triggerWidth: x
  }, e[11] = k, e[12] = x, e[13] = C) : C = e[13];
  const {
      containerRef: E,
      visibleCount: A
    } = RPr(C),
    $ = A <= m.length;
  let I, R, M, P, j, L;
  if (e[14] !== E || e[15] !== $ || e[16] !== s || e[17] !== m || e[18] !== A) {
    M = Symbol.for("react.early_return_sentinel");
    e: {
      const V = m.slice(0, Math.max(1, A));
      if (I = m.length - V.length, m.length === 0) {
        let J;
        e[25] === Symbol.for("react.memo_cache_sentinel") ? (J = Ne({
          rootClass: "ui-automations-action-icon-empty",
          stylexStyles: vzr(),
          className: "automations-action-icon-empty"
        }), e[25] = J) : J = e[25];
        let te;
        e[26] !== J.className ? (te = vo("span", {
          className: J.className,
          children: "-"
        }), e[26] = J.className, e[27] = te) : te = e[27], M = te;
        break e;
      }
      let K;
      e[28] === Symbol.for("react.memo_cache_sentinel") ? (K = Ne({
        rootClass: "ui-automations-action-icon-row",
        stylexStyles: kzr(),
        className: "automations-action-icon-row"
      }), e[28] = K) : K = e[28], R = K.className, P = E, j = "ui-78zum5 ui-euugli ui-193iq5w ui-6s0dn4 ui-pkkfsy";
      let X;
      e[29] !== $ || e[30] !== s ? (X = i((J, te) => m1("span", {
        "data-tool": J.kind,
        "data-measure": !0,
        ...{
          0: {
            className: "ui-3nfvp2 ui-2lah0s ui-xk0z11 ui-6s0dn4 ui-pkkfsy ui-mkeg23 ui-1y0btm7 ui-qz0629 ui-1i4c3av ui-16b7oty ui-yab65l ui-19aaqeu ui-11wthnw ui-1ja60sm ui-uxw1ft"
          },
          1: {
            className: "ui-3nfvp2 ui-xk0z11 ui-6s0dn4 ui-pkkfsy ui-mkeg23 ui-1y0btm7 ui-qz0629 ui-1i4c3av ui-16b7oty ui-yab65l ui-19aaqeu ui-11wthnw ui-1ja60sm ui-uxw1ft ui-s83m0k ui-euugli"
          }
        }[!!($ && te === 0) << 0],
        children: [vo("span", {
          className: "ui-3nfvp2 ui-2lah0s",
          children: vo(m1e, {
            logo: J,
            themeTypeMapping: s
          })
        }), vo("span", {
          className: "ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv",
          children: J.label
        })]
      }, `${J.kind}:${J.label}`), "t13"), e[29] = $, e[30] = s, e[31] = X) : X = e[31], L = V.map(X);
    }
    e[14] = E, e[15] = $, e[16] = s, e[17] = m, e[18] = A, e[19] = I, e[20] = R, e[21] = M, e[22] = P, e[23] = j, e[24] = L;
  } else I = e[19], R = e[20], M = e[21], P = e[22], j = e[23], L = e[24];
  if (M !== Symbol.for("react.early_return_sentinel")) return M;
  let z;
  e[32] !== I ? (z = I > 0 && m1("span", {
    className: "ui-3nfvp2 ui-2lah0s ui-xk0z11 ui-6s0dn4 ui-pkkfsy ui-mkeg23 ui-1y0btm7 ui-qz0629 ui-1i4c3av ui-16b7oty ui-19aaqeu ui-11wthnw ui-1ja60sm ui-uxw1ft ui-o7x2bt",
    children: ["+", I]
  }), e[32] = I, e[33] = z) : z = e[33];
  let B;
  e[34] !== z || e[35] !== P || e[36] !== j || e[37] !== L ? (B = m1("div", {
    ref: P,
    className: j,
    children: [L, z]
  }), e[34] = z, e[35] = P, e[36] = j, e[37] = L, e[38] = B) : B = e[38];
  let F;
  e[39] !== R || e[40] !== B ? (F = vo("div", {
    className: R,
    children: B
  }), e[39] = R, e[40] = B, e[41] = F) : F = e[41];
  const q = F;
  if (g.length === 0) return q;
  let H;
  e[42] !== g ? (H = g.join(", "), e[42] = g, e[43] = H) : H = e[43];
  let Z;
  return e[44] !== q || e[45] !== H ? (Z = vo(hm, {
    content: H,
    placement: "top",
    openDelay: 200,
    children: q
  }), e[44] = q, e[45] = H, e[46] = Z) : Z = e[46], Z;
}
i(Mzr, "ActionIcons");
function Pzr(r) {
  return `${r.kind}:${r.label}`;
}
i(Pzr, "_temp");
function tXt(r) {
  return !r.defaultPrevented && r.button === 0 && !r.metaKey && !r.altKey && !r.ctrlKey && !r.shiftKey && r.currentTarget.target !== "_blank";
}
i(tXt, "shouldHandleLocalLinkClick");
function jzr(r) {
  const e = zM(9),
    {
      agent: a
    } = r,
    s = a.access === "full" ? a.createdAtSeconds : 0;
  let l;
  e[0] !== s ? (l = AKt(s), e[0] = s, e[1] = l) : l = e[1];
  const u = l,
    p = a.ownerName || "-";
  let m;
  e[2] !== p ? (m = vo("span", {
    className: "ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-jlip5 ui-kyw5k8",
    children: p
  }), e[2] = p, e[3] = m) : m = e[3];
  let b;
  e[4] !== u ? (b = vo("span", {
    className: "ui-2lah0s ui-1e4uaio",
    "data-automations-list-created": "",
    children: u
  }), e[4] = u, e[5] = b) : b = e[5];
  let g;
  return e[6] !== m || e[7] !== b ? (g = m1("span", {
    className: "ui-78zum5 ui-euugli ui-h8yej3 ui-6s0dn4 ui-pkkfsy",
    "data-automations-list-author-meta": "",
    children: [m, b]
  }), e[6] = m, e[7] = b, e[8] = g) : g = e[8], g;
}
i(jzr, "AutomationAuthorMeta");
function Lzr(r) {
  const e = zM(7),
    {
      agent: a,
      getModelDisplayName: s
    } = r,
    l = a.access === "full" ? a.workflow?.model : void 0;
  let u;
  e[0] !== s || e[1] !== l ? (u = l !== void 0 && l !== "" ? s(l) ?? l : void 0, e[0] = s, e[1] = l, e[2] = u) : u = e[2];
  const p = u;
  let m;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (m = Ne({
    rootClass: "ui-automations-list-table__truncate",
    stylexStyles: hFe(),
    className: "automations-list-table__truncate"
  }), e[3] = m) : m = e[3];
  const b = p ?? "-";
  let g;
  return e[4] !== p || e[5] !== b ? (g = vo("span", {
    className: m.className,
    title: p,
    children: b
  }), e[4] = p, e[5] = b, e[6] = g) : g = e[6], g;
}
i(Lzr, "AutomationModelLabel");
function Dzr(r) {
  const e = zM(10),
    {
      enabled: a
    } = r,
    s = a ? "Active" : "Inactive";
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = Ne({
    rootClass: "ui-automations-list-table__status",
    stylexStyles: WKt(),
    className: "automations-list-table__status"
  }), e[0] = l) : l = e[0];
  const u = l.className,
    p = a ? "green" : "quaternary",
    m = a ? "check" : "x";
  let b;
  e[1] !== p || e[2] !== m ? (b = vo(Mn, {
    "aria-hidden": !0,
    color: p,
    name: m,
    size: "sm"
  }), e[1] = p, e[2] = m, e[3] = b) : b = e[3];
  let g;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (g = Ne({
    rootClass: "ui-automations-list-table__status-label",
    stylexStyles: HKt(),
    className: "automations-list-table__status-label"
  }), e[4] = g) : g = e[4];
  let _;
  e[5] !== s ? (_ = vo("span", {
    className: g.className,
    children: s
  }), e[5] = s, e[6] = _) : _ = e[6];
  let k;
  return e[7] !== b || e[8] !== _ ? (k = m1("div", {
    className: u,
    children: [b, _]
  }), e[7] = b, e[8] = _, e[9] = k) : k = e[9], k;
}
i(Dzr, "AutomationsListStatus");
function gFe(r) {
  const e = zM(3),
    {
      children: a
    } = r;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = Ne({
    rootClass: "ui-automations-list-table__right-cells",
    stylexStyles: Czr(),
    className: "automations-list-table__right-cells"
  }), e[0] = s) : s = e[0];
  let l;
  return e[1] !== a ? (l = vo("div", {
    className: s.className,
    children: a
  }), e[1] = a, e[2] = l) : l = e[2], l;
}
i(gFe, "AutomationsListRightCells");
function nXt(r) {
  const e = zM(17),
    {
      nameColumnLabel: a,
      showModelColumn: s
    } = r;
  let l;
  e[0] !== s ? (l = s ? vo("div", {
    className: Ne({
      rootClass: "ui-automations-list-table__header",
      stylexStyles: [c6(), lFe()],
      className: "automations-list-table__header automations-list-table__cell--model"
    }).className,
    children: "Model"
  }) : null, e[0] = s, e[1] = l) : l = e[1];
  const u = l;
  let p, m, b;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (p = vo("div", {
    className: Ne({
      rootClass: "ui-automations-list-table__header",
      stylexStyles: [c6(), tee()],
      className: "automations-list-table__header automations-list-table__cell--author"
    }).className,
    children: "Created By"
  }), m = vo("div", {
    className: Ne({
      rootClass: "ui-automations-list-table__header",
      stylexStyles: [c6(), nee()],
      className: "automations-list-table__header automations-list-table__cell--status"
    }).className,
    children: "Status"
  }), b = vo("div", {
    className: Ne({
      rootClass: "ui-automations-list-table__header",
      stylexStyles: [c6(), ree()],
      className: "automations-list-table__header automations-list-table__cell--tools"
    }).className,
    children: "Tools"
  }), e[2] = p, e[3] = m, e[4] = b) : (p = e[2], m = e[3], b = e[4]);
  let g;
  e[5] !== u ? (g = m1(PKn, {
    children: [u, p, m, b]
  }), e[5] = u, e[6] = g) : g = e[6];
  const _ = g;
  let k;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (k = Ne({
    rootClass: "ui-automations-list-table__header-row",
    stylexStyles: XKt(),
    className: "automations-list-table__header-row"
  }), e[7] = k) : k = e[7];
  const x = k.className;
  let C;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (C = Ne({
    rootClass: "ui-automations-list-table__header",
    stylexStyles: [c6(), oFe()],
    className: "automations-list-table__header automations-list-table__cell--name-with-status"
  }), e[8] = C) : C = e[8];
  let E;
  e[9] !== a ? (E = vo("div", {
    className: C.className,
    children: a
  }), e[9] = a, e[10] = E) : E = e[10];
  let A;
  e[11] !== _ ? (A = vo(gFe, {
    children: _
  }), e[11] = _, e[12] = A) : A = e[12];
  let $;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? ($ = vo("div", {
    className: Ne({
      rootClass: "ui-automations-list-table__header",
      stylexStyles: [c6(), eee()],
      className: "automations-list-table__header automations-list-table__cell--actions"
    }).className
  }), e[13] = $) : $ = e[13];
  let I;
  return e[14] !== A || e[15] !== E ? (I = m1("div", {
    className: x,
    children: [E, A, $]
  }), e[14] = A, e[15] = E, e[16] = I) : I = e[16], I;
}
i(nXt, "AutomationsListHeader");
function S3(r) {
  const e = zM(7),
    {
      children: a,
      cellClassName: s,
      cellStyle: l,
      title: u
    } = r;
  let p;
  e[0] !== s || e[1] !== l ? (p = Ne({
    rootClass: "ui-automations-list-table__cell",
    stylexStyles: [UKt(), l],
    className: `automations-list-table__cell ${s}`
  }), e[0] = s, e[1] = l, e[2] = p) : p = e[2];
  let m;
  return e[3] !== a || e[4] !== p.className || e[5] !== u ? (m = vo("div", {
    className: p.className,
    title: u,
    children: a
  }), e[3] = a, e[4] = p.className, e[5] = u, e[6] = m) : m = e[6], m;
}
i(S3, "AutomationsListCell");
function Fzr(r) {
  const e = zM(13),
    {
      href: a,
      onNavigate: s,
      children: l
    } = r;
  if (a !== void 0) {
    let m;
    e[0] === Symbol.for("react.memo_cache_sentinel") ? (m = Ne({
      rootClass: "ui-automations-list-table__row-link",
      stylexStyles: pFe(),
      className: "automations-list-table__row-link"
    }), e[0] = m) : m = e[0];
    let b;
    e[1] !== s ? (b = i(_ => {
      tXt(_) && (_.preventDefault(), s());
    }, "t2"), e[1] = s, e[2] = b) : b = e[2];
    let g;
    return e[3] !== l || e[4] !== a || e[5] !== m.className || e[6] !== b ? (g = vo("a", {
      href: a,
      className: m.className,
      "data-automations-list-row-link": "",
      onClick: b,
      children: l
    }), e[3] = l, e[4] = a, e[5] = m.className, e[6] = b, e[7] = g) : g = e[7], g;
  }
  let u;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (u = Ne({
    rootClass: "ui-automations-list-table__row-link",
    stylexStyles: pFe(),
    className: "automations-list-table__row-link"
  }), e[8] = u) : u = e[8];
  let p;
  return e[9] !== l || e[10] !== s || e[11] !== u.className ? (p = vo("button", {
    type: "button",
    className: u.className,
    "data-automations-list-row-link": "",
    onClick: s,
    children: l
  }), e[9] = l, e[10] = s, e[11] = u.className, e[12] = p) : p = e[12], p;
}
i(Fzr, "AutomationsListRowLink");
function rXt({
  agents: r,
  isLoading: e,
  onSelectAgent: a,
  onDeleteAgent: s,
  getAgentHref: l,
  createAgentHref: u,
  onCreateAgent: p,
  onDuplicateAgent: m,
  defaultAutomationScope: b,
  getAgentWorkflowJson: g,
  isSearching: _ = !1,
  labels: k = Tzr,
  pageSize: x = o$i,
  paginationResetKey: C,
  platform: E,
  renderRowActions: A,
  getModelDisplayName: $,
  themeTypeMapping: I
}) {
  const R = L0(),
    M = c1e(),
    P = Ew("automations_chain_prompts"),
    j = $ !== void 0,
    L = Z8t(() => ({
      ...bOr,
      ...E
    }), [E]),
    [z, B] = pZn(1),
    [F, q] = pZn(C);
  F !== C && (q(C), B(1));
  const H = Z8t(() => [...r].sort((Q, ce) => Q.enabled === ce.enabled ? 0 : Q.enabled ? -1 : 1), [r]),
    Z = Math.max(1, Math.ceil(H.length / x)),
    V = Math.min(z, Z),
    K = Z8t(() => {
      const Q = (V - 1) * x;
      return H.slice(Q, Q + x);
    }, [V, x, H]),
    X = H.length > x,
    J = R.useSlackConversationOptions({
      includePrivate: !0,
      enabled: R.integrationAuth.hasSlackAuth
    }),
    te = J.isLoading,
    ne = J.data?.conversations,
    ie = ITe(Q => {
      const ce = g?.(Q.automationId);
      if (ce === void 0) return;
      const {
        workflowJson: de
      } = ce;
      P || fzr(de);
      const pe = {
          name: ce.name,
          description: ce.description,
          ...de
        },
        ye = JSON.stringify(pe, null, 2);
      L.writeClipboardText(ye).catch(() => {});
    }, [P, g, L]),
    W = ITe(Q => {
      if (Q.access !== "full") return;
      if (b === void 0) {
        R.toast.error("Automation settings are still loading. Try again in a moment.");
        return;
      }
      const ce = Q.workflow ?? {
          name: Q.name,
          description: Q.description,
          triggers: [],
          actions: [],
          prompts: []
        },
        de = P ? ce : {
          ...ce,
          prompts: ce.prompts.map(Ce => ({
            text: Ce.text,
            ...(Ce.effortLevel !== void 0 ? {
              effortLevel: Ce.effortLevel
            } : {})
          }))
        },
        pe = de.name?.trim(),
        ye = Q.name.trim(),
        ue = pe !== void 0 && pe !== "" ? pe : ye !== "" ? ye : "Automation",
        ge = ue.startsWith("Copy of ") ? ue : `Copy of ${ue}`;
      if (te && OKt(de)) {
        R.toast.error("Slack channels are still loading. Try again in a moment.");
        return;
      }
      const we = zKt({
        workflowData: de,
        name: ge,
        scope: b,
        slackConversations: ne ?? []
      });
      try {
        const Ce = L.persistPrefillWorkflowData(we);
        m !== void 0 ? m(Ce) : M({
          kind: "new",
          prefillKey: Ce
        });
      } catch (Ce) {
        console.error("Failed to prepare automation duplicate payload", Ce), R.toast.error("Failed to duplicate automation");
      }
    }, [P, b, M, m, L, R, ne, te]),
    oe = ITe(async Q => {
      if (await L.confirmDeleteAutomation(Q.name || "this automation")) try {
        await s?.(Q.automationId);
      } catch {
        R.toast.error("Failed to delete agent");
      }
    }, [s, L, R.toast]),
    le = ITe(Q => {
      const ce = [{
        label: "Edit Details",
        onSelect: i(() => a(Q), "onSelect")
      }, {
        label: "Duplicate",
        onSelect: i(() => W(Q), "onSelect")
      }, {
        label: "Copy as JSON",
        onSelect: i(() => ie(Q), "onSelect")
      }];
      return s !== void 0 && ce.push({
        label: "Delete",
        onSelect: i(() => {
          oe(Q);
        }, "onSelect"),
        destructive: !0
      }), ce;
    }, [ie, oe, W, s, a]);
  return e ? m1("div", {
    className: Ne({
      rootClass: "ui-automations-list-table",
      stylexStyles: iFe(),
      className: "automations-list-table"
    }).className,
    children: [vo(nXt, {
      nameColumnLabel: k.nameColumn,
      showModelColumn: j
    }), vo("div", {
      className: Ne({
        rootClass: "ui-automations-list-table__rows",
        stylexStyles: mFe(),
        className: "automations-list-table__rows"
      }).className,
      children: s$i.map(Q => m1("div", {
        className: Wr(Ne({
          rootClass: "ui-automations-list-table__row",
          stylexStyles: f1e(),
          className: "automations-list-table__row"
        }).className, "ui--default-marker"),
        "data-automations-list-row": "",
        children: [vo("div", {
          className: Ne({
            rootClass: "ui-automations-list-table__row-divider",
            stylexStyles: dFe(),
            className: "automations-list-table__row-divider"
          }).className,
          "data-automations-list-row-divider": ""
        }), vo(S3, {
          cellClassName: "automations-list-table__cell--name-with-status",
          cellStyle: oFe(),
          children: vo("span", {
            className: Ne({
              rootClass: "ui-automations-list-table__skeleton",
              stylexStyles: [rj(), Szr()],
              className: "automations-list-table__skeleton automations-list-table__skeleton--wide"
            }).className
          })
        }), m1(gFe, {
          children: [j && vo(S3, {
            cellClassName: "automations-list-table__cell--model",
            cellStyle: lFe(),
            children: vo("span", {
              className: Ne({
                rootClass: "ui-automations-list-table__skeleton",
                stylexStyles: [rj(), QKt()],
                className: "automations-list-table__skeleton automations-list-table__skeleton--medium"
              }).className
            })
          }), vo(S3, {
            cellClassName: "automations-list-table__cell--author",
            cellStyle: tee(),
            children: m1("span", {
              className: "ui-78zum5 ui-euugli ui-h8yej3 ui-6s0dn4 ui-pkkfsy",
              children: [vo("span", {
                className: Ne({
                  rootClass: "ui-automations-list-table__skeleton",
                  stylexStyles: [rj(), QKt()],
                  className: "automations-list-table__skeleton automations-list-table__skeleton--medium"
                }).className
              }), vo("span", {
                className: Ne({
                  rootClass: "ui-automations-list-table__skeleton",
                  stylexStyles: [rj(), fFe()],
                  className: "automations-list-table__skeleton automations-list-table__skeleton--short"
                }).className
              })]
            })
          }), vo(S3, {
            cellClassName: "automations-list-table__cell--status",
            cellStyle: nee(),
            children: vo("span", {
              className: Ne({
                rootClass: "ui-automations-list-table__skeleton",
                stylexStyles: [rj(), fFe()],
                className: "automations-list-table__skeleton automations-list-table__skeleton--short"
              }).className
            })
          }), vo(S3, {
            cellClassName: "automations-list-table__cell--tools",
            cellStyle: ree(),
            children: vo("span", {
              className: Ne({
                rootClass: "ui-automations-list-table__skeleton",
                stylexStyles: [rj(), fFe()],
                className: "automations-list-table__skeleton automations-list-table__skeleton--short"
              }).className
            })
          })]
        }), vo(S3, {
          cellClassName: "automations-list-table__cell--actions automations-list-table__cell--right",
          cellStyle: [eee(), cFe()],
          children: vo("span", {
            className: Ne({
              rootClass: "ui-automations-list-table__skeleton",
              stylexStyles: [rj(), Ezr()],
              className: "automations-list-table__skeleton automations-list-table__skeleton--action"
            }).className
          })
        })]
      }, Q))
    })]
  }) : H.length === 0 ? m1("div", {
    className: Ne({
      rootClass: "ui-automations-list-table__empty",
      stylexStyles: VKt(),
      className: "automations-list-table__empty"
    }).className,
    children: [vo("div", {
      className: Ne({
        rootClass: "ui-automations-list-table__empty-title",
        stylexStyles: KKt(),
        className: "automations-list-table__empty-title"
      }).className,
      children: _ ? "No Results Found" : k.emptyTitle
    }), !_ && m1(PKn, {
      children: [vo("div", {
        className: Ne({
          rootClass: "ui-automations-list-table__empty-description",
          stylexStyles: ZKt(),
          className: "automations-list-table__empty-description"
        }).className,
        children: k.emptyDescription ?? Tzr.emptyDescription
      }), k.showEmptyCreateButton !== !1 && (u !== void 0 ? vo($a, {
        render: vo("a", {
          href: u,
          onClick: Q => {
            p !== void 0 && tXt(Q) && (Q.preventDefault(), p());
          }
        }),
        nativeButton: !1,
        className: Ne({
          rootClass: "ui-automations-list-table__empty-button",
          stylexStyles: uFe(),
          className: "automations-list-table__empty-button"
        }).className,
        rounded: !0,
        size: "md",
        variant: "outline",
        children: eXt(k.createButton)
      }) : p !== void 0 ? vo($a, {
        className: Ne({
          rootClass: "ui-automations-list-table__empty-button",
          stylexStyles: uFe(),
          className: "automations-list-table__empty-button"
        }).className,
        onClick: p,
        rounded: !0,
        size: "md",
        variant: "outline",
        children: eXt(k.createButton)
      }) : null)]
    })]
  }) : m1("div", {
    className: Ne({
      rootClass: "ui-automations-list",
      stylexStyles: BKt(),
      className: "automations-list"
    }).className,
    "data-vr": "automations-list",
    children: [m1("div", {
      className: Ne({
        rootClass: "ui-automations-list-table",
        stylexStyles: iFe(),
        className: "automations-list-table"
      }).className,
      children: [vo(nXt, {
        nameColumnLabel: k.nameColumn,
        showModelColumn: j
      }), vo("div", {
        className: Ne({
          rootClass: "ui-automations-list-table__rows",
          stylexStyles: mFe(),
          className: "automations-list-table__rows"
        }).className,
        children: K.map(Q => {
          const ce = l?.(Q),
            de = i(() => a(Q), "navigateToAgent");
          return m1("div", {
            className: Wr(Ne({
              rootClass: "ui-automations-list-table__row",
              stylexStyles: [f1e(), JKt()],
              className: "automations-list-table__row automations-list-table__row--linked"
            }).className, "ui--default-marker"),
            "data-automations-list-row": "",
            children: [vo("div", {
              className: Ne({
                rootClass: "ui-automations-list-table__row-divider",
                stylexStyles: dFe(),
                className: "automations-list-table__row-divider"
              }).className,
              "data-automations-list-row-divider": ""
            }), m1(Fzr, {
              href: ce,
              onNavigate: de,
              children: [vo(S3, {
                cellClassName: "automations-list-table__cell--name-with-status automations-list-table__cell--primary",
                cellStyle: [oFe(), sFe()],
                children: vo("span", {
                  className: Ne({
                    rootClass: "ui-automations-list-table__name-text",
                    stylexStyles: YKt(),
                    className: "automations-list-table__name-text"
                  }).className,
                  children: Q.name || "Untitled"
                })
              }), m1(gFe, {
                children: [$ !== void 0 && vo(S3, {
                  cellClassName: "automations-list-table__cell--model",
                  cellStyle: lFe(),
                  children: vo(Lzr, {
                    agent: Q,
                    getModelDisplayName: $
                  })
                }), vo(S3, {
                  cellClassName: "automations-list-table__cell--author",
                  cellStyle: tee(),
                  title: Q.ownerName,
                  children: vo(jzr, {
                    agent: Q
                  })
                }), vo(S3, {
                  cellClassName: "automations-list-table__cell--status",
                  cellStyle: nee(),
                  children: vo(Dzr, {
                    enabled: Q.enabled
                  })
                }), vo(S3, {
                  cellClassName: "automations-list-table__cell--tools",
                  cellStyle: ree(),
                  children: vo(Mzr, {
                    agent: Q,
                    themeTypeMapping: I
                  })
                })]
              })]
            }), vo(S3, {
              cellClassName: "automations-list-table__cell--actions automations-list-table__cell--right",
              cellStyle: [eee(), cFe()],
              children: vo("span", {
                className: Ne({
                  rootClass: "ui-automations-list-table__actions",
                  stylexStyles: qKt(),
                  className: "automations-list-table__actions"
                }).className,
                children: (() => {
                  const pe = le(Q),
                    ye = s !== void 0 ? 3 : void 0;
                  return A !== void 0 ? A({
                    agent: Q,
                    items: pe,
                    separatorBeforeIndex: ye
                  }) : vo(s1e, {
                    items: pe,
                    separatorBeforeIndex: ye
                  });
                })()
              })
            })]
          }, Q.automationId);
        })
      })]
    }), X && vo(IVt, {
      className: Ne({
        rootClass: "ui-automations-list-pagination",
        stylexStyles: xzr(),
        className: "automations-list-pagination"
      }).className,
      currentPage: V,
      onPageChange: B,
      pageSize: x,
      totalItems: H.length,
      totalPages: Z
    })]
  });
}
i(rXt, "AsyncAgentsList"), Aa();
function B$(r) {
  const e = w1i(26);
  let a, s, l, u, p, m, b, g, _;
  e[0] !== r ? ({
    className: a,
    variant: g,
    size: _,
    ref: m,
    disabled: s,
    startIcon: b,
    endIcon: l,
    inputGroupRootStyle: u,
    ...p
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g, e[9] = _) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8], _ = e[9]);
  const k = g === void 0 ? "default" : g,
    x = _ === void 0 ? "lg" : _;
  let C;
  e[10] !== b ? (C = b != null && EEt(Xy.Icon, {
    name: b
  }), e[10] = b, e[11] = C) : C = e[11];
  let E;
  e[12] !== p || e[13] !== m ? (E = EEt(Xy.Input, {
    ref: m,
    ...p
  }), e[12] = p, e[13] = m, e[14] = E) : E = e[14];
  let A;
  e[15] !== l ? (A = l != null && EEt(Xy.Icon, {
    name: l
  }), e[15] = l, e[16] = A) : A = e[16];
  let $;
  return e[17] !== a || e[18] !== s || e[19] !== u || e[20] !== x || e[21] !== C || e[22] !== E || e[23] !== A || e[24] !== k ? ($ = _1i(Xy.Root, {
    className: a,
    rootStyle: u,
    variant: k,
    size: x,
    disabled: s,
    children: [C, E, A]
  }), e[17] = a, e[18] = s, e[19] = u, e[20] = x, e[21] = C, e[22] = E, e[23] = A, e[24] = k, e[25] = $) : $ = e[25], $;
}
i(B$, "Input"), Li();
var c$i = {
  base: {
    k1xSpc: "ui-78zum5",
    kGNEyG: "ui-6s0dn4",
    kOIVth: "ui-11twubx",
    kZKoxP: "ui-1fgtraw",
    $$css: !0
  }
};
function Ozr() {
  return c$i.base;
}
i(Ozr, "automationsCompactSearchStyleForProps");
var l$i = {
  base: {
    kfzvcC: "ui-47corl",
    kSiTet: "ui-byyjgo",
    $$css: !0
  }
};
function zzr() {
  return l$i.base;
}
i(zzr, "automationsCompactSearchDisabledStyleForProps");
var iXt = {
  base: {
    ksgyBz: "ui-11djd58",
    $$css: !0
  },
  visible: {
    k33iCy: "ui-npuxes",
    $$css: !0
  },
  hidden: {
    k33iCy: "ui-lshs6z",
    $$css: !0
  }
};
function Bzr() {
  return iXt.base;
}
i(Bzr, "automationsCompactSearchClearStyleForProps");
var u$i = {
  base: {
    kmuXW: "ui-2lah0s",
    kMwMTN: "ui-1mh7f6w",
    $$css: !0
  }
};
function qzr() {
  return u$i.base;
}
i(qzr, "automationsCompactSearchIconStyleForProps");
var d$i = {
  base: {
    kzqmXN: "ui-ifkd7f",
    kEafiO: "ui-972fbf",
    kPef9Z: "ui-1ejq31n",
    kWqL5O: "ui-gfja2r",
    kSWEuD: "ui-11pwa6s",
    kt9PQ7: "ui-1qhh985",
    kfdmCh: "ui-1sy0etr",
    kZ1KPB: "ui-yj58a3",
    k4WBpm: "ui-1b16gh4",
    kLKAdn: "ui-exx8yu",
    kpe85a: "ui-1xpa7k",
    kGO01o: "ui-18d9i69",
    kE3dHu: "ui-1uhho1l",
    kWkggS: "ui-jbqb8w",
    kMwMTN: "ui-1wd3ewq",
    kMv6JI: "ui-jb2p0i",
    kGuDYH: "ui-4z9k3i",
    kLWn49: "ui-d4r4e8",
    kI3sdo: "ui-1a2a7pz",
    k8Qsv1: "ui-ompknl",
    $$css: !0
  }
};
function Uzr() {
  return d$i.base;
}
i(Uzr, "automationsCompactSearchInputStyleForProps");
var p$i = {
  base: {
    kzqmXN: "ui-q1dxzn",
    k7Eaqz: "ui-1i9suas",
    ks0D6T: "ui-18qnofl",
    $$css: !0
  }
};