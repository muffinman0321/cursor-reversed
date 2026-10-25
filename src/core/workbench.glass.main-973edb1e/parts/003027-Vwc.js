function Vwc(t, e) {
  if (t.startsWith("#")) {
    const n = t.substring(1),
      i = parseInt(n.substring(0, 2), 16),
      r = parseInt(n.substring(2, 4), 16),
      s = parseInt(n.substring(4, 6), 16);
    return [i, r, s];
  }
  if (t.startsWith("rgb")) {
    const n = t.match(/\d+/g);
    if (n && n.length >= 3) return n.slice(0, 3).map(i => parseInt(i, 10));
  }
  if (t.startsWith("var(") && e) {
    const n = t.replace("var(", "").replace(")", ""),
      i = e.getPropertyValue(n).trim();
    if (i) return Vwc(i, e);
  }
  return null;
}
function sZC(t) {
  const e = t[0] / 255,
    n = t[1] / 255,
    i = t[2] / 255,
    r = s => s <= .04045 ? s / 12.92 : Math.pow((s + .055) / 1.055, 2.4);
  return [r(e), r(n), r(i)];
}
function oZC(t) {
  const e = t[0],
    n = t[1],
    i = t[2],
    r = e * .4124564 + n * .3575761 + i * .1804375,
    s = e * .2126729 + n * .7151522 + i * .072175,
    o = e * .0193339 + n * .119192 + i * .9503041;
  return [r, s, o];
}
function aZC(t) {
  let r = t[0] / .95047,
    s = t[1] / 1,
    o = t[2] / 1.08883;
  const a = d => d > .008856 ? Math.pow(d, 1 / 3) : 7.787 * d + 16 / 116;
  r = a(r), s = a(s), o = a(o);
  const l = 116 * s - 16,
    c = 500 * (r - s),
    u = 200 * (s - o);
  return [l, c, u];
}
function gC_(t) {
  const e = sZC(t),
    n = oZC(e);
  return aZC(n);
}
function lZC(t, e) {
  const n = gC_(t),
    i = gC_(e),
    r = 1,
    s = 1.5,
    o = 2,
    a = n[0] - i[0],
    l = n[1] - i[1],
    c = n[2] - i[2],
    u = Math.sqrt(n[1] * n[1] + n[2] * n[2]),
    d = Math.sqrt(i[1] * i[1] + i[2] * i[2]),
    h = u < 15,
    p = d < 15,
    f = h !== p ? 1.5 : 1;
  return Math.sqrt(r * a * a + s * l * l + o * c * c) * f;
}
function cZC(t) {
  const e = as(),
    [n, i] = Yt(!1),
    r = () => {
      e.clipboardService.writeText(t.value), i(!0), setTimeout(() => i(!1), 3e3);
    },
    s = vt(() => ({
      backgroundColor: t.isSelected ? "var(--vscode-list-activeSelectionBackground)" : "transparent",
      color: t.isSelected ? "var(--vscode-list-activeSelectionForeground)" : "inherit"
    }));
  return (() => {
    var o = _C_(),
      a = o.firstChild,
      l = a.nextSibling,
      c = l.firstChild;
    return o.addEventListener("click", r), a.style.setProperty("width", "100px"), a.style.setProperty("height", "20px"), a.style.setProperty("flex-shrink", "0"), a.style.setProperty("margin-right", "10px"), a.style.setProperty("border", "1px solid var(--vscode-editor-foreground)"), l.style.setProperty("overflow", "hidden"), l.style.setProperty("text-overflow", "ellipsis"), je(l, () => t.name, c), je(l, () => t.value, null), je(o, Ie(Bt, {
      get when() {
        return n();
      },
      get children() {
        var u = vC_();
        return u.style.setProperty("margin", "0px 10px"), u.style.setProperty("color", "var(--vscode-input-placeholderForeground)"), u.style.setProperty("text-transform", "uppercase"), u.style.setProperty("font-size", "12px"), u;
      }
    }), null), Wn(u => {
      var d = t.id,
        h = {
          display: "flex",
          "align-items": "center",
          "margin-bottom": "4px",
          cursor: "pointer",
          "white-space": "nowrap",
          overflow: "hidden",
          ...s()
        },
        p = `Click to copy ${t.value}`,
        f = `var(${t.value})`;
      return d !== u.e && So(o, "id", u.e = d), u.t = Ka(o, h, u.t), p !== u.a && So(o, "title", u.a = p), f !== u.o && ((u.o = f) != null ? a.style.setProperty("background-color", f) : a.style.removeProperty("background-color")), u;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0
    }), o;
  })();
}
function uZC() {
  const t = as(),
    e = Hp(),
    [n, i] = Yt(e.get(U9n));
  Zn(e.sub(U9n, () => i(e.get(U9n))));
  const r = z => e.set(U9n, z),
    [s, o] = Yt(e.get(Inn));
  Zn(e.sub(Inn, () => o(e.get(Inn))));
  const a = z => e.set(Inn, z),
    [l, c] = Yt(e.get(Zji));
  Zn(e.sub(Zji, () => c(e.get(Zji))));
  const u = z => e.set(Zji, z),
    [d, h] = Yt(e.get(xnn));
  Zn(e.sub(xnn, () => h(e.get(xnn))));
  const p = z => e.set(xnn, z),
    [f, g] = Yt(e.get(Jji));
  Zn(e.sub(Jji, () => g(e.get(Jji))));
  const _ = z => e.set(Jji, z),
    [b, y] = Yt(e.get(Ann));
  Zn(e.sub(Ann, () => y(e.get(Ann))));
  const S = z => e.set(Ann, z),
    [k, w] = Yt(e.get(Rnn));
  Zn(e.sub(Rnn, () => w(e.get(Rnn))));
  const T = z => e.set(Rnn, z),
    I = vt(q_(n, z => {
      const K = z.toLowerCase();
      return K ? Enn.filter(G => G.name.toLowerCase().includes(K) || G.value.toLowerCase().includes(K)) : [...Enn];
    })),
    A = vt(q_([I, b], ([z, K]) => {
      if (K.length === 0) return z;
      const G = new Map(K.map(Y => [Y.index, Y.distance]));
      return [...z].sort((Y, Q) => {
        const X = Enn.findIndex(re => re.value === Y.value),
          ee = Enn.findIndex(re => re.value === Q.value),
          te = G.get(X) ?? 1 / 0,
          ie = G.get(ee) ?? 1 / 0;
        return te - ie;
      });
    })),
    P = vt(q_([s, A], ([z, K]) => z === null || z >= K.length ? null : K[z].value.replace(/[^a-zA-Z0-9-]/g, "")));
  let M;
  const N = kVe();
  Zn(() => {
    N.dispose();
  });
  const O = z => {
      const K = A(),
        G = s() ?? -1,
        Y = K.length;
      if (z.key === "ArrowDown") z.preventDefault(), a((G + 1) % Y);else if (z.key === "ArrowUp") z.preventDefault(), a((G - 1 + Y) % Y);else if (z.key === "Enter" && (z.preventDefault(), G !== -1 && G < K.length)) {
        const X = K[G].value.replace(/[^a-zA-Z0-9-]/g, ""),
          ee = al().document.getElementById(`color-token-${X}`);
        ee && ee.click();
      }
    },
    U = z => {
      z.key === "Enter" ? (z.preventDefault(), W()) : z.key === "Escape" && (z.preventDefault(), p(!1));
    };
  let j;
  const $ = () => {
      if (!j) return;
      const K = al().getComputedStyle(j),
        G = Enn.map(Y => {
          const Q = Y.value.replace("var(", "").replace(")", ""),
            X = K.getPropertyValue(Q);
          return `${Y.name}: ${Y.value} (${X})`;
        }).join(`
`);
      t.clipboardService.writeText(G), u(!0), setTimeout(() => u(!1), 3e3);
    },
    H = () => {
      const z = !e.get(xnn);
      p(z), z ? _("") : (S([]), T(""));
    },
    W = () => {
      if (!j || !f()) return;
      const z = f(),
        G = al().getComputedStyle(j),
        Y = Vwc(z, G);
      if (!Y) {
        t.notificationService.info("Invalid color format. Try hex (#RRGGBB), rgb(), or rgba().");
        return;
      }
      const Q = [];
      Enn.forEach((X, ee) => {
        const te = X.value.replace("var(", "").replace(")", ""),
          ie = G.getPropertyValue(te),
          re = Vwc(ie, G);
        if (re) {
          const se = lZC(Y, re);
          Q.push({
            index: ee,
            distance: se
          });
        }
      }), Q.sort((X, ee) => X.distance - ee.distance), e.set(wC_, {
        searchColor: z,
        distances: Q
      }), Q.length > 0 ? t.notificationService.info(`Sorted ${Q.length} colors by similarity to ${z}`) : t.notificationService.info("No matching color found.");
    };
  return Ie(gk, {
    title: "Color Tokens",
    style: {
      padding: "10px"
    },
    get children() {
      var z = kC_(),
        K = z.firstChild,
        G = K.firstChild,
        Y = G.nextSibling,
        Q = K.nextSibling,
        X = Q.nextSibling,
        ee = X.firstChild,
        te = j;
      typeof te == "function" ? td(te, z) : j = z, z.style.setProperty("display", "flex"), z.style.setProperty("flex-direction", "column"), z.style.setProperty("gap", "6px"), z.style.setProperty("height", "100%"), z.style.setProperty("overflow", "hidden"), z.style.setProperty("width", "100%"), z.style.setProperty("box-sizing", "border-box"), K.style.setProperty("display", "flex"), K.style.setProperty("gap", "6px"), G.addEventListener("keydown", O), G.addEventListener("input", re => r(re.currentTarget.value)), G.style.setProperty("padding", "5px"), G.style.setProperty("border-radius", "3px"), G.style.setProperty("border", "1px solid var(--vscode-input-border)"), G.style.setProperty("background", "var(--vscode-input-background)"), G.style.setProperty("color", "var(--vscode-input-foreground)"), G.style.setProperty("flex", "1"), je(K, Ie(Bt, {
        get when() {
          return n() !== "" || k() !== "";
        },
        get children() {
          var re = bC_();
          return re.addEventListener("click", () => {
            e.set(CC_);
          }), re.style.setProperty("padding", "5px"), re.style.setProperty("border-radius", "3px"), re.style.setProperty("border", "1px solid var(--vscode-button-border)"), re.style.setProperty("background", "var(--vscode-button-secondaryBackground)"), re.style.setProperty("color", "var(--vscode-button-secondaryForeground)"), re.style.setProperty("cursor", "pointer"), re;
        }
      }), Y), Y.addEventListener("click", H), Y.style.setProperty("padding", "5px"), Y.style.setProperty("border-radius", "3px"), Y.style.setProperty("border", "1px solid var(--vscode-button-border)"), Y.style.setProperty("background", "var(--vscode-button-background)"), Y.style.setProperty("color", "var(--vscode-button-foreground)"), Y.style.setProperty("cursor", "pointer"), je(Y, () => d() ? "Cancel" : "Find Similar Color"), je(z, Ie(Bt, {
        get when() {
          return d();
        },
        get children() {
          var re = yC_(),
            se = re.firstChild,
            oe = se.nextSibling;
          return re.style.setProperty("display", "flex"), re.style.setProperty("gap", "6px"), se.addEventListener("keydown", U), se.addEventListener("input", le => _(le.currentTarget.value)), se.style.setProperty("padding", "5px"), se.style.setProperty("border-radius", "3px"), se.style.setProperty("border", "1px solid var(--vscode-input-border)"), se.style.setProperty("background", "var(--vscode-input-background)"), se.style.setProperty("color", "var(--vscode-input-foreground)"), se.style.setProperty("flex", "1"), oe.addEventListener("click", W), oe.style.setProperty("padding", "5px"), oe.style.setProperty("border-radius", "3px"), oe.style.setProperty("border", "1px solid var(--vscode-button-border)"), oe.style.setProperty("background", "var(--vscode-button-background)"), oe.style.setProperty("color", "var(--vscode-button-foreground)"), oe.style.setProperty("cursor", "pointer"), Wn(() => se.value = f()), re;
        }
      }), Q), je(z, Ie(Bt, {
        get when() {
          return Kr(() => !!k())() && b().length > 0;
        },
        get children() {
          var re = SC_(),
            se = re.firstChild,
            oe = se.nextSibling,
            le = oe.firstChild,
            ce = le.nextSibling,
            ae = ce.nextSibling;
          return re.style.setProperty("display", "flex"), re.style.setProperty("align-items", "center"), re.style.setProperty("gap", "10px"), re.style.setProperty("padding", "5px"), se.style.setProperty("width", "100px"), se.style.setProperty("height", "20px"), se.style.setProperty("flex-shrink", "0"), se.style.setProperty("border", "1px solid var(--vscode-editor-foreground)"), je(oe, k, ce), Wn(de => (de = k()) != null ? se.style.setProperty("background-color", de) : se.style.removeProperty("background-color")), re;
        }
      }), Q);
      var ie = M;
      return typeof ie == "function" ? td(ie, Q) : M = Q, Q.style.setProperty("flex", "1"), Q.style.setProperty("overflow", "hidden"), Q.style.setProperty("padding", "10px"), Q.style.setProperty("border", "1px solid var(--vscode-input-border)"), Q.style.setProperty("border-radius", "3px"), je(Q, Ie(gI, {
        scrollable: N,
        scrollingDirection: "vertical",
        style: {
          height: "100%"
        },
        get children() {
          return Ie(Nu, {
            get each() {
              return A();
            },
            children: re => {
              const se = re.value.replace(/[^a-zA-Z0-9-]/g, ""),
                oe = `color-token-${se}`,
                le = () => P() === se;
              return Ie(cZC, {
                get name() {
                  return re.name;
                },
                get value() {
                  return re.value;
                },
                id: oe,
                get isSelected() {
                  return le();
                }
              });
            }
          });
        }
      })), X.style.setProperty("display", "flex"), X.style.setProperty("gap", "6px"), ee.addEventListener("click", $), ee.style.setProperty("padding", "5px"), ee.style.setProperty("border-radius", "3px"), ee.style.setProperty("border", "1px solid var(--vscode-button-border)"), ee.style.setProperty("background", "var(--vscode-button-background)"), ee.style.setProperty("color", "var(--vscode-button-foreground)"), ee.style.setProperty("cursor", "pointer"), ee.style.setProperty("flex", "1"), je(ee, () => l() ? "Copied!" : "Copy All Tokens"), Wn(() => G.value = n()), z;
    }
  });
}
var vC_,
  _C_,
  bC_,
  yC_,
  SC_,
  kC_,
  U9n,
  Inn,
  Zji,
  xnn,
  Jji,
  Ann,
  Rnn,
  wC_,
  CC_,
  dZC = L({
    "ColorTokensSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), qn(), Vo(), rZC(), XD(), vk(), vC_ = Ct("<span>Copied!"), _C_ = Ct("<div><div></div><span>: "), bC_ = Ct("<button>Clear Search"), yC_ = Ct('<div><input type=text placeholder="Enter color (#RRGGBB, rgb(r,g,b), etc.)"autofocus><button>Find'), SC_ = Ct("<div><div></div><span>Search color: <!> (Showing similar colors below)"), kC_ = Ct('<div><div><input type=text placeholder="Search colors..."><button></button></div><div></div><div><button>'), U9n = ys(""), Inn = ys(null), Zji = ys(!1), xnn = ys(!1), Jji = ys(""), Ann = ys([]), Rnn = ys(""), wC_ = ys(null, (t, e, n) => {
        e(Rnn, n.searchColor), e(Ann, n.distances), n.distances.length > 0 && e(Inn, 0), e(xnn, !1);
      }), CC_ = ys(null, (t, e) => {
        e(U9n, ""), e(Ann, []), e(Rnn, ""), e(Inn, null);
      });
    }
  });
function v7s(t) {
  return new Date(t).toLocaleTimeString(void 0, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !1
  });
}
function Kwc(t, e) {
  if (!e) return "Active";
  const n = e - t;
  if (n < 1e3) return `${n}ms`;
  const i = n / 1e3;
  return i < 60 ? `${i.toFixed(1)}s` : `${(i / 60).toFixed(1)}m`;
}