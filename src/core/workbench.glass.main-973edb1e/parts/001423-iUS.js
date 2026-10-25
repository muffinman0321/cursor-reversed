function iUS(t) {
  const e = SMp(21),
    {
      options: n,
      value: i,
      onChange: r,
      workspaceName: s,
      teamName: o,
      userEmail: a,
      location: l,
      scopeOptionRefsRef: c,
      localProjects: u,
      selectedProjectId: d,
      onProjectChange: h
    } = t,
    p = u != null && u.length > 0;
  let f;
  if (e[0] !== p || e[1] !== u || e[2] !== n || e[3] !== o || e[4] !== a || e[5] !== s) {
    f = [];
    for (const k of n) if (k === "project" && p) for (const w of u) f.push({
      kind: "project",
      project: w
    });else {
      const w = k === "user" ? a : k === "project" ? s : k === "team" ? o : void 0;
      f.push({
        kind: "scope",
        scope: k,
        subtitle: w
      });
    }
    e[0] = p, e[1] = u, e[2] = n, e[3] = o, e[4] = a, e[5] = s, e[6] = f;
  } else f = e[6];
  let g;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (g = $T(void 0, _1.scopeSelector), e[7] = g) : g = e[7];
  const _ = l === "modal" && _1.addPluginModalScopeOptionsModal;
  let b;
  e[8] !== _ ? (b = $T("ui-add-plugin-modal__scope-options", _1.addPluginModalScopeOptions, _), e[8] = _, e[9] = b) : b = e[9];
  let y;
  e[10] !== l || e[11] !== r || e[12] !== h || e[13] !== f || e[14] !== c || e[15] !== d || e[16] !== i ? (y = f.map((k, w) => {
    const T = k.kind === "project" ? `project:${k.project.id}` : k.scope,
      I = k.kind === "project" ? "Add to Project" : k.kind === "scope" && k.scope === "user" ? "Add for Myself" : k.kind === "scope" && k.scope === "team" ? "Add to Team" : "Add to Project",
      A = k.kind === "project" ? k.project.displayName : k.subtitle,
      P = k.kind === "project" ? i === "project" && d === k.project.id : i === k.scope;
    return kM("button", {
      type: "button",
      "aria-pressed": P,
      ...$T("ui-add-plugin-modal__scope-option", {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, _1.addPluginModalScopeOption),
      "data-location": l,
      "data-selected": P || void 0,
      onClick: () => {
        k.kind === "project" ? (r("project"), h?.(k.project.id)) : r(k.scope);
      },
      ref: c ? M => {
        c.current && (c.current[w] = M);
      } : void 0,
      children: r$("span", {
        ...$T(void 0, _1.addPluginModalScopeText),
        children: [r$("span", {
          ...$T(void 0, _1.scopeTextTitleRow),
          children: [l === "toolbar" ? kM("span", {
            ...$T(void 0, _1.addPluginModalScopeBadge),
            children: w + 1
          }) : kM(lvi, {
            checked: P
          }), kM("span", {
            ...$T(void 0, _1.addPluginModalScopeTextTitle),
            children: I
          })]
        }), A && kM("span", {
          ...$T(void 0, _1.addPluginModalScopeTextSubtitle),
          children: A
        })]
      })
    }, T);
  }), e[10] = l, e[11] = r, e[12] = h, e[13] = f, e[14] = c, e[15] = d, e[16] = i, e[17] = y) : y = e[17];
  let S;
  return e[18] !== b || e[19] !== y ? (S = kM("div", {
    ...g,
    children: kM("div", {
      ...b,
      children: y
    })
  }), e[18] = b, e[19] = y, e[20] = S) : S = e[20], S;
}
function rUS({
  action: t,
  isLoading: e,
  primaryButtonLabel: n,
  primaryButtonLoadingLabel: i
}) {
  return e ? i || (t === "remove" ? "Removing..." : "Installing...") : n || (t === "remove" ? "Remove" : "Add Plugin");
}
function sUS(t) {
  const e = SMp(127),
    {
      plugin: n,
      variant: i,
      variablesContent: r,
      showScopeSelector: s,
      scopeOptions: o,
      selectedScope: a,
      onScopeChange: l,
      workspaceName: c,
      teamName: u,
      userEmail: d,
      scopeOptionRefsRef: h,
      location: p,
      onConfirm: f,
      onDetailsClick: g,
      onCancel: _,
      isLoading: b,
      error: y,
      action: S,
      primaryActionKeybinding: k,
      primaryButtonLabel: w,
      primaryButtonLoadingLabel: T,
      cancelButtonLabel: I,
      loadingVisualResetKey: A,
      primaryButtonRef: P,
      teamMarketplaces: M,
      selectedMarketplaceIds: N,
      onMarketplaceSelectionChange: O,
      selectedInstallMode: U,
      onInstallModeChange: j,
      localProjects: $,
      selectedProjectId: H,
      onProjectChange: W,
      hideChrome: z
    } = t,
    K = i === void 0 ? "default" : i,
    G = s === void 0 ? !0 : s,
    Y = b === void 0 ? !1 : b,
    Q = y === void 0 ? null : y,
    X = S === void 0 ? "add" : S,
    ee = I === void 0 ? "Cancel" : I,
    te = z === void 0 ? !1 : z,
    ie = K === "compact",
    re = lqr(null),
    se = n.publisher?.isVerified === !0,
    [oe, le] = cqr(!1),
    [ce, ae] = cqr(!1),
    de = lqr(null),
    [ue, pe] = cqr("idle"),
    [me, fe] = cqr(0),
    be = lqr(null),
    ge = lqr(Y),
    _e = p === "toolbar" ? wMp : kMp,
    Ee = p === "toolbar" ? TMp : CMp;
  let ye, Te;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (ye = () => {
    le(!1), ae(!1);
  }, Te = [], e[0] = ye, e[1] = Te) : (ye = e[0], Te = e[1]), bwt(ye, Te);
  let Ce, De;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (Ce = () => () => {
    be.current !== null && (window.clearInterval(be.current), be.current = null);
  }, De = [], e[2] = Ce, e[3] = De) : (Ce = e[2], De = e[3]), bwt(Ce, De);
  let Re, Me;
  e[4] !== Y || e[5] !== Ee || e[6] !== _e ? (Re = () => {
    const un = ge.current;
    if (ge.current = Y, Y) {
      be.current !== null && (window.clearInterval(be.current), be.current = null), pe("loading"), fe(_e), be.current = window.setInterval(() => {
        fe(Ln => {
          if (Ln >= Ee) return Ln;
          const Jn = Ee - Ln,
            Pi = Math.max(.7, Jn * .12);
          return Math.min(Ee, Ln + Pi);
        });
      }, EMp);
      return;
    }
    un && (be.current !== null && (window.clearInterval(be.current), be.current = null), pe("completing"), fe(100));
  }, Me = [Y, Ee, _e], e[4] = Y, e[5] = Ee, e[6] = _e, e[7] = Re, e[8] = Me) : (Re = e[7], Me = e[8]), bwt(Re, Me);
  let Fe, we;
  e[9] !== Q || e[10] !== Y ? (Fe = () => {
    Y || Q == null || Q === "" || (pe("idle"), fe(0));
  }, we = [Q, Y], e[9] = Q, e[10] = Y, e[11] = Fe, e[12] = we) : (Fe = e[11], we = e[12]), bwt(Fe, we);
  let $e, Le;
  e[13] !== A ? ($e = () => {
    A !== void 0 && (pe("idle"), fe(0));
  }, Le = [A], e[13] = A, e[14] = $e, e[15] = Le) : ($e = e[14], Le = e[15]), bwt($e, Le);
  let qe, Ue;
  e[16] !== oe || e[17] !== p || e[18] !== n.description ? (qe = () => {
    if (p !== "modal" || !n.description || oe) {
      ae(!1);
      return;
    }
    const un = de.current;
    if (!un) return;
    const Ln = () => {
      ae(un.scrollHeight > un.clientHeight + 1);
    };
    Ln();
    const Jn = new ResizeObserver(Ln);
    return Jn.observe(un), () => Jn.disconnect();
  }, Ue = [oe, p, n.description], e[16] = oe, e[17] = p, e[18] = n.description, e[19] = qe, e[20] = Ue) : (qe = e[19], Ue = e[20]), bwt(qe, Ue);
  const Pe = p === "toolbar" ? "View Details" : "Show More",
    Oe = Y || ue === "completing",
    Je = a === "team" && M != null && M.length > 0 && (N == null || N.length === 0),
    it = `${me}`;
  let rt;
  e[21] !== it ? (rt = {
    "--ui-add-plugin-progress": it
  }, e[21] = it, e[22] = rt) : rt = e[22];
  const Ke = rt;
  let nt;
  e[23] !== k ? (nt = k === void 0 ? nUS() : k.label, e[23] = k, e[24] = nt) : nt = e[24];
  const ze = nt;
  let ct, ht;
  e[25] !== Oe || e[26] !== p || e[27] !== _ || e[28] !== l || e[29] !== h || e[30] !== o ? (ct = () => {
    if (p !== "toolbar") return;
    const un = oUS,
      Ln = Jn => {
        if (!Oe && !(Jn.target instanceof HTMLElement && Jn.target.closest("[data-ui-dialog-root]") != null) && !un(Jn.target)) {
          if (Jn.key === "Escape" && _ != null) {
            Jn.preventDefault(), Jn.stopPropagation(), _();
            return;
          }
          if (o.length > 1 && ["1", "2", "3"].includes(Jn.key)) {
            const Pi = parseInt(Jn.key, 10) - 1,
              Mi = o[Pi];
            Mi && (Jn.preventDefault(), Jn.stopPropagation(), l(Mi), h?.current?.[Pi]?.focus());
          }
        }
      };
    return document.addEventListener("keydown", Ln, {
      capture: !0
    }), () => document.removeEventListener("keydown", Ln, {
      capture: !0
    });
  }, ht = [Oe, p, _, l, o, h], e[25] = Oe, e[26] = p, e[27] = _, e[28] = l, e[29] = h, e[30] = o, e[31] = ct, e[32] = ht) : (ct = e[31], ht = e[32]), bwt(ct, ht);
  let xe, lt;
  e[33] !== p ? (xe = () => {
    if (p !== "toolbar") return;
    const un = requestAnimationFrame(() => {
      re.current?.focus();
    });
    return () => cancelAnimationFrame(un);
  }, lt = [p], e[33] = p, e[34] = xe, e[35] = lt) : (xe = e[34], lt = e[35]), bwt(xe, lt);
  const He = Q != null && Q !== "",
    tt = (ue === "loading" || ue === "completing") && _1.primaryButtonLoading;
  let ot;
  e[36] !== tt ? (ot = $T("ui-add-plugin-modal__primary-button", _1.primaryButton, tt), e[36] = tt, e[37] = ot) : ot = e[37];
  const gt = ot,
    pt = ie && _1.footerActionsCompact;
  let mt;
  e[38] !== pt ? (mt = $T("ui-add-plugin-modal__footer-actions", _1.addPluginModalFooterActions, pt), e[38] = pt, e[39] = mt) : mt = e[39];
  let bt;
  e[40] !== ee || e[41] !== Oe || e[42] !== p || e[43] !== _ ? (bt = _ != null && kM(Fn, {
    variant: "text",
    size: p === "toolbar" ? "sm" : "md",
    onClick: _,
    disabled: Oe,
    kbs: p === "toolbar" ? "Esc" : void 0,
    children: ee
  }), e[40] = ee, e[41] = Oe, e[42] = p, e[43] = _, e[44] = bt) : bt = e[44];
  const It = p === "toolbar" ? "sm" : "md",
    Et = gt.className;
  let Tt;
  e[45] !== Ke || e[46] !== gt.style ? (Tt = {
    ...Ke,
    ...gt.style
  }, e[45] = Ke, e[46] = gt.style, e[47] = Tt) : Tt = e[47];
  const Gt = Oe || Je,
    jt = ue !== "idle" ? ue : void 0,
    Ft = Oe ? void 0 : ze;
  let Wt;
  e[48] !== X || e[49] !== Oe || e[50] !== w || e[51] !== T ? (Wt = rUS({
    action: X,
    isLoading: Oe,
    primaryButtonLabel: w,
    primaryButtonLoadingLabel: T
  }), e[48] = X, e[49] = Oe, e[50] = w, e[51] = T, e[52] = Wt) : Wt = e[52];
  let nn;
  e[53] !== f || e[54] !== gt.className || e[55] !== P || e[56] !== It || e[57] !== Tt || e[58] !== Gt || e[59] !== jt || e[60] !== Ft || e[61] !== Wt ? (nn = kM(Fn, {
    ref: P,
    variant: "primary",
    size: It,
    className: Et,
    style: Tt,
    onClick: f,
    disabled: Gt,
    "data-loading-visual-phase": jt,
    kbs: Ft,
    children: Wt
  }), e[53] = f, e[54] = gt.className, e[55] = P, e[56] = It, e[57] = Tt, e[58] = Gt, e[59] = jt, e[60] = Ft, e[61] = Wt, e[62] = nn) : nn = e[62];
  let tn;
  e[63] !== mt || e[64] !== bt || e[65] !== nn ? (tn = r$("div", {
    ...mt,
    children: [bt, nn]
  }), e[63] = mt, e[64] = bt, e[65] = nn, e[66] = tn) : tn = e[66];
  const gn = tn;
  let Tn, In, en;
  e[67] !== Pe || e[68] !== oe || e[69] !== te || e[70] !== ie || e[71] !== ce || e[72] !== p || e[73] !== g || e[74] !== n.description ? (Tn = {
    className: "ui-1ham5me"
  }, In = !ie && n.description ? kM("div", {
    children: r$("div", {
      ...$T(void 0, _1.contentHeaderDescriptionWrapper),
      children: [kM("span", {
        ref: de,
        ...$T(void 0, _1.addPluginModalContentHeaderDescription, !oe && _1.addPluginModalContentHeaderDescriptionClamped),
        children: n.description
      }), !oe && !te && (p === "toolbar" || p === "modal" && ce) && kM("button", {
        type: "button",
        ...$T(void 0, _1.descriptionMore, _1.descriptionMoreOverlay),
        onClick: () => {
          if (p === "toolbar" && g != null) {
            g();
            return;
          }
          le(!0);
        },
        children: Pe
      })]
    })
  }) : null, en = pi(`ui-add-plugin-content--${p}`, Tn.className), e[67] = Pe, e[68] = oe, e[69] = te, e[70] = ie, e[71] = ce, e[72] = p, e[73] = g, e[74] = n.description, e[75] = Tn, e[76] = In, e[77] = en) : (Tn = e[75], In = e[76], en = e[77]);
  const wn = p === "toolbar" ? re : void 0,
    fn = p === "toolbar" ? -1 : void 0;
  let xn;
  e[78] !== gn || e[79] !== te || e[80] !== ie || e[81] !== n || e[82] !== In || e[83] !== se ? (xn = !te && kM("div", {
    ...$T(void 0, _1.sections),
    children: kM("div", {
      ...$T(void 0, _1.pluginInfo, ie && _1.pluginInfoCompact),
      children: r$("div", {
        ...$T(void 0, _1.addPluginModalContentHeader, ie && _1.contentHeaderCompact),
        children: [r$("div", {
          ...$T("ui-add-plugin-modal__content-header-row", _1.addPluginModalContentHeaderRow),
          children: [r$("div", {
            ...$T(void 0, _1.addPluginModalContentHeaderIconRow, ie && _1.contentHeaderIconRowCompact),
            children: [Z8(n), r$("div", {
              ...$T(void 0, _1.addPluginModalContentHeaderText, ie && _1.contentHeaderTextCompact),
              children: [kM("p", {
                ...$T(void 0, _1.addPluginModalContentHeaderTitle),
                children: n.displayName
              }), r$("p", {
                ...$T(void 0, _1.addPluginModalContentHeaderSubtitle),
                children: [n.publisher?.displayName && r$(tUS, {
                  children: [kM("span", {
                    ...$T(void 0, _1.publisherName),
                    children: n.publisher.displayName
                  }), se && kM("span", {
                    "aria-hidden": !0,
                    children: "\xB7"
                  })]
                }), se && r$("span", {
                  ...$T(void 0, _1.verifiedByCursor),
                  children: [kM(wLa, {
                    size: 12,
                    title: "Verified",
                    color: "currentColor",
                    className: "ui-1lliihq ui-2lah0s"
                  }), "Verified by Cursor"]
                })]
              })]
            })]
          }), ie && gn]
        }), In]
      })
    })
  }), e[78] = gn, e[79] = te, e[80] = ie, e[81] = n, e[82] = In, e[83] = se, e[84] = xn) : xn = e[84];
  const di = te ? In : null;
  let Vn;
  e[85] !== $ || e[86] !== p || e[87] !== W || e[88] !== l || e[89] !== h || e[90] !== o || e[91] !== H || e[92] !== a || e[93] !== G || e[94] !== u || e[95] !== d || e[96] !== c ? (Vn = G && o.length > 1 && kM(iUS, {
    options: o,
    value: a,
    onChange: l,
    workspaceName: c,
    teamName: u,
    userEmail: d,
    location: p,
    scopeOptionRefsRef: h,
    localProjects: $,
    selectedProjectId: H,
    onProjectChange: W
  }), e[85] = $, e[86] = p, e[87] = W, e[88] = l, e[89] = h, e[90] = o, e[91] = H, e[92] = a, e[93] = G, e[94] = u, e[95] = d, e[96] = c, e[97] = Vn) : Vn = e[97];
  let Ti;
  e[98] !== O || e[99] !== N || e[100] !== a || e[101] !== M ? (Ti = a === "team" && M != null && M.length > 0 && O != null && r$("div", {
    ...$T(void 0, _1.marketplaceSection),
    children: [kM("p", {
      ...$T(void 0, _1.marketplaceHeading),
      children: "Available Marketplaces"
    }), kM(Uf, {
      maxHeight: "150px",
      bottomFadeSize: 24,
      scrollbarVisibility: "hover",
      children: kM("div", {
        ...$T(void 0, _1.marketplaceList),
        children: M.map(un => {
          const Ln = N?.includes(un.id) ?? !1,
            Jn = () => {
              const Pi = N ?? [],
                Mi = Ln ? Pi.filter($n => $n !== un.id) : [...Pi, un.id];
              O(Mi);
            };
          return r$("button", {
            type: "button",
            "aria-pressed": Ln,
            ...$T(void 0, _1.marketplaceRow),
            "data-selected": Ln || void 0,
            onClick: Jn,
            children: [kM(w_e, {
              checked: Ln
            }), r$("span", {
              ...$T(void 0, _1.marketplaceRowText),
              children: [kM("span", {
                ...$T(void 0, _1.marketplaceRowName),
                children: un.displayName ?? un.name
              }), r$("span", {
                ...$T(void 0, _1.marketplaceRowMeta),
                children: [kM("span", {
                  ...$T(void 0, _1.marketplaceRowGroups),
                  children: un.groupNames != null && un.groupNames.length > 0 ? un.groupNames.join(", ") : "All members"
                }), un.totalMemberCount != null && r$("span", {
                  ...$T(void 0, _1.marketplaceRowMembers),
                  children: [un.totalMemberCount, " ", un.totalMemberCount === 1 ? "member" : "members"]
                })]
              })]
            }), un.pluginCount != null && r$("span", {
              ...$T(void 0, _1.marketplaceRowCount),
              children: [un.pluginCount, " ", un.pluginCount === 1 ? "Plugin" : "Plugins"]
            })]
          }, un.id);
        })
      })
    })]
  }), e[98] = O, e[99] = N, e[100] = a, e[101] = M, e[102] = Ti) : Ti = e[102];
  let hi;
  e[103] !== Je || e[104] !== j || e[105] !== U || e[106] !== a || e[107] !== M ? (hi = a === "team" && M != null && M.length > 0 && j != null && r$("div", {
    ...$T(void 0, _1.accessSettings),
    children: [kM("p", {
      ...$T(void 0, _1.marketplaceHeading),
      children: "Access Settings"
    }), r$("div", {
      ...$T(void 0, _1.accessSettingsRow),
      children: [kM("span", {
        ...$T(void 0, _1.accessSettingsLabel),
        children: "Plugin Installation"
      }), r$("div", {
        ...$T(void 0, _1.accessSettingsButtons),
        children: [kM(Fn, {
          variant: "outline",
          size: "md",
          disabled: Je,
          rootStyle: _1.accessModeButton,
          "aria-pressed": (U ?? "available") === "available",
          onClick: () => j("available"),
          children: "Default Off"
        }), kM(Fn, {
          variant: "outline",
          size: "md",
          disabled: Je,
          rootStyle: _1.accessModeButton,
          "aria-pressed": U === "default",
          onClick: () => j("default"),
          children: "Default On"
        }), kM(Fn, {
          variant: "outline",
          size: "md",
          disabled: Je,
          rootStyle: _1.accessModeButton,
          "aria-pressed": U === "required",
          onClick: () => j("required"),
          children: "Required"
        })]
      })]
    })]
  }), e[103] = Je, e[104] = j, e[105] = U, e[106] = a, e[107] = M, e[108] = hi) : hi = e[108];
  let Ai;
  e[109] !== Q || e[110] !== gn || e[111] !== He || e[112] !== te || e[113] !== ie ? (Ai = te ? He && kM("p", {
    ...$T(void 0, _1.error),
    children: Q
  }) : (!ie || He) && r$("div", {
    ...$T("ui-add-plugin-modal__footer", _1.addPluginModalFooter, ie && He && _1.footerErrorOnly),
    children: [He && kM("p", {
      ...$T(void 0, _1.error),
      children: Q
    }), !ie && gn]
  }), e[109] = Q, e[110] = gn, e[111] = He, e[112] = te, e[113] = ie, e[114] = Ai) : Ai = e[114];
  let Ci;
  return e[115] !== Tn.style || e[116] !== en || e[117] !== wn || e[118] !== fn || e[119] !== xn || e[120] !== di || e[121] !== Vn || e[122] !== Ti || e[123] !== hi || e[124] !== Ai || e[125] !== r ? (Ci = r$("div", {
    className: en,
    style: Tn.style,
    ref: wn,
    tabIndex: fn,
    children: [xn, di, Vn, r, Ti, hi, Ai]
  }), e[115] = Tn.style, e[116] = en, e[117] = wn, e[118] = fn, e[119] = xn, e[120] = di, e[121] = Vn, e[122] = Ti, e[123] = hi, e[124] = Ai, e[125] = r, e[126] = Ci) : Ci = e[126], Ci;
}
function oUS(t) {
  if (!(t instanceof HTMLElement)) return !1;
  if (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable) return !0;
  const e = document.querySelector(".ai-input-full-input-box.full-input-box");
  return e != null && (t === e || e.contains(t));
}
var _1,
  kMp,
  wMp,
  CMp,
  TMp,
  EMp,
  aUS = L({
    "AddPluginContent.js"() {
      "use strict";

      E(), Za(), rv(), JRe(), Ist(), n7r(), Sw(), yMp(), y2(), C_e(), _1 = {
        addPluginModalContentHeader: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-167g77z",
          k1K539: "ui-zueoph",
          $$css: !0
        },
        addPluginModalContentHeaderRow: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-1cy8zhl",
          kOIVth: "ui-1v2ro7d",
          kjj79g: "ui-1qughib",
          $$css: !0
        },
        addPluginModalContentHeaderIconRow: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-167g77z",
          $$css: !0
        },
        addPluginModalContentHeaderText: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-12mrbbr",
          k7Eaqz: "ui-euugli",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        },
        addPluginModalContentHeaderTitle: {
          kGuDYH: "ui-fc7y3v",
          k63SB2: "ui-1yl5bsf",
          kMwMTN: "ui-1wd3ewq",
          kLWn49: "ui-1yxxptd",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          $$css: !0
        },
        addPluginModalContentHeaderSubtitle: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-1jnr06f",
          k7Eaqz: "ui-euugli",
          kGuDYH: "ui-1wm8ruf",
          k63SB2: "ui-20ajya",
          kMwMTN: "ui-19aaqeu",
          kLWn49: "ui-19ji09o",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          khDVqt: "ui-uxw1ft",
          kVQacm: "ui-b3r6kr",
          kg5iWk: "ui-lyipyv",
          $$css: !0
        },
        addPluginModalContentHeaderDescription: {
          k1xSpc: "ui-1lliihq",
          kGuDYH: "ui-1wm8ruf",
          k63SB2: "ui-20ajya",
          kMwMTN: "ui-1wd3ewq",
          kLWn49: "ui-1ja60sm",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          $$css: !0
        },
        addPluginModalContentHeaderDescriptionClamped: {
          k1xSpc: "ui-104kibb",
          kJFfOR: "ui-1h7i4cw",
          kdZRtv: "ui-1l13ptj",
          kgKLqz: "ui-1ua5tub",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        },
        addPluginModalFooter: {
          k1xSpc: "ui-78zum5",
          kmuXW: "ui-2lah0s",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-13a6bvl",
          kOIVth: "ui-167g77z",
          kLKAdn: "ui-z9dl7a",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1lfpczk",
          $$css: !0
        },
        addPluginModalFooterActions: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-13a6bvl",
          kOIVth: "ui-167g77z",
          $$css: !0
        },
        addPluginModalScopeOptions: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-195vfkc",
          $$css: !0
        },
        addPluginModalScopeOptionsModal: {
          kskxy: "ui-2z3yb8",
          kORKVm: "ui-1odjw0f",
          kpe85a: "ui-mzs88n",
          k6w4Gs: "ui-6m4x6a",
          k5wCbM: "ui-1597r2g",
          kBDiHx: "ui-12o6m6d",
          krhWos: "ui-122zoth",
          kAWW7O: "ui-1nz211u ui-h4bufa",
          kATDm4: "ui-xefvfb",
          kPNDzP: "ui-3kcff6",
          k6Lxys: "ui-q4csgg",
          kkSg5g: "ui-1jjkgcc",
          kcutPH: "ui-9lj5z4",
          kd88UB: "ui-1h7ukko",
          kHemgr: "ui-1w2qy2t",
          k9aUrb: "ui-47c6vt",
          kMpRxJ: "ui-ko1upl",
          klhYl1: "ui-c2x3b",
          kWB4wL: "ui-9z2bt5",
          kBebck: "ui-jburdt",
          kFaAu4: "ui-9xsh1y",
          kE6KJ8: "ui-1ftd4sf",
          $$css: !0
        },
        addPluginModalScopeOption: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-1cy8zhl",
          kLKAdn: "ui-1yrsyyn",
          kpe85a: "ui-y13l1i",
          kGO01o: "ui-10b6aqq",
          kE3dHu: "ui-163pfp",
          kMv6JI: "ui-esxkg8",
          kGuDYH: "ui-11wthnw",
          kaIpWk: "ui-12oqio5",
          kEafiO: "ui-178xt8z",
          kWqL5O: "ui-s1s249",
          kt9PQ7: "ui-so031l",
          kZ1KPB: "ui-e0pwq",
          kPef9Z: "ui-13fuv20",
          kSWEuD: "ui-32b0ac",
          kfdmCh: "ui-1q0q8m5",
          k4WBpm: "ui-19ypqd9",
          kLZC3w: "ui-1v8p93f",
          k26BEO: "ui-he5wa1",
          kL6WhQ: "ui-16stqrj",
          kaZRDh: "ui-1g4hjc",
          kWkggS: "ui-jbqb8w ui-mj0db2 ui-1w9gnzd",
          kMwMTN: "ui-19aaqeu ui-n2mk8z",
          kkrTdU: "ui-1ypdohk",
          k1ekBW: "ui-fagghw",
          kIyJzY: "ui-x6bhzk",
          kAMwcw: "ui-wji4o3",
          k9WMMc: "ui-dpxx8g",
          kMeerF: "ui-1l9t207 ui-1x65lqo",
          k3XXqK: "ui-hlp2gg ui-i5y0ii",
          kjBf7l: "ui-1xwnvu1 ui-z2lg3n",
          kInvED: "ui-1n5q8uh ui-wlpgjh",
          $$css: !0
        },
        addPluginModalScopeBadge: {
          kzqmXN: "ui-6jxa94",
          kZKoxP: "ui-1v9usgg",
          kaIpWk: "ui-12oqio5",
          kEafiO: "ui-178xt8z",
          kWqL5O: "ui-s1s249",
          kt9PQ7: "ui-so031l",
          kZ1KPB: "ui-e0pwq",
          kPef9Z: "ui-13fuv20",
          kSWEuD: "ui-32b0ac",
          kfdmCh: "ui-1q0q8m5",
          k4WBpm: "ui-19ypqd9",
          kLZC3w: "ui-qs87oj ui-gx5vow",
          k26BEO: "ui-10m7qgn ui-c2xxyh",
          kL6WhQ: "ui-13th5wr ui-o0z796",
          kaZRDh: "ui-1mgcuqs ui-1mq7cpm",
          kWkggS: "ui-jbqb8w ui-sadk7a",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kGuDYH: "ui-y5h43f",
          k63SB2: "ui-1v8v64w",
          kLWn49: "ui-19ji09o",
          kMwMTN: "ui-19aaqeu ui-1eih0me",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        addPluginModalScopeText: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kGNEyG: "ui-1cy8zhl",
          $$css: !0
        },
        addPluginModalScopeTextTitle: {
          kMwMTN: "ui-1wd3ewq",
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-spwq11",
          kSiTet: "ui-1ktcbtz ui-19e036o",
          $$css: !0
        },
        addPluginModalScopeTextSubtitle: {
          kMwMTN: "ui-19aaqeu",
          kGuDYH: "ui-y5h43f",
          kLWn49: "ui-19ji09o",
          kb6lSQ: "ui-18cvvyg",
          koQZXg: "ui-1payohk",
          kSiTet: "ui-1ktcbtz ui-19e036o",
          $$css: !0
        },
        sections: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-167g77z",
          $$css: !0
        },
        pluginInfo: {
          kVQacm: "ui-b3r6kr",
          $$css: !0
        },
        pluginInfoCompact: {
          kVQacm: "ui-1rea2x4",
          $$css: !0
        },
        publisherName: {
          k7Eaqz: "ui-euugli",
          kVQacm: "ui-b3r6kr",
          kg5iWk: "ui-lyipyv",
          $$css: !0
        },
        verifiedByCursor: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-195vfkc",
          kmuXW: "ui-2lah0s",
          $$css: !0
        },
        contentHeaderDescriptionWrapper: {
          kVAEAm: "ui-1n2onr6",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-jpr12u",
          koQZXg: "ui-j3b58b",
          $$css: !0
        },
        descriptionMore: {
          k1xSpc: "ui-1rg5ohu",
          kVAEAm: "ui-1n2onr6",
          kMv6JI: "ui-esxkg8",
          kGuDYH: "ui-1wm8ruf",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          kMwMTN: "ui-k0hqs9 ui-1rqcgll ui-16xb0gl ui-suicky ui-18lkw6g",
          kKwaWg: "ui-18o3ruo",
          kWkggS: "ui-jbqb8w",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          kkrTdU: "ui-1ypdohk",
          kXLuUW: "ui-11njtxf",
          khDVqt: "ui-uxw1ft",
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          kjBf7l: "ui-1uczgqu",
          kInvED: "ui-1wfwxd8",
          kgeoSG: "ui-1cpjm7i",
          kEoFBp: "ui-1hmns74",
          kLBHJ3: "ui-3cmejs",
          k96MEf: "ui-1y3wzot",
          k5Ofw7: "ui-hq5o37",
          kOlAkY: "ui-t8qhtf",
          km8f2m: "ui-kk1bqk",
          kLkRvE: "ui-5kpnyo",
          kFJNpz: "ui-4s59pg",
          kkS91: "ui-q6k3b2",
          $$css: !0
        },
        descriptionMoreOverlay: {
          kVAEAm: "ui-10l6tqk",
          kCIrl2: "ui-3m8u43",
          krVfgx: "ui-1ey2m1c",
          kLWn49: "ui-1ja60sm",
          kWkggS: "ui-ie3lvd",
          $$css: !0
        },
        error: {
          keoZOQ: "ui-1gslohp",
          km5ZXQ: "ui-ack27t",
          k1K539: "ui-12nagc",
          koQZXg: "ui-j3b58b",
          kGuDYH: "ui-1wm8ruf",
          kMwMTN: "ui-5fmux2",
          $$css: !0
        },
        primaryButton: {
          kVAEAm: "ui-1n2onr6",
          kVQacm: "ui-b3r6kr",
          kHBbk8: "ui-c8icb0",
          kMwMTN: "ui-1nbh50h",
          kgeoSG: "ui-1cpjm7i",
          kEoFBp: "ui-1hmns74",
          kFcpXp: "ui-xx281p",
          kPB484: "ui-xyica1",
          kEdqc7: "ui-gu12d",
          kcTAPf: "ui-5porm6",
          kLkRvE: "ui-6hr8qo",
          k5QlbN: "ui-124lp2h",
          km8f2m: "ui-kk1bqk",
          kSdLuy: "ui-42zfpc",
          k7KCAZ: "ui-1j7sxfd",
          kKXxxB: "ui-1790gqu",
          kqUdNP: "ui-1jsbol1",
          kxmVGU: "ui-y5mcqj",
          $$css: !0
        },
        primaryButtonLoading: {
          kLZC3w: "ui-1v8p93f",
          k26BEO: "ui-he5wa1",
          kL6WhQ: "ui-16stqrj",
          kaZRDh: "ui-1g4hjc",
          k5QlbN: "ui-1obv6hi",
          $$css: !0
        },
        accessModeButton: {
          kVAM5u: "ui-13747pv ui-4wcs4t",
          kMwMTN: "ui-gl2jp8 ui-qfdz8i ui-15ewycv",
          $$css: !0
        },
        scopeSelector: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-1jnr06f",
          keoZOQ: "ui-14vqqas",
          $$css: !0
        },
        scopeTextTitleRow: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-167g77z",
          $$css: !0
        },
        marketplaceSection: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-17d4w8g",
          keoZOQ: "ui-14vqqas",
          $$css: !0
        },
        marketplaceHeading: {
          kMv6JI: "ui-esxkg8",
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-spwq11",
          k63SB2: "ui-1yl5bsf",
          kMwMTN: "ui-19aaqeu",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-pf9j6y",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-j9uezu",
          $$css: !0
        },
        marketplaceList: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kWkggS: "ui-i07v4r",
          kaIpWk: "ui-ur7f20",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        },
        marketplaceRow: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-1cy8zhl",
          kOIVth: "ui-883omv",
          kLKAdn: "ui-z9dl7a",
          kpe85a: "ui-nuq7ks",
          kGO01o: "ui-sag5q8",
          kE3dHu: "ui-f18ygs",
          kMv6JI: "ui-esxkg8",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          kWkggS: "ui-jbqb8w ui-1kj6vsg ui-148mvo3",
          kMwMTN: "ui-1wd3ewq",
          kkrTdU: "ui-1ypdohk",
          k1ekBW: "ui-hds75k",
          kIyJzY: "ui-x6bhzk",
          kAMwcw: "ui-wji4o3",
          k9WMMc: "ui-dpxx8g",
          k7Eaqz: "ui-euugli",
          kaIpWk: "ui-2u8bby",
          kMeerF: "ui-1l9t207 ui-1x65lqo",
          k3XXqK: "ui-hlp2gg ui-i5y0ii",
          kjBf7l: "ui-1xwnvu1 ui-z2lg3n",
          kInvED: "ui-1n5q8uh ui-wlpgjh",
          kKwaWg: "ui-q0ftij",
          kgSjnq: "ui-1k0ajt5",
          k1YJky: "ui-1k5g069",
          kz484i: "ui-c0eeaq",
          $$css: !0
        },
        marketplaceRowText: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-12mrbbr",
          k7Eaqz: "ui-euugli",
          kUk6DE: "ui-98rzlu",
          $$css: !0
        },
        marketplaceRowName: {
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-spwq11",
          kMwMTN: "ui-1wd3ewq",
          khDVqt: "ui-uxw1ft",
          kVQacm: "ui-b3r6kr",
          kg5iWk: "ui-lyipyv",
          $$css: !0
        },
        marketplaceRowMeta: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-1pha0wt",
          kOIVth: "ui-1jnr06f",
          kGuDYH: "ui-y5h43f",
          kLWn49: "ui-19ji09o",
          kMwMTN: "ui-19aaqeu",
          k7Eaqz: "ui-euugli",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        },
        marketplaceRowGroups: {
          kUk6DE: "ui-98rzlu",
          k7Eaqz: "ui-euugli",
          khDVqt: "ui-uxw1ft",
          kVQacm: "ui-b3r6kr",
          kg5iWk: "ui-lyipyv",
          $$css: !0
        },
        marketplaceRowMembers: {
          kmuXW: "ui-2lah0s",
          khDVqt: "ui-uxw1ft",
          $$css: !0
        },
        marketplaceRowCount: {
          kmuXW: "ui-2lah0s",
          kGuDYH: "ui-y5h43f",
          kLWn49: "ui-spwq11",
          kMwMTN: "ui-19aaqeu",
          keoZOQ: "ui-vijh9v",
          $$css: !0
        },
        accessSettings: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-17d4w8g",
          keoZOQ: "ui-14vqqas",
          $$css: !0
        },
        accessSettingsRow: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-1qughib",
          kOIVth: "ui-1v2ro7d",
          kLKAdn: "ui-1y1aw1k",
          kpe85a: "ui-cicffo",
          kGO01o: "ui-wib8y2",
          kE3dHu: "ui-1lqa7cf",
          kWkggS: "ui-i07v4r",
          kaIpWk: "ui-ur7f20",
          $$css: !0
        },
        accessSettingsLabel: {
          kMv6JI: "ui-esxkg8",
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-spwq11",
          kMwMTN: "ui-1wd3ewq",
          $$css: !0
        },
        accessSettingsButtons: {
          k1xSpc: "ui-78zum5",
          kOIVth: "ui-17d4w8g",
          $$css: !0
        },
        contentHeaderCompact: {
          k1K539: "ui-at24cr",
          $$css: !0
        },
        contentHeaderIconRowCompact: {
          k7Eaqz: "ui-euugli",
          kUk6DE: "ui-98rzlu",
          $$css: !0
        },
        contentHeaderTextCompact: {
          kXHlph: "ui-6ikm8r",
          kORKVm: "ui-ryxfnj",
          $$css: !0
        },
        footerActionsCompact: {
          kmuXW: "ui-2lah0s",
          kSGwAc: "ui-amitd3",
          $$css: !0
        },
        footerErrorOnly: {
          kLKAdn: "ui-1y1aw1k",
          kjj79g: "ui-1nhvcw1",
          $$css: !0
        }
      }, kMp = 8, wMp = 18, CMp = 80, TMp = 82, EMp = 120;
    }
  });
import { jsx as IMp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as lUS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function cUS(t) {
  return t === "below_input" ? {
    marginTop: "12px",
    padding: "12px",
    border: "1px solid var(--cursor-stroke-secondary)",
    borderRadius: "6px"
  } : {
    padding: "12px"
  };
}
function uUS(t) {
  return t === "toolbar" ? "toolbar" : "modal";
}