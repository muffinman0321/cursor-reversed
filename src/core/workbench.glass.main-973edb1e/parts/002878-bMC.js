function bMC(t) {
  const e = Fl_(35),
    {
      definition: n,
      errorMessage: i,
      onFieldChange: r
    } = t,
    s = vMC();
  let o;
  e[0] !== n.name || e[1] !== i ? (o = i != null && n.name.trim().length === 0, e[0] = n.name, e[1] = i, e[2] = o) : o = e[2];
  const a = o;
  let l;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    className: "glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-2lwn1j"
  }, e[3] = l) : l = e[3];
  const c = l.className,
    u = a ? s : void 0,
    d = a || void 0;
  let h;
  e[4] !== r ? (h = T => r("name", T.target.value), e[4] = r, e[5] = h) : h = e[5];
  let p;
  e[6] !== n.name || e[7] !== u || e[8] !== d || e[9] !== h ? (p = r3e(Ys.Entry, {
    description: "Name shown in the theme picker",
    label: "Theme Name",
    children: r3e(ww, {
      "aria-describedby": u,
      "aria-invalid": d,
      "aria-label": "Theme Name",
      onChange: h,
      placeholder: "My custom theme",
      size: "md",
      value: n.name
    })
  }), e[6] = n.name, e[7] = u, e[8] = d, e[9] = h, e[10] = p) : p = e[10];
  let f;
  e[11] !== r ? (f = T => {
    T !== null && r("appearance", T);
  }, e[11] = r, e[12] = f) : f = e[12];
  let g;
  e[13] !== n.appearance || e[14] !== f ? (g = r3e(Ys.Entry, {
    description: "Choose whether the theme behaves like a light or dark theme",
    label: "Appearance",
    children: r3e(F1, {
      "aria-label": "Theme Appearance",
      onValueChange: f,
      options: Hl_,
      placement: "bottom-end",
      size: "md",
      value: n.appearance
    })
  }), e[13] = n.appearance, e[14] = f, e[15] = g) : g = e[15];
  let _;
  e[16] !== r ? (_ = T => r("highContrast", T), e[16] = r, e[17] = _) : _ = e[17];
  let b;
  e[18] !== n.highContrast || e[19] !== _ ? (b = r3e(Ys.Entry, {
    description: "Use stronger derived contrast colors",
    label: "High Contrast",
    children: r3e(Tv, {
      "aria-label": "High Contrast",
      checked: n.highContrast,
      onCheckedChange: _
    })
  }), e[18] = n.highContrast, e[19] = _, e[20] = b) : b = e[20];
  let y;
  e[21] !== n || e[22] !== r ? (y = Wl_.map(T => r3e($l_, {
    description: T.description,
    label: T.label,
    onTokenChange: r,
    tokenName: T.tokenName,
    usesHex8ByDefault: T.usesHex8ByDefault,
    value: n[T.tokenName]
  }, T.tokenName)), e[21] = n, e[22] = r, e[23] = y) : y = e[23];
  let S;
  e[24] !== b || e[25] !== y || e[26] !== p || e[27] !== g ? (S = r3e(Uf, {
    className: c,
    "data-component": "theme-builder-scroll",
    maxHeight: "100%",
    children: r3e("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1qqbgdy glass-f6zju3 glass-g31tg3 glass-cnij5n glass-43mhey",
      "data-component": "theme-builder-scroll-content",
      children: Bl_(Ys.Root, {
        accessibleLabel: "Theme",
        children: [p, g, b, y]
      })
    })
  }), e[24] = b, e[25] = y, e[26] = p, e[27] = g, e[28] = S) : S = e[28];
  let k;
  e[29] !== s || e[30] !== i ? (k = i ? r3e("div", {
    className: "glass-1wm8ruf glass-spwq11 glass-14s4slr glass-1wd3ewq",
    id: s,
    role: "alert",
    children: i
  }) : null, e[29] = s, e[30] = i, e[31] = k) : k = e[31];
  let w;
  return e[32] !== S || e[33] !== k ? (w = Bl_("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-1oot3zn glass-2lwn1j glass-kch13f",
    "data-component": "glass-theme-builder-form",
    children: [S, k]
  }), e[32] = S, e[33] = k, e[34] = w) : w = e[34], w;
}
var Ul_,
  jl_,
  $l_,
  Hl_,
  Wl_,
  yMC = L({
    "theme-builder-form.react.js"() {
      "use strict";

      E(), Rt(), Ul_ = {
        sidebar: "Sidebar background and panels",
        chrome: "Title bar and window chrome",
        editor: "Editor background surface",
        base: "Default text and icon color",
        accent: "Accent color for highlights and emphasis",
        accentForegroundBright: "Accent icons",
        onPrimary: "Text and icons on primary fills",
        brand: "Brand accents and highlights",
        focus: "Focus rings and active outlines",
        success: "Success states and confirmations",
        successFill: "Success fill",
        successFillHover: "Success fill hover",
        successFillPressed: "Success fill pressed",
        successFillBright: "Success bright fill and tint base",
        successForeground: "Success text",
        successForegroundHover: "Success text hover",
        successForegroundBright: "Success bright text and icons",
        warn: "Warnings and caution states",
        warnFill: "Warning fill",
        warnFillHover: "Warning fill hover",
        warnFillPressed: "Warning fill pressed",
        warnFillBright: "Warning bright fill and tint base",
        warnForeground: "Warning text",
        warnForegroundHover: "Warning text hover",
        warnForegroundBright: "Warning bright text and icons",
        danger: "Errors and destructive states",
        dangerFill: "Danger fill",
        dangerFillHover: "Danger fill hover",
        dangerFillPressed: "Danger fill pressed",
        dangerFillBright: "Danger bright fill and tint base",
        dangerForeground: "Danger text",
        dangerForegroundHover: "Danger text hover",
        dangerForegroundBright: "Danger bright text and icons",
        added: "Added files and inserted git changes",
        addedForegroundBright: "Added git icons",
        modified: "Modified files and changed git lines",
        modifiedForegroundBright: "Modified git icons",
        removed: "Removed files and deleted git lines",
        removedForegroundBright: "Removed git icons",
        untracked: "Untracked files in the explorer",
        untrackedForegroundBright: "Untracked git icons",
        terminalAnsiBlack: "Default terminal black",
        terminalAnsiRed: "Default terminal red",
        terminalAnsiYellow: "Default terminal yellow",
        terminalAnsiGreen: "Default terminal green",
        terminalAnsiCyan: "Default terminal cyan",
        terminalAnsiBlue: "Default terminal blue",
        terminalAnsiMagenta: "Default terminal magenta",
        terminalAnsiWhite: "Default terminal white",
        terminalAnsiBrightBlack: "Bright terminal black",
        terminalAnsiBrightRed: "Bright terminal red",
        terminalAnsiBrightYellow: "Bright terminal yellow",
        terminalAnsiBrightGreen: "Bright terminal green",
        terminalAnsiBrightCyan: "Bright terminal cyan",
        terminalAnsiBrightBlue: "Bright terminal blue",
        terminalAnsiBrightMagenta: "Bright terminal magenta",
        terminalAnsiBrightWhite: "Bright terminal white",
        red: 'Semantic "red" accents',
        redFill: "Red fill and border",
        redFillHover: "Red fill hover",
        redFillPressed: "Red fill pressed",
        redFillBright: "Red bright fill and tint base",
        redForeground: "Red text",
        redForegroundHover: "Red text hover",
        redForegroundBright: "Red bright text and icons",
        orange: 'Semantic "orange" accents',
        orangeFill: "Orange fill and border",
        orangeFillHover: "Orange fill hover",
        orangeFillPressed: "Orange fill pressed",
        orangeFillBright: "Orange bright fill and tint base",
        orangeForeground: "Orange text",
        orangeForegroundHover: "Orange text hover",
        orangeForegroundBright: "Orange bright text and icons",
        yellow: 'Semantic "yellow" accents',
        yellowFill: "Yellow fill and border",
        yellowFillHover: "Yellow fill hover",
        yellowFillPressed: "Yellow fill pressed",
        yellowFillBright: "Yellow bright fill and tint base",
        yellowForeground: "Yellow text",
        yellowForegroundHover: "Yellow text hover",
        yellowForegroundBright: "Yellow bright text and icons",
        green: 'Semantic "green" accents',
        greenFill: "Green fill and border",
        greenFillHover: "Green fill hover",
        greenFillPressed: "Green fill pressed",
        greenFillBright: "Green bright fill and tint base",
        greenForeground: "Green text",
        greenForegroundHover: "Green text hover",
        greenForegroundBright: "Green bright text and icons",
        cyan: 'Semantic "cyan" accents',
        cyanFill: "Cyan fill and border",
        cyanFillHover: "Cyan fill hover",
        cyanFillPressed: "Cyan fill pressed",
        cyanFillBright: "Cyan bright fill and tint base",
        cyanForeground: "Cyan text",
        cyanForegroundHover: "Cyan text hover",
        cyanForegroundBright: "Cyan bright text and icons",
        blue: 'Semantic "blue" accents',
        blueFill: "Blue fill and border",
        blueFillHover: "Blue fill hover",
        blueFillPressed: "Blue fill pressed",
        blueFillBright: "Blue bright fill and tint base",
        blueForeground: "Blue text",
        blueForegroundHover: "Blue text hover",
        blueForegroundBright: "Blue bright text and icons",
        magenta: 'Semantic "magenta" accents',
        magentaFill: "Magenta fill and border",
        magentaFillHover: "Magenta fill hover",
        magentaFillPressed: "Magenta fill pressed",
        magentaFillBright: "Magenta bright fill and tint base",
        magentaForeground: "Magenta text",
        magentaForegroundHover: "Magenta text hover",
        magentaForegroundBright: "Magenta bright text and icons",
        purple: 'Semantic "purple" accents',
        purpleFill: "Purple fill and border",
        purpleFillHover: "Purple fill hover",
        purpleFillPressed: "Purple fill pressed",
        purpleFillBright: "Purple bright fill and tint base",
        purpleForeground: "Purple text",
        purpleForegroundHover: "Purple text hover",
        purpleForegroundBright: "Purple bright text and icons",
        brown: 'Semantic "brown" accents',
        brownFill: "Brown fill and border",
        brownFillHover: "Brown fill hover",
        brownFillPressed: "Brown fill pressed",
        brownFillBright: "Brown bright fill and tint base",
        brownForeground: "Brown text",
        brownForegroundHover: "Brown text hover",
        brownForegroundBright: "Brown bright text and icons",
        diffAddedLineBackground: "Background for added diff lines",
        diffAddedTextBackground: "Highlight for added diff text",
        diffRemovedLineBackground: "Background for removed diff lines",
        diffRemovedTextBackground: "Highlight for removed diff text"
      }, jl_ = new Set(sJ.filter(t => Object.values(X_e).some(e => q2e(e[t]).length === 9))), $l_ = gMC(function (e) {
        const n = Fl_(12),
          {
            tokenName: i,
            label: r,
            description: s,
            usesHex8ByDefault: o,
            value: a,
            onTokenChange: l
          } = e,
          c = a.length === 9 || o ? "hex8" : "hex6";
        let u;
        n[0] !== l || n[1] !== i ? (u = p => l(i, p), n[0] = l, n[1] = i, n[2] = u) : u = n[2];
        let d;
        n[3] !== r || n[4] !== u || n[5] !== a || n[6] !== c ? (d = r3e(PTn.PadInput, {
          "aria-label": r,
          format: c,
          onChange: u,
          size: "md",
          value: a
        }), n[3] = r, n[4] = u, n[5] = a, n[6] = c, n[7] = d) : d = n[7];
        let h;
        return n[8] !== s || n[9] !== r || n[10] !== d ? (h = r3e(Ys.Entry, {
          align: "top",
          description: s,
          label: r,
          children: d
        }), n[8] = s, n[9] = r, n[10] = d, n[11] = h) : h = n[11], h;
      }), Hl_ = [{
        value: "dark",
        label: "Dark"
      }, {
        value: "light",
        label: "Light"
      }], Wl_ = sJ.map(t => ({
        description: Ul_[t],
        label: _MC(t),
        tokenName: t,
        usesHex8ByDefault: jl_.has(t)
      }));
    }
  });
