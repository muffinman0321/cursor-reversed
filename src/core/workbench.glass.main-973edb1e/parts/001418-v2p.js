function v2p({
  teamName: t,
  directoryGroups: e = [],
  organizationGroups: n = [],
  enableAccessGrants: i = !1,
  onCancel: r,
  onSubmit: s
}) {
  const [o, a] = kCn(""),
    [l, c] = kCn(""),
    [u, d] = kCn([]),
    [h, p] = kCn([]),
    [f, g] = kCn(!1),
    [_, b] = kCn(null),
    y = g2p(),
    S = g2p(),
    k = FBS(o),
    w = k.length > 0 && _2p.test(k),
    T = $Na(i, n, u),
    I = jNa(M => {
      d(N => N.includes(M) ? N.filter(O => O !== M) : [...N, M]);
    }, []),
    A = jNa(M => {
      p(N => N.includes(M) ? N.filter(O => O !== M) : [...N, M]);
    }, []),
    P = jNa(async () => {
      if (!(!w || f)) {
        g(!0), b(null);
        try {
          await s({
            scope: "team",
            mode: "manual",
            name: k,
            displayName: o.trim() || void 0,
            description: l.trim() || void 0,
            ...(T ? {
              organizationGroupIds: h
            } : {
              directoryGroupIds: u
            })
          });
        } catch (M) {
          b(M instanceof Error ? M.message : "Failed to create marketplace."), g(!1);
        }
      }
    }, [w, f, s, k, o, l, T, h, u]);
  return KWt(OBS, {
    children: [$_e(xr.Content, {
      children: KWt("div", {
        className: "ui-78zum5 ui-dt5ytf ui-1jlwbde",
        children: [KWt("div", {
          className: "ui-78zum5 ui-dt5ytf ui-pkkfsy",
          children: [$_e("label", {
            htmlFor: y,
            className: "ui-11wthnw ui-1ja60sm ui-19aaqeu",
            children: "Name"
          }), $_e(ww, {
            id: y,
            placeholder: "e.g. My Team Plugins",
            value: o,
            onChange: M => {
              a(M.target.value), b(null);
            },
            onKeyDown: M => {
              M.key === "Enter" && w && !f && P();
            },
            size: "lg",
            disabled: f,
            autoFocus: !0
          }), o.length > 0 ? KWt("p", {
            className: "ui-y5h43f ui-19ji09o ui-19aaqeu ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b",
            children: ["Slug: ", $_e("span", {
              className: "ui-ul7cyv",
              children: k || "\u2014"
            })]
          }) : null]
        }), KWt("div", {
          className: "ui-78zum5 ui-dt5ytf ui-pkkfsy",
          children: [$_e("label", {
            htmlFor: S,
            className: "ui-11wthnw ui-1ja60sm ui-19aaqeu",
            children: "Description"
          }), $_e(Fu.Root, {
            size: "lg",
            layout: "textarea",
            disabled: f,
            children: $_e(Fu.Textarea, {
              id: S,
              placeholder: "What is this marketplace for?",
              minRows: 3,
              value: l,
              onChange: M => c(M.target.value),
              className: "ui-11ooeo3",
              style: {
                className: "ui-11ooeo3"
              }.style
            })
          })]
        }), KWt("div", {
          className: "ui-78zum5 ui-dt5ytf ui-pkkfsy",
          children: [$_e("span", {
            className: "ui-11wthnw ui-1ja60sm ui-19aaqeu",
            children: "Team Access"
          }), $_e("div", {
            className: "ui-78zum5 ui-1cy8zhl",
            children: T ? $_e(VWt, {
              directoryGroups: n.map(M => ({
                id: M.id,
                name: M.name,
                memberCount: M.memberCount ?? 0
              })),
              selectedGroupIds: h,
              onToggleGroupId: A,
              onSelectAll: () => p([]),
              teamName: t,
              disabled: f
            }) : $_e(VWt, {
              directoryGroups: e,
              selectedGroupIds: u,
              onToggleGroupId: I,
              onSelectAll: () => d([]),
              teamName: t,
              disabled: f
            })
          })]
        }), _ !== null ? $_e("p", {
          className: "ui-y5h43f ui-19ji09o ui-1jh5svw ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b",
          children: _
        }) : null]
      })
    }), KWt(xr.Footer, {
      children: [$_e(Fn, {
        variant: "text",
        size: "lg",
        onClick: r,
        disabled: f,
        children: "Cancel"
      }), $_e(Fn, {
        variant: "primary",
        size: "lg",
        onClick: () => void P(),
        disabled: !w || f,
        children: f ? "Creating\u2026" : "Create"
      })]
    })]
  });
}
var _2p,
  HNa = L({
    "CreateTeamMarketplaceForm.js"() {
      "use strict";

      E(), jGr(), HZ(), est(), Uhe(), Sw(), _2p = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/;
    }
  });
