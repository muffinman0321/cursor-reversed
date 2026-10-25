function WAC(t) {
  const e = bFs(174),
    {
      snapshot: n
    } = t,
    i = Qe(eb),
    r = Qe(iu),
    o = Qe(Fv).getWebsiteUrl().replace(/\/+$/, ""),
    a = FAC(),
    {
      refreshProfile: l
    } = LWl(),
    {
      email: c,
      handle: u,
      publicVisibilityAllowed: d,
      maxVisibility: h
    } = n;
  let p;
  e[0] !== h || e[1] !== d ? (p = TAC(d, h), e[0] = h, e[1] = d, e[2] = p) : p = e[2];
  const f = p,
    [g, _] = qYe(n.firstName),
    [b, y] = qYe(n.lastName),
    [S, k] = qYe(n.avatarUrl),
    [w, T] = qYe(null),
    [I, A] = qYe(null);
  let P;
  e[3] !== n.links ? (P = () => [...n.links], e[3] = n.links, e[4] = P) : P = e[4];
  const [M, N] = qYe(P),
    [O, U] = qYe(qAC);
  let j;
  e[5] !== n.links ? (j = () => Svc(n.links), e[5] = n.links, e[6] = j) : j = e[6];
  const [$, H] = qYe(j),
    [W, z] = qYe(n.isPublic),
    [K, G] = qYe(null),
    Y = UAC(null);
  let Q, X;
  e[7] !== I ? (Q = () => {
    if (I !== null) return () => URL.revokeObjectURL(I);
  }, X = [I], e[7] = I, e[8] = Q, e[9] = X) : (Q = e[8], X = e[9]), Cvc(Q, X);
  let ee;
  e[10] !== S || e[11] !== g || e[12] !== W || e[13] !== b || e[14] !== M || e[15] !== w || e[16] !== n ? (ee = da_(n, {
    firstName: g,
    lastName: b,
    avatarUrl: S,
    selectedFile: w,
    links: M,
    isPublic: W
  }), e[10] = S, e[11] = g, e[12] = W, e[13] = b, e[14] = M, e[15] = w, e[16] = n, e[17] = ee) : ee = e[17];
  const {
    linksDirty: te,
    anyDirty: ie
  } = ee;
  let re;
  e[18] !== M ? (re = ua_(M), e[18] = M, e[19] = re) : re = e[19];
  const se = re,
    oe = a.isPending,
    le = a.isSuccess && !ie && K === null;
  let ce;
  e[20] !== c || e[21] !== g || e[22] !== b ? (ce = (`${g} ${b}`.trim()[0] ?? c.trim()[0] ?? "?").toUpperCase(), e[20] = c, e[21] = g, e[22] = b, e[23] = ce) : ce = e[23];
  const ae = ce;
  let de;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (de = () => {
    Y.current?.click();
  }, e[24] = de) : de = e[24];
  const ue = de;
  let pe;
  e[25] === Symbol.for("react.memo_cache_sentinel") ? (pe = Ai => {
    const Ci = Ai.target.files?.[0];
    if (Ai.target.value = "", Ci === void 0) return;
    const un = MAC(Ci);
    if (un !== null) {
      G(un);
      return;
    }
    G(null), T(Ci), A(URL.createObjectURL(Ci));
  }, e[25] = pe) : pe = e[25];
  const me = pe;
  let fe;
  e[26] === Symbol.for("react.memo_cache_sentinel") ? (fe = () => {
    T(null), A(null), k("");
  }, e[26] = fe) : fe = e[26];
  const be = fe;
  let ge;
  e[27] === Symbol.for("react.memo_cache_sentinel") ? (ge = (Ai, Ci) => {
    N(un => {
      const Ln = [...un];
      return Ln[Ai] = Ci, Ln;
    });
  }, e[27] = ge) : ge = e[27];
  const _e = ge;
  let Ee;
  e[28] !== r ? (Ee = () => {
    r.executeCommand(_Fs, "settings");
  }, e[28] = r, e[29] = Ee) : Ee = e[29];
  const ye = Ee;
  let Te;
  e[30] !== g || e[31] !== u || e[32] !== ye || e[33] !== b || e[34] !== f ? (Te = Ai => {
    if (!Ai) {
      z(!1), G(null);
      return;
    }
    if (!f) {
      G("Public profiles are disabled by your team admin.");
      return;
    }
    if (g.trim().length === 0 || b.trim().length === 0) {
      G("Add your first and last name before making your profile public.");
      return;
    }
    if (u.trim().length === 0) {
      ye();
      return;
    }
    z(!0), G(null);
  }, e[30] = g, e[31] = u, e[32] = ye, e[33] = b, e[34] = f, e[35] = Te) : Te = e[35];
  const Ce = Te;
  let De;
  e[36] !== S || e[37] !== g || e[38] !== u || e[39] !== W || e[40] !== b || e[41] !== M || e[42] !== te || e[43] !== l || e[44] !== w || e[45] !== _ || e[46] !== y || e[47] !== H || e[48] !== n || e[49] !== a ? (De = () => {
    if (g.trim().length === 0) {
      G("First name is required.");
      return;
    }
    if (te && ua_(M)) {
      G("One or more profile links are invalid. Enter valid URLs.");
      return;
    }
    if (W && (g.trim().length === 0 || b.trim().length === 0 || u.trim().length === 0)) {
      G("Claim a handle and add your first and last name before making your profile public.");
      return;
    }
    G(null), a.mutate({
      baseline: n,
      firstName: g,
      lastName: b,
      avatarUrl: S,
      selectedFile: w,
      links: M,
      isPublic: W
    }, {
      onSuccess: Ai => {
        _(Ai.firstName), y(Ai.lastName), k(Ai.avatarUrl), T(null), A(null), N([...Ai.links]), H(Svc(Ai.links)), z(Ai.isPublic), l();
      },
      onError: Ai => {
        G(ha_(Ai, "Failed to save your profile. Please try again."));
      }
    });
  }, e[36] = S, e[37] = g, e[38] = u, e[39] = W, e[40] = b, e[41] = M, e[42] = te, e[43] = l, e[44] = w, e[45] = _, e[46] = y, e[47] = H, e[48] = n, e[49] = a, e[50] = De) : De = e[50];
  const Re = De;
  let Me;
  e[51] !== _ || e[52] !== y || e[53] !== H || e[54] !== n.avatarUrl || e[55] !== n.firstName || e[56] !== n.isPublic || e[57] !== n.lastName || e[58] !== n.links || e[59] !== a ? (Me = () => {
    _(n.firstName), y(n.lastName), k(n.avatarUrl), T(null), A(null), N([...n.links]), H(Svc(n.links)), z(n.isPublic), G(null), a.reset();
  }, e[51] = _, e[52] = y, e[53] = H, e[54] = n.avatarUrl, e[55] = n.firstName, e[56] = n.isPublic, e[57] = n.lastName, e[58] = n.links, e[59] = a, e[60] = Me) : Me = e[60];
  const Fe = Me,
    we = I ?? S;
  let $e;
  e[61] !== u ? ($e = u.trim(), e[61] = u, e[62] = $e) : $e = e[62];
  const Le = $e.length > 0;
  let qe;
  e[63] === Symbol.for("react.memo_cache_sentinel") ? (qe = /^https?:\/\//, e[63] = qe) : qe = e[63];
  const Ue = o.replace(qe, ""),
    Pe = w?.name,
    Oe = oe ? "Saving\u2026" : K ? "Try Again" : le ? "Saved" : "Save";
  let Je;
  e[64] === Symbol.for("react.memo_cache_sentinel") ? (Je = $k("span", {
    className: "glass-euugli glass-11wthnw glass-1ja60sm glass-20ajya glass-1wd3ewq",
    children: "Email"
  }), e[64] = Je) : Je = e[64];
  let it;
  e[65] !== c ? (it = pK("div", {
    className: "glass-rvj5dj glass-nby9oq glass-5ssfk3 glass-11rw3y2 glass-1pzdu40 glass-6s0dn4 glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-13fuv20 glass-1w002xl glass-972fbf",
    children: [Je, $k("span", {
      className: "glass-euugli glass-h8yej3 glass-b3r6kr glass-lyipyv glass-uxw1ft glass-19aaqeu",
      children: c
    })]
  }), e[65] = c, e[66] = it) : it = e[66];
  let rt;
  e[67] === Symbol.for("react.memo_cache_sentinel") ? (rt = $k("span", {
    className: "glass-euugli glass-11wthnw glass-1ja60sm glass-20ajya glass-1wd3ewq",
    children: "Profile Image"
  }), e[67] = rt) : rt = e[67];
  let Ke;
  e[68] !== ae || e[69] !== we ? (Ke = we.trim().length > 0 ? $k("img", {
    className: "glass-h8yej3 glass-5yr21d glass-l1xv1r",
    alt: "",
    src: we
  }) : $k("span", {
    className: "glass-fc7y3v glass-1yxxptd glass-1yl5bsf glass-4b2ntj",
    children: ae
  }), e[68] = ae, e[69] = we, e[70] = Ke) : Ke = e[70];
  let nt;
  e[71] === Symbol.for("react.memo_cache_sentinel") ? (nt = $k("span", {
    className: "glass-10l6tqk glass-10a8y8t glass-78zum5 glass-6s0dn4 glass-l56j7k glass-27jbwb glass-g01cxk glass-1o7uuvo glass-1awj2ng glass-47corl",
    children: $k($t, {
      "aria-hidden": !0,
      name: "pencil-square",
      size: "sm"
    })
  }), e[71] = nt) : nt = e[71];
  let ze;
  e[72] !== ue || e[73] !== oe || e[74] !== Ke ? (ze = pK("button", {
    className: "glass-1n2onr6 glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k glass-6ikm8r glass-10wlt62 glass-1niwmkg glass-f2gx5w glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-c8ce4q glass-j5toj7 glass-16ti9za glass-11hym3f glass-i07v4r glass-1ypdohk",
    "aria-label": "Upload profile image",
    disabled: oe,
    onClick: ue,
    type: "button",
    children: [Ke, nt]
  }), e[72] = ue, e[73] = oe, e[74] = Ke, e[75] = ze) : ze = e[75];
  let ct;
  e[76] !== me ? (ct = $k("input", {
    className: "glass-1s85apg",
    accept: "image/png,image/jpeg,image/webp",
    onChange: me,
    ref: Y,
    type: "file"
  }), e[76] = me, e[77] = ct) : ct = e[77];
  const ht = w === null ? "Upload image" : "Change image";
  let xe;
  e[78] !== ue || e[79] !== oe || e[80] !== ht ? (xe = $k(Fn, {
    disabled: oe,
    onClick: ue,
    size: "md",
    variant: "outline",
    children: ht
  }), e[78] = ue, e[79] = oe, e[80] = ht, e[81] = xe) : xe = e[81];
  let lt;
  e[82] !== be || e[83] !== we || e[84] !== oe ? (lt = we.trim().length > 0 ? $k(Fn, {
    disabled: oe,
    onClick: be,
    size: "md",
    variant: "outline",
    children: "Remove"
  }) : null, e[82] = be, e[83] = we, e[84] = oe, e[85] = lt) : lt = e[85];
  const He = Pe ?? "PNG, JPEG, or WebP up to 2 MB";
  let Ne;
  e[86] !== He ? (Ne = $k("span", {
    className: "glass-b3r6kr glass-lyipyv glass-uxw1ft glass-euugli glass-1wm8ruf glass-spwq11 glass-19aaqeu",
    children: He
  }), e[86] = He, e[87] = Ne) : Ne = e[87];
  let tt;
  e[88] !== xe || e[89] !== lt || e[90] !== Ne ? (tt = pK("div", {
    className: "glass-78zum5 glass-euugli glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-6s0dn4 glass-ehausa",
    children: [xe, lt, Ne]
  }), e[88] = xe, e[89] = lt, e[90] = Ne, e[91] = tt) : tt = e[91];
  let ot;
  e[92] !== ze || e[93] !== ct || e[94] !== tt ? (ot = pK("div", {
    className: "glass-rvj5dj glass-nby9oq glass-5ssfk3 glass-11rw3y2 glass-1pzdu40 glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-178xt8z glass-13fuv20 glass-1w002xl glass-7a106z",
    children: [rt, pK("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-1oot3zn glass-euugli glass-h8yej3",
      children: [ze, ct, tt]
    })]
  }), e[92] = ze, e[93] = ct, e[94] = tt, e[95] = ot) : ot = e[95];
  let gt;
  e[96] === Symbol.for("react.memo_cache_sentinel") ? (gt = $k("label", {
    className: "glass-euugli glass-11wthnw glass-1ja60sm glass-20ajya glass-1wd3ewq",
    htmlFor: "glass-profile-first-name",
    children: "First Name"
  }), e[96] = gt) : gt = e[96];
  let pt;
  e[97] !== _ ? (pt = Ai => _(Ai.currentTarget.value), e[97] = _, e[98] = pt) : pt = e[98];
  let mt;
  e[99] !== g || e[100] !== oe || e[101] !== pt ? (mt = pK("div", {
    className: "glass-rvj5dj glass-nby9oq glass-5ssfk3 glass-11rw3y2 glass-1pzdu40 glass-6s0dn4 glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-178xt8z glass-13fuv20 glass-1w002xl",
    children: [gt, $k("div", {
      className: "glass-euugli glass-h8yej3",
      children: $k(ww, {
        autoComplete: "given-name",
        disabled: oe,
        id: "glass-profile-first-name",
        inputGroupRootStyle: Y8i.fullWidthControl,
        onChange: pt,
        placeholder: "First name",
        value: g
      })
    })]
  }), e[99] = g, e[100] = oe, e[101] = pt, e[102] = mt) : mt = e[102];
  let bt;
  e[103] === Symbol.for("react.memo_cache_sentinel") ? (bt = $k("label", {
    className: "glass-euugli glass-11wthnw glass-1ja60sm glass-20ajya glass-1wd3ewq",
    htmlFor: "glass-profile-last-name",
    children: "Last Name"
  }), e[103] = bt) : bt = e[103];
  let It;
  e[104] !== y ? (It = Ai => y(Ai.currentTarget.value), e[104] = y, e[105] = It) : It = e[105];
  let Et;
  e[106] !== b || e[107] !== oe || e[108] !== It ? (Et = pK("div", {
    className: "glass-rvj5dj glass-nby9oq glass-5ssfk3 glass-11rw3y2 glass-1pzdu40 glass-6s0dn4 glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-178xt8z glass-13fuv20 glass-1w002xl",
    children: [bt, $k("div", {
      className: "glass-euugli glass-h8yej3",
      children: $k(ww, {
        autoComplete: "family-name",
        disabled: oe,
        id: "glass-profile-last-name",
        inputGroupRootStyle: Y8i.fullWidthControl,
        onChange: It,
        placeholder: "Last name",
        value: b
      })
    })]
  }), e[106] = b, e[107] = oe, e[108] = It, e[109] = Et) : Et = e[109];
  let Tt;
  e[110] !== it || e[111] !== ot || e[112] !== mt || e[113] !== Et ? (Tt = $k(Cg, {
    children: pK("div", {
      className: "glass-78zum5 glass-dt5ytf glass-h8yej3",
      role: "group",
      "aria-label": "Profile Details",
      children: [it, ot, mt, Et]
    })
  }), e[110] = it, e[111] = ot, e[112] = mt, e[113] = Et, e[114] = Tt) : Tt = e[114];
  let Gt;
  e[115] === Symbol.for("react.memo_cache_sentinel") ? (Gt = $k("span", {
    className: "glass-euugli glass-11wthnw glass-1ja60sm glass-20ajya glass-1wd3ewq",
    children: "Handle"
  }), e[115] = Gt) : Gt = e[115];
  let jt;
  e[116] !== u || e[117] !== ye || e[118] !== Le || e[119] !== i || e[120] !== o || e[121] !== Ue || e[122] !== oe ? (jt = pK("div", {
    className: "glass-rvj5dj glass-nby9oq glass-5ssfk3 glass-11rw3y2 glass-1pzdu40 glass-6s0dn4 glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-13fuv20 glass-1w002xl glass-972fbf",
    children: [Gt, $k("div", {
      className: "glass-euugli glass-h8yej3",
      children: Le ? $k(Cs, {
        content: $k(to, {
          title: "Your handle can't be changed."
        }),
        placement: "top",
        children: pK(Fn, {
          onClick: () => void i.open(`${o}/@${encodeURIComponent(u.trim())}`, {
            allowContributedOpeners: !0,
            fromUserGesture: !0
          }),
          rootStyle: Y8i.profileLink,
          size: "md",
          type: "button",
          variant: "text",
          children: [Ue, "/@", u.trim()]
        })
      }) : $k(Fn, {
        disabled: oe,
        onClick: ye,
        size: "md",
        variant: "outline",
        children: "Claim handle"
      })
    })]
  }), e[116] = u, e[117] = ye, e[118] = Le, e[119] = i, e[120] = o, e[121] = Ue, e[122] = oe, e[123] = jt) : jt = e[123];
  let Ft;
  if (e[124] !== _e || e[125] !== M || e[126] !== oe || e[127] !== U || e[128] !== O || e[129] !== $) {
    let Ai;
    e[131] !== _e || e[132] !== M || e[133] !== oe || e[134] !== U || e[135] !== O ? (Ai = (Ci, un) => {
      const Ln = M[un] ?? "",
        Jn = Ln.trim(),
        Pi = O[un] === !0 && Jn.length > 0 && !yvc(Jn),
        Mi = `glass-profile-link-${un + 1}`;
      return pK("div", {
        className: "glass-rvj5dj glass-nby9oq glass-5ssfk3 glass-11rw3y2 glass-1pzdu40 glass-6s0dn4 glass-1jkygx glass-1o7kk3e glass-178xt8z glass-13fuv20 glass-1w002xl glass-uve7l6 glass-1rgtt3y",
        children: [$k("label", {
          className: "glass-euugli glass-11wthnw glass-1ja60sm glass-20ajya glass-1wd3ewq",
          htmlFor: Mi,
          children: `Link ${un + 1}`
        }), pK("div", {
          className: "glass-euugli glass-78zum5 glass-h8yej3 glass-dt5ytf glass-11twubx",
          children: [$k(ww, {
            "aria-invalid": Pi || void 0,
            disabled: oe,
            id: Mi,
            inputGroupRootStyle: Y8i.fullWidthControl,
            onBlur: () => U($n => {
              const Nn = [...$n];
              return Nn[un] = !0, Nn;
            }),
            onChange: $n => _e(un, $n.currentTarget.value),
            placeholder: pa_[un] ?? "https://",
            type: "url",
            value: Ln
          }), Pi ? $k("span", {
            className: "glass-17t3aaf",
            children: "Enter a valid URL."
          }) : null]
        })]
      }, un);
    }, e[131] = _e, e[132] = M, e[133] = oe, e[134] = U, e[135] = O, e[136] = Ai) : Ai = e[136], Ft = Array.from({
      length: $
    }, Ai), e[124] = _e, e[125] = M, e[126] = oe, e[127] = U, e[128] = O, e[129] = $, e[130] = Ft;
  } else Ft = e[130];
  let Wt;
  e[137] !== oe || e[138] !== H || e[139] !== $ ? (Wt = $ < NPt ? pK("div", {
    className: "glass-rvj5dj glass-nby9oq glass-5ssfk3 glass-11rw3y2 glass-1pzdu40 glass-6s0dn4 glass-1jkygx glass-1o7kk3e glass-13fuv20 glass-1w002xl glass-972fbf glass-exx8yu glass-1rgtt3y",
    children: [$k("span", {
      className: "glass-1lliihq glass-ij3elw glass-18ma245",
      "aria-hidden": "true"
    }), $k("div", {
      className: "glass-euugli glass-h8yej3",
      children: $k(Fn, {
        tone: "accent",
        disabled: oe,
        onClick: () => H(GAC),
        size: "md",
        variant: "text",
        children: "Add link"
      })
    })]
  }) : null, e[137] = oe, e[138] = H, e[139] = $, e[140] = Wt) : Wt = e[140];
  let nn;
  e[141] === Symbol.for("react.memo_cache_sentinel") ? (nn = $k("span", {
    className: "glass-euugli glass-11wthnw glass-1ja60sm glass-20ajya glass-1wd3ewq",
    id: "glass-profile-public",
    children: "Public Profile"
  }), e[141] = nn) : nn = e[141];
  const tn = f ? "When enabled, your cursor.com profile page is visible to anyone with the link." : "Public profiles are disabled by your team admin.";
  let gn;
  e[142] !== tn ? (gn = pK("div", {
    className: "glass-78zum5 glass-dt5ytf glass-5cdhqx glass-euugli",
    children: [nn, $k("span", {
      className: "glass-11wthnw glass-1ja60sm glass-19aaqeu",
      id: "glass-profile-public-description",
      children: tn
    })]
  }), e[142] = tn, e[143] = gn) : gn = e[143];
  const Tn = oe || !f && !W;
  let In;
  e[144] !== Ce || e[145] !== W || e[146] !== Tn ? (In = $k("div", {
    className: "glass-euugli glass-h8yej3 glass-78zum5 glass-13a6bvl glass-1khlpw glass-nijaqt",
    children: $k(Tv, {
      "aria-describedby": "glass-profile-public-description",
      "aria-labelledby": "glass-profile-public",
      checked: W,
      disabled: Tn,
      onCheckedChange: Ce
    })
  }), e[144] = Ce, e[145] = W, e[146] = Tn, e[147] = In) : In = e[147];
  let en;
  e[148] !== gn || e[149] !== In ? (en = pK("div", {
    className: "glass-rvj5dj glass-nby9oq glass-5ssfk3 glass-11rw3y2 glass-1pzdu40 glass-6s0dn4 glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-178xt8z glass-13fuv20 glass-1w002xl",
    children: [gn, In]
  }), e[148] = gn, e[149] = In, e[150] = en) : en = e[150];
  let wn;
  e[151] !== jt || e[152] !== Ft || e[153] !== Wt || e[154] !== en ? (wn = $k(Cg, {
    children: pK("div", {
      className: "glass-78zum5 glass-dt5ytf glass-h8yej3",
      role: "group",
      "aria-label": "Handle & Links",
      children: [jt, Ft, Wt, en]
    })
  }), e[151] = jt, e[152] = Ft, e[153] = Wt, e[154] = en, e[155] = wn) : wn = e[155];
  let fn;
  e[156] !== K ? (fn = K !== null ? $k("div", {
    className: "glass-13ly8rp glass-g31tg3 glass-1xlntvz glass-43mhey glass-17t3aaf",
    children: K
  }) : null, e[156] = K, e[157] = fn) : fn = e[157];
  let xn;
  e[158] !== ie || e[159] !== Fe || e[160] !== oe ? (xn = ie ? $k(Fn, {
    disabled: oe,
    onClick: Fe,
    size: "md",
    variant: "outline",
    children: "Cancel"
  }) : null, e[158] = ie, e[159] = Fe, e[160] = oe, e[161] = xn) : xn = e[161];
  const di = oe || !ie && K === null || se;
  let Vn;
  e[162] !== Re || e[163] !== Oe || e[164] !== di ? (Vn = $k(Fn, {
    disabled: di,
    onClick: Re,
    size: "md",
    variant: "primary",
    children: Oe
  }), e[162] = Re, e[163] = Oe, e[164] = di, e[165] = Vn) : Vn = e[165];
  let Ti;
  e[166] !== xn || e[167] !== Vn ? (Ti = pK("div", {
    className: "glass-78zum5 glass-13a6bvl glass-ehausa glass-13ly8rp glass-g31tg3 glass-1xlntvz glass-43mhey",
    children: [xn, Vn]
  }), e[166] = xn, e[167] = Vn, e[168] = Ti) : Ti = e[168];
  let hi;
  return e[169] !== Tt || e[170] !== wn || e[171] !== fn || e[172] !== Ti ? (hi = pK(rK, {
    title: "Profile",
    children: [Tt, wn, fn, Ti]
  }), e[169] = Tt, e[170] = wn, e[171] = fn, e[172] = Ti, e[173] = hi) : hi = e[173], hi;
}
function GAC(t) {
  return Math.min(NPt, t + 1);
}
function qAC() {
  return Array.from({
    length: NPt
  }, zAC);
}
function zAC() {
  return !1;
}
var Y8i,
  VAC = L({
    "profile-settings-config.react.js"() {
      "use strict";

      E(), Rt(), xh(), s_(), Rs(), GXt(), bvc(), vBi(), HM(), Yn(), Dp(), Bb(), oa_(), wAC(), wvc(), qye(), BAC(), Y8i = {
        fullWidthControl: {
          kzqmXN: "glass-h8yej3",
          k7Eaqz: "glass-euugli",
          $$css: !0
        },
        profileLink: {
          kMwMTN: "glass-19aaqeu",
          kZKoxP: "glass-t7dq6l",
          kLKAdn: "glass-exx8yu",
          kwRFfy: "glass-yri2b",
          kGO01o: "glass-18d9i69",
          kZCmMZ: "glass-1c1uobl",
          kGuDYH: "glass-11wthnw",
          kLWn49: "glass-1ja60sm",
          k63SB2: "glass-20ajya",
          k1TLXF: "glass-10pht9",
          kMnn75: "glass-366mxz",
          $$css: !0
        }
      };
    }
  }),
  _a_ = {};
