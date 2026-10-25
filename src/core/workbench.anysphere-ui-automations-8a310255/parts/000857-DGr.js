function DGr(r) {
  const e = zKn(111),
    {
      onDismiss: a,
      isTopOfStack: s,
      title: l,
      description: u,
      descriptionRenderingMode: p,
      presentation: m,
      destructiveAction: b,
      suggestedAction: g,
      normalAction: _,
      regretAction: k,
      focusRegretAction: x
    } = r,
    C = s === void 0 ? !0 : s,
    E = p === void 0 ? "plain" : p,
    A = m === void 0 ? "default" : m,
    $ = x === void 0 ? !1 : x,
    [I, R] = $Et(!0),
    [M, P] = $Et(null),
    [j, L] = $Et("");
  let z;
  e[0] !== a ? (z = i(() => {
    R(!1), a();
  }, "t5"), e[0] = a, e[1] = z) : z = e[1];
  const B = z;
  let F;
  e[2] !== B ? (F = i(Gt => ({
    dismiss: B,
    setIsLoading: i(vn => {
      P(vn ? Gt : null);
    }, "setIsLoading")
  }), "t6"), e[2] = B, e[3] = F) : F = e[3];
  const q = F;
  let H;
  e[4] !== a ? (H = i(Gt => {
    Gt || (R(!1), a());
  }, "t7"), e[4] = a, e[5] = H) : H = e[5];
  const Z = H;
  let V;
  e[6] !== k ? (V = k ?? {
    label: "Cancel"
  }, e[6] = k, e[7] = V) : V = e[7];
  const K = V,
    X = b?.doubleConfirm?.text,
    J = X != null && X !== "",
    te = BKn(null),
    ne = BKn(null),
    ie = M !== null;
  let W;
  e: {
    if (g) {
      let Gt;
      e[8] !== g ? (Gt = {
        action: g,
        type: "suggested"
      }, e[8] = g, e[9] = Gt) : Gt = e[9], W = Gt;
      break e;
    }
    if (b) {
      let Gt;
      e[10] !== b ? (Gt = {
        action: b,
        type: "destructive"
      }, e[10] = b, e[11] = Gt) : Gt = e[11], W = Gt;
      break e;
    }
    if (_) {
      let Gt;
      e[12] !== _ ? (Gt = {
        action: _,
        type: "normal"
      }, e[12] = _, e[13] = Gt) : Gt = e[13], W = Gt;
      break e;
    }
    W = void 0;
  }
  const oe = W;
  let le;
  e[14] !== j || e[15] !== X || e[16] !== ie || e[17] !== q ? (le = i(async (Gt, vn) => {
    if (!Gt || ie || X != null && X !== "" && vn === "destructive" && j !== X) return;
    const Bn = q(vn);
    if (!Gt.action) {
      Bn.dismiss();
      return;
    }
    try {
      const pr = Gt.action(Bn);
      pr instanceof Promise && (await pr);
    } catch (pr) {
      const on = pr;
      throw Bn.setIsLoading(!1), on;
    }
  }, "t10"), e[14] = j, e[15] = X, e[16] = ie, e[17] = q, e[18] = le) : le = e[18];
  const Q = le;
  let ce;
  e[19] !== b || e[20] !== j || e[21] !== X || e[22] !== ie || e[23] !== Q ? (ce = i(Gt => {
    Gt.key !== "Enter" || Gt.nativeEvent.isComposing || Gt.defaultPrevented || ie || !b || j !== X || (Gt.preventDefault(), Gt.stopPropagation(), Q(b, "destructive"));
  }, "t11"), e[19] = b, e[20] = j, e[21] = X, e[22] = ie, e[23] = Q, e[24] = ce) : ce = e[24];
  const de = ce;
  let pe;
  e[25] !== $ || e[26] !== J || e[27] !== I ? (pe = i(Gt => {
    if (!(!Gt || !I)) {
      if (J) {
        queueMicrotask(() => {
          te.current?.focus({
            preventScroll: !0
          });
        });
        return;
      }
      ($ ? ne.current ?? Gt : Gt).focus({
        preventScroll: !0
      });
    }
  }, "t12"), e[25] = $, e[26] = J, e[27] = I, e[28] = pe) : pe = e[28];
  const ye = pe;
  let ue, ge;
  e[29] !== j || e[30] !== X || e[31] !== K || e[32] !== oe || e[33] !== $ || e[34] !== ie || e[35] !== I || e[36] !== C || e[37] !== Q ? (ue = i(() => {
    if (!I || !C) return;
    const Gt = i(vn => {
      if (ie || vn.defaultPrevented || vn.key !== "Escape" && vn.key !== "Enter") return;
      const On = i(() => {
        vn.preventDefault(), vn.stopPropagation(), vn.stopImmediatePropagation(), Q(K, "regret");
      }, "runRegret");
      if (vn.key === "Escape") {
        On();
        return;
      }
      if (vn.isComposing) return;
      const Bn = vn.target;
      if (!(Bn instanceof HTMLElement && (Bn.tagName === "INPUT" || Bn.tagName === "TEXTAREA" || Bn.tagName === "SELECT" || Bn.isContentEditable || Bn.closest("button, a[href], [role='button'], [role='link'], [role='menuitem']")))) {
        if ($) {
          if (Bn instanceof HTMLElement && Bn.closest(zNi)) return;
          On();
          return;
        }
        if (oe) {
          if (oe.type === "destructive") {
            const pr = X;
            if (pr != null && pr !== "" && j !== pr) return;
          }
          vn.preventDefault(), vn.stopPropagation(), vn.stopImmediatePropagation(), Q(oe.action, oe.type);
        }
      }
    }, "onDocumentKeyDown");
    return document.addEventListener("keydown", Gt, !0), () => {
      document.removeEventListener("keydown", Gt, !0);
    };
  }, "t13"), ge = [j, X, K, oe, $, ie, I, C, Q], e[29] = j, e[30] = X, e[31] = K, e[32] = oe, e[33] = $, e[34] = ie, e[35] = I, e[36] = C, e[37] = Q, e[38] = ue, e[39] = ge) : (ue = e[38], ge = e[39]), L1i(ue, ge);
  const we = oe !== void 0 && !$ ? "\u23CE" : void 0,
    Ce = _ !== void 0 || b !== void 0 || g !== void 0,
    Ae = A === "instruction";
  let Se;
  e[40] !== u || e[41] !== E || e[42] !== Ae ? (Se = E === "markdown" && typeof u == "string" ? Py(sYt, {
    customComponents: FNi,
    generatedChildStyles: Ae ? ONi : void 0,
    normalized: !0,
    size: "md",
    stylexStyles: Ae ? l6.markdownInheritColor : void 0,
    children: u
  }) : u, e[40] = u, e[41] = E, e[42] = Ae, e[43] = Se) : Se = e[43];
  const je = Se;
  let He;
  e[44] !== Ae ? (He = TGr({
    instruction: Ae
  }), e[44] = Ae, e[45] = He) : He = e[45];
  const Ue = He;
  let et;
  e[46] === Symbol.for("react.memo_cache_sentinel") ? (et = _n($Gr()), e[46] = et) : et = e[46];
  const ut = et;
  let nt;
  e[47] === Symbol.for("react.memo_cache_sentinel") ? (nt = _n(RGr()), e[47] = nt) : nt = e[47];
  const Ve = nt;
  let Ie;
  e[48] === Symbol.for("react.memo_cache_sentinel") ? (Ie = _n(MGr()), e[48] = Ie) : Ie = e[48];
  const De = Ie;
  let Ze;
  e[49] === Symbol.for("react.memo_cache_sentinel") ? (Ze = _n(PGr()), e[49] = Ze) : Ze = e[49];
  const Ge = Ze;
  let at;
  e[50] === Symbol.for("react.memo_cache_sentinel") ? (at = _n(IGr()), e[50] = at) : at = e[50];
  const Me = at;
  let We;
  e[51] === Symbol.for("react.memo_cache_sentinel") ? (We = _n(NGr()), e[51] = We) : We = e[51];
  const re = We,
    Je = !ie,
    rt = Ae ? "instruction" : void 0,
    lt = J ? -1 : 0,
    Fe = Ae ? "tertiary" : void 0;
  let ze;
  e[52] !== Fe || e[53] !== l ? (ze = Py(rd.Title, {
    color: Fe,
    children: l
  }), e[52] = Fe, e[53] = l, e[54] = ze) : ze = e[54];
  let Re;
  e[55] !== u || e[56] !== Ue || e[57] !== Ae || e[58] !== je ? (Re = !Ae && u != null && Py(rd.Description, {
    rootStyle: Ue,
    children: je
  }), e[55] = u, e[56] = Ue, e[57] = Ae, e[58] = je, e[59] = Re) : Re = e[59];
  let vt;
  e[60] !== ze || e[61] !== Re ? (vt = Py(rd.Header, {
    children: Hz(rd.HeaderLead, {
      children: [ze, Re]
    })
  }), e[60] = ze, e[61] = Re, e[62] = vt) : vt = e[62];
  let Rt;
  e[63] !== u || e[64] !== Ue || e[65] !== Ae || e[66] !== je ? (Rt = Ae && u != null && Py(rd.Content, {
    className: ut.className,
    style: ut.style,
    children: Py(rd.Description, {
      as: "div",
      rootStyle: Ue,
      children: je
    })
  }), e[63] = u, e[64] = Ue, e[65] = Ae, e[66] = je, e[67] = Rt) : Rt = e[67];
  let ht;
  e[68] !== j || e[69] !== X || e[70] !== de || e[71] !== J ? (ht = J && Hz("div", {
    className: Ve.className,
    style: Ve.style,
    children: [Py(xo, {
      color: "secondary",
      size: "md",
      children: Hz("span", {
        className: De.className,
        style: De.style,
        children: ["Please type", " ", Py("span", {
          className: Ge.className,
          style: Ge.style,
          children: X
        }), " ", "to confirm this operation."]
      })
    }), Py(B$, {
      "aria-label": "Confirmation input",
      onChange: Gt => L(Gt.target.value),
      onKeyDown: de,
      placeholder: X,
      ref: te,
      size: "lg",
      tabIndex: 0,
      value: j
    })]
  }), e[68] = j, e[69] = X, e[70] = de, e[71] = J, e[72] = ht) : ht = e[72];
  const wt = Me.className,
    dn = Me.style;
  let Vt;
  e[73] !== K.tone ? (Vt = {
    tone: K.tone,
    variant: "ghost"
  }, e[73] = K.tone, e[74] = Vt) : Vt = e[74];
  let bn;
  e[75] !== q ? (bn = q("regret"), e[75] = q, e[76] = bn) : bn = e[76];
  const St = M === "regret";
  let qt;
  e[77] !== j || e[78] !== X || e[79] !== K || e[80] !== ie || e[81] !== Vt || e[82] !== bn || e[83] !== St ? (qt = Py(v1e, {
    action: K,
    actionType: "regret",
    buttonProps: Vt,
    buttonRef: ne,
    doubleConfirmInput: j,
    doubleConfirmText: X,
    helpers: bn,
    isAnyLoading: ie,
    isSelfLoading: St,
    kbs: "Esc"
  }), e[77] = j, e[78] = X, e[79] = K, e[80] = ie, e[81] = Vt, e[82] = bn, e[83] = St, e[84] = qt) : qt = e[84];
  let fn;
  e[85] !== b || e[86] !== j || e[87] !== X || e[88] !== oe?.type || e[89] !== we || e[90] !== Ce || e[91] !== ie || e[92] !== M || e[93] !== q || e[94] !== _ || e[95] !== g ? (fn = Ce && Hz("div", {
    className: re.className,
    style: re.style,
    children: [Py(v1e, {
      action: _,
      actionType: "normal",
      buttonProps: {
        tone: _?.tone,
        variant: "ghost"
      },
      doubleConfirmInput: j,
      doubleConfirmText: X,
      helpers: q("normal"),
      isAnyLoading: ie,
      isSelfLoading: M === "normal",
      kbs: oe?.type === "normal" ? we : void 0
    }), Py(v1e, {
      action: b,
      actionType: "destructive",
      buttonProps: {
        tone: b?.tone ?? "danger",
        variant: "primary"
      },
      doubleConfirmInput: j,
      doubleConfirmText: X,
      helpers: q("destructive"),
      isAnyLoading: ie,
      isSelfLoading: M === "destructive",
      kbs: oe?.type === "destructive" ? we : void 0
    }), Py(v1e, {
      action: g,
      actionType: "suggested",
      buttonProps: jGr(g),
      doubleConfirmInput: j,
      doubleConfirmText: X,
      helpers: q("suggested"),
      isAnyLoading: ie,
      isSelfLoading: M === "suggested",
      kbs: oe?.type === "suggested" ? we : void 0
    })]
  }), e[85] = b, e[86] = j, e[87] = X, e[88] = oe?.type, e[89] = we, e[90] = Ce, e[91] = ie, e[92] = M, e[93] = q, e[94] = _, e[95] = g, e[96] = fn) : fn = e[96];
  let Rn;
  e[97] !== qt || e[98] !== fn ? (Rn = Py(rd.Footer, {
    children: Hz("div", {
      className: wt,
      style: dn,
      children: [qt, fn]
    })
  }), e[97] = qt, e[98] = fn, e[99] = Rn) : Rn = e[99];
  let Hn;
  return e[100] !== ye || e[101] !== Z || e[102] !== I || e[103] !== Je || e[104] !== rt || e[105] !== lt || e[106] !== vt || e[107] !== Rt || e[108] !== ht || e[109] !== Rn ? (Hn = Hz(rd, {
    closeOnBackdropClick: Je,
    closeOnEscape: !1,
    "data-presentation": rt,
    dialogRootTabIndex: lt,
    initialFocus: -1,
    onOpenChange: Z,
    open: I,
    ref: ye,
    size: "lg",
    children: [vt, Rt, ht, Rn]
  }), e[100] = ye, e[101] = Z, e[102] = I, e[103] = Je, e[104] = rt, e[105] = lt, e[106] = vt, e[107] = Rt, e[108] = ht, e[109] = Rn, e[110] = Hn) : Hn = e[110], Hn;
}
i(DGr, "AlertDialog"), Aa(), Li();
function FGr(r) {
  return r === !1 ? "creator" : "self";
}
i(FGr, "getPerspective");
function OGr(r) {
  return r === "creator" ? "the creator" : "you";
}
i(OGr, "getSubjectLabel");
function zGr(r) {
  return r === "creator" ? "The creator" : "You";
}
i(zGr, "getOwnerDeleteLabel");
function aee(r, e) {
  const a = OGr(e),
    s = zGr(e);
  switch (r) {
    case "private":
      return [`Runs as ${a} for billing and connected integrations`, `Only ${a} can edit it`, "Team admins can still view, disable, or delete it"];
    case "team_visible":
      return [`Runs as ${a} for billing and connected integrations`, "Everyone on your team can view it", `Only ${a} can edit it`, "Team admins can still disable or delete it"];
    case "team_editable_user":
      return [`Runs as ${a} for billing and connected integrations`, "Everyone on your team can edit or disable it", `Only ${a} can add MCP tools that authenticate as ${a}`, `${s} and team admins can delete it`];
    case "team_editable":
      return ["Runs as your team's service account for billing and connected integrations", "Everyone on your team can edit or disable it", `${s} and team admins can delete it`];
    case "team":
      return ["Runs as your team's service account for billing and connected integrations", "Everyone on your team can view it", "Only team admins can edit or disable it", `${s} and team admins can delete it`];
    default:
      return r;
  }
}
i(aee, "getDetails");
function BGr(r, e) {
  const a = FGr(e?.viewerIsOwner);
  switch (r) {
    case "private":
      return {
        buttonLabel: "Private",
        menuLabel: "Private",
        dialogTitle: "Make automation private?",
        confirmLabel: "Make private",
        group: "user",
        iconName: "lock",
        details: aee(r, a)
      };
    case "team_visible":
      return {
        buttonLabel: "Team viewable",
        menuLabel: "Team viewable",
        dialogTitle: "Make automation team viewable?",
        confirmLabel: "Make team viewable",
        group: "user",
        iconName: "eye",
        details: aee(r, a)
      };
    case "team_editable_user":
      return {
        buttonLabel: "Team editable",
        menuLabel: "Team editable",
        dialogTitle: "Make automation team editable?",
        confirmLabel: "Make team editable",
        group: "user",
        iconName: "pencil-square",
        details: aee(r, a)
      };
    case "team_editable":
      return {
        buttonLabel: "Team editable (service account)",
        menuLabel: "Team editable",
        dialogTitle: "Make automation team editable with a service account?",
        confirmLabel: "Make team editable",
        group: "service_account",
        iconName: "pencil-square",
        details: aee(r, a)
      };
    case "team":
      return {
        buttonLabel: "Admin editable",
        menuLabel: "Admin editable",
        dialogTitle: "Make automation admin editable?",
        confirmLabel: "Make admin editable",
        group: "service_account",
        iconName: "people",
        details: aee(r, a)
      };
    default:
      return r;
  }
}
i(BGr, "getAutomationScopeCopy");
function qGr(r, e) {
  return r === "service_account" ? "Run as service account" : e?.viewerIsOwner === !1 ? "Run as creator" : "Run as you";
}
i(qGr, "getAutomationScopeGroupLabel");
function UGr(r) {
  switch (r) {
    case "private":
    case "team_visible":
    case "team_editable_user":
      return "me";
    case "team":
    case "team_editable":
      return "service_account";
    default:
      return r;
  }
}
i(UGr, "deriveRunAs");
function NFe(r) {
  switch (r) {
    case "private":
      return "private";
    case "team_visible":
    case "team":
      return "members_can_view";
    case "team_editable_user":
    case "team_editable":
      return "members_can_edit";
    default:
      return r;
  }
}
i(NFe, "deriveAccessLevel");
var BNi = {
    private: "team",
    team_visible: "team",
    team_editable_user: "team_editable",
    team: "team",
    team_editable: "team_editable"
  },
  qNi = {
    private: "private",
    team_visible: "team_visible",
    team_editable_user: "team_editable_user",
    team: "team_visible",
    team_editable: "team_editable_user"
  },
  UNi = {
    private: "private",
    team_visible: "private",
    team_editable_user: "private",
    team: "private",
    team_editable: "private"
  },
  GNi = {
    private: "team_visible",
    team_visible: "team_visible",
    team_editable_user: "team_visible",
    team: "team",
    team_editable: "team"
  },
  WNi = {
    private: "team_editable_user",
    team_visible: "team_editable_user",
    team_editable_user: "team_editable_user",
    team: "team_editable",
    team_editable: "team_editable"
  },
  HNi = {
    base: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kOIVth: "ui-11twubx",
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
      kLKAdn: "ui-oyc9vk",
      kpe85a: "ui-1jkygx",
      kGO01o: "ui-2lprc",
      kE3dHu: "ui-1o7kk3e",
      $$css: !0
    }
  };
