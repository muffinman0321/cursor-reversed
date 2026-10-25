function T__(e) {
  const {
      plugin: t,
      isInstalled: n,
      primaryInstallScope: i,
      enabledInstallScopes: r,
      configuredVariables: s,
      hasTeamConfiguredVariables: o,
      teamTeammateInstallCount: a,
      teamName: c,
      userEmail: l,
      workspaceName: u,
      scopeOptions: h,
      localProjects: p,
      installedLocalProjectIds: g,
      mcpChatState: f,
      glass: v,
      analyticsLocation: b,
      openInstallModalRequestId: y,
      tags: w,
      disableUninstall: E,
      disableUninstallHintText: x,
      installBlockedReason: A,
      inlineHeaderActions: M,
      compactLayout: D,
      portalContainer: L,
      onInstall: O,
      onUninstall: F,
      onUninstallScope: H,
      confirmUninstall: B,
      onSaveInstallVariables: G,
      onAuthenticateAfterSave: j,
      onInstallToProject: q,
      onUninstallFromProject: z,
      onOpenComponentSource: Y,
      onAuthenticateMcpServer: Z,
      onConfigurePluginMcpServer: X,
      resolveMcpManageServer: K,
      mcpManageActions: Q,
      onTryInChat: te,
      onOpenInChat: ee,
      onAnalyticsEvent: ne,
      onNotifyError: oe
    } = e,
    ce = w?.imported === !0,
    le = w?.local === !0,
    ue = w?.extension === !0,
    de = w?.userSettings === !0,
    pe = ce || le || ue || de,
    fe = w0o(() => Z_u(t, Ss => K?.(Ss)?.iconUrl), [t, K]),
    [me, Ce] = Gte(!1),
    [ye, ke] = Gte(void 0),
    [Re, Ne] = Gte(!1),
    [Ke, qe] = Gte(!1),
    [je, it] = Gte(0),
    [Ge, Xe] = Gte(!1),
    [Be, dt] = Gte(!1),
    [et, Qe] = Gte({}),
    [lt, xe] = Gte(!0),
    [rt, Ue] = Gte(!1),
    [mt, at] = Gte(!1),
    [Je, ht] = Gte(!1),
    [Ot, Tt] = Gte(!1),
    [Wt, Ht] = Gte(void 0),
    Pt = C0o(null),
    Kt = C0o(null),
    gt = C0o(0),
    st = Wqt((Ss, la) => {
      const xn = Ss.sourceUrl?.trim();
      xn && !s6i(xn) || Y(t, Ss, la);
    }, [Y, t]),
    [tt, St] = Gte(t.id);
  tt !== t.id && (St(t.id), gt.current += 1, Kt.current !== null && (window.clearInterval(Kt.current), Kt.current = null), at(!1), Xe(!1), Ne(!1), qe(!1), it(0), Ce(!1), Ht(void 0)), y !== void 0 && y !== ye && (ke(y), Ce(!0));
  const kt = Re || Ke,
    bt = n || Ge,
    Bt = w0o(() => v6i(t) !== void 0 && G !== void 0, [t, G]),
    Xt = (p?.length ?? 0) > 0,
    tn = r ? r.team : i === "team",
    ln = r ? !!(r.team && !r.user && !r.project) : i === "team",
    an = tn && Bt && (o ?? !1),
    pn = w0o(() => f__(t), [t]),
    In = pn.some(Ss => Ss.label === "MCPs"),
    Nn = f.showRowAuthCtas && In,
    Ln = TCv(t),
    Ni = g__(a),
    Hi = t.publisher?.displayName?.trim(),
    Qn = t.publisher?.isUserOwned === !0 ? "person" : "briefcase",
    Bn = t.publisher?.isVerified === !0,
    Ti = t.version?.trim(),
    cr = t.homepageUrl?.trim(),
    _r = t.manifestRepositoryUrl?.trim(),
    Qr = cr && s6i(cr) ? cr : void 0,
    Dr = _r && s6i(_r) ? _r : void 0,
    si = M === !0,
    Pr = D === !0,
    Tr = Wqt(() => {
      Kt.current !== null && (window.clearInterval(Kt.current), Kt.current = null);
    }, []);
  GJi(() => () => {
    gt.current += 1, Tr();
  }, [Tr]), GJi(() => {
    n ? Xe(!0) : kt || Xe(!1);
  }, [n, kt]), GJi(() => {
    if (mt) return;
    if (!n) {
      if (Ge) return;
      xe(!1), Ue(!1);
      return;
    }
    const Ss = i === "user",
      la = oit.get(t.id),
      xn = r?.user ?? (i === "project" ? la?.user ?? Ss : Ss),
      An = r?.project ?? (i === "project" ? la?.project ?? !0 : la?.project ?? !1);
    xe(xn), Ue(An);
  }, [mt, n, Ge, i, r, t.id]), GJi(() => {
    if (!Ot) return;
    const Ss = xn => {
        const An = xn.target;
        Pt.current && An instanceof Node && !Pt.current.contains(An) && Tt(!1);
      },
      la = xn => {
        xn.key === "Escape" && Tt(!1);
      };
    return document.addEventListener("mousedown", Ss, !0), document.addEventListener("keydown", la, !0), () => {
      document.removeEventListener("mousedown", Ss, !0), document.removeEventListener("keydown", la, !0);
    };
  }, [Ot]);
  const wr = Wqt(async (Ss, la, xn) => {
      if (Re || Ke) return;
      const An = gt.current + 1;
      gt.current = An;
      const Jn = () => gt.current === An;
      qe(!1), Ne(!0), it($kh), Tr(), Kt.current = window.setInterval(() => {
        it(or => {
          if (!Jn() || or >= WJi) return or;
          const $n = WJi - or,
            vi = Math.max(.7, $n * .12);
          return Math.min(WJi, or + vi);
        });
      }, Hkh);
      try {
        if (await O(Ss, la, xn ? {
          selectedProjectId: xn
        } : void 0), !Jn() || (Tr(), Ne(!1), qe(!0), it(100), await new Promise($n => {
          window.setTimeout($n, Wkh);
        }), !Jn())) return;
        Xe(!0), la === "project" && !xn ? (xe(!1), Ue(!0)) : la === "user" && (xe(!0), Ue(!1));
      } catch (or) {
        if (console.error("Failed to install marketplace plugin", or), !Jn()) return;
        Tr(), Ne(!1), qe(!1), it(0), oe?.({
          operation: "install",
          pluginDisplayName: Ss.displayName,
          error: or
        });
        return;
      }
      qe(!1), it(0);
    }, [Re, Ke, Tr, O, oe]),
    gs = Wqt(async Ss => {
      if (pe || Je) return;
      const la = lt,
        xn = rt,
        An = Ge,
        Jn = Ss === "myself" ? la : xn,
        or = Ss === "myself" ? xn : la,
        $n = !!r?.team,
        vi = Ss === "myself" ? "user" : "project";
      if (!(Jn && Ss === "myself" && B !== void 0 && (dt(!1), !(await B(t))))) {
        at(!0), ht(!0);
        try {
          if (Jn) {
            if (!or && !$n) {
              xe(!1), Ue(!1), Xe(!1), await F(t), dt(!1);
              return;
            }
            Ss === "myself" ? xe(!1) : Ue(!1), H && (await H(t, vi));
            const no = oit.get(t.id);
            oit.set(t.id, {
              user: Ss === "myself" ? !1 : no?.user ?? la,
              project: Ss === "project" ? !1 : no?.project ?? xn
            });
            return;
          }
          if (Ss === "myself") {
            xe(!0), await O(t, "user"), ne?.("marketplace.plugin_scope_added", {
              pluginName: t.name,
              scope: "user",
              location: b
            });
            const no = oit.get(t.id);
            oit.set(t.id, {
              user: !0,
              project: no?.project ?? xn
            });
          } else {
            Ue(!0), await O(t, "project"), ne?.("marketplace.plugin_scope_added", {
              pluginName: t.name,
              scope: "project",
              location: b
            });
            const no = oit.get(t.id);
            oit.set(t.id, {
              user: no?.user ?? la,
              project: !0
            });
          }
        } catch (no) {
          xe(la), Ue(xn), Xe(An), oe?.({
            operation: Jn ? "uninstall" : "install",
            pluginDisplayName: t.displayName,
            error: no
          });
        } finally {
          ht(!1);
        }
      }
    }, [pe, Je, lt, rt, Ge, r, t, F, H, B, O, oe, ne, b]),
    Er = Wqt(async () => {
      if (!(B !== void 0 && !(await B(t)))) {
        Xe(!1);
        try {
          await F(t);
        } catch (Ss) {
          oe?.({
            operation: "uninstall",
            pluginDisplayName: t.displayName,
            error: Ss
          });
        }
      }
    }, [B, F, t, oe]),
    so = Ss => et[Ss] === !0,
    ss = Ss => so(Ss.label) ? Ss.items : Ss.items.slice(0, S0o),
    ra = Ss => so(Ss.label) ? 0 : Math.max(0, Ss.items.length - S0o),
    Vo = Ss => {
      Qe(la => ({
        ...la,
        [Ss]: !0
      }));
    },
    li = Wqt(async Ss => {
      if (pe || Je) return;
      const la = g?.has(Ss.id) ?? !1;
      ht(!0);
      try {
        la ? await z?.(t, Ss.id) : await q?.(t, Ss.id);
      } catch (xn) {
        oe?.({
          operation: la ? "uninstall" : "install",
          pluginDisplayName: t.displayName,
          error: xn
        });
      } finally {
        ht(!1);
      }
    }, [pe, Je, g, t, q, z, oe]),
    gr = () => {
      kt || (ne?.("marketplace.plugin_install_leadup", {
        action: "add_to_cursor_clicked",
        pluginName: t.name,
        location: b
      }), Ce(!0));
    },
    es = () => {
      Nn ? te(t) : ee(t);
    },
    Ra = () => {
      Ht("configure"), Ce(!0);
    },
    _c = Ss => {
      Ss.stopPropagation(), an || Tt(la => !la);
    },
    ji = f.tryInChatBusy || Nn && f.detailMcpAuthPending,
    hr = Nn && f.detailMcpAuthPending ? "Authenticating\u2026" : f.tryInChatBusy ? "Opening\u2026" : "Try in Chat",
    Gi = E === !0 ? x ?? (ue ? Gkh : k0o) : void 0,
    bs = {
      "--ui-plugin-detail-view-add-progress": `${je}`
    },
    qo = () => {
      const Ss = {
          0: {
            className: "cursor-ui-1cfmmib cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1qab1bc cursor-ui-1y8v6su cursor-ui-1a02dak cursor-ui-13a6bvl cursor-ui-k884or cursor-ui-1n2onr6 cursor-ui-1vjfegm cursor-ui-ezivpi"
          },
          4: {
            className: "cursor-ui-1cfmmib cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1qab1bc cursor-ui-1y8v6su cursor-ui-1a02dak cursor-ui-13a6bvl cursor-ui-1n2onr6 cursor-ui-1vjfegm cursor-ui-ezivpi cursor-ui-xhr3t"
          },
          2: {
            className: "cursor-ui-1cfmmib cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1y8v6su cursor-ui-1a02dak cursor-ui-13a6bvl cursor-ui-k884or cursor-ui-1n2onr6 cursor-ui-1vjfegm cursor-ui-ezivpi cursor-ui-1lqcxt8"
          },
          6: {
            className: "cursor-ui-1cfmmib cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1y8v6su cursor-ui-1a02dak cursor-ui-13a6bvl cursor-ui-1n2onr6 cursor-ui-1vjfegm cursor-ui-ezivpi cursor-ui-xhr3t cursor-ui-1lqcxt8"
          },
          1: {
            className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1y8v6su cursor-ui-1a02dak cursor-ui-k884or cursor-ui-1n2onr6 cursor-ui-1vjfegm cursor-ui-ezivpi cursor-ui-gopf35 cursor-ui-12fk4p8 cursor-ui-98rzlu cursor-ui-euugli cursor-ui-s83m0k cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b cursor-ui-13a6bvl"
          },
          5: {
            className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1y8v6su cursor-ui-1a02dak cursor-ui-1n2onr6 cursor-ui-1vjfegm cursor-ui-ezivpi cursor-ui-xhr3t cursor-ui-gopf35 cursor-ui-12fk4p8 cursor-ui-98rzlu cursor-ui-euugli cursor-ui-s83m0k cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b cursor-ui-13a6bvl"
          },
          3: {
            className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1y8v6su cursor-ui-1a02dak cursor-ui-k884or cursor-ui-1n2onr6 cursor-ui-1vjfegm cursor-ui-ezivpi cursor-ui-gopf35 cursor-ui-12fk4p8 cursor-ui-98rzlu cursor-ui-euugli cursor-ui-s83m0k cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b cursor-ui-13a6bvl"
          },
          7: {
            className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1y8v6su cursor-ui-1a02dak cursor-ui-1n2onr6 cursor-ui-1vjfegm cursor-ui-ezivpi cursor-ui-xhr3t cursor-ui-gopf35 cursor-ui-12fk4p8 cursor-ui-98rzlu cursor-ui-euugli cursor-ui-s83m0k cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b cursor-ui-13a6bvl"
          }
        }[!!v << 2 | !!Pr << 1 | !!si << 0],
        la = {
          0: {
            className: "cursor-ui-1n2onr6 cursor-ui-htitgo"
          },
          1: {
            className: "cursor-ui-1n2onr6 cursor-ui-htitgo cursor-ui-16ydxro cursor-ui-l010v5"
          }
        }[!!v << 0],
        xn = {
          className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-1jnr06f"
        },
        An = {
          className: "cursor-ui-78zum5 cursor-ui-1mh7f6w cursor-ui-1us6l5c cursor-ui-1v06k4l"
        },
        Jn = {
          0: {
            className: "cursor-ui-1n2onr6 cursor-ui-c8icb0 cursor-ui-b3r6kr cursor-ui-1cpjm7i cursor-ui-1hmns74 cursor-ui-xx281p cursor-ui-gu12d cursor-ui-12d56wv cursor-ui-6hr8qo cursor-ui-124lp2h cursor-ui-kk1bqk cursor-ui-1j7sxfd cursor-ui-1790gqu cursor-ui-1jsbol1 cursor-ui-2hztxu"
          },
          1: {
            className: "cursor-ui-1n2onr6 cursor-ui-c8icb0 cursor-ui-b3r6kr cursor-ui-1cpjm7i cursor-ui-1hmns74 cursor-ui-xx281p cursor-ui-gu12d cursor-ui-12d56wv cursor-ui-6hr8qo cursor-ui-kk1bqk cursor-ui-1j7sxfd cursor-ui-1790gqu cursor-ui-1jsbol1 cursor-ui-2hztxu cursor-ui-t0e3qv cursor-ui-47corl cursor-ui-1v8p93f cursor-ui-he5wa1 cursor-ui-16stqrj cursor-ui-1g4hjc cursor-ui-1obv6hi"
          }
        }[!!kt << 0];
      return LA("div", {
        className: ri("ui-plugin-detail-view__header-actions", v && "ui-plugin-detail-view__header-actions--glass", Ss.className, Gqt()),
        style: Ss.style,
        children: [bt && !kt ? LA(qkh, {
          children: [cv(Sr, {
            variant: "text",
            frame: "content",
            disabled: E === !0,
            title: Gi,
            onClick: () => {
              Er();
            },
            children: "Uninstall"
          }), cv("div", {
            className: ri("ui-plugin-detail-view__private-button-wrap", la.className, Gqt()),
            style: la.style,
            children: cv(i8, {
              root: L ?? null,
              children: LA(Pi, {
                open: Be,
                onOpenChange: dt,
                closeOnSelect: !1,
                children: [cv(Pi.Trigger, {
                  children: cv(Sr, {
                    variant: "outline",
                    children: LA("span", {
                      className: ri("ui-plugin-detail-view__private-button-content", xn.className, Gqt()),
                      style: xn.style,
                      children: [cv("span", {
                        children: ln ? "Team" : (Xt ? (g?.size ?? 0) > 0 : rt) ? "Project" : "Private"
                      }), cv(ki, {
                        name: "chevron-down",
                        size: "sm",
                        className: ri("ui-plugin-detail-view__private-button-chevron", An.className, Gqt()),
                        style: An.style,
                        "aria-hidden": !0
                      })]
                    })
                  })
                }), LA(Pi.Content, {
                  placement: "bottom-end",
                  width: 224,
                  "aria-label": "Plugin install scope",
                  children: [cv(Pi.CheckboxItem, {
                    description: l ?? "you@anysphere.com",
                    checked: lt,
                    disabled: pe,
                    closeOnSelect: !1,
                    onChange: () => void gs("myself"),
                    children: "Add for Myself"
                  }), Xt ? (p ?? []).map(or => {
                    const $n = g?.has(or.id) ?? !1;
                    return cv(Pi.CheckboxItem, {
                      description: or.displayName,
                      checked: $n,
                      disabled: pe,
                      closeOnSelect: !1,
                      onChange: () => void li(or),
                      children: "Add to Project"
                    }, or.id);
                  }) : cv(Pi.CheckboxItem, {
                    description: u ?? "Current Project",
                    checked: rt,
                    disabled: pe,
                    closeOnSelect: !1,
                    onChange: () => void gs("project"),
                    children: "Add to Project"
                  }), tn ? cv(Pi.CheckboxItem, {
                    description: c ?? "Your Team",
                    checked: !0,
                    disabled: !0,
                    closeOnSelect: !1,
                    tooltip: k0o,
                    children: "Add to Team"
                  }) : null]
                })]
              })
            })
          }), f.postInstallResolving ? cv(Sr, {
            variant: "primary",
            disabled: !0,
            children: "Finishing setup\u2026"
          }) : Bt ? LA("div", {
            ..._v("ui-plugin-detail-view__configure-button-wrap", jM.configureButtonWrap),
            ref: Pt,
            children: [LA("div", {
              ..._v("ui-plugin-detail-view__configure-split", jM.configureSplit),
              children: [cv(Sr, {
                variant: "secondary",
                disabled: an,
                title: an ? jkh : void 0,
                onClick: Ra,
                ..._v("ui-plugin-detail-view__configure-split-main", jM.configureSplitMain),
                children: "Configure"
              }), cv(Sr, {
                variant: "secondary",
                "aria-label": "Open configure menu",
                disabled: an,
                onClick: _c,
                ..._v("ui-plugin-detail-view__configure-split-chevron", jM.configureSplitChevron),
                children: cv(ki, {
                  name: "chevron-down",
                  size: "sm",
                  "aria-hidden": !0
                })
              })]
            }), Ot ? LA("div", {
              ..._v("ui-plugin-detail-view__configure-menu", jM.configureMenu),
              children: [cv("button", {
                type: "button",
                ..._v("ui-plugin-detail-view__configure-menu-row", jM.configureMenuRow),
                onClick: () => {
                  Tt(!1), Ra();
                },
                children: "Configure"
              }), cv("button", {
                type: "button",
                ..._v("ui-plugin-detail-view__configure-menu-row", jM.configureMenuRow),
                disabled: ji,
                onClick: () => {
                  Tt(!1), es();
                },
                children: hr
              })]
            }) : null]
          }) : cv(Sr, {
            variant: "secondary",
            disabled: ji,
            onClick: es,
            children: hr
          })]
        }) : null, !bt || kt ? cv(Sr, {
          variant: "primary",
          className: ri("ui-plugin-detail-view__add-button", kt && "ui-plugin-detail-view__add-button--active", Jn.className, Gqt()),
          style: {
            ...bs,
            ...Jn.style
          },
          disabled: A !== void 0,
          title: A,
          onClick: gr,
          children: kt ? "Installing..." : "Add to Cursor"
        }) : null, A !== void 0 && !bt ? cv($s, {
          size: "sm",
          color: "secondary",
          children: A
        }) : null]
      });
    },
    Fa = Ss => cv("span", {
      ..._v("ui-plugin-detail-view__component-leading-icon", cf.pluginDetailViewComponentLeadingIcon),
      children: cv(ki, {
        name: k__(Ss),
        size: 14,
        title: Ss
      })
    }),
    ta = G ? async (Ss, la) => {
      try {
        await G(Ss, la);
      } catch (xn) {
        throw oe?.({
          operation: "configure",
          pluginDisplayName: Ss.displayName,
          error: xn
        }), xn;
      }
    } : void 0;
  return LA("main", {
    ..._v(ri("ui-plugin-detail-view__main", Pr && "ui-plugin-detail-view--max-500"), cf.pluginDetailViewMain),
    children: [LA("div", {
      ..._v(ri("ui-plugin-detail-view__plugin-top", si && "ui-plugin-detail-view__plugin-top--inline-header-actions"), cf.pluginDetailViewPluginTop, si && jM.pluginTopInlineHeaderActions, Pr && jM.pluginTopCompact, Pr ? jM.pluginTopCompactNoBreadcrumb : si ? jM.pluginTopInlineNoBreadcrumb : jM.pluginTopNoBreadcrumb),
      children: [LA("header", {
        ..._v(ri("ui-plugin-detail-view__plugin-header", si && "ui-plugin-detail-view__plugin-header--with-actions"), cf.pluginDetailViewPluginHeader, si && jM.pluginHeaderWithActions),
        children: [LA("div", {
          ..._v("ui-plugin-detail-view__plugin-title-wrap", cf.pluginDetailViewPluginTitleWrap, si && jM.pluginTitleWrapWithSibling),
          children: [cv("div", {
            ..._v("ui-plugin-detail-view__plugin-logo", cf.pluginDetailViewPluginLogo),
            children: AG(fe, 35)
          }), cv("div", {
            ..._v("ui-plugin-detail-view__plugin-title-text", cf.pluginDetailViewPluginTitleText),
            children: LA("div", {
              ..._v("ui-plugin-detail-view__plugin-title-row", cf.pluginDetailViewPluginTitleRow),
              children: [cv("h1", {
                ..._v("ui-plugin-detail-view__plugin-title", cf.pluginDetailViewPluginTitle),
                children: t.displayName
              }), cv(g4s, {
                labels: [...(ce ? ["Imported"] : []), ...(le ? ["Local"] : []), ...(ue ? ["Extension"] : [])],
                surface: "detail"
              }), cv(IRn, {
                capabilities: t.capabilities ?? []
              })]
            })
          })]
        }), si ? qo() : null]
      }), LA("div", {
        ..._v("ui-plugin-detail-view__description-stack", jM.descriptionStack),
        children: [typeof t.loadError == "string" && t.loadError.length > 0 && LA("div", {
          ..._v("ui-plugin-detail-view__load-error-banner", jM.loadErrorBanner),
          children: [cv(ki, {
            name: "warning",
            size: "sm",
            ..._v("ui-plugin-detail-view__load-error-banner-icon", jM.loadErrorBannerIcon),
            "aria-hidden": !0
          }), LA("div", {
            ..._v("ui-plugin-detail-view__load-error-banner-body", jM.loadErrorBannerBody),
            children: [cv($s, {
              size: "sm",
              weight: "medium",
              color: "orange",
              children: "Error loading plugin"
            }), cv($s, {
              size: "sm",
              weight: "regular",
              color: "orange-secondary",
              ..._v("ui-plugin-detail-view__load-error-banner-message", jM.loadErrorBannerMessage),
              children: t.loadError
            })]
          })]
        }), cv("p", {
          ..._v("ui-plugin-detail-view__description", cf.pluginDetailViewDescription, jM.descriptionBody),
          children: t.description
        })]
      }), Hi || Bn || Ti || Qr || Dr || Ni ? LA("div", {
        ..._v("ui-plugin-detail-view__plugin-meta", cf.pluginDetailViewPluginMeta),
        children: [Hi ? LA("span", {
          ..._v("ui-plugin-detail-view__plugin-meta-item", cf.pluginDetailViewPluginMetaItem),
          children: [cv(ki, {
            name: Qn,
            size: "base",
            ..._v("ui-plugin-detail-view__plugin-meta-icon", cf.pluginDetailViewPluginMetaIcon),
            "aria-hidden": !0
          }), cv("span", {
            ..._v("ui-plugin-detail-view__plugin-meta-text", cf.pluginDetailViewPluginMetaText),
            children: Hi
          })]
        }) : null, Bn ? LA("span", {
          ..._v("ui-plugin-detail-view__plugin-meta-item", cf.pluginDetailViewPluginMetaItem),
          children: [cv(ki, {
            name: "seal-check",
            size: "base",
            title: "Verified",
            ..._v("ui-plugin-detail-view__plugin-meta-icon", cf.pluginDetailViewPluginMetaIcon),
            "aria-hidden": !0
          }), cv("span", {
            ..._v("ui-plugin-detail-view__plugin-meta-text", cf.pluginDetailViewPluginMetaText),
            children: "Verified by Cursor"
          })]
        }) : null, Ti ? LA("span", {
          ..._v("ui-plugin-detail-view__plugin-meta-item", cf.pluginDetailViewPluginMetaItem),
          children: [cv(ki, {
            name: "versions",
            size: "base",
            ..._v("ui-plugin-detail-view__plugin-meta-icon", cf.pluginDetailViewPluginMetaIcon),
            "aria-hidden": !0
          }), cv("span", {
            ..._v("ui-plugin-detail-view__plugin-meta-text", cf.pluginDetailViewPluginMetaText),
            children: Ti
          })]
        }) : null, Qr ? LA("a", {
          href: Qr,
          target: "_blank",
          rel: "noopener noreferrer",
          title: Qr,
          ..._v("ui-plugin-detail-view__plugin-meta-item", cf.pluginDetailViewPluginMetaItem, jM.pluginMetaLink),
          children: [cv(ki, {
            name: "globe",
            size: "base",
            ..._v("ui-plugin-detail-view__plugin-meta-icon", cf.pluginDetailViewPluginMetaIcon),
            "aria-hidden": !0
          }), cv("span", {
            ..._v("ui-plugin-detail-view__plugin-meta-text", cf.pluginDetailViewPluginMetaText),
            children: "Website"
          })]
        }) : null, Dr ? LA("a", {
          href: Dr,
          target: "_blank",
          rel: "noopener noreferrer",
          title: Dr,
          ..._v("ui-plugin-detail-view__plugin-meta-item", cf.pluginDetailViewPluginMetaItem, jM.pluginMetaLink),
          children: [cv(ki, {
            name: "git-branch",
            size: "base",
            ..._v("ui-plugin-detail-view__plugin-meta-icon", cf.pluginDetailViewPluginMetaIcon),
            "aria-hidden": !0
          }), cv("span", {
            ..._v("ui-plugin-detail-view__plugin-meta-text", cf.pluginDetailViewPluginMetaText),
            children: "Repository"
          })]
        }) : null, Ni ? LA("span", {
          ..._v("ui-plugin-detail-view__plugin-meta-item", cf.pluginDetailViewPluginMetaItem),
          "aria-live": "polite",
          children: [cv(ki, {
            name: "people",
            size: "base",
            ..._v("ui-plugin-detail-view__plugin-meta-icon", cf.pluginDetailViewPluginMetaIcon),
            "aria-hidden": !0
          }), cv("span", {
            ..._v("ui-plugin-detail-view__plugin-meta-text", cf.pluginDetailViewPluginMetaText),
            children: Ni
          })]
        }) : null]
      }) : null, si ? null : qo()]
    }), cv("section", {
      ..._v("ui-plugin-detail-view__included", jM.included),
      children: pn.map(Ss => {
        const la = ss(Ss),
          xn = [],
          An = [];
        if (Ss.label === "MCPs" && K !== void 0 && Q !== void 0) {
          const $n = new Set();
          for (const vi of la) {
            const no = K(vi.name);
            no === void 0 ? An.push(vi) : $n.has(no.id) || ($n.add(no.id), xn.push(no));
          }
        } else An.push(...la);
        const Jn = new Map(),
          or = An.map($n => {
            const vi = Jn.get($n.name) ?? 0;
            return Jn.set($n.name, vi + 1), {
              item: $n,
              key: `${Ss.label}:${$n.name}:${vi}`
            };
          });
        return b__("div", {
          ..._v("ui-plugin-detail-view__group", cf.pluginDetailViewGroup),
          key: Ss.label
        }, LA("p", {
          ..._v("ui-plugin-detail-view__group-title", cf.pluginDetailViewGroupTitle),
          children: [cv("span", {
            children: Ss.label
          }), cv("span", {
            ..._v("ui-plugin-detail-view__group-title-count", cf.pluginDetailViewGroupTitleCount),
            children: Ss.items.length
          })]
        }), xn.length > 0 && Q !== void 0 ? cv(bg_, {
          servers: xn,
          actions: Q
        }) : null, An.length > 0 ? cv("div", {
          ..._v("ui-plugin-detail-view__group-list", cf.pluginDetailViewGroupList),
          children: or.map(({
            item: $n,
            key: vi
          }) => {
            const no = Ss.label === "MCPs",
              oo = no && bt && X !== void 0,
              jo = !Ln,
              qs = oo || jo,
              Ba = no ? C__(f, $n.name) : "unknown",
              iu = Nn && no && Ba !== "unknown",
              gh = LA(qkh, {
                children: [LA("div", {
                  ..._v("ui-plugin-detail-view__component-main", cf.pluginDetailViewComponentMain),
                  children: [Fa(Ss.label), LA("div", {
                    ..._v("ui-plugin-detail-view__component-text", cf.pluginDetailViewComponentText),
                    children: [cv("p", {
                      ..._v("ui-plugin-detail-view__component-name", cf.pluginDetailViewComponentName),
                      children: w__(Ss.label, $n.name)
                    }), $n.description ? cv("p", {
                      ..._v("ui-plugin-detail-view__component-description", cf.pluginDetailViewComponentDescription),
                      children: $n.description
                    }) : null]
                  })]
                }), !oo && jo ? cv(ki, {
                  name: "arrow-right-up",
                  size: "sm",
                  ..._v("ui-plugin-detail-view__component-row-icon", cf.pluginDetailViewComponentRowIcon, iu && cf.pluginDetailViewComponentRowIconHiddenInCta),
                  title: "Open in Editor",
                  "aria-hidden": !0
                }) : null]
              });
            return cv(y__, {
              children: LA("div", {
                ..._v(ri("ui-plugin-detail-view__component-row", iu && "ui-plugin-detail-view__component-row--with-cta"), {
                  "cursor-ui--default-marker": "cursor-ui--default-marker",
                  $$css: !0
                }, d__(), !qs && jM.componentRowStatic),
                "data-component-row": "",
                children: [qs ? cv("button", {
                  type: "button",
                  ..._v("ui-plugin-detail-view__component-row-clickable", cf.pluginDetailViewComponentRowClickable, iu && cf.pluginDetailViewComponentRowClickableWithCta),
                  onClick: () => {
                    if (oo) {
                      X(t, $n.name);
                      return;
                    }
                    st($n, Ss.label);
                  },
                  children: gh
                }) : cv("div", {
                  ..._v("ui-plugin-detail-view__component-row-inert", cf.pluginDetailViewComponentRowClickable, iu && cf.pluginDetailViewComponentRowClickableWithCta, jM.componentRowInert),
                  children: gh
                }), Nn && no && bt && Ba === "needsAuth" ? cv(Sr, {
                  variant: "primary",
                  ..._v("ui-plugin-detail-view__mcp-row-auth-button", cf.pluginDetailViewMcpRowAuthButton),
                  onClick: Kp => {
                    Kp.stopPropagation(), Z(t, $n.name);
                  },
                  children: "Authenticate"
                }) : null, Nn && no && bt && Ba === "pending" ? cv(Sr, {
                  variant: "primary",
                  ..._v("ui-plugin-detail-view__mcp-row-auth-button", cf.pluginDetailViewMcpRowAuthButton),
                  disabled: !0,
                  children: "Authenticating\u2026"
                }) : null, Nn && no && bt && Ba === "connected" ? LA("span", {
                  ..._v("ui-plugin-detail-view__mcp-row-connected", jM.mcpRowConnected),
                  children: [cv(ki, {
                    name: "check",
                    size: "sm",
                    ..._v("ui-plugin-detail-view__mcp-row-connected-icon", jM.mcpRowConnectedIcon),
                    "aria-hidden": !0
                  }), "Connected"]
                }) : null]
              })
            }, vi);
          })
        }) : null, ra(Ss) > 0 ? LA(Sr, {
          variant: "text",
          onClick: () => Vo(Ss.label),
          ..._v("ui-plugin-detail-view__group-view-more", jM.groupViewMore),
          children: ["View ", ra(Ss), " More"]
        }) : null);
      })
    }), me && Wt !== "configure" ? LA($7e.Root, {
      plugin: t,
      open: !0,
      onOpenChange: Ss => {
        Ss || (Ce(!1), Ht(void 0));
      },
      portalContainer: L,
      children: [cv($7e.ScopeStep, {
        confirmAction: async Ss => {
          await wr(t, Ss.scope, Ss.projectId);
        },
        scopeOptions: h,
        workspaceName: u,
        teamName: c,
        userEmail: l,
        localProjects: Xt ? p : void 0
      }), ta !== void 0 ? cv($7e.ConfigureStep, {
        connectAction: j,
        initialValues: s,
        saveAction: Ss => ta(t, Ss)
      }) : null]
    }) : null, me && Wt === "configure" && ta !== void 0 ? cv(l__, {
      plugin: t,
      open: !0,
      onOpenChange: Ss => {
        Ss || (Ce(!1), Ht(void 0));
      },
      portalContainer: L,
      saveAction: Ss => ta(t, Ss),
      initialValues: s
    }) : null]
  });
}