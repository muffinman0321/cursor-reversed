function lBI(t) {
  const e = t.name?.trim();
  if (e !== void 0 && e !== "" && !e.includes("@")) return e;
  const n = t.email?.trim(),
    r = (n !== void 0 && n !== "" ? n : e?.includes("@") === !0 ? e : void 0)?.split("@")[0]?.trim();
  return r !== void 0 && r !== "" ? r : "Unnamed";
}
function cBI(t) {
  const e = tBI(17),
    {
      isOpen: n,
      automationId: i,
      teamId: r,
      currentOwnerUserId: s,
      onClose: o,
      workspace: a
    } = t;
  let l;
  e[0] !== n ? (l = {
    enabled: n
  }, e[0] = n, e[1] = l) : l = e[1];
  const c = UJs(r, l),
    u = rBI(a);
  let d;
  e[2] !== c.data ? (d = (c.data ?? []).filter(dBI).map(uBI), e[2] = c.data, e[3] = d) : d = e[3];
  const h = d;
  let p;
  e[4] !== u ? (p = async _ => {
    const {
      automationId: b,
      newOwnerUserId: y
    } = _;
    await u.mutateAsync({
      automationId: b,
      newOwnerUserId: y
    });
  }, e[4] = u, e[5] = p) : p = e[5];
  const f = p;
  let g;
  return e[6] !== i || e[7] !== s || e[8] !== f || e[9] !== n || e[10] !== h || e[11] !== c.error || e[12] !== c.isLoading || e[13] !== o || e[14] !== u.isPending || e[15] !== r ? (g = aBI(nBI, {
    isOpen: n,
    automationId: i,
    teamId: r,
    currentOwnerUserId: s,
    members: h,
    isLoadingMembers: c.isLoading,
    membersError: c.error,
    isSubmitting: u.isPending,
    onClose: o,
    onReassignOwner: f
  }), e[6] = i, e[7] = s, e[8] = f, e[9] = n, e[10] = h, e[11] = c.error, e[12] = c.isLoading, e[13] = o, e[14] = u.isPending, e[15] = r, e[16] = g) : g = e[16], g;
}
function uBI(t) {
  return {
    userId: t.id,
    displayName: lBI(t),
    email: t.email.trim() !== "" ? t.email : void 0
  };
}
function dBI(t) {
  return !t.isRemoved;
}
E(), h7(), a9i();
import { c as hBI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as pBI, useState as mBI } from "./react-runtime/react/esm-index-production.js";
E(), lp(), Rt(), vs(), na();
import { useEffect as jJs, useMemo as fBI, useRef as jiu, useState as oHn } from "./react-runtime/react/esm-index-production.js";
E(), lp(), Rt(), vs(), na();
import { useMemo as gBI, useState as $Js } from "./react-runtime/react/esm-index-production.js";
import { jsx as W1e, jsxs as aHn, Fragment as vBI } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _BI({
  scopeOptions: t,
  existingServers: e,
  onBack: n,
  onClose: i,
  onSubmitCustom: r
}) {
  const [s, o] = $Js(t[0]?.id ?? "user"),
    [a, l] = $Js(null),
    [c, u] = $Js(),
    [d, h] = $Js(!1),
    p = t.find(_ => _.id === s) ?? t[0],
    f = gBI(() => e.filter(_ => _.scopeOptionId === s).map(_ => _.name), [e, s]),
    g = async () => {
      if (!(d || !a)) {
        if (!p) {
          u("No cloud MCP scope is available.");
          return;
        }
        try {
          h(!0), u(void 0), await r({
            scopeOption: p,
            server: a
          }), i();
        } catch (_) {
          u(_ instanceof Error ? _.message : "Failed to add cloud MCP server."), h(!1);
        }
      }
    };
  return aHn("div", {
    className: "cloud-mcp-add-modal cloud-mcp-add-modal--detail",
    children: [aHn("div", {
      className: "cloud-mcp-detail-top",
      children: [W1e("div", {
        className: "cloud-mcp-add-modal-plugin-icon",
        children: W1e("span", {
          className: ni.asClassName(yt.settingsGear),
          style: {
            fontSize: "24px"
          }
        })
      }), W1e("h3", {
        className: "cloud-mcp-detail-title",
        children: "Add a Custom MCP"
      })]
    }), aHn("div", {
      className: "cloud-mcp-detail-body",
      children: [t.length > 1 ? aHn("div", {
        className: "cloud-mcp-detail-form-row",
        children: [W1e("label", {
          className: "cloud-mcp-detail-form-label",
          htmlFor: "cloud-mcp-scope",
          children: "Access"
        }), W1e("div", {
          className: "cloud-mcp-detail-form-control",
          children: W1e("select", {
            className: "cloud-mcp-add-modal-select",
            disabled: d,
            id: "cloud-mcp-scope",
            onChange: _ => {
              o(_.currentTarget.value);
            },
            value: s,
            children: t.map(_ => W1e("option", {
              value: _.id,
              children: _.label
            }, _.id))
          })
        })]
      }) : null, W1e(wIi, {
        actions: aHn(vBI, {
          children: [W1e(Fn, {
            disabled: d,
            onClick: n,
            size: "sm",
            variant: "text",
            children: "Browse MCPs"
          }), W1e(Fn, {
            disabled: d,
            onClick: i,
            size: "sm",
            variant: "secondary",
            children: "Cancel"
          }), aHn(Fn, {
            disabled: d || a === null,
            onClick: () => void g(),
            size: "sm",
            variant: "primary",
            children: [d ? W1e(CB, {
              indeterminate: !0,
              size: "xs"
            }) : null, "Add MCP"]
          })]
        }),
        alert: c ? W1e("div", {
          className: "cloud-mcp-add-modal-error",
          role: "alert",
          children: c
        }) : null,
        autoFocus: !0,
        disabled: d,
        existingNames: f,
        onChange: l,
        value: a
      })]
    }), W1e("div", {
      className: "cloud-mcp-detail-dismiss",
      children: W1e(xr.Close, {})
    })]
  });
}
E(), Rt(), vs(), na();
import { useEffect as K8b, useMemo as $iu, useRef as bBI, useState as Umt } from "./react-runtime/react/esm-index-production.js";
import { jsx as F7, jsxs as SIe } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Non(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function yBI(t) {
  const e = [];
  for (const n of t.matchAll(/<([A-Z][A-Z0-9_]+)>/g)) {
    const i = n[1];
    i !== void 0 && e.push({
      name: i
    });
  }
  for (const n of t.matchAll(/\$\{([A-Z][A-Z0-9_]+)(?::-([^}]*))?\}/g)) {
    const i = n[1];
    i !== void 0 && e.push({
      name: i,
      defaultValue: n[2]
    });
  }
  return e;
}
function SBI(t, e) {
  const n = t.trim();
  return n === `<${e.name}>` || n === `\${${e.name}}`;
}
function kBI({
  configJson: t,
  serverName: e
}) {
  try {
    const n = JSON.parse(t);
    if (!Non(n) || !Non(n.mcpServers)) return [];
    let i = n.mcpServers[e];
    if (!Non(i)) {
      const r = Object.keys(n.mcpServers).find(s => s.toLowerCase() === e.toLowerCase());
      i = r === void 0 ? void 0 : n.mcpServers[r];
    }
    return Non(i) ? wBI(i) : [];
  } catch {
    return [];
  }
}
function wBI(t) {
  const e = typeof t.command == "string",
    n = e && Non(t.env) ? t.env : {};
  function i(a) {
    const l = n[a];
    return typeof l != "string" ? !1 : !l.includes(`<${a}>`) && !l.includes(`\${${a}}`);
  }
  const r = new Set(),
    s = [];
  function o(a, l, c) {
    for (const u of yBI(l)) r.has(u.name) || e && i(u.name) || u.defaultValue !== void 0 || (r.add(u.name), s.push({
      name: u.name,
      field: a,
      required: c,
      template: l.trim(),
      showTemplateContext: !SBI(l, u)
    }));
  }
  if (typeof t.url == "string" && t.url && o("Server URL", t.url, !0), typeof t.command == "string" && t.command && o("Command", t.command, !0), Array.isArray(t.args)) for (const a of t.args) typeof a == "string" && o("Arguments", a, !1);
  if (Non(t.headers)) for (const a of Object.values(t.headers)) typeof a == "string" && o("Headers", a, !1);
  for (const [a, l] of Object.entries(n)) typeof l == "string" && !i(a) && o("Environment", l, !1);
  return Non(t.auth) && (typeof t.auth.CLIENT_ID == "string" && o("Client ID", t.auth.CLIENT_ID, !1), typeof t.auth.CLIENT_SECRET == "string" && o("Client Secret", t.auth.CLIENT_SECRET, !1)), s;
}
function CBI(t, e) {
  let n = t;
  for (const [i, r] of Object.entries(e)) r.trim() && (n = n.replaceAll(`<${i}>`, () => r).replaceAll(`\${${i}}`, () => r));
  return n.replace(/\$\{[A-Z][A-Z0-9_]+:-([^}]*)\}/g, (i, r) => r);
}
function TBI({
  plugin: t,
  scopeOptions: e,
  existingServers: n,
  onBack: i,
  onClose: r,
  onSubmitPlugin: s,
  fetchPluginMcpConfig: o
}) {
  const [a, l] = Umt(e[0]?.id ?? "user"),
    [c, u] = Umt(""),
    [d, h] = Umt(),
    [p, f] = Umt(),
    [g, _] = Umt(),
    [b, y] = Umt(),
    [S, k] = Umt(!0),
    [w, T] = Umt(!1),
    [I, A] = Umt({}),
    P = bBI(null),
    M = e.find(z => z.id === a) ?? e[0],
    N = $iu(() => {
      const z = new Set(n.filter(K => K.scopeOptionId === a).map(K => K.name.toLowerCase()));
      return t.mcpServers.filter(K => !z.has(K.name.toLowerCase()));
    }, [n, t.mcpServers, a]),
    O = N.some(z => z.name === c) ? c : N[0]?.name ?? "",
    U = $iu(() => !d || !O ? [] : kBI({
      configJson: d,
      serverName: O
    }), [d, O]),
    j = $iu(() => [...new Set(U.map(z => z.field))], [U]);
  K8b(() => {
    P.current?.focus({
      preventScroll: !0
    });
  }, []), K8b(() => {
    let z = !1;
    return _(void 0), k(!0), o(t.id).then(K => {
      z || (h(K.configJson), f(K.commitSha));
    }).catch(K => {
      z || _(K instanceof Error ? K.message : "Failed to load MCP plugin configuration.");
    }).finally(() => {
      z || k(!1);
    }), () => {
      z = !0;
    };
  }, [o, t.id]);
  const $ = z => {
      l(z), u(""), A({}), y(void 0);
    },
    H = z => {
      u(z), A({}), y(void 0);
    },
    W = async () => {
      if (w) return;
      if (!M) {
        y("No cloud MCP scope is available.");
        return;
      }
      if (!O) {
        y("All MCP servers from this plugin are already added.");
        return;
      }
      const z = {};
      for (const G of U) {
        const Y = I[G.name]?.trim();
        Y && (z[G.name] = Y);
      }
      let K = !1;
      try {
        T(!0), y(void 0), await s(M, {
          pluginId: t.id,
          commitSha: p,
          serverName: O,
          substitutions: Object.keys(z).length > 0 ? z : void 0
        }), K = !0, r();
      } catch (G) {
        y(G instanceof Error ? G.message : "Failed to add MCP servers from plugin.");
      } finally {
        K || T(!1);
      }
    };
  return SIe("div", {
    className: "cloud-mcp-add-modal cloud-mcp-add-modal--detail",
    children: [SIe("div", {
      className: "cloud-mcp-detail-top",
      children: [F7("div", {
        className: "cloud-mcp-add-modal-plugin-icon",
        children: Z8(t, 32)
      }), SIe("h3", {
        className: "cloud-mcp-detail-title",
        children: ["Add ", t.displayName, " MCP"]
      }), t.description ? F7("p", {
        className: "cloud-mcp-detail-description",
        children: t.description
      }) : null]
    }), SIe("div", {
      className: "cloud-mcp-detail-body",
      children: [e.length > 1 ? F7(Y8b, {
        disabled: w,
        id: "cloud-mcp-plugin-scope",
        label: "Access",
        onChange: $,
        options: e.map(z => ({
          value: z.id,
          label: z.label
        })),
        value: a
      }) : null, N.length > 1 ? F7(Y8b, {
        disabled: w,
        id: "cloud-mcp-plugin-server",
        label: "Type",
        onChange: H,
        options: N.map(z => ({
          value: z.name,
          label: z.name
        })),
        value: O
      }) : null, S ? SIe("div", {
        "aria-live": "polite",
        className: "cloud-mcp-add-modal-loading",
        role: "status",
        children: [F7(CB, {
          indeterminate: !0,
          size: "xs"
        }), F7("span", {
          children: "Loading plugin configuration..."
        })]
      }) : null, g ? F7("div", {
        className: "cloud-mcp-add-modal-error",
        role: "alert",
        children: g
      }) : null, !S && N.length === 0 && !g ? F7("div", {
        className: "cloud-mcp-add-modal-empty",
        children: "All MCP servers from this plugin are already added."
      }) : null, j.map(z => {
        const K = U.filter(Y => Y.field === z),
          G = [...new Set(K.filter(Y => Y.showTemplateContext).map(Y => Y.template))];
        return SIe("div", {
          className: "cloud-mcp-detail-form-row",
          children: [SIe("label", {
            className: "cloud-mcp-detail-form-label",
            children: [z, K.some(Y => Y.required) ? "*" : ""]
          }), F7("div", {
            className: "cloud-mcp-detail-form-control",
            children: SIe("div", {
              className: "cloud-mcp-add-modal-field-stack",
              children: [K.map(Y => F7("input", {
                "aria-label": `${z}: ${Y.name}`,
                className: "cloud-mcp-add-modal-input",
                disabled: w,
                onChange: Q => {
                  A(X => ({
                    ...X,
                    [Y.name]: Q.currentTarget.value
                  }));
                },
                placeholder: Y.name,
                value: I[Y.name] ?? ""
              }, Y.name)), G.length > 0 ? F7("div", {
                className: "cloud-mcp-add-modal-template-preview",
                children: G.map(Y => F7("code", {
                  className: "cloud-mcp-add-modal-template-code",
                  children: CBI(Y, I)
                }, Y))
              }) : null]
            })
          })]
        }, z);
      }), b ? F7("div", {
        className: "cloud-mcp-add-modal-error",
        role: "alert",
        children: b
      }) : null]
    }), SIe("div", {
      className: "cloud-mcp-detail-footer",
      children: [F7("div", {
        className: "cloud-mcp-detail-footer-left",
        children: SIe(Fn, {
          frame: "content",
          onClick: i,
          ref: P,
          size: "sm",
          style: {
            padding: 0
          },
          variant: "text",
          children: [F7("span", {
            className: ni.asClassName(yt.arrowLeft),
            style: {
              fontSize: "12px"
            }
          }), F7("span", {
            children: "Browse MCPs"
          })]
        })
      }), SIe("div", {
        className: "cloud-mcp-detail-footer-right",
        children: [F7(Fn, {
          disabled: w,
          onClick: r,
          size: "sm",
          variant: "secondary",
          children: "Cancel"
        }), SIe(Fn, {
          disabled: w || S || N.length === 0,
          onClick: () => void W(),
          size: "sm",
          variant: "primary",
          children: [w ? F7(CB, {
            indeterminate: !0,
            size: "xs"
          }) : null, "Add MCP"]
        })]
      })]
    }), F7("div", {
      className: "cloud-mcp-detail-dismiss",
      children: F7(xr.Close, {})
    })]
  });
}
function Y8b({
  label: t,
  id: e,
  value: n,
  disabled: i,
  onChange: r,
  options: s
}) {
  return SIe("div", {
    className: "cloud-mcp-detail-form-row",
    children: [F7("label", {
      className: "cloud-mcp-detail-form-label",
      htmlFor: e,
      children: t
    }), F7("div", {
      className: "cloud-mcp-detail-form-control",
      children: F7("select", {
        className: "cloud-mcp-add-modal-select",
        disabled: i,
        id: e,
        onChange: o => r(o.currentTarget.value),
        value: n,
        children: s.map(o => F7("option", {
          value: o.value,
          children: o.label
        }, o.value))
      })
    })]
  });
}
import { jsx as v9, jsxs as YQe } from "./react-runtime/react/esm-jsx-runtime-production.js";
var EBI = 2551;
function IBI(t, e) {
  if (t.installed !== e.installed) return t.installed ? 1 : -1;
  const n = t.plugin.curatedCategoryKeys?.some(r => r.toUpperCase() === "FEATURED"),
    i = e.plugin.curatedCategoryKeys?.some(r => r.toUpperCase() === "FEATURED");
  return n !== i ? Number(i) - Number(n) : t.plugin.displayName.localeCompare(e.plugin.displayName);
}
function xBI({
  isOpen: t,
  ...e
}) {
  return t ? v9(H1n, {
    startZIndex: EBI,
    children: v9(ABI, {
      ...e
    })
  }) : null;
}
function ABI({
  scopeOptions: t,
  existingServers: e,
  returnFocusRef: n,
  onClose: i,
  onSubmitCustom: r,
  onSubmitPlugin: s,
  prefetchedPlugins: o,
  usePluginInstallFlow: a,
  onInstallPlugin: l,
  onSaveInstallVariables: c,
  teamMarketplaceOptions: u,
  onConfirmTeamMarketplaces: d,
  dependencies: h
}) {
  const [p, f] = oHn({
      kind: "browse"
    }),
    [g, _] = oHn(""),
    [b, y] = oHn({
      isLoading: !0
    }),
    [S, k] = oHn(0),
    [w, T] = oHn(!0),
    [I, A] = oHn(),
    P = jiu(!1),
    M = jiu(null),
    N = jiu(null),
    O = t.find(G => G.scope === "team"),
    U = O === void 0 ? void 0 : /^Team \((.*)\)$/.exec(O.label)?.[1] ?? O.label,
    j = t.length === 0 ? ["user"] : [...new Set(t.map(G => G.scope))],
    $ = h.getUserEmail,
    H = h.fetchMarketplacePlugins;
  jJs(() => {
    let G = !1;
    return $().then(Y => {
      G || A(Y);
    }), () => {
      G = !0;
    };
  }, [$]), jJs(() => {
    let G = !1;
    const Y = new AbortController();
    return H(Y.signal).then(Q => {
      G || y({
        plugins: Q,
        isLoading: !1
      });
    }).catch(Q => {
      G || y({
        isLoading: !1,
        error: Q instanceof Error ? Q.message : "Failed to load marketplace MCP servers."
      });
    }), () => {
      G = !0, Y.abort();
    };
  }, [H, S]), jJs(() => {
    p.kind === "browse" && M.current?.focus();
  }, [p.kind]), jJs(() => {
    if (p.kind !== "pluginInstall") return;
    Array.from(N.current?.querySelectorAll("button") ?? []).find(Y => Y.textContent?.trim() === "Browse MCPs")?.focus({
      preventScroll: !0
    });
  }, [p.kind]);
  const W = () => {
      P.current = !0, T(!1);
    },
    z = fBI(() => {
      const G = g.trim().toLowerCase();
      let Y = b.plugins ?? o ?? [];
      const Q = new Set(e.map(X => X.name.toLowerCase()));
      return G.length > 0 && (Y = Y.filter(X => X.displayName.toLowerCase().includes(G) || (X.description ?? "").toLowerCase().includes(G))), Y.map(X => ({
        plugin: X,
        installed: X.mcpServers.some(ee => Q.has(ee.name.toLowerCase()))
      })).sort(IBI);
    }, [e, b.plugins, o, g]);
  let K;
  switch (p.kind) {
    case "browse":
      K = YQe("div", {
        className: "cloud-mcp-add-modal cloud-mcp-add-modal--browse",
        children: [v9("div", {
          className: "cloud-mcp-marketplace-header",
          children: v9("h3", {
            className: "cloud-mcp-marketplace-title",
            children: "Browse MCPs"
          })
        }), v9("div", {
          className: "cloud-mcp-marketplace-search",
          children: YQe("div", {
            className: "cloud-mcp-marketplace-search-shell",
            children: [v9("span", {
              className: `cloud-mcp-marketplace-search-icon ${ni.asClassName(yt.search)}`
            }), v9("input", {
              "aria-label": "Search MCPs",
              className: "cloud-mcp-marketplace-search-input",
              onChange: G => {
                _(G.currentTarget.value);
              },
              placeholder: "Search anything",
              ref: M,
              type: "text",
              value: g
            })]
          })
        }), YQe("div", {
          className: "cloud-mcp-marketplace-scroll",
          children: [b.isLoading ? YQe("div", {
            "aria-live": "polite",
            className: "cloud-mcp-marketplace-loading",
            role: "status",
            children: [v9(CB, {
              indeterminate: !0,
              size: "xs"
            }), v9("span", {
              children: "Loading plugins..."
            })]
          }) : null, !b.isLoading && b.error ? YQe("div", {
            className: "cloud-mcp-add-modal-error",
            role: "alert",
            children: [v9("span", {
              children: b.error
            }), v9(Fn, {
              onClick: () => {
                y({
                  isLoading: !0
                }), k(G => G + 1);
              },
              size: "sm",
              variant: "text",
              children: "Retry"
            })]
          }) : null, YQe("div", {
            className: "cloud-mcp-marketplace-grid cloud-mcp-marketplace-grid--two-line",
            children: [YQe("button", {
              className: "cloud-mcp-marketplace-custom-card",
              onClick: () => f({
                kind: "custom"
              }),
              type: "button",
              children: [v9("div", {
                className: "cloud-mcp-marketplace-custom-card-icon",
                children: v9("span", {
                  className: ni.asClassName(yt.add)
                })
              }), YQe("div", {
                className: "cloud-mcp-marketplace-custom-card-body",
                children: [v9("span", {
                  className: "cloud-mcp-marketplace-custom-card-title",
                  children: "Custom MCP"
                }), v9("span", {
                  className: "cloud-mcp-marketplace-custom-card-subtitle",
                  children: "Add your own MCP server"
                })]
              })]
            }), z.map(G => YQe("div", {
              className: "cloud-mcp-marketplace-plugin-card",
              children: [v9(eHk, {
                iconSize: 40,
                metaSize: "md",
                onClick: () => {
                  if (a === !0 && !G.installed && l !== void 0) {
                    f({
                      kind: "pluginInstall",
                      plugin: G.plugin
                    });
                    return;
                  }
                  f({
                    kind: "plugin",
                    plugin: G.plugin
                  });
                },
                plugin: G.plugin,
                titleSize: "md"
              }), G.installed ? v9("span", {
                className: "cloud-mcp-marketplace-installed-label",
                children: "Installed"
              }) : null]
            }, G.plugin.id))]
          })]
        }), v9("div", {
          className: "cloud-mcp-detail-dismiss",
          children: v9(xr.Close, {})
        })]
      });
      break;
    case "custom":
      K = v9(_BI, {
        existingServers: e,
        onBack: () => f({
          kind: "browse"
        }),
        onClose: W,
        onSubmitCustom: r,
        scopeOptions: t
      });
      break;
    case "plugin":
      K = v9(TBI, {
        existingServers: e,
        fetchPluginMcpConfig: h.fetchPluginMcpConfig,
        onBack: () => f({
          kind: "browse"
        }),
        onClose: W,
        onSubmitPlugin: s,
        plugin: p.plugin,
        scopeOptions: t
      }, p.plugin.id);
      break;
    case "pluginInstall":
      K = l === void 0 ? null : v9("div", {
        className: "cloud-mcp-add-modal cloud-mcp-add-modal--detail",
        ref: N,
        children: YQe(jat.Flow, {
          onClose: W,
          plugin: p.plugin,
          children: [v9(jat.ScopeStep, {
            cancelLabel: "Browse MCPs",
            confirmAction: async G => {
              if (G.scope === "team" && G.marketplaceIds.length > 0 && d !== void 0) return {
                marketplaceIds: await d(p.plugin, G.marketplaceIds, G.installMode)
              };
              if (G.scope === "project") throw new Error("Project plugin installs are not available from Cloud MCPs.");
              await l(p.plugin, G.scope);
            },
            onCancel: () => f({
              kind: "browse"
            }),
            scopeOptions: j,
            teamMarketplaces: u && u.length > 0 ? [...u] : void 0,
            teamName: U,
            userEmail: I
          }), c !== void 0 && v9(jat.ConfigureStep, {
            connectAction: h.authenticatePluginAfterSave,
            saveAction: (G, Y) => c(p.plugin, G, Y)
          })]
        })
      }, p.plugin.id);
      break;
    default:
      K = p;
  }
  return v9(xr, {
    "aria-label": p.kind === "browse" ? "Browse MCPs" : "Cloud MCP",
    backdropClassName: "cloud-mcp-modal-backdrop",
    className: "cloud-mcp-modal-root",
    "data-block-global-shortcuts": "Escape",
    initialFocus: p.kind === "browse" ? M : 0,
    lockScroll: !1,
    onOpenChange: G => {
      G || W();
    },
    onTransitionStatusChange: G => {
      G === "unmounted" && P.current && (P.current = !1, i());
    },
    open: w,
    returnFocus: n,
    style: {
      width: p.kind === "browse" ? "min(920px, calc(100vw - 48px))" : "min(520px, calc(100vw - 48px))",
      padding: "20px",
      borderRadius: "8px",
      border: "1px solid var(--vscode-commandCenter-inactiveBorder)",
      opacity: 1
    },
    transitionDuration: 150,
    children: K
  });
}
E(), Rt(), hr(), Mu(), Aze(), LEt(), fNn(), TQt(), E(), xyl(), Rt();
function RBI(t, e) {
  const n = e.name.trim();
  if (n.length === 0) throw new Error("Name is required.");
  const i = lps(t);
  if (XGr(n, Object.keys(i), void 0)) throw new Error(`A server named "${n}" already exists.`);
  return ka0({
    ...i,
    [n]: PGe(e)
  });
}
zAi(), jbe();
async function PBI(t, e, n) {
  const i = await t.addMcpServer(new Kcs({
    name: e.name.trim(),
    serverConfigJson: JSON.stringify(PGe(e)),
    surface: M4e.AUTOMATIONS
  }));
  switch (i.result.case) {
    case "added":
      return i.result.value.name;
    case "refused":
      {
        const r = i.result.value;
        if (r.reason !== vAi.URL_TAKEN || r.existingServerName === "") throw new Error(r.message);
        const s = (await n()).find(o => !o.isTeamServer && o.name === r.existingServerName);
        throw s === void 0 ? new Error(r.message) : s.enabled ? new Error(`"${s.name}" is already on your Cursor account with this URL. Pick it from the list for this automation.`) : new Error(`"${s.name}" is already on your Cursor account with this URL, but it's turned off. Once it's on, pick it from the list for this automation.`);
      }
    default:
      throw new Error("Could not add the MCP server.");
  }
}
function MBI(t) {
  switch (t) {
    case tie.DEFAULT:
    case tie.REQUIRED:
    case tie.OPTIONAL:
      return t;
    default:
      return tie.OPTIONAL;
  }
}
function DBI(t) {
  const e = mNn(t.cursorAuthenticationService),
    n = async u => {
      const d = await t.cursorAuthenticationService.dashboardClient();
      u?.throwIfAborted();
      const h = await d.getAvailableMcpServers({}, u ? {
        signal: u
      } : void 0);
      return VJk((h.servers ?? []).map(Ffl));
    },
    i = async u => {
      if (!t.cursorAuthenticationService.isAuthenticated()) return {
        scopeOptions: aAf([]),
        existingServers: [],
        teamMarketplaceOptions: []
      };
      const [d, h] = await Promise.all([n(u).catch(() => []), qJk(t.cursorAuthenticationService, u).catch(() => ({
        teams: [],
        teamServerIdsByName: new Map()
      }))]);
      u.throwIfAborted();
      const p = await zJk(t.cursorAuthenticationService, u).catch(() => []);
      u.throwIfAborted();
      const f = aAf(h.teams);
      return {
        scopeOptions: f,
        existingServers: QJk(d, f, h.teamServerIdsByName),
        teamMarketplaceOptions: p
      };
    },
    r = async u => {
      let d = u.server.name;
      if (u.scopeOption.scope === "user" && u.server.type === "HTTP" && t.mcpToolClient !== void 0) d = await PBI(await t.mcpToolClient(), u.server, () => n());else {
        const h = await t.cursorAuthenticationService.dashboardClient(),
          p = XJk(u.scopeOption),
          f = await h.getMcpConfig({
            ...p,
            redactSecrets: !0
          }),
          g = RBI(f.configJson, u.server);
        await h.setMcpConfig({
          ...p,
          configJson: g
        });
      }
      return await t.refreshServersAndMetadata?.(), TAf({
        name: d,
        url: u.server.type === "HTTP" ? u.server.url : void 0
      }), QPe(), d;
    },
    s = async (u, d) => {
      await (await t.cursorAuthenticationService.dashboardClient()).addMcpServersFromPlugin({
        pluginId: BigInt(d.pluginId),
        scope: u.scope,
        ...(u.teamId !== void 0 ? {
          teamId: u.teamId
        } : {}),
        ...(d.commitSha ? {
          commitSha: d.commitSha
        } : {}),
        serverName: d.serverName,
        ...(d.substitutions ? {
          substitutions: d.substitutions
        } : {}),
        oauthRedirectUri: llt(t.productService.urlProtocol, !1)
      }), await t.refreshServersAndMetadata?.(), QPe();
    },
    o = async (u, d) => {
      await T20({
        grpcProvider: e,
        pluginsProviderService: t.pluginsProviderService,
        cursorAuthenticationService: t.cursorAuthenticationService,
        workspaceCollectionService: t.workspaceCollectionService,
        workspaceContextService: t.workspaceContextService,
        isGlass: t.isGlass,
        plugin: u,
        scope: d,
        loggerName: "CloudMcpAddModal"
      }), await t.refreshServersAndMetadata?.(), QPe();
    },
    a = async (u, d, h) => {
      if (h.scope === "team") {
        if (h.marketplaceIds.length === 0) throw new Error("No team marketplace selected for plugin configuration.");
        const p = await t.cursorAuthenticationService.dashboardClient(),
          g = (await Promise.all(h.marketplaceIds.map(_ => p.setTeamMarketplacePluginPolicyVariables({
            marketplaceId: BigInt(_),
            pluginId: BigInt(u.id),
            variables: _h.fromJson(d)
          })))).find(_ => _.authUrl)?.authUrl;
        t.sharepointConnectEnabled === !0 && g && globalThis.open(g, "_blank", "noopener,noreferrer");
      } else {
        await e.updateUserPluginInstall({
          pluginId: BigInt(u.id),
          variables: _h.fromJson(d)
        });
        const p = t.pluginsProviderService.pluginsCache.get()?.installedPlugins;
        if (p) {
          const f = p.findIndex(g => g.plugin.id === u.id);
          if (f !== -1) {
            const g = [...p],
              _ = g[f];
            _ !== void 0 && (g[f] = {
              ..._,
              configuredVariables: d
            }, t.pluginsProviderService.setCachedPlugins({
              installedPlugins: g
            }));
          }
        }
        t.pluginsProviderService.notifyPluginsChangedWithoutRefetch();
      }
      await t.refreshServersAndMetadata?.(), QPe();
    },
    l = async u => {
      const d = await t.cursorAuthenticationService.dashboardClient(),
        h = [];
      for (const p of u) {
        if (p !== Bfl) {
          h.push(p);
          continue;
        }
        const f = t.cursorAuthenticationService.getTeamId();
        if (f === void 0) throw new Error("No team selected.");
        const g = await d.getOrCreateDefaultTeamMarketplace({
          teamId: f
        });
        h.push(String(g.marketplaceId));
      }
      return h;
    };
  return {
    load: i,
    submitCustom: r,
    submitPlugin: s,
    installPlugin: o,
    savePluginInstallVariables: a,
    confirmTeamMarketplaces: async (u, d, h, p) => {
      const f = await t.cursorAuthenticationService.dashboardClient(),
        g = await l(d),
        b = (await Promise.allSettled(g.map(async y => {
          const k = (await f.listMarketplacePlugins({
            marketplaceId: BigInt(y),
            excludeCloudAgentPlugins: !1
          })).plugins.filter(w => String(w.id) !== u.id).map(w => ({
            pluginId: w.id,
            installMode: MBI(w.teamMarketplaceInstallMode)
          }));
          k.push({
            pluginId: BigInt(u.id),
            installMode: hkf(h) ?? tie.OPTIONAL
          }), await f.setTeamMarketplacePluginPolicies({
            marketplaceId: BigInt(y),
            policies: k
          });
        }))).map((y, S) => y.status === "rejected" ? g[S] : void 0).filter(y => y !== void 0);
      if (b.length > 0) {
        const y = b.map(S => {
          const k = p.find(w => w.id === S);
          return k?.displayName ?? k?.name ?? S;
        }).join(", ");
        throw new Error(`Failed to add plugin to ${b.length === 1 ? "marketplace" : "marketplaces"}: ${y}`);
      }
      return await t.refreshServersAndMetadata?.(), QPe(), g;
    }
  };
}
zAi(), Ss(), I2(), jRn(), Rs(), yR(), ao(), zd(), pN(), Nc(), wr(), Gs(), kc(), au();
import { jsx as NBI } from "./react-runtime/react/esm-jsx-runtime-production.js";
var LBI = {
  scopeOptions: [{
    id: "user",
    label: "Myself",
    scope: "user"
  }],
  existingServers: [],
  teamMarketplaceOptions: []
};
function OBI(t) {
  const e = hBI(48),
    {
      workspace: n,
      returnFocusRef: i,
      onServerAdded: r,
      onClosed: s
    } = t,
    o = _l("team_marketplace_mcps"),
    a = _l("sharepoint_team_connector"),
    l = yb("mcp_customize_add_server", !0),
    c = ji(n, Zr),
    u = Qe(ts),
    d = Qe(CKt),
    h = ji(n, cs),
    p = ji(n, Iw),
    f = ji(n, $r),
    g = ji(n, oc),
    _ = ji(n, Gx),
    b = ji(n, _c),
    y = Qe(i0),
    S = ji(n, kr),
    k = su(r),
    w = su(s),
    T = h.isGlass === !0;
  let I;
  e[0] !== l || e[1] !== u || e[2] !== d || e[3] !== _ || e[4] !== b || e[5] !== a || e[6] !== T || e[7] !== y || e[8] !== S ? (I = DBI({
    cursorAuthenticationService: u,
    isGlass: T,
    pluginsProviderService: _,
    productService: b,
    workspaceCollectionService: y,
    workspaceContextService: S,
    sharepointConnectEnabled: a,
    ...(l ? {
      mcpToolClient: () => d.client()
    } : {})
  }), e[0] = l, e[1] = u, e[2] = d, e[3] = _, e[4] = b, e[5] = a, e[6] = T, e[7] = y, e[8] = S, e[9] = I) : I = e[9];
  const A = I,
    [P, M] = mBI(LBI);
  let N, O;
  e[10] !== A ? (N = () => {
    const te = new AbortController();
    return A.load(te.signal).then(ie => {
      te.signal.aborted || M(ie);
    }).catch(FBI), () => {
      te.abort();
    };
  }, O = [A], e[10] = A, e[11] = N, e[12] = O) : (N = e[11], O = e[12]), pBI(N, O);
  let U;
  e[13] !== c || e[14] !== u || e[15] !== p || e[16] !== f || e[17] !== g || e[18] !== _ ? (U = ZJk({
    analyticsService: c,
    cursorAuthenticationService: u,
    mcpService: p,
    notificationService: f,
    openerService: g,
    pluginsProviderService: _
  }), e[13] = c, e[14] = u, e[15] = p, e[16] = f, e[17] = g, e[18] = _, e[19] = U) : U = e[19];
  const j = U;
  let $;
  e[20] !== _.pluginsCache ? ($ = () => _.pluginsCache, e[20] = _.pluginsCache, e[21] = $) : $ = e[21];
  const W = $M($)?.allMarketplacePlugins;
  let z;
  e[22] !== W ? (z = oAf(W), e[22] = W, e[23] = z) : z = e[23];
  const K = z;
  let G;
  e[24] !== P.teamMarketplaceOptions || e[25] !== A ? (G = (te, ie, re) => A.confirmTeamMarketplaces(te, ie, re, P.teamMarketplaceOptions), e[24] = P.teamMarketplaceOptions, e[25] = A, e[26] = G) : G = e[26];
  let Y;
  e[27] !== A || e[28] !== k ? (Y = async (te, ie) => {
    await A.installPlugin(te, ie);
    for (const re of te.mcpServers) k(re.name);
  }, e[27] = A, e[28] = k, e[29] = Y) : Y = e[29];
  let Q, X;
  e[30] !== A || e[31] !== k ? (Q = async te => {
    k(await A.submitCustom(te));
  }, X = async (te, ie) => {
    await A.submitPlugin(te, ie), k(ie.serverName);
  }, e[30] = A, e[31] = k, e[32] = Q, e[33] = X) : (Q = e[32], X = e[33]);
  let ee;
  return e[34] !== w || e[35] !== P.existingServers || e[36] !== P.scopeOptions || e[37] !== P.teamMarketplaceOptions || e[38] !== j || e[39] !== A.savePluginInstallVariables || e[40] !== K || e[41] !== i || e[42] !== Y || e[43] !== Q || e[44] !== X || e[45] !== G || e[46] !== o ? (ee = NBI(xBI, {
    dependencies: j,
    existingServers: P.existingServers,
    isOpen: !0,
    onClose: w,
    onConfirmTeamMarketplaces: G,
    onInstallPlugin: Y,
    onSaveInstallVariables: A.savePluginInstallVariables,
    onSubmitCustom: Q,
    onSubmitPlugin: X,
    prefetchedPlugins: K,
    returnFocusRef: i,
    scopeOptions: P.scopeOptions,
    teamMarketplaceOptions: P.teamMarketplaceOptions,
    usePluginInstallFlow: o
  }), e[34] = w, e[35] = P.existingServers, e[36] = P.scopeOptions, e[37] = P.teamMarketplaceOptions, e[38] = j, e[39] = A.savePluginInstallVariables, e[40] = K, e[41] = i, e[42] = Y, e[43] = Q, e[44] = X, e[45] = G, e[46] = o, e[47] = ee) : ee = e[47], ee;
}
function FBI() {}
E();
import { c as BBI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { PlatformTestModalShell as UBI } from "./workbench.anysphere-ui-automations.js";
import { useAutomationsNavigate as jBI } from "./workbench.anysphere-ui-automations.js";
import { SharedBranchPicker as $BI, SharedRepositoryPicker as HBI } from "./workbench.anysphere-ui-automations.js";
iDt(), E(), xh(), Hu(), jc(), pf(), Rs(), Nc(), fk();
import { c as WBI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as GBI } from "./workbench.anysphere-ui-automations.js";
import { isHiddenNoRepoAutomationEnvironment as qBI } from "./workbench.anysphere-ui-automations.js";