function GGr() {
  return HNi.base;
}
i(GGr, "automationsScopeChangeAlertCardStyleForProps");
var VNi = {
  base: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-wqrd8w",
    $$css: !0
  }
};
function WGr() {
  return VNi.base;
}
i(WGr, "automationsScopeChangeAlertDescriptionStyleForProps");
var ZNi = {
  base: {
    k1xSpc: "ui-78zum5",
    kGNEyG: "ui-6s0dn4",
    kOIVth: "ui-1dbef6d",
    $$css: !0
  }
};
function HGr() {
  return ZNi.base;
}
i(HGr, "automationsScopeChangeAlertTransitionStyleForProps");
function cYt(r) {
  switch (r) {
    case "private":
      return "Private";
    case "members_can_view":
      return "Members Can View";
    case "members_can_edit":
      return "Members Can Edit";
  }
}
i(cYt, "getAccessLabel");
function VGr(r) {
  const e = OKn(5),
    {
      currentScope: a,
      targetScope: s
    } = r;
  let l;
  if (e[0] !== a || e[1] !== s) {
    const u = NFe(a),
      p = NFe(s);
    let m;
    e[3] === Symbol.for("react.memo_cache_sentinel") ? (m = Ne({
      rootClass: "ui-automations-scope-change-alert__description",
      stylexStyles: WGr(),
      className: "automations-scope-change-alert__description"
    }), e[3] = m) : m = e[3];
    let b;
    e[4] === Symbol.for("react.memo_cache_sentinel") ? (b = Vz(xo, {
      size: "md",
      color: "secondary",
      children: "Service account automations must be visible to your team"
    }), e[4] = b) : b = e[4], l = REt("div", {
      className: m.className,
      children: [b, u !== p && REt("div", {
        className: Ne({
          rootClass: "ui-automations-scope-change-alert__card",
          stylexStyles: GGr(),
          className: "automations-scope-change-alert__card"
        }).className,
        children: [Vz(xo, {
          size: "sm",
          color: "tertiary",
          children: "Access"
        }), REt("div", {
          className: Ne({
            rootClass: "ui-automations-scope-change-alert__transition",
            stylexStyles: HGr(),
            className: "automations-scope-change-alert__transition"
          }).className,
          children: [Vz(xo, {
            size: "md",
            color: "quaternary",
            children: cYt(u)
          }), Vz(Mn, {
            name: "arrow-right",
            size: 14,
            color: "tertiary"
          }), Vz(xo, {
            size: "md",
            color: "primary",
            children: cYt(p)
          })]
        })]
      })]
    }), e[0] = a, e[1] = s, e[2] = l;
  } else l = e[2];
  return l;
}
i(VGr, "ScopeChangeDescription");
function lYt(r) {
  const e = OKn(10),
    {
      onDismiss: a,
      onConfirm: s,
      currentScope: l,
      targetScope: u
    } = r;
  let p;
  e[0] !== l || e[1] !== u ? (p = Vz(VGr, {
    currentScope: l,
    targetScope: u
  }), e[0] = l, e[1] = u, e[2] = p) : p = e[2];
  let m;
  e[3] !== s ? (m = {
    label: "Update Access",
    variant: "secondary",
    action: i(() => {
      s();
    }, "action")
  }, e[3] = s, e[4] = m) : m = e[4];
  let b;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    label: "Cancel"
  }, e[5] = b) : b = e[5];
  let g;
  return e[6] !== a || e[7] !== p || e[8] !== m ? (g = Vz(DGr, {
    onDismiss: a,
    title: "Update Automation Access?",
    description: p,
    suggestedAction: m,
    regretAction: b
  }), e[6] = a, e[7] = p, e[8] = m, e[9] = g) : g = e[9], g;
}
i(lYt, "WebhookScopeChangeConfirmModal");
function uYt(r) {
  return r !== void 0 && r.trim().length > 0;
}
i(uYt, "nonBlank");
function dYt(r) {
  return uYt(r.detail) ? {
    message: r.detail,
    source: "detail"
  } : r.error instanceof Error && uYt(r.error.message) ? {
    message: r.error.message,
    source: "error"
  } : {
    message: r.fallback,
    source: "fallback"
  };
}
i(dYt, "resolveAutomationsEdgeError");
function k1e(r) {
  return r.repoConfig !== void 0 && r.repoConfig.repos.length === 0 && r.environmentJsonIsBlank;
}
i(k1e, "isHiddenNoRepoAutomationEnvironmentOption");
function ZGr(r, e) {
  const a = new Set(e.map(u => u.id).filter(u => u !== void 0)),
    s = new Set(e.filter(u => u.id === void 0).map(u => u.name.trim()).filter(Boolean)),
    l = new Map();
  for (const u of r) (a.has(String(u.id)) || s.has(u.name)) && l.set(u.id, u);
  return [...l.values()];
}
i(ZGr, "matchMcpServersByAuthRefs");
var A1 = {
    gitPr: {
      type: "gitPr",
      label: "Open Pull Request",
      description: "Allows the agent to open a pull request with its changes",
      group: "sourceControl",
      defaultEnabled: !1
    },
    prComment: {
      type: "prComment",
      label: "Comment on Pull Request",
      description: "Allows the agent to comment on the triggering pull request",
      group: "sourceControl",
      defaultEnabled: !1
    },
    requestReviewers: {
      type: "requestReviewers",
      label: "Request Reviewers",
      description: "Allows the agent to request reviewers on a pull request",
      group: "sourceControl",
      defaultEnabled: !1
    },
    slack: {
      type: "slack",
      label: "Send to Slack",
      description: "Allows the agent to send messages to Slack",
      group: "slack",
      defaultEnabled: !1
    },
    readSlack: {
      type: "readSlack",
      label: "Read Public Slack Channels",
      description: "Allows the agent to list and read messages from public Slack channels",
      group: "slack",
      defaultEnabled: !1
    },
    microsoftTeams: {
      type: "microsoftTeams",
      label: "Send to Microsoft Teams",
      description: "Allows the agent to send messages to Microsoft Teams",
      group: "microsoftTeams",
      defaultEnabled: !1
    },
    readMicrosoftTeams: {
      type: "readMicrosoftTeams",
      label: "Read Microsoft Teams Channels",
      description: "Allows the agent to list and read messages from Microsoft Teams channels",
      group: "microsoftTeams",
      defaultEnabled: !1
    },
    mcp: {
      type: "mcp",
      label: "MCP",
      description: "Configure MCP servers for this agent to use as tools",
      group: "custom",
      defaultEnabled: !1
    }
  },
  x1e = ["slack", "readSlack", "microsoftTeams", "readMicrosoftTeams", "prComment", "requestReviewers"],
  pYt = x1e.filter(r => A1[r].defaultEnabled),
  Fq = {
    github: "GitHub",
    gitlab: "GitLab",
    "azure-devops": "Azure DevOps",
    bitbucket: "Bitbucket",
    origin: "Origin"
  };