import { jsx as BBS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as UBS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function jBS(t) {
  const e = UBS(7),
    {
      scope: n,
      onScopeChange: i,
      disabled: r,
      id: s
    } = t;
  let o;
  e[0] !== i ? (o = l => {
    l !== null && i(l);
  }, e[0] = i, e[1] = o) : o = e[1];
  let a;
  return e[2] !== r || e[3] !== s || e[4] !== n || e[5] !== o ? (a = BBS(F1, {
    id: s,
    value: n,
    onValueChange: o,
    options: b2p,
    variant: "outline",
    size: "lg",
    hug: !0,
    disabled: r,
    "aria-label": "Marketplace scope"
  }), e[2] = r, e[3] = s, e[4] = n, e[5] = o, e[6] = a) : a = e[6], a;
}
var b2p,
  $BS = L({
    "MarketplaceScopeSelect.js"() {
      "use strict";

      E(), xjt(), b2p = [{
        value: "user",
        label: "User"
      }, {
        value: "team",
        label: "Team"
      }];
    }
  });
import { jsxs as lFe, Fragment as y2p, jsx as Qz } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useState as YWt, useId as WNa, useCallback as $Gr } from "./react-runtime/react/esm-index-production.js";
function HBS({
  teamName: t,
  directoryGroups: e = [],
  organizationGroups: n = [],
  enableAccessGrants: i = !1,
  onCancel: r,
  onPickLocalFolder: s,
  onSubmit: o
}) {
  const [a, l] = YWt("user"),
    [c, u] = YWt(""),
    [d, h] = YWt(""),
    [p, f] = YWt([]),
    [g, _] = YWt([]),
    [b, y] = YWt(!1),
    [S, k] = YWt(null),
    w = WNa(),
    T = WNa(),
    I = WNa(),
    A = a === "user",
    P = s !== void 0,
    M = P && d.trim().length > 0,
    N = M || c.trim().length > 0,
    O = $Na(i, n, p),
    U = $Gr(W => {
      f(z => z.includes(W) ? z.filter(K => K !== W) : [...z, W]);
    }, []),
    j = $Gr(W => {
      _(z => z.includes(W) ? z.filter(K => K !== W) : [...z, W]);
    }, []),
    $ = $Gr(() => {
      s !== void 0 && s().then(W => {
        typeof W == "string" && W.length > 0 && (h(W), k(null));
      });
    }, [s]),
    H = $Gr(async () => {
      if (!(!N || b)) {
        y(!0), k(null);
        try {
          M ? await o({
            scope: "user",
            mode: "import",
            localPath: d.trim()
          }) : await o({
            scope: a,
            mode: "import",
            gitUrl: c.trim(),
            ...(a === "team" ? O ? {
              organizationGroupIds: g
            } : {
              directoryGroupIds: p
            } : {})
          });
        } catch (W) {
          k(W instanceof Error ? W.message : "Failed to import marketplace."), y(!1);
        }
      }
    }, [N, b, M, o, a, c, d, O, g, p]);
  return lFe(y2p, {
    children: [Qz(xr.Content, {
      children: lFe("div", {
        className: "ui-78zum5 ui-dt5ytf ui-1jlwbde",
        children: [lFe("div", {
          className: "ui-78zum5 ui-dt5ytf ui-pkkfsy",
          children: [Qz("label", {
            htmlFor: T,
            className: "ui-11wthnw ui-1ja60sm ui-19aaqeu",
            children: "Repository"
          }), Qz(ww, {
            id: T,
            type: "text",
            placeholder: "Marketplace repository URL",
            value: c,
            onChange: W => {
              u(W.target.value), k(null);
            },
            onKeyDown: W => {
              W.key === "Enter" && N && !b && H();
            },
            size: "lg",
            disabled: b,
            autoFocus: !0
          })]
        }), lFe("div", {
          className: "ui-78zum5 ui-1cy8zhl ui-1jlwbde",
          children: [lFe("div", {
            className: "ui-78zum5 ui-dt5ytf ui-pkkfsy ui-98rzlu ui-euugli",
            children: [Qz("label", {
              htmlFor: w,
              className: "ui-11wthnw ui-1ja60sm ui-19aaqeu",
              children: "Scope"
            }), Qz("div", {
              className: "ui-78zum5 ui-1cy8zhl",
              children: Qz(jBS, {
                id: w,
                scope: a,
                onScopeChange: l,
                disabled: b
              })
            })]
          }), A ? null : lFe("div", {
            className: "ui-78zum5 ui-dt5ytf ui-pkkfsy ui-98rzlu ui-euugli",
            children: [Qz("span", {
              className: "ui-11wthnw ui-1ja60sm ui-19aaqeu",
              children: "Team Access"
            }), Qz("div", {
              className: "ui-78zum5 ui-1cy8zhl",
              children: O ? Qz(VWt, {
                directoryGroups: n.map(W => ({
                  id: W.id,
                  name: W.name,
                  memberCount: W.memberCount ?? 0
                })),
                selectedGroupIds: g,
                onToggleGroupId: j,
                onSelectAll: () => _([]),
                teamName: t,
                disabled: b
              }) : Qz(VWt, {
                directoryGroups: e,
                selectedGroupIds: p,
                onToggleGroupId: U,
                onSelectAll: () => f([]),
                teamName: t,
                disabled: b
              })
            })]
          })]
        }), P ? lFe(y2p, {
          children: [lFe("div", {
            className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-1om1abp ui-1qaq26d",
            children: [Qz("span", {
              className: "ui-98rzlu ui-jm9jq1 ui-1m4ooaa"
            }), Qz("span", {
              className: "ui-y5h43f ui-19ji09o ui-4b2ntj ui-tvhhri ui-bac8wx",
              children: "or"
            }), Qz("span", {
              className: "ui-98rzlu ui-jm9jq1 ui-1m4ooaa"
            })]
          }), lFe("div", {
            className: "ui-78zum5 ui-dt5ytf ui-pkkfsy",
            children: [Qz("label", {
              htmlFor: I,
              className: "ui-11wthnw ui-1ja60sm ui-19aaqeu",
              children: "Local folder"
            }), lFe("div", {
              className: "ui-78zum5 ui-6s0dn4 ui-ehausa",
              children: [Qz("span", {
                className: "ui-98rzlu ui-euugli",
                children: Qz(ww, {
                  id: I,
                  type: "text",
                  placeholder: "Path to a local marketplace folder",
                  value: d,
                  onChange: W => {
                    h(W.target.value), k(null);
                  },
                  size: "lg",
                  disabled: b
                })
              }), Qz(Fn, {
                variant: "outline",
                size: "lg",
                onClick: $,
                disabled: b,
                children: "Choose folder\u2026"
              })]
            })]
          })]
        }) : null, S !== null ? Qz("p", {
          className: "ui-y5h43f ui-19ji09o ui-1jh5svw ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b",
          children: S
        }) : null]
      })
    }), lFe(xr.Footer, {
      children: [Qz(Fn, {
        variant: "text",
        size: "lg",
        onClick: r,
        disabled: b,
        children: "Cancel"
      }), Qz(Fn, {
        variant: "primary",
        size: "lg",
        onClick: () => void H(),
        disabled: !N || b,
        children: b ? "Importing\u2026" : "Import"
      })]
    })]
  });
}
var WBS = L({
  "ImportTeamMarketplaceFromRepoForm.js"() {
    "use strict";

    E(), HNa(), jGr(), $BS(), HZ(), est(), Sw();
  }
});
import { jsxs as GBS, Fragment as qBS, jsx as Syi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as zBS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as VBS } from "./react-runtime/react/esm-index-production.js";
function S2p(t) {
  const e = zBS(22),
    {
      open: n,
      onOpenChange: i,
      mode: r,
      teamName: s,
      directoryGroups: o,
      organizationGroups: a,
      enableAccessGrants: l,
      onSubmit: c
    } = t;
  let u;
  e[0] !== o ? (u = o === void 0 ? [] : o, e[0] = o, e[1] = u) : u = e[1];
  const d = u;
  let h;
  e[2] !== a ? (h = a === void 0 ? [] : a, e[2] = a, e[3] = h) : h = e[3];
  const p = h,
    f = l === void 0 ? !1 : l,
    [g, _] = VBS(null),
    b = r === "manual" ? "Add Marketplace" : "Import Marketplace";
  let y;
  e[4] !== d || e[5] !== f || e[6] !== r || e[7] !== i || e[8] !== c || e[9] !== n || e[10] !== p || e[11] !== s || e[12] !== b ? (y = n ? GBS(qBS, {
    children: [Syi(xr.Header, {
      title: b
    }), r === "manual" ? Syi(v2p, {
      teamName: s,
      directoryGroups: d,
      organizationGroups: p,
      enableAccessGrants: f,
      onCancel: () => i(!1),
      onSubmit: c
    }) : Syi(HBS, {
      teamName: s,
      directoryGroups: d,
      organizationGroups: p,
      enableAccessGrants: f,
      onCancel: () => i(!1),
      onSubmit: c
    })]
  }) : null, e[4] = d, e[5] = f, e[6] = r, e[7] = i, e[8] = c, e[9] = n, e[10] = p, e[11] = s, e[12] = b, e[13] = y) : y = e[13];
  let S;
  e[14] !== g || e[15] !== y ? (S = Syi(mF, {
    root: g,
    children: y
  }), e[14] = g, e[15] = y, e[16] = S) : S = e[16];
  let k;
  return e[17] !== i || e[18] !== n || e[19] !== S || e[20] !== b ? (k = Syi(xr, {
    open: n,
    onOpenChange: i,
    "aria-label": b,
    ref: _,
    className: "ui-1xwk8fm",
    children: S
  }), e[17] = i, e[18] = n, e[19] = S, e[20] = b, e[21] = k) : k = e[21], k;
}
var KBS = L({
    "AddTeamMarketplaceModal.js"() {
      "use strict";

      E(), HNa(), WBS(), HZ(), gB();
    }
  }),
  HGr,
  GNa,
  wCn,
  kyi,
  WGr = L({
    "manage-marketplace-modal.stylex.js"() {
      "use strict";

      E(), HGr = {
        list: {
          k7Eaqz: "ui-euugli",
          kVQacm: "ui-b3r6kr",
          kaIpWk: "ui-4pepcl",
          kWkggS: "ui-flfp0o",
          kGVxlE: "ui-cxb6k5",
          $$css: !0
        },
        inlineConfigureError: {
          kGuDYH: "ui-1wm8ruf",
          kMwMTN: "ui-1jh5svw",
          $$css: !0
        },
        saveSpinner: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-17d4w8g",
          $$css: !0
        }
      }, GNa = HGr.list, wCn = HGr.inlineConfigureError, kyi = HGr.saveSpinner;
    }
  });
