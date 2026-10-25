function hHk(t) {
  const {
      plugin: e,
      isInstalled: n,
      primaryInstallScope: i,
      enabledInstallScopes: r,
      configuredVariables: s,
      hasTeamConfiguredVariables: o,
      teamTeammateInstallCount: a,
      teamName: l,
      userEmail: c,
      workspaceName: u,
      scopeOptions: d,
      localProjects: h,
      installedLocalProjectIds: p,
      mcpChatState: f,
      glass: g,
      analyticsLocation: _,
      openInstallModalRequestId: b,
      tags: y,
      disableUninstall: S,
      disableUninstallHintText: k,
      installBlockedReason: w,
      inlineHeaderActions: T,
      compactLayout: I,
      portalContainer: A,
      onInstall: P,
      onUninstall: M,
      onUninstallScope: N,
      confirmUninstall: O,
      onSaveInstallVariables: U,
      onAuthenticateAfterSave: j,
      onInstallToProject: $,
      onUninstallFromProject: H,
      onOpenComponentSource: W,
      onAuthenticateMcpServer: z,
      onConfigurePluginMcpServer: K,
      resolveMcpManageServer: G,
      mcpManageActions: Y,
      onTryInChat: Q,
      onOpenInChat: X,
      onAnalyticsEvent: ee,
      onNotifyError: te
    } = t,
    ie = y?.imported === !0,
    re = y?.local === !0,
    se = y?.extension === !0,
    oe = y?.userSettings === !0,
    le = ie || re || se || oe,
    ce = Ual(() => ANa(e, kn => G?.(kn)?.iconUrl), [e, G]),
    [ae, de] = Fpe(!1),
    [ue, pe] = Fpe(void 0),
    [me, fe] = Fpe(!1),
    [be, ge] = Fpe(!1),
    [_e, Ee] = Fpe(0),
    [ye, Te] = Fpe(!1),
    [Ce, De] = Fpe(!1),
    [Re, Me] = Fpe({}),
    [Fe, we] = Fpe(!0),
    [$e, Le] = Fpe(!1),
    [qe, Ue] = Fpe(!1),
    [Pe, Oe] = Fpe(!1),
    [Je, it] = Fpe(!1),
    [rt, Ke] = Fpe(void 0),
    nt = jal(null),
    ze = jal(null),
    ct = jal(0),
    ht = jAn((kn, Di) => {
      const on = kn.sourceUrl?.trim();
      on && !fyi(on) || W(e, kn, Di);
    }, [W, e]),
    [xe, lt] = Fpe(e.id);
  xe !== e.id && (lt(e.id), ct.current += 1, ze.current !== null && (window.clearInterval(ze.current), ze.current = null), Ue(!1), Te(!1), fe(!1), ge(!1), Ee(0), de(!1), Ke(void 0)), b !== void 0 && b !== ue && (pe(b), de(!0));
  const He = me || be,
    Ne = n || ye,
    tt = Ual(() => Dyi(e) !== void 0 && U !== void 0, [e, U]),
    ot = (h?.length ?? 0) > 0,
    gt = r ? r.team : i === "team",
    pt = r ? !!(r.team && !r.user && !r.project) : i === "team",
    mt = gt && tt && (o ?? !1),
    bt = Ual(() => iHk(e), [e]),
    It = bt.some(kn => kn.label === "MCPs"),
    Et = f.showRowAuthCtas && It,
    Tt = WRp(e),
    Gt = nHk(a),
    jt = e.publisher?.displayName?.trim(),
    Ft = e.publisher?.isUserOwned === !0 ? "person" : "briefcase",
    Wt = e.publisher?.isVerified === !0,
    nn = e.version?.trim(),
    tn = e.homepageUrl?.trim(),
    gn = e.manifestRepositoryUrl?.trim(),
    Tn = tn && fyi(tn) ? tn : void 0,
    In = gn && fyi(gn) ? gn : void 0,
    en = T === !0,
    wn = I === !0,
    fn = jAn(() => {
      ze.current !== null && (window.clearInterval(ze.current), ze.current = null);
    }, []);
  _as(() => () => {
    ct.current += 1, fn();
  }, [fn]), _as(() => {
    n ? Te(!0) : He || Te(!1);
  }, [n, He]), _as(() => {
    if (qe) return;
    if (!n) {
      if (ye) return;
      we(!1), Le(!1);
      return;
    }
    const kn = i === "user",
      Di = uEt.get(e.id),
      on = r?.user ?? (i === "project" ? Di?.user ?? kn : kn),
      Xt = r?.project ?? (i === "project" ? Di?.project ?? !0 : Di?.project ?? !1);
    we(on), Le(Xt);
  }, [qe, n, ye, i, r, e.id]), _as(() => {
    if (!Je) return;
    const kn = on => {
        const Xt = on.target;
        nt.current && Xt instanceof Node && !nt.current.contains(Xt) && it(!1);
      },
      Di = on => {
        on.key === "Escape" && it(!1);
      };
    return document.addEventListener("mousedown", kn, !0), document.addEventListener("keydown", Di, !0), () => {
      document.removeEventListener("mousedown", kn, !0), document.removeEventListener("keydown", Di, !0);
    };
  }, [Je]);
  const xn = jAn(async (kn, Di, on) => {
      if (me || be) return;
      const Xt = ct.current + 1;
      ct.current = Xt;
      const vn = () => ct.current === Xt;
      ge(!1), fe(!0), Ee(Wgf), fn(), ze.current = window.setInterval(() => {
        Ee(Hn => {
          if (!vn() || Hn >= vas) return Hn;
          const Rn = vas - Hn,
            Bn = Math.max(.7, Rn * .12);
          return Math.min(vas, Hn + Bn);
        });
      }, Ggf);
      try {
        if (await P(kn, Di, on ? {
          selectedProjectId: on
        } : void 0), !vn() || (fn(), fe(!1), ge(!0), Ee(100), await new Promise(Rn => {
          window.setTimeout(Rn, qgf);
        }), !vn())) return;
        Te(!0), Di === "project" && !on ? (we(!1), Le(!0)) : Di === "user" && (we(!0), Le(!1));
      } catch (Hn) {
        if (console.error("Failed to install marketplace plugin", Hn), !vn()) return;
        fn(), fe(!1), ge(!1), Ee(0), te?.({
          operation: "install",
          pluginDisplayName: kn.displayName,
          error: Hn
        });
        return;
      }
      ge(!1), Ee(0);
    }, [me, be, fn, P, te]),
    di = jAn(async kn => {
      if (le || Pe) return;
      const Di = Fe,
        on = $e,
        Xt = ye,
        vn = kn === "myself" ? Di : on,
        Hn = kn === "myself" ? on : Di,
        Rn = !!r?.team,
        Bn = kn === "myself" ? "user" : "project";
      if (!(vn && kn === "myself" && O !== void 0 && (De(!1), !(await O(e))))) {
        Ue(!0), Oe(!0);
        try {
          if (vn) {
            if (!Hn && !Rn) {
              we(!1), Le(!1), Te(!1), await M(e), De(!1);
              return;
            }
            kn === "myself" ? we(!1) : Le(!1), N && (await N(e, Bn));
            const Hi = uEt.get(e.id);
            uEt.set(e.id, {
              user: kn === "myself" ? !1 : Hi?.user ?? Di,
              project: kn === "project" ? !1 : Hi?.project ?? on
            });
            return;
          }
          if (kn === "myself") {
            we(!0), await P(e, "user"), ee?.("marketplace.plugin_scope_added", {
              pluginName: e.name,
              scope: "user",
              location: _
            });
            const Hi = uEt.get(e.id);
            uEt.set(e.id, {
              user: !0,
              project: Hi?.project ?? on
            });
          } else {
            Le(!0), await P(e, "project"), ee?.("marketplace.plugin_scope_added", {
              pluginName: e.name,
              scope: "project",
              location: _
            });
            const Hi = uEt.get(e.id);
            uEt.set(e.id, {
              user: Hi?.user ?? Di,
              project: !0
            });
          }
        } catch (Hi) {
          we(Di), Le(on), Te(Xt), te?.({
            operation: vn ? "uninstall" : "install",
            pluginDisplayName: e.displayName,
            error: Hi
          });
        } finally {
          Oe(!1);
        }
      }
    }, [le, Pe, Fe, $e, ye, r, e, M, N, O, P, te, ee, _]),
    Vn = jAn(async () => {
      if (!(O !== void 0 && !(await O(e)))) {
        Te(!1);
        try {
          await M(e);
        } catch (kn) {
          te?.({
            operation: "uninstall",
            pluginDisplayName: e.displayName,
            error: kn
          });
        }
      }
    }, [O, M, e, te]),
    Ti = kn => Re[kn] === !0,
    hi = kn => Ti(kn.label) ? kn.items : kn.items.slice(0, Fal),
    Ai = kn => Ti(kn.label) ? 0 : Math.max(0, kn.items.length - Fal),
    Ci = kn => {
      Me(Di => ({
        ...Di,
        [kn]: !0
      }));
    },
    un = jAn(async kn => {
      if (le || Pe) return;
      const Di = p?.has(kn.id) ?? !1;
      Oe(!0);
      try {
        Di ? await H?.(e, kn.id) : await $?.(e, kn.id);
      } catch (on) {
        te?.({
          operation: Di ? "uninstall" : "install",
          pluginDisplayName: e.displayName,
          error: on
        });
      } finally {
        Oe(!1);
      }
    }, [le, Pe, p, e, $, H, te]),
    Ln = () => {
      He || (ee?.("marketplace.plugin_install_leadup", {
        action: "add_to_cursor_clicked",
        pluginName: e.name,
        location: _
      }), de(!0));
    },
    Jn = () => {
      Et ? Q(e) : X(e);
    },
    Pi = () => {
      Ke("configure"), de(!0);
    },
    Mi = kn => {
      kn.stopPropagation(), mt || it(Di => !Di);
    },
    $n = f.tryInChatBusy || Et && f.detailMcpAuthPending,
    Nn = Et && f.detailMcpAuthPending ? "Authenticating\u2026" : f.tryInChatBusy ? "Opening\u2026" : "Try in Chat",
    Gn = S === !0 ? k ?? (se ? zgf : Bal) : void 0,
    Ei = {
      "--ui-plugin-detail-view-add-progress": `${_e}`
    },
    Pn = () => {
      const kn = {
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
        }[!!g << 2 | !!wn << 1 | !!en << 0],
        Di = {
          0: {
            className: "cursor-ui-1n2onr6 cursor-ui-htitgo"
          },
          1: {
            className: "cursor-ui-1n2onr6 cursor-ui-htitgo cursor-ui-16ydxro cursor-ui-l010v5"
          }
        }[!!g << 0],
        on = {
          className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-1jnr06f"
        },
        Xt = {
          className: "cursor-ui-78zum5 cursor-ui-1mh7f6w cursor-ui-1us6l5c cursor-ui-1v06k4l"
        },
        vn = {
          0: {
            className: "cursor-ui-1n2onr6 cursor-ui-c8icb0 cursor-ui-b3r6kr cursor-ui-1cpjm7i cursor-ui-1hmns74 cursor-ui-xx281p cursor-ui-gu12d cursor-ui-12d56wv cursor-ui-6hr8qo cursor-ui-124lp2h cursor-ui-kk1bqk cursor-ui-1j7sxfd cursor-ui-1790gqu cursor-ui-1jsbol1 cursor-ui-2hztxu"
          },
          1: {
            className: "cursor-ui-1n2onr6 cursor-ui-c8icb0 cursor-ui-b3r6kr cursor-ui-1cpjm7i cursor-ui-1hmns74 cursor-ui-xx281p cursor-ui-gu12d cursor-ui-12d56wv cursor-ui-6hr8qo cursor-ui-kk1bqk cursor-ui-1j7sxfd cursor-ui-1790gqu cursor-ui-1jsbol1 cursor-ui-2hztxu cursor-ui-t0e3qv cursor-ui-47corl cursor-ui-1v8p93f cursor-ui-he5wa1 cursor-ui-16stqrj cursor-ui-1g4hjc cursor-ui-1obv6hi"
          }
        }[!!He << 0];
      return qD("div", {
        className: pi("ui-plugin-detail-view__header-actions", g && "ui-plugin-detail-view__header-actions--glass", kn.className, $An()),
        style: kn.style,
        children: [Ne && !He ? qD(Ygf, {
          children: [Zb(Fn, {
            variant: "text",
            frame: "content",
            disabled: S === !0,
            title: Gn,
            onClick: () => {
              Vn();
            },
            children: "Uninstall"
          }), Zb("div", {
            className: pi("ui-plugin-detail-view__private-button-wrap", Di.className, $An()),
            style: Di.style,
            children: Zb(mF, {
              root: A ?? null,
              children: qD(mn, {
                open: Ce,
                onOpenChange: De,
                closeOnSelect: !1,
                children: [Zb(mn.Trigger, {
                  children: Zb(Fn, {
                    variant: "outline",
                    children: qD("span", {
                      className: pi("ui-plugin-detail-view__private-button-content", on.className, $An()),
                      style: on.style,
                      children: [Zb("span", {
                        children: pt ? "Team" : (ot ? (p?.size ?? 0) > 0 : $e) ? "Project" : "Private"
                      }), Zb($t, {
                        name: "chevron-down",
                        size: "sm",
                        className: pi("ui-plugin-detail-view__private-button-chevron", Xt.className, $An()),
                        style: Xt.style,
                        "aria-hidden": !0
                      })]
                    })
                  })
                }), qD(mn.Content, {
                  placement: "bottom-end",
                  width: 224,
                  "aria-label": "Plugin install scope",
                  children: [Zb(mn.CheckboxItem, {
                    description: c ?? "you@anysphere.com",
                    checked: Fe,
                    disabled: le,
                    closeOnSelect: !1,
                    onChange: () => void di("myself"),
                    children: "Add for Myself"
                  }), ot ? (h ?? []).map(Hn => {
                    const Rn = p?.has(Hn.id) ?? !1;
                    return Zb(mn.CheckboxItem, {
                      description: Hn.displayName,
                      checked: Rn,
                      disabled: le,
                      closeOnSelect: !1,
                      onChange: () => void un(Hn),
                      children: "Add to Project"
                    }, Hn.id);
                  }) : Zb(mn.CheckboxItem, {
                    description: u ?? "Current Project",
                    checked: $e,
                    disabled: le,
                    closeOnSelect: !1,
                    onChange: () => void di("project"),
                    children: "Add to Project"
                  }), gt ? Zb(mn.CheckboxItem, {
                    description: l ?? "Your Team",
                    checked: !0,
                    disabled: !0,
                    closeOnSelect: !1,
                    tooltip: Bal,
                    children: "Add to Team"
                  }) : null]
                })]
              })
            })
          }), f.postInstallResolving ? Zb(Fn, {
            variant: "primary",
            disabled: !0,
            children: "Finishing setup\u2026"
          }) : tt ? qD("div", {
            ...cy("ui-plugin-detail-view__configure-button-wrap", mL.configureButtonWrap),
            ref: nt,
            children: [qD("div", {
              ...cy("ui-plugin-detail-view__configure-split", mL.configureSplit),
              children: [Zb(Fn, {
                variant: "secondary",
                disabled: mt,
                title: mt ? Vgf : void 0,
                onClick: Pi,
                ...cy("ui-plugin-detail-view__configure-split-main", mL.configureSplitMain),
                children: "Configure"
              }), Zb(Fn, {
                variant: "secondary",
                "aria-label": "Open configure menu",
                disabled: mt,
                onClick: Mi,
                ...cy("ui-plugin-detail-view__configure-split-chevron", mL.configureSplitChevron),
                children: Zb($t, {
                  name: "chevron-down",
                  size: "sm",
                  "aria-hidden": !0
                })
              })]
            }), Je ? qD("div", {
              ...cy("ui-plugin-detail-view__configure-menu", mL.configureMenu),
              children: [Zb("button", {
                type: "button",
                ...cy("ui-plugin-detail-view__configure-menu-row", mL.configureMenuRow),
                onClick: () => {
                  it(!1), Pi();
                },
                children: "Configure"
              }), Zb("button", {
                type: "button",
                ...cy("ui-plugin-detail-view__configure-menu-row", mL.configureMenuRow),
                disabled: $n,
                onClick: () => {
                  it(!1), Jn();
                },
                children: Nn
              })]
            }) : null]
          }) : Zb(Fn, {
            variant: "secondary",
            disabled: $n,
            onClick: Jn,
            children: Nn
          })]
        }) : null, !Ne || He ? Zb(Fn, {
          variant: "primary",
          className: pi("ui-plugin-detail-view__add-button", He && "ui-plugin-detail-view__add-button--active", vn.className, $An()),
          style: {
            ...Ei,
            ...vn.style
          },
          disabled: w !== void 0,
          title: w,
          onClick: Ln,
          children: He ? "Installing..." : "Add to Cursor"
        }) : null, w !== void 0 && !Ne ? Zb(Jt, {
          size: "sm",
          color: "secondary",
          children: w
        }) : null]
      });
    },
    An = kn => Zb("span", {
      ...cy("ui-plugin-detail-view__component-leading-icon", L_.pluginDetailViewComponentLeadingIcon),
      children: Zb($t, {
        name: cHk(kn),
        size: 14,
        title: kn
      })
    }),
    zn = U ? async (kn, Di) => {
      try {
        await U(kn, Di);
      } catch (on) {
        throw te?.({
          operation: "configure",
          pluginDisplayName: kn.displayName,
          error: on
        }), on;
      }
    } : void 0;
  return qD("main", {
    ...cy(pi("ui-plugin-detail-view__main", wn && "ui-plugin-detail-view--max-500"), L_.pluginDetailViewMain),
    children: [qD("div", {
      ...cy(pi("ui-plugin-detail-view__plugin-top", en && "ui-plugin-detail-view__plugin-top--inline-header-actions"), L_.pluginDetailViewPluginTop, en && mL.pluginTopInlineHeaderActions, wn && mL.pluginTopCompact, wn ? mL.pluginTopCompactNoBreadcrumb : en ? mL.pluginTopInlineNoBreadcrumb : mL.pluginTopNoBreadcrumb),
      children: [qD("header", {
        ...cy(pi("ui-plugin-detail-view__plugin-header", en && "ui-plugin-detail-view__plugin-header--with-actions"), L_.pluginDetailViewPluginHeader, en && mL.pluginHeaderWithActions),
        children: [qD("div", {
          ...cy("ui-plugin-detail-view__plugin-title-wrap", L_.pluginDetailViewPluginTitleWrap, en && mL.pluginTitleWrapWithSibling),
          children: [Zb("div", {
            ...cy("ui-plugin-detail-view__plugin-logo", L_.pluginDetailViewPluginLogo),
            children: Z8(ce, 35)
          }), Zb("div", {
            ...cy("ui-plugin-detail-view__plugin-title-text", L_.pluginDetailViewPluginTitleText),
            children: qD("div", {
              ...cy("ui-plugin-detail-view__plugin-title-row", L_.pluginDetailViewPluginTitleRow),
              children: [Zb("h1", {
                ...cy("ui-plugin-detail-view__plugin-title", L_.pluginDetailViewPluginTitle),
                children: e.displayName
              }), Zb(pqr, {
                labels: [...(ie ? ["Imported"] : []), ...(re ? ["Local"] : []), ...(se ? ["Extension"] : [])],
                surface: "detail"
              }), Zb(ECn, {
                capabilities: e.capabilities ?? []
              })]
            })
          })]
        }), en ? Pn() : null]
      }), qD("div", {
        ...cy("ui-plugin-detail-view__description-stack", mL.descriptionStack),
        children: [typeof e.loadError == "string" && e.loadError.length > 0 && qD("div", {
          ...cy("ui-plugin-detail-view__load-error-banner", mL.loadErrorBanner),
          children: [Zb($t, {
            name: "warning",
            size: "sm",
            ...cy("ui-plugin-detail-view__load-error-banner-icon", mL.loadErrorBannerIcon),
            "aria-hidden": !0
          }), qD("div", {
            ...cy("ui-plugin-detail-view__load-error-banner-body", mL.loadErrorBannerBody),
            children: [Zb(Jt, {
              size: "sm",
              weight: "medium",
              color: "orange",
              children: "Error loading plugin"
            }), Zb(Jt, {
              size: "sm",
              weight: "regular",
              color: "orange-secondary",
              ...cy("ui-plugin-detail-view__load-error-banner-message", mL.loadErrorBannerMessage),
              children: e.loadError
            })]
          })]
        }), Zb("p", {
          ...cy("ui-plugin-detail-view__description", L_.pluginDetailViewDescription, mL.descriptionBody),
          children: e.description
        })]
      }), jt || Wt || nn || Tn || In || Gt ? qD("div", {
        ...cy("ui-plugin-detail-view__plugin-meta", L_.pluginDetailViewPluginMeta),
        children: [jt ? qD("span", {
          ...cy("ui-plugin-detail-view__plugin-meta-item", L_.pluginDetailViewPluginMetaItem),
          children: [Zb($t, {
            name: Ft,
            size: "base",
            ...cy("ui-plugin-detail-view__plugin-meta-icon", L_.pluginDetailViewPluginMetaIcon),
            "aria-hidden": !0
          }), Zb("span", {
            ...cy("ui-plugin-detail-view__plugin-meta-text", L_.pluginDetailViewPluginMetaText),
            children: jt
          })]
        }) : null, Wt ? qD("span", {
          ...cy("ui-plugin-detail-view__plugin-meta-item", L_.pluginDetailViewPluginMetaItem),
          children: [Zb($t, {
            name: "seal-check",
            size: "base",
            title: "Verified",
            ...cy("ui-plugin-detail-view__plugin-meta-icon", L_.pluginDetailViewPluginMetaIcon),
            "aria-hidden": !0
          }), Zb("span", {
            ...cy("ui-plugin-detail-view__plugin-meta-text", L_.pluginDetailViewPluginMetaText),
            children: "Verified by Cursor"
          })]
        }) : null, nn ? qD("span", {
          ...cy("ui-plugin-detail-view__plugin-meta-item", L_.pluginDetailViewPluginMetaItem),
          children: [Zb($t, {
            name: "versions",
            size: "base",
            ...cy("ui-plugin-detail-view__plugin-meta-icon", L_.pluginDetailViewPluginMetaIcon),
            "aria-hidden": !0
          }), Zb("span", {
            ...cy("ui-plugin-detail-view__plugin-meta-text", L_.pluginDetailViewPluginMetaText),
            children: nn
          })]
        }) : null, Tn ? qD("a", {
          href: Tn,
          target: "_blank",
          rel: "noopener noreferrer",
          title: Tn,
          ...cy("ui-plugin-detail-view__plugin-meta-item", L_.pluginDetailViewPluginMetaItem, mL.pluginMetaLink),
          children: [Zb($t, {
            name: "globe",
            size: "base",
            ...cy("ui-plugin-detail-view__plugin-meta-icon", L_.pluginDetailViewPluginMetaIcon),
            "aria-hidden": !0
          }), Zb("span", {
            ...cy("ui-plugin-detail-view__plugin-meta-text", L_.pluginDetailViewPluginMetaText),
            children: "Website"
          })]
        }) : null, In ? qD("a", {
          href: In,
          target: "_blank",
          rel: "noopener noreferrer",
          title: In,
          ...cy("ui-plugin-detail-view__plugin-meta-item", L_.pluginDetailViewPluginMetaItem, mL.pluginMetaLink),
          children: [Zb($t, {
            name: "git-branch",
            size: "base",
            ...cy("ui-plugin-detail-view__plugin-meta-icon", L_.pluginDetailViewPluginMetaIcon),
            "aria-hidden": !0
          }), Zb("span", {
            ...cy("ui-plugin-detail-view__plugin-meta-text", L_.pluginDetailViewPluginMetaText),
            children: "Repository"
          })]
        }) : null, Gt ? qD("span", {
          ...cy("ui-plugin-detail-view__plugin-meta-item", L_.pluginDetailViewPluginMetaItem),
          "aria-live": "polite",
          children: [Zb($t, {
            name: "people",
            size: "base",
            ...cy("ui-plugin-detail-view__plugin-meta-icon", L_.pluginDetailViewPluginMetaIcon),
            "aria-hidden": !0
          }), Zb("span", {
            ...cy("ui-plugin-detail-view__plugin-meta-text", L_.pluginDetailViewPluginMetaText),
            children: Gt
          })]
        }) : null]
      }) : null, en ? null : Pn()]
    }), Zb("section", {
      ...cy("ui-plugin-detail-view__included", mL.included),
      children: bt.map(kn => {
        const Di = hi(kn),
          on = [],
          Xt = [];
        if (kn.label === "MCPs" && G !== void 0 && Y !== void 0) {
          const Rn = new Set();
          for (const Bn of Di) {
            const Hi = G(Bn.name);
            Hi === void 0 ? Xt.push(Bn) : Rn.has(Hi.id) || (Rn.add(Hi.id), on.push(Hi));
          }
        } else Xt.push(...Di);
        const vn = new Map(),
          Hn = Xt.map(Rn => {
            const Bn = vn.get(Rn.name) ?? 0;
            return vn.set(Rn.name, Bn + 1), {
              item: Rn,
              key: `${kn.label}:${Rn.name}:${Bn}`
            };
          });
        return oHk("div", {
          ...cy("ui-plugin-detail-view__group", L_.pluginDetailViewGroup),
          key: kn.label
        }, qD("p", {
          ...cy("ui-plugin-detail-view__group-title", L_.pluginDetailViewGroupTitle),
          children: [Zb("span", {
            children: kn.label
          }), Zb("span", {
            ...cy("ui-plugin-detail-view__group-title-count", L_.pluginDetailViewGroupTitleCount),
            children: kn.items.length
          })]
        }), on.length > 0 && Y !== void 0 ? Zb(Q7k, {
          servers: on,
          actions: Y
        }) : null, Xt.length > 0 ? Zb("div", {
          ...cy("ui-plugin-detail-view__group-list", L_.pluginDetailViewGroupList),
          children: Hn.map(({
            item: Rn,
            key: Bn
          }) => {
            const Hi = kn.label === "MCPs",
              vi = Hi && Ne && K !== void 0,
              nr = !Tt,
              $i = vi || nr,
              mi = Hi ? dHk(f, Rn.name) : "unknown",
              rs = Et && Hi && mi !== "unknown",
              As = qD(Ygf, {
                children: [qD("div", {
                  ...cy("ui-plugin-detail-view__component-main", L_.pluginDetailViewComponentMain),
                  children: [An(kn.label), qD("div", {
                    ...cy("ui-plugin-detail-view__component-text", L_.pluginDetailViewComponentText),
                    children: [Zb("p", {
                      ...cy("ui-plugin-detail-view__component-name", L_.pluginDetailViewComponentName),
                      children: uHk(kn.label, Rn.name)
                    }), Rn.description ? Zb("p", {
                      ...cy("ui-plugin-detail-view__component-description", L_.pluginDetailViewComponentDescription),
                      children: Rn.description
                    }) : null]
                  })]
                }), !vi && nr ? Zb($t, {
                  name: "arrow-right-up",
                  size: "sm",
                  ...cy("ui-plugin-detail-view__component-row-icon", L_.pluginDetailViewComponentRowIcon, rs && L_.pluginDetailViewComponentRowIconHiddenInCta),
                  title: "Open in Editor",
                  "aria-hidden": !0
                }) : null]
              });
            return Zb(aHk, {
              children: qD("div", {
                ...cy(pi("ui-plugin-detail-view__component-row", rs && "ui-plugin-detail-view__component-row--with-cta"), {
                  "cursor-ui--default-marker": "cursor-ui--default-marker",
                  $$css: !0
                }, Z$k(), !$i && mL.componentRowStatic),
                "data-component-row": "",
                children: [$i ? Zb("button", {
                  type: "button",
                  ...cy("ui-plugin-detail-view__component-row-clickable", L_.pluginDetailViewComponentRowClickable, rs && L_.pluginDetailViewComponentRowClickableWithCta),
                  onClick: () => {
                    if (vi) {
                      K(e, Rn.name);
                      return;
                    }
                    ht(Rn, kn.label);
                  },
                  children: As
                }) : Zb("div", {
                  ...cy("ui-plugin-detail-view__component-row-inert", L_.pluginDetailViewComponentRowClickable, rs && L_.pluginDetailViewComponentRowClickableWithCta, mL.componentRowInert),
                  children: As
                }), Et && Hi && Ne && mi === "needsAuth" ? Zb(Fn, {
                  variant: "primary",
                  ...cy("ui-plugin-detail-view__mcp-row-auth-button", L_.pluginDetailViewMcpRowAuthButton),
                  onClick: Wr => {
                    Wr.stopPropagation(), z(e, Rn.name);
                  },
                  children: "Authenticate"
                }) : null, Et && Hi && Ne && mi === "pending" ? Zb(Fn, {
                  variant: "primary",
                  ...cy("ui-plugin-detail-view__mcp-row-auth-button", L_.pluginDetailViewMcpRowAuthButton),
                  disabled: !0,
                  children: "Authenticating\u2026"
                }) : null, Et && Hi && Ne && mi === "connected" ? qD("span", {
                  ...cy("ui-plugin-detail-view__mcp-row-connected", mL.mcpRowConnected),
                  children: [Zb($t, {
                    name: "check",
                    size: "sm",
                    ...cy("ui-plugin-detail-view__mcp-row-connected-icon", mL.mcpRowConnectedIcon),
                    "aria-hidden": !0
                  }), "Connected"]
                }) : null]
              })
            }, Bn);
          })
        }) : null, Ai(kn) > 0 ? qD(Fn, {
          variant: "text",
          onClick: () => Ci(kn.label),
          ...cy("ui-plugin-detail-view__group-view-more", mL.groupViewMore),
          children: ["View ", Ai(kn), " More"]
        }) : null);
      })
    }), ae && rt !== "configure" ? qD(jat.Root, {
      plugin: e,
      open: !0,
      onOpenChange: kn => {
        kn || (de(!1), Ke(void 0));
      },
      portalContainer: A,
      children: [Zb(jat.ScopeStep, {
        confirmAction: async kn => {
          await xn(e, kn.scope, kn.projectId);
        },
        scopeOptions: d,
        workspaceName: u,
        teamName: l,
        userEmail: c,
        localProjects: ot ? h : void 0
      }), zn !== void 0 ? Zb(jat.ConfigureStep, {
        connectAction: j,
        initialValues: s,
        saveAction: kn => zn(e, kn)
      }) : null]
    }) : null, ae && rt === "configure" && zn !== void 0 ? Zb(X$k, {
      plugin: e,
      open: !0,
      onOpenChange: kn => {
        kn || (de(!1), Ke(void 0));
      },
      portalContainer: A,
      saveAction: kn => zn(e, kn),
      initialValues: s
    }) : null]
  });
}