function mYt(r) {
  return r === "github" || r === "gitlab" || r === "azure-devops" || r === "bitbucket" || r === "origin";
}
i(mYt, "isScmTriggerProvider");
function fYt(r) {
  return r?.startsWith("git-") === !0;
}
i(fYt, "isGitAddTriggerType");
function hYt(r) {
  switch (r) {
    case "team":
    case "team_editable":
    case "team_editable_user":
    case "team_visible":
      return !0;
    case "private":
      return !1;
    default:
      return r;
  }
}
i(hYt, "isTeamAutomationScope");
function oj(r) {
  return r === "team" || r === "team_editable";
}
i(oj, "isServiceAccountVisibilityScope");
function gYt(r) {
  return r === "team_editable_user";
}
i(gYt, "isUserRunTeamEditableVisibilityScope");
var RFe = i(() => {}, "noop"),
  KNi = {
    onSelectCloud: RFe,
    onSelectSelfHosted: RFe,
    onSelectWorker: RFe,
    onSelectPool: RFe
  },
  XNi = {
    gitPr: "gitPr",
    prComment: "prComment",
    slack: "slack",
    microsoftTeams: "microsoftTeams",
    readSlack: "readSlack",
    readMicrosoftTeams: "readMicrosoftTeams",
    mcp: "mcp",
    requestReviewers: "requestReviewers",
    unknown: null
  };