function OD(t, e, n) {
  function i(a, l) {
    var c;
    Object.defineProperty(a, "_zod", {
      value: a._zod ?? {},
      enumerable: !1
    }), (c = a._zod).traits ?? (c.traits = new Set()), a._zod.traits.add(t), e(a, l);
    for (const u in o.prototype) u in a || Object.defineProperty(a, u, {
      value: o.prototype[u].bind(a)
    });
    a._zod.constr = o, a._zod.def = l;
  }
  const r = n?.Parent ?? Object;
  class s extends r {}
  Object.defineProperty(s, "name", {
    value: t
  });
  function o(a) {
    var l;
    const c = n?.Parent ? new s() : this;
    i(c, a), (l = c._zod).deferred ?? (l.deferred = []);
    for (const u of c._zod.deferred) u();
    return c;
  }
  return Object.defineProperty(o, "init", {
    value: i
  }), Object.defineProperty(o, Symbol.hasInstance, {
    value: a => n?.Parent && a instanceof n.Parent ? !0 : a?._zod?.traits?.has(t)
  }), Object.defineProperty(o, "name", {
    value: t
  }), o;
}
function gwt(t) {
  return t && Object.assign(GGr, t), GGr;
}
var YBS,
  XBS,
  wyi,
  GGr,
  Cyi = L({
    "core.js"() {
      E(), YBS = Object.freeze({
        status: "aborted"
      }), XBS = Symbol("zod_brand"), wyi = class extends Error {
        constructor() {
          super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
        }
      }, GGr = {};
    }
  });