import { useCallback as LFs, useState as Gl_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as iUi, jsxs as i_c } from "./react-runtime/react/esm-jsx-runtime-production.js";
function SMC({
  workspace: t,
  mode: e = "create",
  themeId: n,
  onOpenChange: i
}) {
  const r = Qe(gre),
    s = ji(t, Lc),
    o = ji(t, el),
    a = LFs(() => {
      const g = r.getThemeDefinition(r.detectColorScheme ? r.bucketThemeSettingsIds[r.colorBucket] : r.preferenceSettingsId) ?? ql_;
      return QFn({
        ...g,
        name: ""
      });
    }, [r]),
    [l, c] = Gl_(() => {
      if (e === "edit" && n) {
        const g = r.getCustomThemeRecord(n);
        if (g) return QFn(g.definition);
      }
      return a();
    }),
    [u, d] = Gl_(null),
    h = LFs((g, _) => {
      c(b => ({
        ...b,
        ...(typeof _ == "string" ? kTC(b, {
          tokenName: g,
          value: _
        }) : {}),
        [g]: _
      })), d(b => b === null ? b : null);
    }, []),
    p = LFs(() => i(!1), [i]),
    f = LFs(() => {
      if (e === "edit" && n === void 0) {
        s.error("[ThemeBuilderDialog] Missing themeId while saving in edit mode"), d("Unable to edit theme.");
        return;
      }
      const g = l.name.trim();
      if (g.length === 0) {
        d("Theme Name is required.");
        return;
      }
      try {
        const _ = {
            ...l,
            name: g
          },
          b = e === "edit" && n ? r.updateCustomTheme(n, _) : r.createCustomTheme(_);
        r.applyThemeBySettingsId(b.settingsId), o.info(e === "edit" ? `Updated theme "${b.name}"` : `Created theme "${b.name}"`), i(!1);
      } catch (_) {
        s.error("[ThemeBuilderDialog] Failed to save theme", _), d("Failed to save theme.");
      }
    }, [l, s, e, o, i, n, r]);
  return i_c(xr, {
    onOpenChange: i,
    open: !0,
    size: "xl",
    children: [iUi(xr.Header, {
      title: e === "edit" ? "Edit Theme" : "New Theme",
      children: iUi(xr.Close, {})
    }), i_c("div", {
      className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-dt5ytf glass-2lwn1j glass-178xt8z glass-13fuv20 glass-1aeic0j",
      "data-component": "theme-builder-dialog",
      children: [iUi(bMC, {
        definition: l,
        errorMessage: u,
        onFieldChange: h
      }), i_c(xr.Footer, {
        className: "glass-2lah0s",
        children: [iUi(Fn, {
          kbs: "Esc",
          onClick: p,
          size: "md",
          variant: "ghost",
          children: "Cancel"
        }), iUi(Fn, {
          onClick: f,
          size: "md",
          variant: "primary",
          children: e === "edit" ? "Save changes" : "Create theme"
        })]
      })]
    })]
  });
}
var ql_,
  kMC = L({
    "theme-builder-dialog.react.js"() {
      "use strict";

      E(), Rt(), Yn(), kEe(), B8i(), Cu(), xc(), yMC(), ql_ = QFn({
        ...X_e.dark,
        name: "",
        appearance: "dark",
        highContrast: !1
      });
    }
  });