fa(_a_, {
  renderGlassReactSettingsTab: () => ya_
});
import { c as ba_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as iQ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ya_(t, e) {
  switch (t) {
    case "appearance":
      return iQ(uAC, {});
    case "profile":
      return iQ(jAC, {});
    case "chat":
      return iQ(c3v, {
        renderComputerUseSection: XAC,
        renderDefaultEnvironmentEntry: KAC,
        renderRemoteControlSection: YAC,
        settingsWorkspace: e
      });
    case "beta":
      return iQ(E3v, {});
    case "developer":
      return iQ(J3v, {});
    case "general":
      return iQ(ONv, {
        banner: iQ(vAC, {})
      });
    case "background-composer":
      return iQ(f3v, {
        workspace: e
      });
    case "git-prs":
      return iQ(QAC, {});
    case "browser":
      return iQ(j3v, {
        settingsWorkspace: e
      });
    case "indexing":
      return iQ(ELv, {
        settingsWorkspace: e
      });
    case "plan-usage":
      return iQ(ZAC, {});
    case "models":
      return iQ(tOv, {
        settingsWorkspace: e
      });
    case "voice":
      return iQ(HOv, {
        settingsWorkspace: e
      });
    default:
      return QL(t);
  }
}
function KAC({
  trackSettingChange: t
}) {
  return iQ(TIC, {
    trackSettingChange: t
  });
}
function YAC({
  trackSettingChange: t,
  settingsWorkspace: e
}) {
  return iQ(nxC, {
    trackSettingChange: t,
    workspace: e
  });
}
function XAC({
  settingsWorkspace: t
}) {
  return iQ(bIC, {
    settingsWorkspace: t
  });
}
function QAC() {
  const t = ba_(5),
    e = kdt(),
    n = jh(ll);
  let i;
  t[0] !== n ? (i = o => {
    n?.emit({
      type: "closeConfigurationRequested"
    }), n?.emit({
      type: "selectAgentRequested",
      payload: {
        agentId: o
      }
    });
  }, t[0] = n, t[1] = i) : i = t[1];
  const r = i;
  let s;
  return t[2] !== e || t[3] !== r ? (s = iQ(mLv, {
    agentRepositoryService: e,
    openLinkedAgent: r
  }), t[2] = e, t[3] = r, t[4] = s) : s = t[4], s;
}
function ZAC() {
  const t = ba_(2),
    e = yNs();
  let n;
  return t[0] !== e ? (n = iQ(LOv, {
    hostThemeType: e,
    legacyScrollGutter: !0
  }), t[0] = e, t[1] = n) : n = t[1], n;
}
var Sa_ = L({
    "glass-settings-tab-render.react.js"() {
      "use strict";

      E(), gE(), zOv(), X$(), CL(), Yn(), Dw(), h3v(), wIC(), EIC(), rxC(), mAC(), b3v(), I3v(), $3v(), eNv(), BNv(), _AC(), gLv(), RLv(), iOv(), UOv(), VAC();
    }
  }),
  ka_ = {};
fa(ka_, {
  clearGlassSettingsSearchIndexCache: () => nRC,
  getCustomizeGlassSettingsSearchIndexItems: () => wa_,
  getOrBuildGlassSettingsSearchIndex: () => hRC
});
import { flushSync as JAC } from "./react-runtime/react-dom/esm-index-production.js";
import eRC from "./react-runtime/react-dom/esm-client-production.js";
import { jsx as yFs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function tRC() {
  return Ca_ ??= Promise.resolve().then(() => (Sa_(), _a_)).then(t => t.renderGlassReactSettingsTab), Ca_;
}
function nRC() {
  Tvc = void 0, SFs = void 0, X8i.clear();
}
function iRC(t) {
  let e = yFs(Bgc, {
    value: !0,
    children: t
  });
  const n = YRl(Nw);
  n && (e = yFs(Nm_, {
    value: n,
    children: e
  }));
  const i = YRl(oa);
  return i && (e = yFs(z3s, {
    value: i,
    children: e
  })), e;
}
async function rRC(t, e) {
  const n = e.window.document;
  if (t === "profile" || t === "plan-usage") return VOv(n.createElement("div"), t, e.getTabTitle, oic("glass", t));
  const i = await tRC(),
    r = n.createElement("div");
  r.style.display = "none", n.body.appendChild(r);
  const s = eRC.createRoot(r),
    o = HO(i0);
  try {
    return JAC(() => {
      s.render(yFs($It, {
        services: {
          workspace: e.rootWorkspace,
          workspaceCollectionService: o
        },
        children: iRC(i(t, e.rootWorkspace))
      }));
    }), VOv(r, t, e.getTabTitle, oic("glass", t));
  } finally {
    s.unmount(), r.remove();
  }
}
async function sRC(t, e) {
  let n;
  return kxv(t) ? n = await rRC(t, e) : n = [], dRC(n, oRC(t));
}
function oRC(t) {
  return t === "profile" ? cRC() : t === "appearance" ? lRC() : t === "plan-usage" ? uRC() : t === "models" ? aRC() : [];
}
function aRC() {
  return Rl.localMode ? [C5("models", "Gateway", "Configure the local agent LLM gateway base URL and API key", ["gateway", "local agent", "base url", "api key", "CURSOR_LOCAL_AGENT_BASE_URL", "CURSOR_LOCAL_AGENT_API_KEY"])] : [];
}
function lRC() {
  const e = HO(Pr).checkFeatureGate("glass_custom_theme_support", {
      disableExposureLog: !0
    }),
    n = HO(gre),
    i = n.detectColorScheme,
    r = n.detectHighContrast;
  return [C5("appearance", "Follow System Color Scheme", "Match the active theme to your OS dark/light setting", ["system", "theme", "dark mode", "light mode"], e), C5("appearance", "Theme", e ? "Choose which theme to use" : "Choose between light, dark, or high contrast themes", ["dark mode", "light mode", "high contrast", "system", "color theme", "cursor theme"], !e || !i), C5("appearance", "Light Theme", "Choose the theme used when your system is in light mode", ["theme", "light mode", "system", "color theme", "cursor theme"], e && i), C5("appearance", "Dark Theme", "Choose the theme used when your system is in dark mode", ["theme", "dark mode", "system", "color theme", "cursor theme"], e && i), C5("appearance", "Follow System High Contrast", "Switch to a high contrast theme when your OS is in a high contrast mode", ["high contrast", "contrast", "accessibility", "system", "theme"]), C5("appearance", "High Contrast Light Theme", "Choose the theme used when your system is in light high contrast mode", ["high contrast", "contrast", "accessibility", "light mode", "theme"], e && r), C5("appearance", "High Contrast Dark Theme", "Choose the theme used when your system is in dark high contrast mode", ["high contrast", "contrast", "accessibility", "dark mode", "theme"], e && r), C5("appearance", "Manage Themes", "Create your own themes, tweak the vibe, and import your favorites", ["theme", "custom theme", "import theme"], e), C5("appearance", "Tool Call Density", "Adjust how much detail is shown for tool calls", ["conversation density", "tool calls", "terminal", "shell", "edit file", "compact", "grouped"]), C5("appearance", QKe.label, QKe.description, QKe.searchAliases), C5("appearance", see.label, see.description, see.searchAliases), C5("appearance", oee.label, oee.description, oee.searchAliases)].filter(s => s.include !== !1);
}
function cRC() {
  return [C5("profile", "Email", "Account email shown on the profile page", ["email", "account email"]), C5("profile", "Profile Image", "Upload or remove the profile photo", ["avatar", "photo", "picture", "profile picture"]), C5("profile", "First Name", "Name shown on the public profile page", ["name", "display name"]), C5("profile", "Last Name", "Name shown on the public profile page", ["name", "display name", "surname"]), C5("profile", "Handle", "Claim a handle for your public profile page", ["claim", "claim handle", "username", "profile URL", "public profile"]), C5("profile", "Links", "Social and website links on the public profile page", ["link", "github", "linkedin", "website", "x.com", "twitter"]), C5("profile", "Public Profile", "Make the cursor.com profile page visible to anyone with the link", ["visibility", "private", "public profile"])];
}
function uRC() {
  return [C5("plan-usage", "Personal Usage", "Review personal enterprise usage and spend", ["enterprise", "personal spend", "usage chart", "cumulative spend"]), C5("plan-usage", "Included in", "Review usage included in your current plan", ["included usage", "included in pro", "included in pro+", "included in pro trial", "included in pro+ trial", "included in ultra", "included in team", "included in enterprise"]), C5("plan-usage", "Total", "Review your plan's included usage", ["included usage", "usage total", "plan usage"]), C5("plan-usage", "On-Demand Usage", "Enable usage beyond your plan's included amount", ["on demand", "usage based pricing", "overage"]), C5("plan-usage", "On-Demand", "Review enabled on-demand usage and spending", ["on demand spend", "usage based pricing"]), C5("plan-usage", "On-Demand Spending", "Review whether on-demand spending is enabled", ["on demand disabled", "usage based pricing"]), C5("plan-usage", "Monthly Limit", "Set a fixed amount or make on-demand usage unlimited", ["monthly", "monthly limit", "limit", "spend limit", "spending limit", "hard limit", "on-demand limit"])];
}
function wa_() {
  return y2n.map(t => ({
    fullNodeText: t.label,
    formattedLabel: t.label,
    tab: Ta_[t.tab],
    customizeView: t.view,
    isBeta: !1,
    isTabTitle: !0,
    searchAliases: [...t.keywords]
  }));
}
function C5(t, e, n, i, r = !0) {
  return {
    fullNodeText: e,
    formattedLabel: e,
    tab: t,
    isBeta: !1,
    additionalText: n,
    searchAliases: i === void 0 ? void 0 : [...i],
    include: r
  };
}
function dRC(t, e) {
  if (e.length === 0) return [...t];
  const n = new Set(t.map(i => `${i.tab}:${i.fullNodeText}:${i.isTabTitle ? "tab" : "row"}`));
  return [...t, ...e.filter(i => {
    const r = `${i.tab}:${i.fullNodeText}:${i.isTabTitle ? "tab" : "row"}`;
    return n.has(r) ? !1 : (n.add(r), !0);
  })];
}
async function hRC(t) {
  if (Tvc === t.cacheKey && SFs) return SFs;
  const e = X8i.get(t.cacheKey);
  if (e) return e;
  async function n() {
    await t.gitContextService.waitForGitContextProvider();
    const r = [];
    for (const s of t.visibleTabs) {
      await new Promise(a => {
        t.window.setTimeout(a, Ts_);
      });
      const o = await sRC(s, {
        getTabTitle: t.getTabTitle,
        rootWorkspace: t.rootWorkspace,
        window: t.window
      });
      r.push(...o);
    }
    return r.push(...wa_()), Tvc = t.cacheKey, SFs = r, r;
  }
  const i = n().finally(() => {
    X8i.delete(t.cacheKey);
  });
  return X8i.set(t.cacheKey, i), i;
}
var Ca_,
  Tvc,
  SFs,
  X8i,
  Ta_,
  pRC = L({
    "glass-settings-search-index.react.js"() {
      "use strict";

      E(), ym(), dIC(), d9i(), lic(), oEe(), Vze(), ul(), bs(), zd(), fK(), Es_(), Ugc(), CL(), Yn(), kce(), kEe(), X8i = new Map(), Ta_ = {
        plugins: "plugins",
        mcps: "mcp",
        skills: "rules",
        agents: "rules",
        rules: "rules",
        commands: "rules",
        hooks: "hooks"
      };
    }
  });
import { useCallback as g4n, useEffect as mRC, useMemo as Q8i, useState as fRC, useSyncExternalStore as Ea_ } from "./react-runtime/react/esm-index-production.js";
function Ia_({
  enabled: t,
  onIndexLoadError: e,
  query: n,
  resultLimit: i,
  browseWhenEmpty: r = !1,
  workspace: s
}) {
  const o = ws_(s),
    a = ji(s, Lc),
    l = ji(s, el),
    c = ji(s, ob),
    u = Qe(gre),
    d = _l("glass_custom_theme_support"),
    h = _l(Lgc),
    p = Ea_(g4n(A => {
      const P = u.onDidChangeGlassThemePreference(A);
      return () => P.dispose();
    }, [u]), g4n(() => u.detectColorScheme, [u]), g4n(() => u.detectColorScheme, [u])),
    f = Ea_(g4n(A => {
      const P = u.onDidChangeGlassThemePreference(A);
      return () => P.dispose();
    }, [u]), g4n(() => u.detectHighContrast, [u]), g4n(() => u.detectHighContrast, [u])),
    g = Q8i(() => o.visibleTabs.filter(A => A !== "background-composer"), [o.visibleTabs]),
    _ = o.tabTitle,
    b = Q8i(() => FDw({
      visibleTabs: g,
      getTabTitle: _,
      workspaceCacheSegment: [s.workspaceIdentifier.id, `custom-theme=${d}`, `confetti-cannon=${h}`, `detect-color-scheme=${p}`, `detect-high-contrast=${f}`].join(":")
    }), [h, d, p, f, _, g, s.workspaceIdentifier.id]),
    [y, S] = fRC(null),
    k = Q8i(() => {
      if (y === null || y.workspaceId !== s.workspaceIdentifier.id) return;
      if (y.cacheKey === b) return y.rows;
      const A = new Set(g);
      return y.rows.filter(P => P.customizeView !== void 0 || A.has(P.tab));
    }, [b, y, g, s.workspaceIdentifier.id]);
  mRC(() => {
    if (!t) return;
    let A = !1;
    async function P() {
      try {
        const {
          getOrBuildGlassSettingsSearchIndex: M
        } = await Promise.resolve().then(() => (pRC(), ka_));
        if (A) return;
        const N = await M({
          cacheKey: b,
          visibleTabs: g,
          getTabTitle: _,
          rootWorkspace: s,
          window: Ut,
          gitContextService: c
        });
        A || S(O => O !== null && O.cacheKey === b && O.rows === N ? O : {
          cacheKey: b,
          workspaceId: s.workspaceIdentifier.id,
          rows: N
        });
      } catch (M) {
        A || (a.error("[Glass settings search] Failed to build settings search index", M), l.warn("Could not load Cursor settings search. Try again later."), e());
      }
    }
    return P(), () => {
      A = !0;
    };
  }, [b, t, _, c, a, l, e, g, s]);
  const w = Q8i(() => {
      if (k !== void 0) return nIC(eIC(k, _));
    }, [_, k]),
    T = n.trim(),
    I = Q8i(() => {
      if (w !== void 0) return iIC(w, T, {
        browseWhenEmpty: r,
        limit: i
      });
    }, [r, w, i, T]);
  return {
    loading: t && k === void 0,
    nav: o,
    searchResults: I
  };
}
function xa_({
  result: t,
  onBeforeOpen: e,
  uiOverlayService: n,
  commandBridgeService: i
}) {
  if (t.destination.kind === "customize") {
    e(), i.emit({
      type: "sidebarActionRequested",
      payload: {
        actionId: "marketplace",
        customizeNavigation: {
          view: t.destination.view,
          recordNavigation: !1
        }
      }
    });
    return;
  }
  const r = t.item,
    o = {
      ...(n.settingsOpenData.value ?? {}),
      openTab: r.tab,
      selectedPluginId: void 0,
      scrollToSettingsLabelFullText: r.isTabTitle ? void 0 : r.fullNodeText
    };
  e(), n.setSettingsOpenData(o), i.emit({
    type: "sidebarActionRequested",
    payload: {
      actionId: "settings"
    }
  });
}
var Aa_ = L({
  "use-glass-settings-search.react.js"() {
    "use strict";

    E(), Ns(), oEe(), j1(), fs_(), kEe(), Cu(), xc(), ks_(), pu(), Cs_(), Yn();
  }
});
import { c as gRC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as kFs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Ra_(t) {
  const e = gRC(17),
    {
      onClosePalette: n,
      searchValue: i,
      presentation: r,
      resultLimit: s
    } = t,
    o = r === void 0 ? "standalone" : r,
    {
      workspace: a
    } = ox(),
    l = Qe(Y_),
    c = Qe(ll),
    u = o === "section",
    d = u ? Pa_ : n;
  let h;
  e[0] !== s || e[1] !== a || e[2] !== i || e[3] !== d ? (h = {
    browseWhenEmpty: !0,
    enabled: !0,
    onIndexLoadError: d,
    query: i,
    resultLimit: s,
    workspace: a
  }, e[0] = s, e[1] = a, e[2] = i, e[3] = d, e[4] = h) : h = e[4];
  const p = Ia_(h);
  let f;
  e[5] !== c || e[6] !== n || e[7] !== l ? (f = k => {
    xa_({
      result: k,
      onBeforeOpen: n,
      uiOverlayService: l,
      commandBridgeService: c
    });
  }, e[5] = c, e[6] = n, e[7] = l, e[8] = f) : f = e[8];
  const g = f,
    _ = p.loading,
    b = p.searchResults;
  if (!_ && b && b.length === 0) {
    if (u) return null;
    let k;
    return e[9] === Symbol.for("react.memo_cache_sentinel") ? (k = kFs(Pce, {}), e[9] = k) : k = e[9], k;
  }
  let y;
  e[10] !== g || e[11] !== _ || e[12] !== b ? (y = !_ && b?.map(k => {
    const w = k.item;
    return kFs(Rp.Item, {
      keywords: [...k.keywords],
      leading: kFs($t, {
        name: IOn[w.tab]
      }),
      onSelect: () => g(k),
      value: k.value,
      children: w.formattedLabel
    }, k.itemKey);
  }), e[10] = g, e[11] = _, e[12] = b, e[13] = y) : y = e[13];
  let S;
  return e[14] !== _ || e[15] !== y ? (S = kFs(Rp.Section, {
    heading: "Settings",
    isLoading: _,
    children: y
  }), e[14] = _, e[15] = y, e[16] = S) : S = e[16], S;
}
var Pa_,
  vRC = L({
    "settings-search-view.react.js"() {
      "use strict";

      E(), Rt(), SJt(), Yy(), Aa_(), Yn(), r6(), Dw(), t3e(), Pa_ = () => {};
    }
  });
import { useCallback as wFs } from "./react-runtime/react/esm-index-production.js";
import { jsx as _7e, jsxs as Ma_, Fragment as _RC } from "./react-runtime/react/esm-jsx-runtime-production.js";