function QBS(t) {
  const e = Object.values(t).filter(i => typeof i == "number");
  return Object.entries(t).filter(([i, r]) => e.indexOf(+i) === -1).map(([i, r]) => r);
}
function ZBS(t, e) {
  return typeof e == "bigint" ? e.toString() : e;
}
function k2p(t) {
  return {
    get value() {
      {
        const n = t();
        return Object.defineProperty(this, "value", {
          value: n
        }), n;
      }
      throw new Error("cached value already set");
    }
  };
}
function w2p(t) {
  return t == null;
}
function C2p(t) {
  const e = t.startsWith("^") ? 1 : 0,
    n = t.endsWith("$") ? t.length - 1 : t.length;
  return t.slice(e, n);
}
function RGe(t, e, n) {
  Object.defineProperty(t, e, {
    get() {
      {
        const r = n();
        return t[e] = r, r;
      }
      throw new Error("cached value already set");
    },
    set(r) {
      Object.defineProperty(t, e, {
        value: r
      });
    },
    configurable: !0
  });
}
function T2p(t, e, n) {
  Object.defineProperty(t, e, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function Tyi(t) {
  return JSON.stringify(t);
}
function qNa(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function JBS(t) {
  if (qNa(t) === !1) return !1;
  const e = t.constructor;
  if (e === void 0) return !0;
  const n = e.prototype;
  return !(qNa(n) === !1 || Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") === !1);
}
function E2p(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function e7S(t, e, n) {
  const i = new t._zod.constr(e ?? t._zod.def);
  return (!e || n?.parent) && (i._zod.parent = t), i;
}
function jwe(t) {
  const e = t;
  if (!e) return {};
  if (typeof e == "string") return {
    error: () => e
  };
  if (e?.message !== void 0) {
    if (e?.error !== void 0) throw new Error("Cannot specify both `message` and `error` params");
    e.error = e.message;
  }
  return delete e.message, typeof e.error == "string" ? {
    ...e,
    error: () => e.error
  } : e;
}
function t7S(t) {
  return Object.keys(t).filter(e => t[e]._zod.optin === "optional" && t[e]._zod.optout === "optional");
}
function zNa(t, e = 0) {
  for (let n = e; n < t.issues.length; n++) if (t.issues[n]?.continue !== !0) return !0;
  return !1;
}
function XWt(t, e) {
  return e.map(n => {
    var i;
    return (i = n).path ?? (i.path = []), n.path.unshift(t), n;
  });
}
function qGr(t) {
  return typeof t == "string" ? t : t?.message;
}
function vwt(t, e, n) {
  const i = {
    ...t,
    path: t.path ?? []
  };
  if (!t.message) {
    const r = qGr(t.inst?._zod.def?.error?.(t)) ?? qGr(e?.error?.(t)) ?? qGr(n.customError?.(t)) ?? qGr(n.localeError?.(t)) ?? "Invalid input";
    i.message = r;
  }
  return delete i.inst, delete i.continue, e?.reportInput || delete i.input, i;
}
function I2p(t) {
  return Array.isArray(t) ? "array" : typeof t == "string" ? "string" : "unknown";
}
var VNa,
  x2p,
  A2p,
  n7S,
  CCn = L({
    "util.js"() {
      E(), VNa = Error.captureStackTrace ? Error.captureStackTrace : (...t) => {}, x2p = k2p(() => {
        if (typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
        try {
          const t = Function;
          return new t(""), !0;
        } catch {
          return !1;
        }
      }), A2p = new Set(["string", "number", "symbol"]), n7S = {
        safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
        int32: [-2147483648, 2147483647],
        uint32: [0, 4294967295],
        float32: [-34028234663852886e22, 34028234663852886e22],
        float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
      };
    }
  }),
  KNa,
  R2p,
  Eyi,
  i7S = L({
    "errors.js"() {
      E(), Cyi(), CCn(), KNa = (t, e) => {
        t.name = "$ZodError", Object.defineProperty(t, "_zod", {
          value: t._zod,
          enumerable: !1
        }), Object.defineProperty(t, "issues", {
          value: e,
          enumerable: !1
        }), Object.defineProperty(t, "message", {
          get() {
            return JSON.stringify(e, ZBS, 2);
          },
          enumerable: !0
        }), Object.defineProperty(t, "toString", {
          value: () => t.message,
          enumerable: !1
        });
      }, R2p = OD("$ZodError", KNa), Eyi = OD("$ZodError", KNa, {
        Parent: Error
      });
    }
  }),
  P2p,
  M2p,
  D2p,
  N2p,
  L2p,
  YNa,
  O2p,
  XNa,
  F2p = L({
    "parse.js"() {
      E(), Cyi(), i7S(), CCn(), P2p = t => (e, n, i, r) => {
        const s = i ? Object.assign(i, {
            async: !1
          }) : {
            async: !1
          },
          o = e._zod.run({
            value: n,
            issues: []
          }, s);
        if (o instanceof Promise) throw new wyi();
        if (o.issues.length) {
          const a = new (r?.Err ?? t)(o.issues.map(l => vwt(l, s, gwt())));
          throw VNa(a, r?.callee), a;
        }
        return o.value;
      }, M2p = P2p(Eyi), D2p = t => async (e, n, i, r) => {
        const s = i ? Object.assign(i, {
          async: !0
        }) : {
          async: !0
        };
        let o = e._zod.run({
          value: n,
          issues: []
        }, s);
        if (o instanceof Promise && (o = await o), o.issues.length) {
          const a = new (r?.Err ?? t)(o.issues.map(l => vwt(l, s, gwt())));
          throw VNa(a, r?.callee), a;
        }
        return o.value;
      }, N2p = D2p(Eyi), L2p = t => (e, n, i) => {
        const r = i ? {
            ...i,
            async: !1
          } : {
            async: !1
          },
          s = e._zod.run({
            value: n,
            issues: []
          }, r);
        if (s instanceof Promise) throw new wyi();
        return s.issues.length ? {
          success: !1,
          error: new (t ?? R2p)(s.issues.map(o => vwt(o, r, gwt())))
        } : {
          success: !0,
          data: s.value
        };
      }, YNa = L2p(Eyi), O2p = t => async (e, n, i) => {
        const r = i ? Object.assign(i, {
          async: !0
        }) : {
          async: !0
        };
        let s = e._zod.run({
          value: n,
          issues: []
        }, r);
        return s instanceof Promise && (s = await s), s.issues.length ? {
          success: !1,
          error: new t(s.issues.map(o => vwt(o, r, gwt())))
        } : {
          success: !0,
          data: s.value
        };
      }, XNa = O2p(Eyi);
    }
  }),
  B2p,
  r7S,
  U2p,
  j2p,
  s7S = L({
    "regexes.js"() {
      E(), B2p = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", r7S = new RegExp(`^${B2p}$`), U2p = t => {
        const e = t ? `[\\s\\S]{${t?.minimum ?? 0},${t?.maximum ?? ""}}` : "[\\s\\S]*";
        return new RegExp(`^${e}$`);
      }, j2p = /^-?\d+(?:\.\d+)?/i;
    }
  }),
  Iyi,
  $2p,
  H2p,
  W2p,
  G2p,
  q2p,
  o7S = L({
    "checks.js"() {
      E(), Cyi(), CCn(), Iyi = OD("$ZodCheck", (t, e) => {
        var n;
        t._zod ?? (t._zod = {}), t._zod.def = e, (n = t._zod).onattach ?? (n.onattach = []);
      }), $2p = {
        number: "number",
        bigint: "bigint",
        object: "date"
      }, H2p = OD("$ZodCheckGreaterThan", (t, e) => {
        Iyi.init(t, e);
        const n = $2p[typeof e.value];
        t._zod.onattach.push(i => {
          const r = i._zod.bag,
            s = (e.inclusive ? r.minimum : r.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
          e.value > s && (e.inclusive ? r.minimum = e.value : r.exclusiveMinimum = e.value);
        }), t._zod.check = i => {
          (e.inclusive ? i.value >= e.value : i.value > e.value) || i.issues.push({
            origin: n,
            code: "too_small",
            minimum: e.value,
            input: i.value,
            inclusive: e.inclusive,
            inst: t,
            continue: !e.abort
          });
        };
      }), W2p = OD("$ZodCheckMaxLength", (t, e) => {
        var n;
        Iyi.init(t, e), (n = t._zod.def).when ?? (n.when = i => {
          const r = i.value;
          return !w2p(r) && r.length !== void 0;
        }), t._zod.onattach.push(i => {
          const r = i._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
          e.maximum < r && (i._zod.bag.maximum = e.maximum);
        }), t._zod.check = i => {
          const r = i.value;
          if (r.length <= e.maximum) return;
          const o = I2p(r);
          i.issues.push({
            origin: o,
            code: "too_big",
            maximum: e.maximum,
            inclusive: !0,
            input: r,
            inst: t,
            continue: !e.abort
          });
        };
      }), G2p = OD("$ZodCheckMinLength", (t, e) => {
        var n;
        Iyi.init(t, e), (n = t._zod.def).when ?? (n.when = i => {
          const r = i.value;
          return !w2p(r) && r.length !== void 0;
        }), t._zod.onattach.push(i => {
          const r = i._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
          e.minimum > r && (i._zod.bag.minimum = e.minimum);
        }), t._zod.check = i => {
          const r = i.value;
          if (r.length >= e.minimum) return;
          const o = I2p(r);
          i.issues.push({
            origin: o,
            code: "too_small",
            minimum: e.minimum,
            inclusive: !0,
            input: r,
            inst: t,
            continue: !e.abort
          });
        };
      }), q2p = OD("$ZodCheckOverwrite", (t, e) => {
        Iyi.init(t, e), t._zod.check = n => {
          n.value = e.tx(n.value);
        };
      });
    }
  }),
  z2p,
  a7S = L({
    "doc.js"() {
      E(), z2p = class {
        constructor(t = []) {
          this.content = [], this.indent = 0, this && (this.args = t);
        }
        indented(t) {
          this.indent += 1, t(this), this.indent -= 1;
        }
        write(t) {
          if (typeof t == "function") {
            t(this, {
              execution: "sync"
            }), t(this, {
              execution: "async"
            });
            return;
          }
          const n = t.split(`
`).filter(s => s),
            i = Math.min(...n.map(s => s.length - s.trimStart().length)),
            r = n.map(s => s.slice(i)).map(s => " ".repeat(this.indent * 2) + s);
          for (const s of r) this.content.push(s);
        }
        compile() {
          const t = Function,
            e = this?.args,
            i = [...(this?.content ?? [""]).map(r => `  ${r}`)];
          return new t(...e, i.join(`
`));
        }
      };
    }
  }),
  V2p,
  l7S = L({
    "versions.js"() {
      E(), V2p = {
        major: 4,
        minor: 0,
        patch: 0
      };
    }
  });
function K2p(t, e, n) {
  t.issues.length && e.issues.push(...XWt(n, t.issues)), e.value[n] = t.value;
}
function zGr(t, e, n) {
  t.issues.length && e.issues.push(...XWt(n, t.issues)), e.value[n] = t.value;
}
function Y2p(t, e, n, i) {
  t.issues.length ? i[n] === void 0 ? n in i ? e.value[n] = void 0 : e.value[n] = t.value : e.issues.push(...XWt(n, t.issues)) : t.value === void 0 ? n in i && (e.value[n] = void 0) : e.value[n] = t.value;
}
function X2p(t, e, n, i) {
  for (const r of t) if (r.issues.length === 0) return e.value = r.value, e;
  return e.issues.push({
    code: "invalid_union",
    input: e.value,
    inst: n,
    errors: t.map(r => r.issues.map(s => vwt(s, i, gwt())))
  }), e;
}