import { useCallback as wMC, useEffect as CMC, useRef as TMC } from "./react-runtime/react/esm-index-production.js";
import { jsx as BPt, jsxs as rUi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function EMC({
  open: t,
  workspacePaths: e,
  onResolve: n
}) {
  const i = jo(n),
    r = TMC(!1),
    s = wMC(l => {
      r.current || (r.current = !0, i.current(l));
    }, []);
  CMC(() => () => s("cancel"), [s]);
  const o = e.length > 1,
    a = o ? "Trust this workspace?" : "Trust this folder?";
  return rUi(xr, {
    "aria-label": a,
    onOpenChange: l => {
      l || s("cancel");
    },
    open: t,
    size: "md",
    children: [BPt(xr.Header, {
      title: a,
      children: BPt(xr.Close, {})
    }), BPt(xr.Content, {
      children: rUi("div", {
        className: "glass-78zum5 glass-dt5ytf glass-1oot3zn",
        children: [BPt("div", {
          className: "glass-78zum5 glass-dt5ytf glass-ehausa",
          children: e.map(l => rUi("div", {
            "aria-label": `Folder: ${l}`,
            className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-euugli glass-13ly8rp glass-1jkygx glass-1xlntvz glass-1o7kk3e glass-1043rbw glass-i07v4r",
            children: [BPt($t, {
              "aria-hidden": !0,
              name: "folder",
              size: 16
            }), BPt(Jt, {
              className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli",
              color: "secondary",
              size: "sm",
              truncate: "start",
              weight: "medium",
              children: l
            })]
          }, l))
        }), rUi(Jt, {
          as: "p",
          color: "secondary",
          size: "md",
          children: ["Cursor can run commands and edit files in", " ", o ? "these folders" : "this folder", ". Only continue if you trust", " ", o ? "their" : "its", " contents."]
        })]
      })
    }), rUi(xr.Footer, {
      children: [BPt(Fn, {
        onClick: () => s("cancel"),
        variant: "text",
        children: "Cancel"
      }), BPt(Fn, {
        onClick: () => s("trust"),
        variant: "primary",
        children: "Trust & Continue"
      })]
    })]
  });
}
var IMC = L({
  "glass-workspace-trust-dialog.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as r_c } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as xMC } from "./react-runtime/react/esm-index-production.js";
import { jsx as Zme, jsxs as s_c } from "./react-runtime/react/esm-jsx-runtime-production.js";
function AMC(t, e) {
  return t === void 0 ? "" : KLi({
    nowMs: e,
    startTimeMs: t
  });
}
function RMC(t) {
  const e = r_c(7),
    {
      terminal: n,
      nowMs: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = Zme($t, {
    color: "secondary",
    name: "terminal",
    size: "xs"
  }), e[0] = r) : r = e[0];
  let s;
  e[1] !== i || e[2] !== n.startTimeMs ? (s = AMC(n.startTimeMs, i) || void 0, e[1] = i, e[2] = n.startTimeMs, e[3] = s) : s = e[3];
  let o;
  return e[4] !== s || e[5] !== n.terminalTitle ? (o = Zme(gi.Row, {
    "aria-label": n.terminalTitle,
    label: n.terminalTitle,
    leading: r,
    meta: s
  }), e[4] = s, e[5] = n.terminalTitle, e[6] = o) : o = e[6], o;
}
function PMC(t) {
  const e = r_c(13),
    {
      group: n,
      nowMs: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = Zme($t, {
    color: "secondary",
    name: "chat-bubble",
    size: "xs"
  }), e[0] = r) : r = e[0];
  let s;
  e[1] !== n.chatTitle ? (s = Zme(gi.Row, {
    "aria-label": n.chatTitle,
    label: n.chatTitle,
    leading: r
  }), e[1] = n.chatTitle, e[2] = s) : s = e[2];
  let o;
  if (e[3] !== n.terminals || e[4] !== i) {
    let c;
    e[6] !== i ? (c = u => Zme("div", {
      "data-state": "working",
      className: "glass-9f619 glass-h8yej3 glass-euugli",
      children: Zme(RMC, {
        nowMs: i,
        terminal: u
      })
    }, u.id), e[6] = i, e[7] = c) : c = e[7], o = n.terminals.map(c), e[3] = n.terminals, e[4] = i, e[5] = o;
  } else o = e[5];
  let a;
  e[8] !== o ? (a = Zme("div", {
    className: "glass-78zum5 glass-dt5ytf glass-5cdhqx glass-193t4r6",
    children: o
  }), e[8] = o, e[9] = a) : a = e[9];
  let l;
  return e[10] !== s || e[11] !== a ? (l = s_c("div", {
    className: "glass-gysv4p glass-81tj9u glass-wmcnuq glass-78zum5 glass-dt5ytf glass-137clkk glass-h8yej3 glass-euugli",
    children: [s, a]
  }), e[10] = s, e[11] = a, e[12] = l) : l = e[12], l;
}
function MMC(t) {
  const e = r_c(26),
    {
      open: n,
      primaryLabel: i,
      onResolve: r
    } = t,
    s = Qe(WD),
    o = Qe(no),
    a = t5v(s, o),
    l = bHw(a),
    {
      title: c,
      detail: u
    } = e5v(a.length),
    d = cN(),
    h = xMC(null);
  let p;
  e[0] !== r ? (p = $ => {
    $ || r(!1);
  }, e[0] = r, e[1] = p) : p = e[1];
  const f = xr,
    g = Uf,
    _ = "vertical",
    b = 280,
    y = "glass-17v7654 glass-1lfpczk",
    S = gi;
  let k;
  e[2] !== d ? (k = $ => Zme(PMC, {
    group: $,
    nowMs: d
  }, $.composerId), e[2] = d, e[3] = k) : k = e[3];
  const w = l.map(k);
  let T;
  e[4] !== S.Rows || e[5] !== w ? (T = Zme("div", {
    className: y,
    children: Zme(S.Rows, {
      children: w
    })
  }), e[4] = S.Rows, e[5] = w, e[6] = T) : T = e[6];
  let I;
  e[7] !== g || e[8] !== T ? (I = Zme(g, {
    direction: _,
    maxHeight: b,
    children: T
  }), e[7] = g, e[8] = T, e[9] = I) : I = e[9];
  let A;
  e[10] !== I || e[11] !== f.Content ? (A = Zme(f.Content, {
    children: I
  }), e[10] = I, e[11] = f.Content, e[12] = A) : A = e[12];
  let P;
  e[13] !== r ? (P = () => r(!1), e[13] = r, e[14] = P) : P = e[14];
  let M;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (M = D("shutdownBackgroundTerminalCancel", "Cancel"), e[15] = M) : M = e[15];
  let N;
  e[16] !== P ? (N = Zme(Fn, {
    kbs: "Esc",
    onClick: P,
    variant: "text",
    children: M
  }), e[16] = P, e[17] = N) : N = e[17];
  let O;
  e[18] !== r ? (O = () => r(!0), e[18] = r, e[19] = O) : O = e[19];
  let U;
  e[20] !== i || e[21] !== O ? (U = Zme(Fn, {
    tone: "danger",
    kbs: "\u23CE",
    onClick: O,
    ref: h,
    variant: "primary",
    children: i
  }), e[20] = i, e[21] = O, e[22] = U) : U = e[22];
  let j;
  return e[23] !== N || e[24] !== U ? (j = s_c(xr.Footer, {
    children: [N, U]
  }), e[23] = N, e[24] = U, e[25] = j) : j = e[25], s_c(xr, {
    "aria-label": c,
    initialFocus: h,
    onOpenChange: p,
    open: n,
    size: "xxl",
    children: [Zme(xr.Header, {
      description: u,
      title: c
    }), A, j]
  });
}
var DMC = L({
    "quit-background-terminals-dialog.react.js"() {
      "use strict";

      E(), Rt(), Lt(), fdt(), Hl(), XQt(), MP(), MO(), Yn();
    }
  }),
  NMC = L({
    "SubagentStatusIndicator.css"() {}
  });
import { jsx as EEe } from "./react-runtime/react/esm-jsx-runtime-production.js";
function o_c({
  variant: t
}) {
  return EEe("span", {
    "aria-hidden": !0,
    className: `composer-subagent-status-indicator__dot composer-subagent-status-indicator__dot--${t}`
  });
}
function OFs({
  mode: t,
  hasUnread: e = !1,
  syncAnimationInstanceKey: n
}) {
  const i = t === "running" ? "composer-subagent-status-indicator composer-subagent-status-indicator--running" : "composer-subagent-status-indicator";
  switch (t) {
    case "running":
      return EEe("span", {
        className: i,
        children: EEe(swe, {
          shape: "sine_3x3",
          size: "xs",
          syncAnimationInstanceKey: n,
          variant: "default"
        })
      });
    case "needs-attention":
      return EEe("span", {
        className: i,
        children: EEe(o_c, {
          variant: "needs-attention"
        })
      });
    case "error":
      return EEe("span", {
        className: i,
        children: EEe(o_c, {
          variant: "error"
        })
      });
    case "finished":
      return EEe("span", {
        className: i,
        children: EEe(o_c, {
          variant: e ? "done-unread" : "done"
        })
      });
    default:
      return t;
  }
}
function a_c({
  activityState: t,
  hasUnreadMessages: e,
  syncAnimationInstanceKey: n
}) {
  switch (t) {
    case "working":
    case "starting":
      return EEe(OFs, {
        mode: "running",
        syncAnimationInstanceKey: n
      });
    case "needs-attention":
      return EEe(OFs, {
        mode: "needs-attention"
      });
    case "error":
      return EEe(OFs, {
        mode: "error"
      });
    case "completed":
      return EEe(OFs, {
        hasUnread: !!e,
        mode: "finished"
      });
    default:
      return t;
  }
}
var l_c = L({
  "SubagentStatusIndicator.react.js"() {
    "use strict";

    E(), Rt(), NMC();
  }
});
import { c as FFs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as LMC, useRef as OMC } from "./react-runtime/react/esm-index-production.js";
import { jsx as Dce, jsxs as BFs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function FMC(t) {
  const e = FFs(9),
    {
      agentId: n,
      onOpenAgent: i,
      title: r
    } = t;
  let s;
  e[0] !== n ? (s = Dce(a_c, {
    activityState: "working",
    syncAnimationInstanceKey: n
  }), e[0] = n, e[1] = s) : s = e[1];
  let o;
  e[2] !== n || e[3] !== i ? (o = () => i(n), e[2] = n, e[3] = i, e[4] = o) : o = e[4];
  let a;
  return e[5] !== s || e[6] !== o || e[7] !== r ? (a = Dce(gi.Row, {
    "aria-label": r,
    label: r,
    leading: s,
    onClick: o
  }), e[5] = s, e[6] = o, e[7] = r, e[8] = a) : a = e[8], a;
}
function zl_(t) {
  const e = FFs(14),
    {
      agent: n,
      onOpenAgent: i
    } = t;
  let r;
  e[0] !== n.id || e[1] !== n.title || e[2] !== i ? (r = Dce(FMC, {
    agentId: n.id,
    onOpenAgent: i,
    title: n.title
  }), e[0] = n.id, e[1] = n.title, e[2] = i, e[3] = r) : r = e[3];
  const s = r;
  if (n.children.length === 0) return s;
  let o;
  if (e[4] !== n.children || e[5] !== i) {
    let c;
    e[7] !== i ? (c = u => Dce("div", {
      "data-state": "working",
      className: "glass-9f619 glass-h8yej3 glass-euugli",
      children: Dce(zl_, {
        agent: u,
        onOpenAgent: i
      })
    }, u.id), e[7] = i, e[8] = c) : c = e[8], o = n.children.map(c), e[4] = n.children, e[5] = i, e[6] = o;
  } else o = e[6];
  let a;
  e[9] !== o ? (a = Dce("div", {
    className: "glass-78zum5 glass-dt5ytf glass-5cdhqx glass-193t4r6",
    children: o
  }), e[9] = o, e[10] = a) : a = e[10];
  let l;
  return e[11] !== s || e[12] !== a ? (l = BFs("div", {
    className: "glass-gysv4p glass-81tj9u glass-wmcnuq glass-78zum5 glass-dt5ytf glass-137clkk glass-h8yej3 glass-euugli",
    children: [s, a]
  }), e[11] = s, e[12] = a, e[13] = l) : l = e[13], l;
}
function BMC(t) {
  const e = [];
  for (const n of t.getLoadedComposers()) {
    const i = t.getHandleIfLoaded(n);
    i !== void 0 && t.getComposerData(i)?.status === "generating" && e.push(n);
  }
  return e;
}
function UMC(t, e, n) {
  const i = FFs(8),
    r = zl(t, BMC);
  let s;
  i[0] !== n.agents || i[1] !== e.backgroundWorkItems ? (s = c => {
    const u = new Pt(),
      d = u.add(new Pt()),
      h = () => {
        d.clear();
        for (const p of n.agents.value) d.add(p.status.onChange(c)), d.add(p.isArchived.onChange(c));
      };
    return h(), u.add(n.agents.onChange(() => {
      h(), c();
    })), u.add(e.backgroundWorkItems.event(c)), () => u.dispose();
  }, i[0] = n.agents, i[1] = e.backgroundWorkItems, i[2] = s) : s = i[2];
  const o = s;
  let a;
  return i[3] !== n || i[4] !== e || i[5] !== t || i[6] !== r ? (a = () => RCs(Asc(t, e, n), r), i[3] = n, i[4] = e, i[5] = t, i[6] = r, i[7] = a) : a = i[7], VO(o, a);
}
function jMC(t) {
  const e = FFs(71),
    {
      open: n,
      shutdownKind: i,
      onResolve: r
    } = t,
    s = Qe(WD),
    o = Qe(no),
    a = Qe(oa),
    l = Qe(iu),
    c = Qe(Vu),
    u = _7("glassAutoContinueInterruptedAgents") ?? !0,
    d = UMC(o, s, a),
    h = Q6v(d);
  let p;
  e[0] !== d.length ? (p = xsc(d.length), e[0] = d.length, e[1] = p) : p = e[1];
  const {
    title: f
  } = p;
  let g;
  e[2] !== d.length || e[3] !== u ? (g = SHw(d.length, u), e[2] = d.length, e[3] = u, e[4] = g) : g = e[4];
  const _ = g;
  let b;
  e[5] !== u || e[6] !== i ? (b = Z6v(i, {
    autoContinueEnabled: u
  }), e[5] = u, e[6] = i, e[7] = b) : b = e[7];
  const y = b,
    S = OMC(null);
  let k, w;
  e[8] !== d.length || e[9] !== r || e[10] !== n ? (k = () => {
    n && d.length === 0 && r(!0);
  }, w = [n, d.length, r], e[8] = d.length, e[9] = r, e[10] = n, e[11] = k, e[12] = w) : (k = e[11], w = e[12]), LMC(k, w);
  let T;
  e[13] !== a || e[14] !== d || e[15] !== l || e[16] !== r ? (T = fe => {
    r(!1);
    const be = yHw(fe, d, ge => a.getAgentHeader(ge) !== void 0);
    be !== void 0 && l.executeCommand("glass.openAgentById", be);
  }, e[13] = a, e[14] = d, e[15] = l, e[16] = r, e[17] = T) : T = e[17];
  const I = T;
  let A;
  e[18] !== c ? (A = fe => {
    gg(c, "glassAutoContinueInterruptedAgents", fe);
  }, e[18] = c, e[19] = A) : A = e[19];
  const P = A,
    M = xr;
  let N;
  e[20] !== r ? (N = fe => {
    fe || r(!1);
  }, e[20] = r, e[21] = N) : N = e[21];
  const O = "lg";
  let U;
  e[22] !== _ || e[23] !== f ? (U = Dce(xr.Header, {
    description: _,
    title: f
  }), e[22] = _, e[23] = f, e[24] = U) : U = e[24];
  const j = xr,
    $ = Uf,
    H = "vertical",
    W = 280,
    z = "glass-17v7654 glass-1lfpczk",
    K = gi;
  let G;
  e[25] !== I ? (G = fe => Dce(zl_, {
    agent: fe,
    onOpenAgent: I
  }, fe.id), e[25] = I, e[26] = G) : G = e[26];
  const Y = h.map(G);
  let Q;
  e[27] !== K.Rows || e[28] !== Y ? (Q = Dce("div", {
    className: z,
    children: Dce(K.Rows, {
      children: Y
    })
  }), e[27] = K.Rows, e[28] = Y, e[29] = Q) : Q = e[29];
  let X;
  e[30] !== $ || e[31] !== Q ? (X = Dce($, {
    direction: H,
    maxHeight: W,
    children: Q
  }), e[30] = $, e[31] = Q, e[32] = X) : X = e[32];
  let ee;
  e[33] !== j.Content || e[34] !== X ? (ee = Dce(j.Content, {
    children: X
  }), e[33] = j.Content, e[34] = X, e[35] = ee) : ee = e[35];
  let te;
  e[36] !== u || e[37] !== P ? (te = Dce(X3, {
    checked: u,
    onCheckedChange: P,
    size: "sm"
  }), e[36] = u, e[37] = P, e[38] = te) : te = e[38];
  let ie;
  e[39] !== d.length ? (ie = kHw(d.length), e[39] = d.length, e[40] = ie) : ie = e[40];
  let re;
  e[41] !== ie ? (re = Dce(Jt, {
    color: "secondary",
    size: "xs",
    children: ie
  }), e[41] = ie, e[42] = re) : re = e[42];
  let se;
  e[43] !== te || e[44] !== re ? (se = BFs("label", {
    className: "glass-6s0dn4 glass-1ypdohk glass-78zum5 glass-pkkfsy glass-ack27t glass-87ps6o",
    children: [te, re]
  }), e[43] = te, e[44] = re, e[45] = se) : se = e[45];
  let oe;
  e[46] !== r ? (oe = () => r(!1), e[46] = r, e[47] = oe) : oe = e[47];
  let le;
  e[48] === Symbol.for("react.memo_cache_sentinel") ? (le = D("shutdownChatStreamingCancel", "Cancel"), e[48] = le) : le = e[48];
  let ce;
  e[49] !== oe ? (ce = Dce(Fn, {
    kbs: "Esc",
    onClick: oe,
    variant: "text",
    children: le
  }), e[49] = oe, e[50] = ce) : ce = e[50];
  let ae;
  e[51] !== y.destructive ? (ae = y.destructive ? {
    tone: "danger"
  } : {}, e[51] = y.destructive, e[52] = ae) : ae = e[52];
  let de;
  e[53] !== r ? (de = () => r(!0), e[53] = r, e[54] = de) : de = e[54];
  let ue;
  e[55] !== y.label || e[56] !== ae || e[57] !== de ? (ue = Dce(Fn, {
    ...ae,
    kbs: "\u23CE",
    onClick: de,
    ref: S,
    variant: "primary",
    children: y.label
  }), e[55] = y.label, e[56] = ae, e[57] = de, e[58] = ue) : ue = e[58];
  let pe;
  e[59] !== se || e[60] !== ce || e[61] !== ue ? (pe = BFs(xr.Footer, {
    children: [se, ce, ue]
  }), e[59] = se, e[60] = ce, e[61] = ue, e[62] = pe) : pe = e[62];
  let me;
  return e[63] !== M || e[64] !== n || e[65] !== U || e[66] !== ee || e[67] !== pe || e[68] !== N || e[69] !== f ? (me = BFs(M, {
    "aria-label": f,
    initialFocus: S,
    onOpenChange: N,
    open: n,
    size: O,
    children: [U, ee, pe]
  }), e[63] = M, e[64] = n, e[65] = U, e[66] = ee, e[67] = pe, e[68] = N, e[69] = f, e[70] = me) : me = e[70], me;
}
var $MC = L({
  "quit-streaming-agents-dialog.react.js"() {
    "use strict";

    E(), Rt(), Ve(), Lt(), wu(), fdt(), l_c(), Hl(), MO(), ul(), uee(), Yn(), zf(), YG(), PCs(), Dp(), fu();
  }
});
function c_c(t) {
  const e = t;
  return typeof e.getRetentionDiagnostics == "function" ? e.getRetentionDiagnostics() : void 0;
}
var Vl_ = L({
  "workspace-retention-diagnostics.js"() {
    "use strict";

    E();
  }
});
import { c as sUi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Kl_, useRef as Yl_, useState as u_c } from "./react-runtime/react/esm-index-production.js";
import { jsx as c0, jsxs as bee } from "./react-runtime/react/esm-jsx-runtime-production.js";
function HMC(t) {
  return t ? t.didShutdown ? {
    label: "Shut down",
    pillColor: "red"
  } : t.isStopping ? {
    label: "Stopping processes...",
    pillColor: "yellow"
  } : t.processesStopped ? {
    label: "Processes stopped",
    pillColor: "red"
  } : t.isStarting ? {
    label: "Starting processes...",
    pillColor: "yellow"
  } : t.processesStarted ? {
    label: "Running",
    pillColor: "green"
  } : {
    label: "Idle (not started)",
    pillColor: "secondary"
  } : {
    label: "No lifecycle service",
    pillColor: "secondary"
  };
}
function WMC(t) {
  switch (t) {
    case "not-remote":
      return {
        label: "No remote",
        pillColor: "secondary"
      };
    case "connected":
      return {
        label: "Connected",
        pillColor: "green"
      };
    case "reconnecting":
      return {
        label: "Reconnecting",
        pillColor: "yellow"
      };
    case "repairing":
      return {
        label: "Repairing",
        pillColor: "yellow"
      };
    case "preparing":
      return {
        label: "Preparing",
        pillColor: "yellow"
      };
    case "disconnected":
      return {
        label: "Disconnected",
        pillColor: "red"
      };
    case void 0:
      return {
        label: "No connection service",
        pillColor: "secondary"
      };
  }
}
function d_c(t) {
  const e = Math.max(0, Math.round(t / 1e3)),
    n = Math.floor(e / 60);
  if (n === 0) return `${e}s`;
  const i = Math.floor(n / 60);
  return i === 0 ? `${n}m ${e % 60}s` : `${i}h ${n % 60}m`;
}
function UPt(t) {
  const e = sUi(7),
    {
      label: n,
      children: i
    } = t;
  let r;
  e[0] !== n ? (r = c0(Jt, {
    className: "glass-1c4vz4f glass-2lah0s glass-xhrhvi",
    color: "tertiary",
    size: "xs",
    children: n
  }), e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = c0("div", {
    className: "glass-78zum5 glass-1t1x2f9 glass-1iyjqo2 glass-s83m0k glass-euugli",
    children: i
  }), e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = bee("div", {
    className: "glass-1pha0wt glass-78zum5 glass-1oot3zn glass-euugli",
    children: [r, s]
  }), e[4] = r, e[5] = s, e[6] = o) : o = e[6], o;
}
function GMC(t) {
  const e = sUi(26),
    {
      generation: n,
      nowMs: i
    } = t;
  let r;
  e[0] !== n.closedAt || e[1] !== i ? (r = n.closedAt !== void 0 ? d_c(i - n.closedAt) : void 0, e[0] = n.closedAt, e[1] = i, e[2] = r) : r = e[2];
  const s = r;
  let o;
  e[3] !== n.closedAt || e[4] !== n.createdAt || e[5] !== i ? (o = n.closedAt !== void 0 ? d_c(n.closedAt - n.createdAt) : d_c(i - n.createdAt), e[3] = n.closedAt, e[4] = n.createdAt, e[5] = i, e[6] = o) : o = e[6];
  const a = o;
  let l;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (l = c0(DD, {
    color: "red",
    size: "sm",
    variant: "filled",
    children: "RETAINED"
  }), e[7] = l) : l = e[7];
  let c;
  e[8] !== n.label ? (c = c0(QW.Header, {
    trailing: l,
    children: c0("div", {
      className: "glass-6s0dn4 glass-78zum5 glass-ehausa glass-euugli",
      children: c0(Jt, {
        as: "span",
        size: "sm",
        truncate: !0,
        weight: "medium",
        children: n.label
      })
    })
  }), e[8] = n.label, e[9] = c) : c = e[9];
  let u;
  e[10] !== n.workspaceId ? (u = c0(UPt, {
    label: "Workspace",
    children: c0(Jt, {
      as: "span",
      color: "primary",
      size: "xs",
      title: n.workspaceId,
      truncate: !0,
      variant: "code",
      children: n.workspaceId
    })
  }), e[10] = n.workspaceId, e[11] = u) : u = e[11];
  let d;
  e[12] !== n.generationId ? (d = c0(UPt, {
    label: "Generation",
    children: bee(Jt, {
      as: "span",
      color: "primary",
      size: "xs",
      variant: "code",
      children: ["#", n.generationId]
    })
  }), e[12] = n.generationId, e[13] = d) : d = e[13];
  const h = s ? `${s} ago` : "never marked closed";
  let p;
  e[14] !== h ? (p = c0(UPt, {
    label: "Closed",
    children: c0(Jt, {
      as: "span",
      color: "red",
      size: "xs",
      children: h
    })
  }), e[14] = h, e[15] = p) : p = e[15];
  let f;
  e[16] !== a ? (f = c0(UPt, {
    label: "Was open for",
    children: c0(Jt, {
      as: "span",
      color: "primary",
      size: "xs",
      children: a
    })
  }), e[16] = a, e[17] = f) : f = e[17];
  let g;
  e[18] !== u || e[19] !== d || e[20] !== p || e[21] !== f ? (g = c0(QW.Content, {
    children: bee("div", {
      className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-uve7l6 glass-1yxiud8 glass-1xlntvz glass-yab65l",
      children: [u, d, p, f]
    })
  }), e[18] = u, e[19] = d, e[20] = p, e[21] = f, e[22] = g) : g = e[22];
  let _;
  return e[23] !== g || e[24] !== c ? (_ = bee(QW.Root, {
    open: "always",
    size: "base",
    variant: "default",
    children: [c, g]
  }), e[23] = g, e[24] = c, e[25] = _) : _ = e[25], _;
}