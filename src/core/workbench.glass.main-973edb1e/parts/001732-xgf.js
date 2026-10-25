function xgf(t, e) {
  const n = lEt(7),
    i = LPe(null);
  let r, s;
  n[0] !== e ? (r = () => {
    !e && i.current !== null && (window.clearTimeout(i.current), i.current = null);
  }, s = [e], n[0] = e, n[1] = r, n[2] = s) : (r = n[1], s = n[2]), cze(r, s);
  let o, a;
  n[3] === Symbol.for("react.memo_cache_sentinel") ? (o = () => () => {
    i.current !== null && (window.clearTimeout(i.current), i.current = null);
  }, a = [], n[3] = o, n[4] = a) : (o = n[3], a = n[4]), cze(o, a);
  let l;
  return n[5] !== t ? (l = () => {
    i.current = window.setTimeout(() => {
      t();
    }, Pgf);
  }, n[5] = t, n[6] = l) : l = n[6], l;
}
function q$k() {
  return VY() ? "\u2318\u23CE" : "^\u23CE";
}
function Agf(t) {
  const e = lEt(30),
    {
      partName: n
    } = t,
    {
      plugin: i,
      descriptionExpanded: r,
      setDescriptionExpanded: s
    } = Mal(n),
    o = i.publisher?.isVerified === !0,
    [a, l] = Obe(!1),
    c = LPe(null);
  let u, d;
  e[0] !== r || e[1] !== i.description ? (u = () => {
    if (!i.description || r) {
      l(!1);
      return;
    }
    const w = c.current;
    if (!w) return;
    const T = () => {
      l(w.scrollHeight > w.clientHeight + 1);
    };
    T();
    const I = new ResizeObserver(T);
    return I.observe(w), () => I.disconnect();
  }, d = [r, i.description], e[0] = r, e[1] = i.description, e[2] = u, e[3] = d) : (u = e[2], d = e[3]), cze(u, d);
  let h;
  e[4] !== i ? (h = Z8(i), e[4] = i, e[5] = h) : h = e[5];
  let p;
  e[6] !== i.displayName ? (p = n0("p", {
    "data-component": "add-plugin-title",
    className: "cursor-ui-fc7y3v cursor-ui-1yl5bsf cursor-ui-1wd3ewq cursor-ui-1ja60sm cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b",
    children: i.displayName
  }), e[6] = i.displayName, e[7] = p) : p = e[7];
  let f;
  e[8] !== i.publisher || e[9] !== o ? (f = i.publisher?.displayName && QB(F$k, {
    children: [n0("span", {
      className: "cursor-ui-euugli cursor-ui-b3r6kr cursor-ui-lyipyv",
      children: i.publisher.displayName
    }), o && n0("span", {
      "aria-hidden": !0,
      children: "\xB7"
    })]
  }), e[8] = i.publisher, e[9] = o, e[10] = f) : f = e[10];
  let g;
  e[11] !== o ? (g = o && QB("span", {
    className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-195vfkc cursor-ui-2lah0s cursor-ui-1l2wm4q cursor-ui-3hx2px",
    children: [n0(wLa, {
      size: 12,
      title: "Verified",
      color: "currentColor"
    }), "Verified by Cursor"]
  }), e[11] = o, e[12] = g) : g = e[12];
  let _;
  e[13] !== f || e[14] !== g ? (_ = QB("p", {
    "data-component": "add-plugin-subtitle",
    className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-1jnr06f cursor-ui-euugli cursor-ui-1wm8ruf cursor-ui-20ajya cursor-ui-19aaqeu cursor-ui-19ji09o cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b cursor-ui-uxw1ft cursor-ui-b3r6kr cursor-ui-lyipyv",
    children: [f, g]
  }), e[13] = f, e[14] = g, e[15] = _) : _ = e[15];
  let b;
  e[16] !== p || e[17] !== _ ? (b = QB("div", {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-12mrbbr cursor-ui-euugli cursor-ui-b3r6kr",
    children: [p, _]
  }), e[16] = p, e[17] = _, e[18] = b) : b = e[18];
  let y;
  e[19] !== h || e[20] !== b ? (y = n0("div", {
    className: "cursor-ui-78zum5 cursor-ui-1cy8zhl cursor-ui-1v2ro7d cursor-ui-1qughib",
    children: QB("div", {
      className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-167g77z",
      children: [h, b]
    })
  }), e[19] = h, e[20] = b, e[21] = y) : y = e[21];
  let S;
  e[22] !== r || e[23] !== a || e[24] !== i.description || e[25] !== s ? (S = i.description && n0("div", {
    children: QB("div", {
      className: "cursor-ui-1n2onr6 cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-jpr12u cursor-ui-j3b58b",
      children: [n0("span", {
        ref: c,
        "data-component": "add-plugin-description",
        ...{
          0: {
            className: "cursor-ui-1lliihq cursor-ui-1wm8ruf cursor-ui-20ajya cursor-ui-1wd3ewq cursor-ui-1ja60sm cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b"
          },
          1: {
            className: "cursor-ui-1wm8ruf cursor-ui-20ajya cursor-ui-1wd3ewq cursor-ui-1ja60sm cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b cursor-ui-104kibb cursor-ui-1h7i4cw cursor-ui-1l13ptj cursor-ui-1ua5tub cursor-ui-b3r6kr"
          }
        }[!r << 0],
        children: i.description
      }), !r && a && n0("button", {
        type: "button",
        "data-component": "add-plugin-description-more",
        className: "cursor-ui-1rg5ohu cursor-ui-esxkg8 cursor-ui-1wm8ruf cursor-ui-1pd3egz cursor-ui-1uagk0 cursor-ui-e7p720 cursor-ui-tpb3dr cursor-ui-tce524 cursor-ui-1b6ezvb cursor-ui-18o3ruo cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-1ejq31n cursor-ui-11pwa6s cursor-ui-1sy0etr cursor-ui-1b16gh4 cursor-ui-exx8yu cursor-ui-1xpa7k cursor-ui-18d9i69 cursor-ui-1uhho1l cursor-ui-1ypdohk cursor-ui-11njtxf cursor-ui-uxw1ft cursor-ui-1k57tk5 cursor-ui-1t137rt cursor-ui-1uczgqu cursor-ui-1wfwxd8 cursor-ui-1cpjm7i cursor-ui-1hmns74 cursor-ui-3cmejs cursor-ui-1y3wzot cursor-ui-hq5o37 cursor-ui-t8qhtf cursor-ui-kk1bqk cursor-ui-5kpnyo cursor-ui-4s59pg cursor-ui-q6k3b2 cursor-ui-10l6tqk cursor-ui-3m8u43 cursor-ui-1ey2m1c cursor-ui-1ja60sm cursor-ui-ie3lvd",
        onClick: () => s(!0),
        children: "Show More"
      })]
    })
  }), e[22] = r, e[23] = a, e[24] = i.description, e[25] = s, e[26] = S) : S = e[26];
  let k;
  return e[27] !== S || e[28] !== y ? (k = QB("div", {
    "data-component": "add-plugin-header",
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-167g77z cursor-ui-zueoph",
    children: [y, S]
  }), e[27] = S, e[28] = y, e[29] = k) : k = e[29], k;
}
function Rgf(t) {
  const e = lEt(28),
    {
      confirmLabel: n,
      confirmLoadingLabel: i,
      onConfirm: r,
      confirmDisabled: s,
      loadingVisual: o,
      cancelLabel: a,
      onCancel: l,
      error: c,
      confirmRef: u
    } = t,
    d = o.phase !== "idle",
    h = c != null && c !== "";
  let p;
  e[0] !== c || e[1] !== h ? (p = h && n0("p", {
    "data-component": "add-plugin-error",
    className: "cursor-ui-1gslohp cursor-ui-ack27t cursor-ui-12nagc cursor-ui-j3b58b cursor-ui-1wm8ruf cursor-ui-17t3aaf",
    children: c
  }), e[0] = c, e[1] = h, e[2] = p) : p = e[2];
  let f;
  e[3] !== a || e[4] !== d || e[5] !== l ? (f = n0(Fn, {
    variant: "text",
    size: "md",
    onClick: l,
    disabled: d,
    children: a
  }), e[3] = a, e[4] = d, e[5] = l, e[6] = f) : f = e[6];
  const g = d && gas.confirmButtonLoading;
  let _;
  e[7] !== g ? (_ = [gas.confirmButton, g], e[7] = g, e[8] = _) : _ = e[8];
  const b = `${o.progressPercent}`;
  let y;
  e[9] !== b ? (y = {
    "--ui-add-plugin-progress": b
  }, e[9] = b, e[10] = y) : y = e[10];
  const S = d || s,
    k = o.phase !== "idle" ? o.phase : void 0;
  let w;
  e[11] !== d ? (w = d ? void 0 : q$k(), e[11] = d, e[12] = w) : w = e[12];
  const T = d ? i : n;
  let I;
  e[13] !== u || e[14] !== r || e[15] !== T || e[16] !== _ || e[17] !== y || e[18] !== S || e[19] !== k || e[20] !== w ? (I = n0(Fn, {
    ref: u,
    variant: "primary",
    size: "md",
    rootStyle: _,
    style: y,
    onClick: r,
    disabled: S,
    "data-loading-visual-phase": k,
    kbs: w,
    children: T
  }), e[13] = u, e[14] = r, e[15] = T, e[16] = _, e[17] = y, e[18] = S, e[19] = k, e[20] = w, e[21] = I) : I = e[21];
  let A;
  e[22] !== I || e[23] !== f ? (A = QB("div", {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-13a6bvl cursor-ui-167g77z",
    children: [f, I]
  }), e[22] = I, e[23] = f, e[24] = A) : A = e[24];
  let P;
  return e[25] !== p || e[26] !== A ? (P = QB("div", {
    "data-component": "add-plugin-footer",
    className: "cursor-ui-78zum5 cursor-ui-2lah0s cursor-ui-6s0dn4 cursor-ui-13a6bvl cursor-ui-167g77z cursor-ui-z9dl7a cursor-ui-1xpa7k cursor-ui-18d9i69 cursor-ui-1lfpczk",
    children: [p, A]
  }), e[25] = p, e[26] = A, e[27] = P) : P = e[27], P;
}
function z$k(t) {
  const e = lEt(65),
    {
      scopeOptions: n,
      workspaceName: i,
      teamName: r,
      userEmail: s,
      teamMarketplaces: o,
      localProjects: a,
      forcedTeamInstall: l,
      confirmAction: c,
      onCancel: u,
      cancelLabel: d
    } = t,
    h = d === void 0 ? "Cancel" : d,
    p = Mal("AddPlugin.ScopeStep"),
    [f, g] = Obe(n[0] ?? "user");
  let _;
  e[0] !== l ? (_ = l !== void 0 ? [l.marketplaceId] : [], e[0] = l, e[1] = _) : _ = e[1];
  const [b, y] = Obe(_),
    [S, k] = Obe(l?.installMode ?? "available"),
    [w, T] = Obe(a?.[0]?.id),
    [I, A] = Obe(null),
    P = Igf(),
    M = xgf(p.close, p.interactionActive),
    N = LPe(!1),
    O = LPe(!1);
  let U;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (U = [], e[2] = U) : U = e[2];
  const j = LPe(U),
    $ = LPe(p.interactionActive);
  let H, W;
  e[3] !== p.interactionActive ? (H = () => {
    $.current = p.interactionActive;
  }, W = [p.interactionActive], e[3] = p.interactionActive, e[4] = H, e[5] = W) : (H = e[4], W = e[5]), cze(H, W);
  let z;
  e[6] !== p ? (z = () => p.registerStep("scope"), e[6] = p, e[7] = z) : z = e[7];
  let K;
  e[8] !== p.registerStep ? (K = [p.registerStep], e[8] = p.registerStep, e[9] = K) : K = e[9], cze(z, K);
  const G = l === void 0 ? o : void 0,
    Y = f === "team" && G != null && G.length > 0 && b.length === 0;
  let Q;
  e[10] !== p.close || e[11] !== u ? (Q = () => {
    A(null), (u ?? p.close)();
  }, e[10] = p.close, e[11] = u, e[12] = Q) : Q = e[12];
  const X = Q;
  let ee;
  e[13] !== M || e[14] !== c || e[15] !== p || e[16] !== P || e[17] !== S || e[18] !== b || e[19] !== w || e[20] !== f ? (ee = async () => {
    if (N.current || O.current) return;
    const ge = {
        scope: f,
        projectId: f === "project" ? w : void 0,
        marketplaceIds: f === "team" ? b : [],
        installMode: S
      },
      _e = ge.scope === "team" && ge.marketplaceIds.length > 0;
    return O.current = !0, A(null), P.begin(), await (async () => {
      const Ee = await c(ge);
      if (!$.current) {
        O.current = !1, P.reset();
        return;
      }
      const ye = Ee?.marketplaceIds ?? ge.marketplaceIds;
      if (!(p.sharepointConnectEnabled && p.plugin.name === "sharepoint") && p.hasStep("configure") && p.variablesSchema !== void 0 && (ge.scope === "user" || _e)) {
        p.setConfirmedSaveContext({
          scope: ge.scope,
          marketplaceIds: _e ? ye : [],
          installMode: ge.installMode
        }), O.current = !1, P.reset(), p.setStep("configure");
        return;
      }
      N.current = !0, O.current = !1, P.complete(), M();
    })().catch(Ee => {
      A(`Error adding plugin: ${O7a(Ee, _e ? "Failed to add plugin to marketplace" : "Failed to install plugin")}`), O.current = !1, P.reset();
    });
  }, e[13] = M, e[14] = c, e[15] = p, e[16] = P, e[17] = S, e[18] = b, e[19] = w, e[20] = f, e[21] = ee) : ee = e[21];
  const te = ee,
    ie = p.step === "scope",
    re = p.interactionActive && ie;
  let se, oe;
  if (e[22] !== te || e[23] !== Y || e[24] !== re || e[25] !== a || e[26] !== n ? (se = () => {
    if (!re) return;
    const ge = _e => {
      if (O.current || N.current) return;
      const Ee = _e.metaKey || _e.ctrlKey,
        ye = _e.key === "Enter" || _e.key === "Return";
      if (Ee && ye) {
        if (Y) return;
        _e.preventDefault(), _e.stopPropagation(), te();
        return;
      }
      const Te = a != null && a.length > 0;
      if (n.length > 1 && !Te) {
        const Ce = _e.target;
        if (!(Ce.tagName === "INPUT" || Ce.tagName === "TEXTAREA" || Ce.isContentEditable) && (_e.key === "1" || _e.key === "2")) {
          const Re = _e.key === "1" ? 0 : 1,
            Me = n[Re];
          Me && (_e.preventDefault(), _e.stopPropagation(), g(Me), j.current[Re]?.focus());
        }
      }
    };
    return document.addEventListener("keydown", ge, {
      capture: !0
    }), () => document.removeEventListener("keydown", ge, {
      capture: !0
    });
  }, oe = [te, re, Y, a, n], e[22] = te, e[23] = Y, e[24] = re, e[25] = a, e[26] = n, e[27] = se, e[28] = oe) : (se = e[27], oe = e[28]), cze(se, oe), !ie) return null;
  const le = a != null && a.length > 0;
  let ce;
  if (e[29] !== le || e[30] !== a || e[31] !== n || e[32] !== r || e[33] !== s || e[34] !== i) {
    ce = [];
    for (const ge of n) if (ge === "project" && le) for (const _e of a) ce.push({
      kind: "project",
      project: _e
    });else {
      const _e = ge === "user" ? s : ge === "project" ? i : ge === "team" ? r : void 0;
      ce.push({
        kind: "scope",
        scope: ge,
        subtitle: _e
      });
    }
    e[29] = le, e[30] = a, e[31] = n, e[32] = r, e[33] = s, e[34] = i, e[35] = ce;
  } else ce = e[35];
  let ae;
  e[36] === Symbol.for("react.memo_cache_sentinel") ? (ae = n0("div", {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-167g77z",
    children: n0("div", {
      className: "cursor-ui-b3r6kr",
      children: n0(Agf, {
        partName: "AddPlugin.ScopeStep"
      })
    })
  }), e[36] = ae) : ae = e[36];
  let de;
  e[37] !== ce || e[38] !== n.length || e[39] !== w || e[40] !== f ? (de = n.length > 1 && n0("div", {
    "data-component": "add-plugin-scope-selector",
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1jnr06f cursor-ui-14vqqas",
    children: n0("div", {
      className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-195vfkc cursor-ui-2z3yb8 cursor-ui-1odjw0f cursor-ui-mzs88n cursor-ui-6m4x6a cursor-ui-1597r2g cursor-ui-12o6m6d cursor-ui-122zoth cursor-ui-1nz211u cursor-ui-h4bufa cursor-ui-xefvfb cursor-ui-3kcff6 cursor-ui-q4csgg cursor-ui-1jjkgcc cursor-ui-9lj5z4 cursor-ui-1h7ukko cursor-ui-1w2qy2t cursor-ui-47c6vt cursor-ui-ko1upl cursor-ui-c2x3b cursor-ui-9z2bt5 cursor-ui-jburdt cursor-ui-9xsh1y cursor-ui-1ftd4sf",
      children: ce.map((ge, _e) => {
        const Ee = ge.kind === "project" ? `project:${ge.project.id}` : ge.scope,
          ye = ge.kind === "project" ? "Add to Project" : ge.scope === "user" ? "Add for Myself" : ge.scope === "team" ? "Add to Team" : "Add to Project",
          Te = ge.kind === "project" ? ge.project.displayName : ge.subtitle,
          Ce = ge.kind === "project" ? f === "project" && w === ge.project.id : f === ge.scope;
        return n0("button", {
          type: "button",
          "aria-pressed": Ce,
          "data-component": "add-plugin-scope-option",
          "data-selected": Ce || void 0,
          className: "cursor-ui--default-marker cursor-ui-78zum5 cursor-ui-1cy8zhl cursor-ui-1yrsyyn cursor-ui-y13l1i cursor-ui-10b6aqq cursor-ui-163pfp cursor-ui-esxkg8 cursor-ui-11wthnw cursor-ui-12oqio5 cursor-ui-178xt8z cursor-ui-s1s249 cursor-ui-so031l cursor-ui-e0pwq cursor-ui-13fuv20 cursor-ui-32b0ac cursor-ui-1q0q8m5 cursor-ui-19ypqd9 cursor-ui-1v8p93f cursor-ui-he5wa1 cursor-ui-16stqrj cursor-ui-1g4hjc cursor-ui-jbqb8w cursor-ui-mj0db2 cursor-ui-1w9gnzd cursor-ui-19aaqeu cursor-ui-n2mk8z cursor-ui-1ypdohk cursor-ui-fagghw cursor-ui-x6bhzk cursor-ui-wji4o3 cursor-ui-dpxx8g cursor-ui-1l9t207 cursor-ui-1x65lqo cursor-ui-hlp2gg cursor-ui-i5y0ii cursor-ui-1xwnvu1 cursor-ui-z2lg3n cursor-ui-1n5q8uh cursor-ui-wlpgjh",
          onClick: () => {
            ge.kind === "project" ? (g("project"), T(ge.project.id)) : g(ge.scope);
          },
          ref: De => {
            j.current[_e] = De;
          },
          children: QB("span", {
            className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1cy8zhl",
            children: [QB("span", {
              className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-167g77z",
              children: [n0(lvi, {
                checked: Ce
              }), n0("span", {
                className: "cursor-ui-1wd3ewq cursor-ui-1wm8ruf cursor-ui-spwq11 cursor-ui-1ktcbtz cursor-ui-1pxj48f",
                children: ye
              })]
            }), Te && n0("span", {
              className: "cursor-ui-19aaqeu cursor-ui-y5h43f cursor-ui-19ji09o cursor-ui-18cvvyg cursor-ui-1payohk cursor-ui-1ktcbtz cursor-ui-1pxj48f",
              children: Te
            })]
          })
        }, Ee);
      })
    })
  }), e[37] = ce, e[38] = n.length, e[39] = w, e[40] = f, e[41] = de) : de = e[41];
  let ue;
  e[42] !== b || e[43] !== f || e[44] !== G ? (ue = f === "team" && G != null && G.length > 0 && QB("div", {
    "data-component": "add-plugin-marketplace-section",
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-17d4w8g cursor-ui-14vqqas",
    children: [n0("p", {
      className: "cursor-ui-esxkg8 cursor-ui-1wm8ruf cursor-ui-spwq11 cursor-ui-1yl5bsf cursor-ui-19aaqeu cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b cursor-ui-exx8yu cursor-ui-pf9j6y cursor-ui-18d9i69 cursor-ui-j9uezu",
      children: "Available Marketplaces"
    }), n0(Uf, {
      maxHeight: "150px",
      bottomFadeSize: 24,
      scrollbarVisibility: "hover",
      children: n0("div", {
        className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-i07v4r cursor-ui-ur7f20 cursor-ui-b3r6kr",
        children: G.map(ge => {
          const _e = b.includes(ge.id);
          return QB("button", {
            type: "button",
            "aria-pressed": _e,
            "data-component": "add-plugin-marketplace-row",
            "data-selected": _e || void 0,
            className: "cursor-ui-78zum5 cursor-ui-1cy8zhl cursor-ui-883omv cursor-ui-z9dl7a cursor-ui-nuq7ks cursor-ui-sag5q8 cursor-ui-f18ygs cursor-ui-esxkg8 cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-1ejq31n cursor-ui-11pwa6s cursor-ui-1sy0etr cursor-ui-1b16gh4 cursor-ui-jbqb8w cursor-ui-1kj6vsg cursor-ui-148mvo3 cursor-ui-1wd3ewq cursor-ui-1ypdohk cursor-ui-hds75k cursor-ui-x6bhzk cursor-ui-wji4o3 cursor-ui-dpxx8g cursor-ui-euugli cursor-ui-2u8bby cursor-ui-1l9t207 cursor-ui-1x65lqo cursor-ui-hlp2gg cursor-ui-i5y0ii cursor-ui-1xwnvu1 cursor-ui-z2lg3n cursor-ui-1n5q8uh cursor-ui-wlpgjh cursor-ui-q0ftij cursor-ui-1k0ajt5 cursor-ui-1k5g069 cursor-ui-c0eeaq",
            onClick: () => {
              y(ye => _e ? ye.filter(Te => Te !== ge.id) : [...ye, ge.id]);
            },
            children: [n0(w_e, {
              checked: _e
            }), QB("span", {
              className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-12mrbbr cursor-ui-euugli cursor-ui-98rzlu",
              children: [n0("span", {
                className: "cursor-ui-1wm8ruf cursor-ui-spwq11 cursor-ui-1wd3ewq cursor-ui-uxw1ft cursor-ui-b3r6kr cursor-ui-lyipyv",
                children: ge.displayName ?? ge.name
              }), QB("span", {
                className: "cursor-ui-78zum5 cursor-ui-1pha0wt cursor-ui-1jnr06f cursor-ui-y5h43f cursor-ui-19ji09o cursor-ui-19aaqeu cursor-ui-euugli cursor-ui-b3r6kr",
                children: [n0("span", {
                  className: "cursor-ui-98rzlu cursor-ui-euugli cursor-ui-uxw1ft cursor-ui-b3r6kr cursor-ui-lyipyv",
                  children: ge.groupNames != null && ge.groupNames.length > 0 ? ge.groupNames.join(", ") : "All members"
                }), ge.totalMemberCount != null && QB("span", {
                  className: "cursor-ui-2lah0s cursor-ui-uxw1ft",
                  children: [ge.totalMemberCount, " ", ge.totalMemberCount === 1 ? "member" : "members"]
                })]
              })]
            }), ge.pluginCount != null && QB("span", {
              className: "cursor-ui-2lah0s cursor-ui-y5h43f cursor-ui-spwq11 cursor-ui-19aaqeu cursor-ui-vijh9v",
              children: [ge.pluginCount, " ", ge.pluginCount === 1 ? "Plugin" : "Plugins"]
            })]
          }, ge.id);
        })
      })
    })]
  }), e[42] = b, e[43] = f, e[44] = G, e[45] = ue) : ue = e[45];
  let pe;
  e[46] !== Y || e[47] !== S || e[48] !== f || e[49] !== G ? (pe = f === "team" && G != null && G.length > 0 && QB("div", {
    "data-component": "add-plugin-access-settings",
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-17d4w8g cursor-ui-14vqqas",
    children: [n0("p", {
      className: "cursor-ui-esxkg8 cursor-ui-1wm8ruf cursor-ui-spwq11 cursor-ui-1yl5bsf cursor-ui-19aaqeu cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b cursor-ui-exx8yu cursor-ui-pf9j6y cursor-ui-18d9i69 cursor-ui-j9uezu",
      children: "Access Settings"
    }), QB("div", {
      className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1qughib cursor-ui-1v2ro7d cursor-ui-1y1aw1k cursor-ui-cicffo cursor-ui-wib8y2 cursor-ui-1lqa7cf cursor-ui-i07v4r cursor-ui-ur7f20",
      children: [n0("span", {
        className: "cursor-ui-esxkg8 cursor-ui-1wm8ruf cursor-ui-spwq11 cursor-ui-1wd3ewq",
        children: "Plugin Installation"
      }), QB("div", {
        className: "cursor-ui-78zum5 cursor-ui-17d4w8g cursor-ui-15e2b5d cursor-ui-1h452ua cursor-ui-ow2wjs cursor-ui-1m04nkf cursor-ui-1j96v56 cursor-ui-1q1sde cursor-ui-40j8lx cursor-ui-1jxl75k cursor-ui-16majkz cursor-ui-te972t",
        children: [n0(Fn, {
          variant: "outline",
          size: "md",
          disabled: Y,
          "aria-pressed": S === "available",
          onClick: () => k("available"),
          children: "Default Off"
        }), n0(Fn, {
          variant: "outline",
          size: "md",
          disabled: Y,
          "aria-pressed": S === "default",
          onClick: () => k("default"),
          children: "Default On"
        }), n0(Fn, {
          variant: "outline",
          size: "md",
          disabled: Y,
          "aria-pressed": S === "required",
          onClick: () => k("required"),
          children: "Required"
        })]
      })]
    })]
  }), e[46] = Y, e[47] = S, e[48] = f, e[49] = G, e[50] = pe) : pe = e[50];
  let me;
  e[51] !== te ? (me = () => void te(), e[51] = te, e[52] = me) : me = e[52];
  let fe;
  e[53] !== h || e[54] !== I || e[55] !== X || e[56] !== Y || e[57] !== P || e[58] !== me ? (fe = n0(Rgf, {
    confirmLabel: "Add Plugin",
    confirmLoadingLabel: "Installing...",
    onConfirm: me,
    confirmDisabled: Y,
    loadingVisual: P,
    cancelLabel: h,
    onCancel: X,
    error: I
  }), e[53] = h, e[54] = I, e[55] = X, e[56] = Y, e[57] = P, e[58] = me, e[59] = fe) : fe = e[59];
  let be;
  return e[60] !== de || e[61] !== ue || e[62] !== pe || e[63] !== fe ? (be = QB("div", {
    "data-component": "add-plugin-scope-step",
    className: "cursor-ui-1ham5me cursor-ui-hf712e",
    children: [ae, de, ue, pe, fe]
  }), e[60] = de, e[61] = ue, e[62] = pe, e[63] = fe, e[64] = be) : be = e[64], be;
}
function V$k(t) {
  if (t !== null) try {
    t.closed || t.close();
  } catch {}
}
function K$k({
  saveAction: t,
  connectAction: e,
  prepareConnect: n,
  initialValues: i,
  saveContext: r,
  onCancel: s,
  cancelLabel: o = "Close"
}) {
  const a = Mal("AddPlugin.ConfigureStep"),
    [l, c] = Obe(() => pLa(a.variablesSchema, i)),
    [u, d] = Obe(null),
    h = Igf(),
    p = xgf(a.close, a.interactionActive),
    f = LPe(!1),
    g = LPe(!1),
    _ = LPe(a.interactionActive);
  cze(() => {
    _.current = a.interactionActive;
  }, [a.interactionActive]), cze(() => a.registerStep("configure"), [a.registerStep]);
  const b = () => {
      d(null), (s ?? a.close)();
    },
    y = B$k(async () => {
      if (f.current || g.current) return;
      const w = n?.() ?? null;
      let T = !1;
      g.current = !0, d(null), h.begin();
      try {
        const I = a.confirmedSaveContext ?? r ?? Ngf;
        if (Object.keys(l).length === 0) await t({}, I);else {
          const A = mLa({
            schema: a.variablesSchema,
            values: l
          });
          if (!A.success) {
            d(A.error), g.current = !1, h.reset();
            return;
          }
          if (A.data === void 0) {
            d("Plugin configuration schema is unavailable"), g.current = !1, h.reset();
            return;
          }
          await t(A.data, I);
        }
        if (!_.current) {
          g.current = !1, h.reset();
          return;
        }
        if (e) {
          if (T = !0, await e(a.plugin, w), !_.current) {
            g.current = !1, h.reset();
            return;
          }
          f.current = !0, g.current = !1, h.reset(), a.close();
        } else f.current = !0, g.current = !1, h.complete(), p();
      } catch (I) {
        d(`Error saving plugin configuration: ${O7a(I, "Failed to save plugin configuration")}`), g.current = !1, h.reset();
      } finally {
        T || V$k(w);
      }
    }, [p, e, a, h, n, t, r, l]),
    S = a.step === "configure",
    k = a.interactionActive && S;
  return cze(() => {
    if (!k) return;
    const w = T => {
      if (g.current || f.current) return;
      const I = T.metaKey || T.ctrlKey,
        A = T.key === "Enter" || T.key === "Return";
      I && A && (T.preventDefault(), T.stopPropagation(), y());
    };
    return document.addEventListener("keydown", w, {
      capture: !0
    }), () => document.removeEventListener("keydown", w, {
      capture: !0
    });
  }, [y, k]), S ? QB("div", {
    "data-component": "add-plugin-configure-step",
    className: "cursor-ui-1ham5me cursor-ui-hf712e",
    children: [n0("div", {
      className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-167g77z",
      children: n0("div", {
        className: "cursor-ui-b3r6kr",
        children: n0(Agf, {
          partName: "AddPlugin.ConfigureStep"
        })
      })
    }), a.variablesSchema !== void 0 && n0(fLa, {
      schema: a.variablesSchema,
      values: l,
      onChange: c
    }), n0(Rgf, {
      confirmLabel: e ? "Connect" : "Save",
      confirmLoadingLabel: e ? "Connecting..." : "Saving...",
      onConfirm: () => void y(),
      confirmDisabled: !1,
      loadingVisual: h,
      cancelLabel: o,
      onCancel: b,
      error: u
    })]
  }) : null;
}
var Pgf,
  Mgf,
  fas,
  Dgf,
  gas,
  Dal,
  Ngf,
  jat,
  Nal = L({
    "AddPlugin.js"() {
      "use strict";

      E(), Rt(), Pgf = 320, Mgf = 8, fas = 80, Dgf = 120, gas = {
        popup: {
          kzqmXN: "cursor-ui-ht4xr3",
          ks0D6T: "cursor-ui-w7nakj",
          $$css: !0
        },
        confirmButton: {
          kVAEAm: "cursor-ui-1n2onr6",
          kVQacm: "cursor-ui-b3r6kr",
          kHBbk8: "cursor-ui-c8icb0",
          kMwMTN: "cursor-ui-1nbh50h",
          kj5Ehs: "cursor-ui-1xv6bh5",
          kxqIGr: "cursor-ui-1speawj",
          kdSygX: "cursor-ui-s55268",
          kgeoSG: "cursor-ui-1cpjm7i",
          kEoFBp: "cursor-ui-1hmns74",
          kFcpXp: "cursor-ui-xx281p",
          kPB484: "cursor-ui-xyica1",
          kEdqc7: "cursor-ui-gu12d",
          kcTAPf: "cursor-ui-5porm6",
          kLkRvE: "cursor-ui-6hr8qo",
          k5QlbN: "cursor-ui-124lp2h",
          km8f2m: "cursor-ui-kk1bqk",
          kSdLuy: "cursor-ui-42zfpc",
          k7KCAZ: "cursor-ui-1j7sxfd",
          kKXxxB: "cursor-ui-1790gqu",
          kqUdNP: "cursor-ui-1jsbol1",
          kxmVGU: "cursor-ui-2hztxu",
          $$css: !0
        },
        confirmButtonLoading: {
          kLZC3w: "cursor-ui-1v8p93f",
          kBCPoo: "cursor-ui-1o3jo1z",
          kL6WhQ: "cursor-ui-16stqrj",
          kGJrpR: "cursor-ui-v5lvn5",
          k5QlbN: "cursor-ui-1obv6hi",
          $$css: !0
        }
      }, Dal = j$k(null), Ngf = {
        scope: "user",
        marketplaceIds: [],
        installMode: "available"
      }, jat = {
        Root: H$k,
        Flow: $$k,
        ScopeStep: z$k,
        ConfigureStep: K$k
      };
    }
  });
