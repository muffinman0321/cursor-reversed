import { c as Opb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as Fpb } from "./workbench.anysphere-ui-automations.js";
function Omr(e, t) {
  const n = Opb(15),
    i = qi(Xs),
    s = Fpb().user.authId;
  let o;
  n[0] !== s || n[1] !== e ? (o = tu.teamMembers(s, e), n[0] = s, n[1] = e, n[2] = o) : o = n[2];
  let a;
  n[3] !== i || n[4] !== e ? (a = async u => {
    const {
      signal: h
    } = u;
    return e === void 0 ? [] : (await (await i.dashboardClient()).getTeamMembers(new rco({
      teamId: e
    }), {
      signal: h
    })).teamMembers;
  }, n[3] = i, n[4] = e, n[5] = a) : a = n[5];
  let c;
  n[6] !== i || n[7] !== s || n[8] !== t.enabled || n[9] !== e ? (c = t.enabled && e !== void 0 && i.isAuthenticated() && s !== "", n[6] = i, n[7] = s, n[8] = t.enabled, n[9] = e, n[10] = c) : c = n[10];
  let l;
  return n[11] !== o || n[12] !== a || n[13] !== c ? (l = {
    queryKey: o,
    queryFn: a,
    enabled: c,
    staleTime: 3e5
  }, n[11] = o, n[12] = a, n[13] = c, n[14] = l) : l = n[14], yb(l);
}
var Fmr = W({
  "use-team-members-query.react.js"() {
    "use strict";

    I(), mg(), $u(), wo(), Ec(), my();
  }
});
import { c as Bpb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { ChangeOwnerModal as Upb } from "./workbench.anysphere-ui-automations.js";
import { jsx as $pb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Hpb(e) {
  const t = e.name?.trim();
  if (t !== void 0 && t !== "" && !t.includes("@")) return t;
  const n = e.email?.trim(),
    r = (n !== void 0 && n !== "" ? n : t?.includes("@") === !0 ? t : void 0)?.split("@")[0]?.trim();
  return r !== void 0 && r !== "" ? r : "Unnamed";
}
function Wpb(e) {
  const t = Bpb(17),
    {
      isOpen: n,
      automationId: i,
      teamId: r,
      currentOwnerUserId: s,
      onClose: o,
      workspace: a
    } = e;
  let c;
  t[0] !== n ? (c = {
    enabled: n
  }, t[0] = n, t[1] = c) : c = t[1];
  const l = Omr(r, c),
    u = Lpb(a);
  let h;
  t[2] !== l.data ? (h = (l.data ?? []).filter(jpb).map(Gpb), t[2] = l.data, t[3] = h) : h = t[3];
  const p = h;
  let g;
  t[4] !== u ? (g = async b => {
    const {
      automationId: y,
      newOwnerUserId: w
    } = b;
    await u.mutateAsync({
      automationId: y,
      newOwnerUserId: w
    });
  }, t[4] = u, t[5] = g) : g = t[5];
  const f = g;
  let v;
  return t[6] !== i || t[7] !== s || t[8] !== f || t[9] !== n || t[10] !== p || t[11] !== l.error || t[12] !== l.isLoading || t[13] !== o || t[14] !== u.isPending || t[15] !== r ? (v = $pb(Upb, {
    isOpen: n,
    automationId: i,
    teamId: r,
    currentOwnerUserId: s,
    members: p,
    isLoadingMembers: l.isLoading,
    membersError: l.error,
    isSubmitting: u.isPending,
    onClose: o,
    onReassignOwner: f
  }), t[6] = i, t[7] = s, t[8] = f, t[9] = n, t[10] = p, t[11] = l.error, t[12] = l.isLoading, t[13] = o, t[14] = u.isPending, t[15] = r, t[16] = v) : v = t[16], v;
}
function Gpb(e) {
  return {
    userId: e.id,
    displayName: Hpb(e),
    email: e.email.trim() !== "" ? e.email : void 0
  };
}
function jpb(e) {
  return !e.isRemoved;
}
var Vpb = W({
  "glass-change-owner-modal.react.js"() {
    "use strict";

    I(), Npb(), Fmr();
  }
});
import { useMemo as qpb, useState as Bmr } from "./react-runtime/react/esm-index-production.js";
import { jsx as Dae, jsxs as oQt, Fragment as zpb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Kpb({
  scopeOptions: e,
  existingServers: t,
  onBack: n,
  onClose: i,
  onSubmitCustom: r
}) {
  const [s, o] = Bmr(e[0]?.id ?? "user"),
    [a, c] = Bmr(null),
    [l, u] = Bmr(),
    [h, p] = Bmr(!1),
    g = e.find(b => b.id === s) ?? e[0],
    f = qpb(() => t.filter(b => b.scopeOptionId === s).map(b => b.name), [t, s]),
    v = async () => {
      if (!(h || !a)) {
        if (!g) {
          u("No cloud MCP scope is available.");
          return;
        }
        try {
          p(!0), u(void 0), await r({
            scopeOption: g,
            server: a
          }), i();
        } catch (b) {
          u(b instanceof Error ? b.message : "Failed to add cloud MCP server."), p(!1);
        }
      }
    };
  return oQt("div", {
    className: "cloud-mcp-add-modal cloud-mcp-add-modal--detail",
    children: [oQt("div", {
      className: "cloud-mcp-detail-top",
      children: [Dae("div", {
        className: "cloud-mcp-add-modal-plugin-icon",
        children: Dae("span", {
          className: Ft.asClassName(Oe.settingsGear),
          style: {
            fontSize: "24px"
          }
        })
      }), Dae("h3", {
        className: "cloud-mcp-detail-title",
        children: "Add a Custom MCP"
      })]
    }), oQt("div", {
      className: "cloud-mcp-detail-body",
      children: [e.length > 1 ? oQt("div", {
        className: "cloud-mcp-detail-form-row",
        children: [Dae("label", {
          className: "cloud-mcp-detail-form-label",
          htmlFor: "cloud-mcp-scope",
          children: "Access"
        }), Dae("div", {
          className: "cloud-mcp-detail-form-control",
          children: Dae("select", {
            className: "cloud-mcp-add-modal-select",
            disabled: h,
            id: "cloud-mcp-scope",
            onChange: b => {
              o(b.currentTarget.value);
            },
            value: s,
            children: e.map(b => Dae("option", {
              value: b.id,
              children: b.label
            }, b.id))
          })
        })]
      }) : null, Dae(JBn, {
        actions: oQt(zpb, {
          children: [Dae(Sr, {
            disabled: h,
            onClick: n,
            size: "sm",
            variant: "text",
            children: "Browse MCPs"
          }), Dae(Sr, {
            disabled: h,
            onClick: i,
            size: "sm",
            variant: "secondary",
            children: "Cancel"
          }), oQt(Sr, {
            disabled: h || a === null,
            onClick: () => void v(),
            size: "sm",
            variant: "primary",
            children: [h ? Dae(kde, {
              indeterminate: !0,
              size: "xs"
            }) : null, "Add MCP"]
          })]
        }),
        alert: l ? Dae("div", {
          className: "cloud-mcp-add-modal-error",
          role: "alert",
          children: l
        }) : null,
        autoFocus: !0,
        disabled: h,
        existingNames: f,
        onChange: c,
        value: a
      })]
    }), Dae("div", {
      className: "cloud-mcp-detail-dismiss",
      children: Dae(Ql.Close, {})
    })]
  });
}
var Ypb = W({
  "CloudMcpCustomFormView.react.js"() {
    "use strict";

    I(), a_(), mi(), Si(), Ar();
  }
});
import { useEffect as RIp, useMemo as lVo, useRef as Xpb, useState as BHe } from "./react-runtime/react/esm-index-production.js";
import { jsx as WF, jsxs as $pe } from "./react-runtime/react/esm-jsx-runtime-production.js";
function yIt(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Zpb(e) {
  const t = [];
  for (const n of e.matchAll(/<([A-Z][A-Z0-9_]+)>/g)) {
    const i = n[1];
    i !== void 0 && t.push({
      name: i
    });
  }
  for (const n of e.matchAll(/\$\{([A-Z][A-Z0-9_]+)(?::-([^}]*))?\}/g)) {
    const i = n[1];
    i !== void 0 && t.push({
      name: i,
      defaultValue: n[2]
    });
  }
  return t;
}
function Qpb(e, t) {
  const n = e.trim();
  return n === `<${t.name}>` || n === `\${${t.name}}`;
}
function Jpb({
  configJson: e,
  serverName: t
}) {
  try {
    const n = JSON.parse(e);
    if (!yIt(n) || !yIt(n.mcpServers)) return [];
    let i = n.mcpServers[t];
    if (!yIt(i)) {
      const r = Object.keys(n.mcpServers).find(s => s.toLowerCase() === t.toLowerCase());
      i = r === void 0 ? void 0 : n.mcpServers[r];
    }
    return yIt(i) ? emb(i) : [];
  } catch {
    return [];
  }
}
function emb(e) {
  const t = typeof e.command == "string",
    n = t && yIt(e.env) ? e.env : {};
  function i(a) {
    const c = n[a];
    return typeof c != "string" ? !1 : !c.includes(`<${a}>`) && !c.includes(`\${${a}}`);
  }
  const r = new Set(),
    s = [];
  function o(a, c, l) {
    for (const u of Zpb(c)) r.has(u.name) || t && i(u.name) || u.defaultValue !== void 0 || (r.add(u.name), s.push({
      name: u.name,
      field: a,
      required: l,
      template: c.trim(),
      showTemplateContext: !Qpb(c, u)
    }));
  }
  if (typeof e.url == "string" && e.url && o("Server URL", e.url, !0), typeof e.command == "string" && e.command && o("Command", e.command, !0), Array.isArray(e.args)) for (const a of e.args) typeof a == "string" && o("Arguments", a, !1);
  if (yIt(e.headers)) for (const a of Object.values(e.headers)) typeof a == "string" && o("Headers", a, !1);
  for (const [a, c] of Object.entries(n)) typeof c == "string" && !i(a) && o("Environment", c, !1);
  return yIt(e.auth) && (typeof e.auth.CLIENT_ID == "string" && o("Client ID", e.auth.CLIENT_ID, !1), typeof e.auth.CLIENT_SECRET == "string" && o("Client Secret", e.auth.CLIENT_SECRET, !1)), s;
}
function tmb(e, t) {
  let n = e;
  for (const [i, r] of Object.entries(t)) r.trim() && (n = n.replaceAll(`<${i}>`, () => r).replaceAll(`\${${i}}`, () => r));
  return n.replace(/\$\{[A-Z][A-Z0-9_]+:-([^}]*)\}/g, (i, r) => r);
}
function nmb({
  plugin: e,
  scopeOptions: t,
  existingServers: n,
  onBack: i,
  onClose: r,
  onSubmitPlugin: s,
  fetchPluginMcpConfig: o
}) {
  const [a, c] = BHe(t[0]?.id ?? "user"),
    [l, u] = BHe(""),
    [h, p] = BHe(),
    [g, f] = BHe(),
    [v, b] = BHe(),
    [y, w] = BHe(),
    [E, x] = BHe(!0),
    [A, M] = BHe(!1),
    [D, L] = BHe({}),
    O = Xpb(null),
    F = t.find(Z => Z.id === a) ?? t[0],
    H = lVo(() => {
      const Z = new Set(n.filter(X => X.scopeOptionId === a).map(X => X.name.toLowerCase()));
      return e.mcpServers.filter(X => !Z.has(X.name.toLowerCase()));
    }, [n, e.mcpServers, a]),
    B = H.some(Z => Z.name === l) ? l : H[0]?.name ?? "",
    G = lVo(() => !h || !B ? [] : Jpb({
      configJson: h,
      serverName: B
    }), [h, B]),
    j = lVo(() => [...new Set(G.map(Z => Z.field))], [G]);
  RIp(() => {
    O.current?.focus({
      preventScroll: !0
    });
  }, []), RIp(() => {
    let Z = !1;
    return b(void 0), x(!0), o(e.id).then(X => {
      Z || (p(X.configJson), f(X.commitSha));
    }).catch(X => {
      Z || b(X instanceof Error ? X.message : "Failed to load MCP plugin configuration.");
    }).finally(() => {
      Z || x(!1);
    }), () => {
      Z = !0;
    };
  }, [o, e.id]);
  const q = Z => {
      c(Z), u(""), L({}), w(void 0);
    },
    z = Z => {
      u(Z), L({}), w(void 0);
    },
    Y = async () => {
      if (A) return;
      if (!F) {
        w("No cloud MCP scope is available.");
        return;
      }
      if (!B) {
        w("All MCP servers from this plugin are already added.");
        return;
      }
      const Z = {};
      for (const K of G) {
        const Q = D[K.name]?.trim();
        Q && (Z[K.name] = Q);
      }
      let X = !1;
      try {
        M(!0), w(void 0), await s(F, {
          pluginId: e.id,
          commitSha: g,
          serverName: B,
          substitutions: Object.keys(Z).length > 0 ? Z : void 0
        }), X = !0, r();
      } catch (K) {
        w(K instanceof Error ? K.message : "Failed to add MCP servers from plugin.");
      } finally {
        X || M(!1);
      }
    };
  return $pe("div", {
    className: "cloud-mcp-add-modal cloud-mcp-add-modal--detail",
    children: [$pe("div", {
      className: "cloud-mcp-detail-top",
      children: [WF("div", {
        className: "cloud-mcp-add-modal-plugin-icon",
        children: AG(e, 32)
      }), $pe("h3", {
        className: "cloud-mcp-detail-title",
        children: ["Add ", e.displayName, " MCP"]
      }), e.description ? WF("p", {
        className: "cloud-mcp-detail-description",
        children: e.description
      }) : null]
    }), $pe("div", {
      className: "cloud-mcp-detail-body",
      children: [t.length > 1 ? WF(MIp, {
        disabled: A,
        id: "cloud-mcp-plugin-scope",
        label: "Access",
        onChange: q,
        options: t.map(Z => ({
          value: Z.id,
          label: Z.label
        })),
        value: a
      }) : null, H.length > 1 ? WF(MIp, {
        disabled: A,
        id: "cloud-mcp-plugin-server",
        label: "Type",
        onChange: z,
        options: H.map(Z => ({
          value: Z.name,
          label: Z.name
        })),
        value: B
      }) : null, E ? $pe("div", {
        "aria-live": "polite",
        className: "cloud-mcp-add-modal-loading",
        role: "status",
        children: [WF(kde, {
          indeterminate: !0,
          size: "xs"
        }), WF("span", {
          children: "Loading plugin configuration..."
        })]
      }) : null, v ? WF("div", {
        className: "cloud-mcp-add-modal-error",
        role: "alert",
        children: v
      }) : null, !E && H.length === 0 && !v ? WF("div", {
        className: "cloud-mcp-add-modal-empty",
        children: "All MCP servers from this plugin are already added."
      }) : null, j.map(Z => {
        const X = G.filter(Q => Q.field === Z),
          K = [...new Set(X.filter(Q => Q.showTemplateContext).map(Q => Q.template))];
        return $pe("div", {
          className: "cloud-mcp-detail-form-row",
          children: [$pe("label", {
            className: "cloud-mcp-detail-form-label",
            children: [Z, X.some(Q => Q.required) ? "*" : ""]
          }), WF("div", {
            className: "cloud-mcp-detail-form-control",
            children: $pe("div", {
              className: "cloud-mcp-add-modal-field-stack",
              children: [X.map(Q => WF("input", {
                "aria-label": `${Z}: ${Q.name}`,
                className: "cloud-mcp-add-modal-input",
                disabled: A,
                onChange: te => {
                  L(ee => ({
                    ...ee,
                    [Q.name]: te.currentTarget.value
                  }));
                },
                placeholder: Q.name,
                value: D[Q.name] ?? ""
              }, Q.name)), K.length > 0 ? WF("div", {
                className: "cloud-mcp-add-modal-template-preview",
                children: K.map(Q => WF("code", {
                  className: "cloud-mcp-add-modal-template-code",
                  children: tmb(Q, D)
                }, Q))
              }) : null]
            })
          })]
        }, Z);
      }), y ? WF("div", {
        className: "cloud-mcp-add-modal-error",
        role: "alert",
        children: y
      }) : null]
    }), $pe("div", {
      className: "cloud-mcp-detail-footer",
      children: [WF("div", {
        className: "cloud-mcp-detail-footer-left",
        children: $pe(Sr, {
          frame: "content",
          onClick: i,
          ref: O,
          size: "sm",
          style: {
            padding: 0
          },
          variant: "text",
          children: [WF("span", {
            className: Ft.asClassName(Oe.arrowLeft),
            style: {
              fontSize: "12px"
            }
          }), WF("span", {
            children: "Browse MCPs"
          })]
        })
      }), $pe("div", {
        className: "cloud-mcp-detail-footer-right",
        children: [WF(Sr, {
          disabled: A,
          onClick: r,
          size: "sm",
          variant: "secondary",
          children: "Cancel"
        }), $pe(Sr, {
          disabled: A || E || H.length === 0,
          onClick: () => void Y(),
          size: "sm",
          variant: "primary",
          children: [A ? WF(kde, {
            indeterminate: !0,
            size: "xs"
          }) : null, "Add MCP"]
        })]
      })]
    }), WF("div", {
      className: "cloud-mcp-detail-dismiss",
      children: WF(Ql.Close, {})
    })]
  });
}
function MIp({
  label: e,
  id: t,
  value: n,
  disabled: i,
  onChange: r,
  options: s
}) {
  return $pe("div", {
    className: "cloud-mcp-detail-form-row",
    children: [WF("label", {
      className: "cloud-mcp-detail-form-label",
      htmlFor: t,
      children: e
    }), WF("div", {
      className: "cloud-mcp-detail-form-control",
      children: WF("select", {
        className: "cloud-mcp-add-modal-select",
        disabled: i,
        id: t,
        onChange: o => r(o.currentTarget.value),
        value: n,
        children: s.map(o => WF("option", {
          value: o.value,
          children: o.label
        }, o.value))
      })
    })]
  });
}
var imb = W({
    "CloudMcpPluginDetailView.react.js"() {
      "use strict";

      I(), mi(), Si(), Ar();
    }
  }),
  rmb = W({
    "cloudMcpAddModal.css"() {}
  });
import { useEffect as Umr, useMemo as smb, useRef as uVo, useState as aQt } from "./react-runtime/react/esm-index-production.js";
import { jsx as Y2, jsxs as G2e } from "./react-runtime/react/esm-jsx-runtime-production.js";
function omb(e, t) {
  if (e.installed !== t.installed) return e.installed ? 1 : -1;
  const n = e.plugin.curatedCategoryKeys?.some(r => r.toUpperCase() === "FEATURED"),
    i = t.plugin.curatedCategoryKeys?.some(r => r.toUpperCase() === "FEATURED");
  return n !== i ? Number(i) - Number(n) : e.plugin.displayName.localeCompare(t.plugin.displayName);
}
function amb({
  isOpen: e,
  ...t
}) {
  return e ? Y2(E1n, {
    startZIndex: DIp,
    children: Y2(cmb, {
      ...t
    })
  }) : null;
}
function cmb({
  scopeOptions: e,
  existingServers: t,
  returnFocusRef: n,
  onClose: i,
  onSubmitCustom: r,
  onSubmitPlugin: s,
  prefetchedPlugins: o,
  usePluginInstallFlow: a,
  onInstallPlugin: c,
  onSaveInstallVariables: l,
  teamMarketplaceOptions: u,
  onConfirmTeamMarketplaces: h,
  dependencies: p
}) {
  const [g, f] = aQt({
      kind: "browse"
    }),
    [v, b] = aQt(""),
    [y, w] = aQt({
      isLoading: !0
    }),
    [E, x] = aQt(0),
    [A, M] = aQt(!0),
    [D, L] = aQt(),
    O = uVo(!1),
    F = uVo(null),
    H = uVo(null),
    B = e.find(K => K.scope === "team"),
    G = B === void 0 ? void 0 : /^Team \((.*)\)$/.exec(B.label)?.[1] ?? B.label,
    j = e.length === 0 ? ["user"] : [...new Set(e.map(K => K.scope))],
    q = p.getUserEmail,
    z = p.fetchMarketplacePlugins;
  Umr(() => {
    let K = !1;
    return q().then(Q => {
      K || L(Q);
    }), () => {
      K = !0;
    };
  }, [q]), Umr(() => {
    let K = !1;
    const Q = new AbortController();
    return z(Q.signal).then(te => {
      K || w({
        plugins: te,
        isLoading: !1
      });
    }).catch(te => {
      K || w({
        isLoading: !1,
        error: te instanceof Error ? te.message : "Failed to load marketplace MCP servers."
      });
    }), () => {
      K = !0, Q.abort();
    };
  }, [z, E]), Umr(() => {
    g.kind === "browse" && F.current?.focus();
  }, [g.kind]), Umr(() => {
    if (g.kind !== "pluginInstall") return;
    Array.from(H.current?.querySelectorAll("button") ?? []).find(Q => Q.textContent?.trim() === "Browse MCPs")?.focus({
      preventScroll: !0
    });
  }, [g.kind]);
  const Y = () => {
      O.current = !0, M(!1);
    },
    Z = smb(() => {
      const K = v.trim().toLowerCase();
      let Q = y.plugins ?? o ?? [];
      const te = new Set(t.map(ee => ee.name.toLowerCase()));
      return K.length > 0 && (Q = Q.filter(ee => ee.displayName.toLowerCase().includes(K) || (ee.description ?? "").toLowerCase().includes(K))), Q.map(ee => ({
        plugin: ee,
        installed: ee.mcpServers.some(ne => te.has(ne.name.toLowerCase()))
      })).sort(omb);
    }, [t, y.plugins, o, v]);
  let X;
  switch (g.kind) {
    case "browse":
      X = G2e("div", {
        className: "cloud-mcp-add-modal cloud-mcp-add-modal--browse",
        children: [Y2("div", {
          className: "cloud-mcp-marketplace-header",
          children: Y2("h3", {
            className: "cloud-mcp-marketplace-title",
            children: "Browse MCPs"
          })
        }), Y2("div", {
          className: "cloud-mcp-marketplace-search",
          children: G2e("div", {
            className: "cloud-mcp-marketplace-search-shell",
            children: [Y2("span", {
              className: `cloud-mcp-marketplace-search-icon ${Ft.asClassName(Oe.search)}`
            }), Y2("input", {
              "aria-label": "Search MCPs",
              className: "cloud-mcp-marketplace-search-input",
              onChange: K => {
                b(K.currentTarget.value);
              },
              placeholder: "Search anything",
              ref: F,
              type: "text",
              value: v
            })]
          })
        }), G2e("div", {
          className: "cloud-mcp-marketplace-scroll",
          children: [y.isLoading ? G2e("div", {
            "aria-live": "polite",
            className: "cloud-mcp-marketplace-loading",
            role: "status",
            children: [Y2(kde, {
              indeterminate: !0,
              size: "xs"
            }), Y2("span", {
              children: "Loading plugins..."
            })]
          }) : null, !y.isLoading && y.error ? G2e("div", {
            className: "cloud-mcp-add-modal-error",
            role: "alert",
            children: [Y2("span", {
              children: y.error
            }), Y2(Sr, {
              onClick: () => {
                w({
                  isLoading: !0
                }), x(K => K + 1);
              },
              size: "sm",
              variant: "text",
              children: "Retry"
            })]
          }) : null, G2e("div", {
            className: "cloud-mcp-marketplace-grid cloud-mcp-marketplace-grid--two-line",
            children: [G2e("button", {
              className: "cloud-mcp-marketplace-custom-card",
              onClick: () => f({
                kind: "custom"
              }),
              type: "button",
              children: [Y2("div", {
                className: "cloud-mcp-marketplace-custom-card-icon",
                children: Y2("span", {
                  className: Ft.asClassName(Oe.add)
                })
              }), G2e("div", {
                className: "cloud-mcp-marketplace-custom-card-body",
                children: [Y2("span", {
                  className: "cloud-mcp-marketplace-custom-card-title",
                  children: "Custom MCP"
                }), Y2("span", {
                  className: "cloud-mcp-marketplace-custom-card-subtitle",
                  children: "Add your own MCP server"
                })]
              })]
            }), Z.map(K => G2e("div", {
              className: "cloud-mcp-marketplace-plugin-card",
              children: [Y2(p__, {
                iconSize: 40,
                metaSize: "md",
                onClick: () => {
                  if (a === !0 && !K.installed && c !== void 0) {
                    f({
                      kind: "pluginInstall",
                      plugin: K.plugin
                    });
                    return;
                  }
                  f({
                    kind: "plugin",
                    plugin: K.plugin
                  });
                },
                plugin: K.plugin,
                titleSize: "md"
              }), K.installed ? Y2("span", {
                className: "cloud-mcp-marketplace-installed-label",
                children: "Installed"
              }) : null]
            }, K.plugin.id))]
          })]
        }), Y2("div", {
          className: "cloud-mcp-detail-dismiss",
          children: Y2(Ql.Close, {})
        })]
      });
      break;
    case "custom":
      X = Y2(Kpb, {
        existingServers: t,
        onBack: () => f({
          kind: "browse"
        }),
        onClose: Y,
        onSubmitCustom: r,
        scopeOptions: e
      });
      break;
    case "plugin":
      X = Y2(nmb, {
        existingServers: t,
        fetchPluginMcpConfig: p.fetchPluginMcpConfig,
        onBack: () => f({
          kind: "browse"
        }),
        onClose: Y,
        onSubmitPlugin: s,
        plugin: g.plugin,
        scopeOptions: e
      }, g.plugin.id);
      break;
    case "pluginInstall":
      X = c === void 0 ? null : Y2("div", {
        className: "cloud-mcp-add-modal cloud-mcp-add-modal--detail",
        ref: H,
        children: G2e($7e.Flow, {
          onClose: Y,
          plugin: g.plugin,
          children: [Y2($7e.ScopeStep, {
            cancelLabel: "Browse MCPs",
            confirmAction: async K => {
              if (K.scope === "team" && K.marketplaceIds.length > 0 && h !== void 0) return {
                marketplaceIds: await h(g.plugin, K.marketplaceIds, K.installMode)
              };
              if (K.scope === "project") throw new Error("Project plugin installs are not available from Cloud MCPs.");
              await c(g.plugin, K.scope);
            },
            onCancel: () => f({
              kind: "browse"
            }),
            scopeOptions: j,
            teamMarketplaces: u && u.length > 0 ? [...u] : void 0,
            teamName: G,
            userEmail: D
          }), l !== void 0 && Y2($7e.ConfigureStep, {
            connectAction: p.authenticatePluginAfterSave,
            saveAction: (K, Q) => l(g.plugin, K, Q)
          })]
        })
      }, g.plugin.id);
      break;
    default:
      X = g;
  }
  return Y2(Ql, {
    "aria-label": g.kind === "browse" ? "Browse MCPs" : "Cloud MCP",
    backdropClassName: "cloud-mcp-modal-backdrop",
    className: "cloud-mcp-modal-root",
    "data-block-global-shortcuts": "Escape",
    initialFocus: g.kind === "browse" ? F : 0,
    lockScroll: !1,
    onOpenChange: K => {
      K || Y();
    },
    onTransitionStatusChange: K => {
      K === "unmounted" && O.current && (O.current = !1, i());
    },
    open: A,
    returnFocus: n,
    style: {
      width: g.kind === "browse" ? "min(920px, calc(100vw - 48px))" : "min(520px, calc(100vw - 48px))",
      padding: "20px",
      borderRadius: "8px",
      border: "1px solid var(--vscode-commandCenter-inactiveBorder)",
      opacity: 1
    },
    transitionDuration: 150,
    children: X
  });
}
var DIp,
  lmb = W({
    "CloudMcpAddModal.react.js"() {
      "use strict";

      I(), a_(), mi(), Si(), Ar(), Ypb(), imb(), rmb(), DIp = 2551;
    }
  });
function umb(e, t) {
  const n = t.name.trim();
  if (n.length === 0) throw new Error("Name is required.");
  const i = asr(e);
  if (q6s(n, Object.keys(i), void 0)) throw new Error(`A server named "${n}" already exists.`);
  return s2_({
    ...i,
    [n]: CUe(t)
  });
}
var dmb = W({
  "cloudMcpConfigUtils.js"() {
    "use strict";

    I(), TNo(), mi();
  }
});
async function hmb(e, t, n) {
  const i = await e.addMcpServer(new mnr({
    name: t.name.trim(),
    serverConfigJson: JSON.stringify(CUe(t)),
    surface: uEe.AUTOMATIONS
  }));
  switch (i.result.case) {
    case "added":
      return i.result.value.name;
    case "refused":
      {
        const r = i.result.value;
        if (r.reason !== D9n.URL_TAKEN || r.existingServerName === "") throw new Error(r.message);
        const s = (await n()).find(o => !o.isTeamServer && o.name === r.existingServerName);
        throw s === void 0 ? new Error(r.message) : s.enabled ? new Error(`"${s.name}" is already on your Cursor account with this URL. Pick it from the list for this automation.`) : new Error(`"${s.name}" is already on your Cursor account with this URL, but it's turned off. Once it's on, pick it from the list for this automation.`);
      }
    default:
      throw new Error("Could not add the MCP server.");
  }
}
function pmb(e) {
  switch (e) {
    case Nq.DEFAULT:
    case Nq.REQUIRED:
    case Nq.OPTIONAL:
      return e;
    default:
      return Nq.OPTIONAL;
  }
}
function mmb(e) {
  const t = Dhr(e.cursorAuthenticationService),
    n = async u => {
      const h = await e.cursorAuthenticationService.dashboardClient();
      u?.throwIfAborted();
      const p = await h.getAvailableMcpServers({}, u ? {
        signal: u
      } : void 0);
      return bx_((p.servers ?? []).map(uNh));
    },
    i = async u => {
      if (!e.cursorAuthenticationService.isAuthenticated()) return {
        scopeOptions: dNh([]),
        existingServers: [],
        teamMarketplaceOptions: []
      };
      const [h, p] = await Promise.all([n(u).catch(() => []), vx_(e.cursorAuthenticationService, u).catch(() => ({
        teams: [],
        teamServerIdsByName: new Map()
      }))]);
      u.throwIfAborted();
      const g = await _x_(e.cursorAuthenticationService, u).catch(() => []);
      u.throwIfAborted();
      const f = dNh(p.teams);
      return {
        scopeOptions: f,
        existingServers: wx_(h, f, p.teamServerIdsByName),
        teamMarketplaceOptions: g
      };
    },
    r = async u => {
      let h = u.server.name;
      if (u.scopeOption.scope === "user" && u.server.type === "HTTP" && e.mcpToolClient !== void 0) h = await hmb(await e.mcpToolClient(), u.server, () => n());else {
        const p = await e.cursorAuthenticationService.dashboardClient(),
          g = kx_(u.scopeOption),
          f = await p.getMcpConfig({
            ...g,
            redactSecrets: !0
          }),
          v = umb(f.configJson, u.server);
        await p.setMcpConfig({
          ...g,
          configJson: v
        });
      }
      return await e.refreshServersAndMetadata?.(), TNh({
        name: h,
        url: u.server.type === "HTTP" ? u.server.url : void 0
      }), oye(), h;
    },
    s = async (u, h) => {
      await (await e.cursorAuthenticationService.dashboardClient()).addMcpServersFromPlugin({
        pluginId: BigInt(h.pluginId),
        scope: u.scope,
        ...(u.teamId !== void 0 ? {
          teamId: u.teamId
        } : {}),
        ...(h.commitSha ? {
          commitSha: h.commitSha
        } : {}),
        serverName: h.serverName,
        ...(h.substitutions ? {
          substitutions: h.substitutions
        } : {}),
        oauthRedirectUri: H1t(e.productService.urlProtocol, !1)
      }), await e.refreshServersAndMetadata?.(), oye();
    },
    o = async (u, h) => {
      await tK_({
        grpcProvider: t,
        pluginsProviderService: e.pluginsProviderService,
        cursorAuthenticationService: e.cursorAuthenticationService,
        workspaceCollectionService: e.workspaceCollectionService,
        workspaceContextService: e.workspaceContextService,
        isGlass: e.isGlass,
        plugin: u,
        scope: h,
        loggerName: "CloudMcpAddModal"
      }), await e.refreshServersAndMetadata?.(), oye();
    },
    a = async (u, h, p) => {
      if (p.scope === "team") {
        if (p.marketplaceIds.length === 0) throw new Error("No team marketplace selected for plugin configuration.");
        const g = await e.cursorAuthenticationService.dashboardClient(),
          v = (await Promise.all(p.marketplaceIds.map(b => g.setTeamMarketplacePluginPolicyVariables({
            marketplaceId: BigInt(b),
            pluginId: BigInt(u.id),
            variables: rd.fromJson(h)
          })))).find(b => b.authUrl)?.authUrl;
        e.sharepointConnectEnabled === !0 && v && globalThis.open(v, "_blank", "noopener,noreferrer");
      } else {
        await t.updateUserPluginInstall({
          pluginId: BigInt(u.id),
          variables: rd.fromJson(h)
        });
        const g = e.pluginsProviderService.pluginsCache.get()?.installedPlugins;
        if (g) {
          const f = g.findIndex(v => v.plugin.id === u.id);
          if (f !== -1) {
            const v = [...g],
              b = v[f];
            b !== void 0 && (v[f] = {
              ...b,
              configuredVariables: h
            }, e.pluginsProviderService.setCachedPlugins({
              installedPlugins: v
            }));
          }
        }
        e.pluginsProviderService.notifyPluginsChangedWithoutRefetch();
      }
      await e.refreshServersAndMetadata?.(), oye();
    },
    c = async u => {
      const h = await e.cursorAuthenticationService.dashboardClient(),
        p = [];
      for (const g of u) {
        if (g !== eMo) {
          p.push(g);
          continue;
        }
        const f = e.cursorAuthenticationService.getTeamId();
        if (f === void 0) throw new Error("No team selected.");
        const v = await h.getOrCreateDefaultTeamMarketplace({
          teamId: f
        });
        p.push(String(v.marketplaceId));
      }
      return p;
    };
  return {
    load: i,
    submitCustom: r,
    submitPlugin: s,
    installPlugin: o,
    savePluginInstallVariables: a,
    confirmTeamMarketplaces: async (u, h, p, g) => {
      const f = await e.cursorAuthenticationService.dashboardClient(),
        v = await c(h),
        y = (await Promise.allSettled(v.map(async w => {
          const x = (await f.listMarketplacePlugins({
            marketplaceId: BigInt(w),
            excludeCloudAgentPlugins: !1
          })).plugins.filter(A => String(A.id) !== u.id).map(A => ({
            pluginId: A.id,
            installMode: pmb(A.teamMarketplaceInstallMode)
          }));
          x.push({
            pluginId: BigInt(u.id),
            installMode: bIh(p) ?? Nq.OPTIONAL
          }), await f.setTeamMarketplacePluginPolicies({
            marketplaceId: BigInt(w),
            policies: x
          });
        }))).map((w, E) => w.status === "rejected" ? v[E] : void 0).filter(w => w !== void 0);
      if (y.length > 0) {
        const w = y.map(E => {
          const x = g.find(A => A.id === E);
          return x?.displayName ?? x?.name ?? E;
        }).join(", ");
        throw new Error(`Failed to add plugin to ${y.length === 1 ? "marketplace" : "marketplaces"}: ${w}`);
      }
      return await e.refreshServersAndMetadata?.(), oye(), v;
    }
  };
}
var gmb = W({
  "cloudMcpAddModalOperations.js"() {
    "use strict";

    I(), mi(), yi(), $u(), PNe(), Ait(), Phr(), KEt(), dmb(), c6n(), Zoe();
  }
});
import { c as fmb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as vmb, useState as _mb } from "./react-runtime/react/esm-index-production.js";
import { jsx as bmb } from "./react-runtime/react/esm-jsx-runtime-production.js";