function oee(r) {
  return XNi[r.kind];
}
i(oee, "actionTypeFromDraft");
function U$(r) {
  return {
    id: crypto.randomUUID(),
    action: r
  };
}
i(U$, "newFormState");
function KGr() {
  return U$({
    kind: "gitPr"
  });
}
i(KGr, "createGitPrActionDraftState");
function bYt(r) {
  return U$({
    kind: "prComment",
    minimizePreviousComments: !1,
    allowInlineComments: !1,
    resolveStaleThreads: !1,
    allowApprove: r?.allowApprove ?? !1
  });
}
i(bYt, "createPrCommentActionDraftState");
function XGr(r) {
  const e = r?.channel ?? "";
  return U$({
    kind: "slack",
    channels: e !== "" ? [e] : [],
    generalized: r?.generalized ?? !1,
    respondInThread: !1,
    postAsThread: !1
  });
}
i(XGr, "createSlackActionDraftState");
function yYt(r) {
  return U$({
    kind: "mcp",
    ...(r?.server !== void 0 ? {
      server: r.server
    } : {})
  });
}
i(yYt, "createMcpActionDraftState");
function YGr() {
  return U$({
    kind: "requestReviewers"
  });
}
i(YGr, "createRequestReviewersActionDraftState");
function JGr() {
  return U$({
    kind: "readSlack"
  });
}
i(JGr, "createReadSlackActionDraftState");
function QGr(r) {
  return U$({
    kind: "microsoftTeams",
    tenantId: "",
    teamId: "",
    channelIds: [],
    generalized: r?.generalized ?? !1,
    respondInThread: !1,
    postAsThread: !1
  });
}
i(QGr, "createMicrosoftTeamsActionDraftState");
function eWr() {
  return U$({
    kind: "readMicrosoftTeams"
  });
}
i(eWr, "createReadMicrosoftTeamsActionDraftState");
function C1e(r) {
  switch (r) {
    case "slack":
      return XGr();
    case "gitPr":
      return KGr();
    case "prComment":
      return bYt();
    case "mcp":
      return yYt();
    case "requestReviewers":
      return YGr();
    case "readSlack":
      return JGr();
    case "microsoftTeams":
      return QGr();
    case "readMicrosoftTeams":
      return eWr();
    default:
      {
        const e = r;
        throw new Error(`Unknown action type: ${e}`);
      }
  }
}
i(C1e, "createActionDraftState");
function MFe(r) {
  return r.source ?? "created";
}
i(MFe, "getTriggerDraftFormStateSource");
var YNi = {
  cron: "cron",
  gitPullRequest: "git_pr",
  gitPush: "git_push",
  gitCiCompleted: "git_ci_completed",
  gitLabel: "git_label",
  gitIssueComment: "git_issue_comment",
  gitPullRequestReviewComment: "git_pr_review_comment",
  gitPullRequestReview: "git_pr_review",
  gitReviewThread: "git_review_thread",
  gitWorkflowRun: "git_workflow_run",
  slackMessage: "slack",
  slackReactionAdded: "slack_reaction_added",
  slackChannelCreated: "slack_channel_created",
  microsoftTeamsMessage: "microsoft_teams",
  microsoftTeamsChannelCreated: "microsoft_teams_channel_created",
  linear: "linear",
  webhook: "webhook",
  pagerduty: "pagerduty",
  sentry: "sentry",
  unknown: null
};
function ng(r) {
  return YNi[r.kind];
}
i(ng, "triggerTypeFromDraft");
function wYt(r) {
  return ng(r.trigger)?.startsWith("git_") === !0 || r.unknownWireCase === "git";
}
i(wYt, "isGitTriggerRow");
function qg(r) {
  return {
    id: crypto.randomUUID(),
    trigger: r
  };
}
i(qg, "newFormState");
function see(r) {
  return qg({
    kind: "cron",
    expression: r?.expression ?? ""
  });
}
i(see, "createCronTriggerDraftState");
function _Yt(r) {
  const e = r?.repo ?? "";
  return qg({
    kind: "gitPush",
    repos: e !== "" ? [e] : [],
    userAllowlist: r?.userAllowlist ?? [],
    branch: r?.branch ?? ""
  });
}
i(_Yt, "createGitPushTriggerDraftState");
function Oq(r) {
  return qg({
    kind: "gitPullRequest",
    repos: r?.repos ?? [],
    userAllowlist: r?.userAllowlist ?? [],
    orgs: r?.orgs ?? [],
    ignoreDraftPrs: r?.ignoreDraft ?? !1,
    onlyOnce: r?.onlyOnce ?? !1,
    ...(r?.activityFilter !== void 0 ? {
      activityFilter: r.activityFilter
    } : {}),
    labelName: "",
    commenterAllowlist: [],
    commentContains: "",
    commentContainsIsRegex: !1
  });
}
i(Oq, "createGitPrTriggerDraftState");
function vYt(r) {
  return qg({
    kind: "gitLabel",
    repos: r?.repos ?? [],
    userAllowlist: r?.userAllowlist ?? [],
    labelName: r?.labelName ?? "",
    onAdded: r?.onAdded ?? !0,
    onRemoved: r?.onRemoved ?? !1,
    pullRequests: r?.pullRequests ?? !0,
    issues: r?.issues ?? !1
  });
}
i(vYt, "createGitLabelTriggerDraftState");
function kYt(r) {
  return qg({
    kind: "gitIssueComment",
    repos: r?.repos ?? [],
    userAllowlist: r?.userAllowlist ?? [],
    commenterAllowlist: r?.commenterAllowlist ?? [],
    commentContains: r?.commentContains ?? "",
    commentContainsIsRegex: r?.commentContainsIsRegex ?? !1
  });
}
i(kYt, "createGitIssueCommentTriggerDraftState");
function xYt(r) {
  return qg({
    kind: "gitPullRequestReviewComment",
    repos: r?.repos ?? [],
    userAllowlist: r?.userAllowlist ?? [],
    commenterAllowlist: r?.commenterAllowlist ?? [],
    commentContains: r?.commentContains ?? "",
    commentContainsIsRegex: r?.commentContainsIsRegex ?? !1
  });
}
i(xYt, "createGitPullRequestReviewCommentTriggerDraftState");
function cee(r) {
  return qg({
    kind: "gitPullRequestReview",
    repos: r?.repos ?? [],
    userAllowlist: [],
    onApproved: r?.onApproved ?? !0,
    onChangesRequested: r?.onChangesRequested ?? !1,
    onCommented: r?.onCommented ?? !1
  });
}
i(cee, "createGitPullRequestReviewTriggerDraftState");
function S1e(r) {
  return qg({
    kind: "gitReviewThread",
    repos: r?.repos ?? [],
    userAllowlist: [],
    onResolved: r?.onResolved ?? !0,
    onUnresolved: r?.onUnresolved ?? !1
  });
}
i(S1e, "createGitReviewThreadTriggerDraftState");
function lee(r) {
  return qg({
    kind: "gitWorkflowRun",
    repos: r?.repos ?? [],
    userAllowlist: [],
    workflowNames: r?.workflowNames ?? [],
    branch: r?.branch ?? "",
    conclusion: r?.conclusion ?? "any"
  });
}
i(lee, "createGitWorkflowRunTriggerDraftState");
function CYt(r) {
  return qg({
    kind: "gitCiCompleted",
    repos: r?.repos ?? [],
    userAllowlist: r?.userAllowlist ?? [],
    branch: r?.branch ?? "",
    condition: r?.condition ?? "failure",
    ignoreBaseFailures: r?.ignoreBaseFailures ?? !1
  });
}
i(CYt, "createGitCICompletedTriggerDraftState");
function SYt(r) {
  const e = r?.channel ?? "";
  return qg({
    kind: "slackMessage",
    channels: e !== "" ? [e] : [],
    messageContains: "",
    messageContainsIsRegex: !1,
    blockUnauthenticatedSlackUsers: !1,
    topLevelOnly: !0
  });
}
i(SYt, "createSlackTriggerDraftState");
function EYt(r) {
  return qg({
    kind: "slackChannelCreated",
    channelNameContains: r?.channelNameContains ?? ""
  });
}
i(EYt, "createSlackChannelCreatedTriggerDraftState");
function AYt(r) {
  const e = r?.channel ?? "";
  return qg({
    kind: "slackReactionAdded",
    channels: e !== "" ? [e] : [],
    emojiName: r?.emojiName ?? "",
    blockUnauthenticatedSlackUsers: !1,
    onlyOwnerReactions: !1
  });
}
i(AYt, "createSlackReactionAddedTriggerDraftState");
function TYt() {
  return qg({
    kind: "microsoftTeamsMessage",
    tenantId: "",
    teamIds: [],
    channelIds: [],
    messageContains: "",
    messageContainsIsRegex: !1,
    blockUnauthenticatedTeamsUsers: !1
  });
}
i(TYt, "createMicrosoftTeamsTriggerDraftState");
function $Yt() {
  return qg({
    kind: "microsoftTeamsChannelCreated",
    tenantId: "",
    teamIds: [],
    channelNameContains: ""
  });
}
i($Yt, "createMicrosoftTeamsChannelCreatedTriggerDraftState");
function E1e(r) {
  let e;
  switch (r?.eventType) {
    case "issue_created":
      e = {
        kind: "issueCreated"
      };
      break;
    case "status_changed":
      e = {
        kind: "statusChanged",
        statusIds: r?.statusIds ?? []
      };
      break;
    case "end_of_cycle":
      e = {
        kind: "endOfCycle",
        cycleIds: []
      };
      break;
    default:
      e = {
        kind: "unrecognized"
      };
      break;
  }
  return qg({
    kind: "linear",
    event: e,
    projectIds: r?.projectIds ?? [],
    teamIds: r?.teamIds ?? []
  });
}
i(E1e, "createLinearTriggerDraftState");
var JNi = {
  incident_triggered: "incidentTriggered",
  incident_acknowledged: "incidentAcknowledged",
  incident_resolved: "incidentResolved",
  incident_escalated: "incidentEscalated",
  incident_any: "incidentAny"
};
function zq(r) {
  return qg({
    kind: "pagerduty",
    event: r?.eventType !== void 0 ? JNi[r.eventType] : "incidentAny",
    serviceIds: r?.serviceIds ?? []
  });
}
i(zq, "createPagerDutyTriggerDraftState");
var QNi = {
  issue_created: "issueCreated",
  issue_resolved: "issueResolved",
  issue_assigned: "issueAssigned",
  issue_archived: "issueArchived",
  issue_unresolved: "issueUnresolved",
  issue_any: "issueAny"
};
function sj(r) {
  return qg({
    kind: "sentry",
    event: r?.eventType !== void 0 ? QNi[r.eventType] : "issueAny",
    projectIds: r?.projectIds ?? []
  });
}
i(sj, "createSentryTriggerDraftState");
function IYt() {
  return qg({
    kind: "webhook"
  });
}
i(IYt, "createWebhookTriggerDraftState"), gB();
var A1e = {
  enabled: !1,
  workerName: void 0,
  workspacePath: void 0,
  poolName: void 0,
  poolRepoLabel: void 0
};
function tWr(r, e) {
  switch (e.type) {
    case "selectCloud":
      return A1e;
    case "selectSelfHosted":
      return {
        enabled: !0,
        workerName: void 0,
        workspacePath: void 0,
        poolName: void 0,
        poolRepoLabel: void 0
      };
    case "selectWorker":
      return {
        enabled: !0,
        workerName: e.name,
        workspacePath: e.workspacePath,
        poolName: void 0,
        poolRepoLabel: void 0
      };
    case "selectPool":
      return {
        enabled: !0,
        workerName: void 0,
        workspacePath: void 0,
        poolName: e.poolName,
        poolRepoLabel: e.poolRepoLabel
      };
    case "load":
      return {
        ...r,
        ...e.state
      };
    case "reset":
      return A1e;
    default:
      {
        const a = e;
        throw new Error(`Unknown action: ${a.type}`);
      }
  }
}
i(tWr, "privateWorkerReducer");
function PFe(r) {
  if (r === void 0) return A1e;
  const e = r.labels?.find(b => b.key === "name")?.value?.trim(),
    a = r.labels?.find(b => b.key === "pool")?.value?.trim(),
    s = r.labels?.find(b => b.key === "repo")?.value?.trim(),
    l = e !== void 0 && e !== "",
    u = a !== void 0 && a !== "",
    p = s !== void 0 && s !== "",
    m = !l && u;
  return {
    enabled: !0,
    workerName: l ? e : void 0,
    workspacePath: void 0,
    poolName: m ? a : void 0,
    poolRepoLabel: m ? p ? s : "" : void 0
  };
}
i(PFe, "derivePrivateWorkerStateFromLabels");
function nWr(r, e) {
  if (!MY(r)) return r;
  const {
    workflowRepoLabel: a,
    hasEnvironment: s
  } = e;
  return a === void 0 && !s ? r : {
    ...r,
    poolRepoLabel: a
  };
}
i(nWr, "reconcileLoadedPoolStateWithRepoSources");
function NYt(r) {
  const e = e0i(5),
    [a, s] = t0i(tWr, A1e);
  let l;
  e[0] !== r ? (l = i(m => {
    s(m), m.type !== "load" && r(!0);
  }, "t0"), e[0] = r, e[1] = l) : l = e[1];
  const u = l;
  let p;
  return e[2] !== u || e[3] !== a ? (p = {
    state: a,
    dispatch: u,
    dispatchRaw: s
  }, e[2] = u, e[3] = a, e[4] = p) : p = e[4], p;
}
i(NYt, "usePrivateWorkerFormState");
var rWr = [{
  text: "",
  effortLevel: void 0
}];
function RYt() {
  return pYt.map(r => C1e(r));
}
i(RYt, "createDefaultWorkflowActions");