import { jsx as Lgf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Y$k } from "./react-runtime/react/esm-compiler-runtime-production.js";
function X$k(t) {
  const e = Y$k(12),
    {
      plugin: n,
      open: i,
      defaultOpen: r,
      onOpenChange: s,
      portalContainer: o,
      saveAction: a,
      initialValues: l,
      saveContext: c,
      cancelLabel: u
    } = t;
  let d;
  e[0] !== u || e[1] !== l || e[2] !== a || e[3] !== c ? (d = Lgf(jat.ConfigureStep, {
    saveAction: a,
    initialValues: l,
    saveContext: c,
    cancelLabel: u
  }), e[0] = u, e[1] = l, e[2] = a, e[3] = c, e[4] = d) : d = e[4];
  let h;
  return e[5] !== r || e[6] !== s || e[7] !== i || e[8] !== n || e[9] !== o || e[10] !== d ? (h = Lgf(jat.Root, {
    plugin: n,
    open: i,
    defaultOpen: r,
    onOpenChange: s,
    portalContainer: o,
    defaultStep: "configure",
    children: d
  }), e[5] = r, e[6] = s, e[7] = i, e[8] = n, e[9] = o, e[10] = d, e[11] = h) : h = e[11], h;
}
var Q$k = L({
  "ConfigurePluginDialog.js"() {
    "use strict";

    E(), Nal();
  }
});
function Lal() {
  return Ogf.scope;
}
function Z$k() {
  return L_.pluginDetailViewComponentRow;
}