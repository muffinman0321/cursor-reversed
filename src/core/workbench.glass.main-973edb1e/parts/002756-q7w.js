function q7w({
  membershipType: t
}) {
  const e = Qe(ts),
    n = Qe(sr),
    i = Qe(Fv),
    r = Qe(Mh),
    s = Qe(oc),
    o = Qe(r0),
    a = Qe(ia),
    l = Qe(yi),
    c = Qe(Ov),
    {
      isMerged: u
    } = orc(),
    d = arc(() => {
      s.open(`${i.getWebsiteUrl()}/v2?settings=privacy`, {
        openExternal: !0
      });
    }, [i, s]),
    h = t === Ur.ENTERPRISE,
    {
      snapshot: {
        privacyMode: p,
        hoursLeftInGracePeriod: f
      },
      refreshSnapshot: g
    } = G7w(e),
    [_, b] = xDs(!0),
    [y, S] = xDs(!1),
    k = W7w(!1),
    w = t6(a, z => z.goneThroughCodeSnippetOnboarding),
    T = t6(a, z => z.goneThroughCodeSnippetChangeManagement);
  lrc(() => {
    let z = !1;
    return e.refreshPrivacyMode().finally(() => {
      z || (g(), b(!1));
    }), () => {
      z = !0;
    };
  }, [e, g]);
  const [I, A] = xDs(h);
  I !== h && (A(h), h || S(!1)), lrc(() => {
    if (!h) return;
    const z = new AbortController();
    return (async () => {
      try {
        const K = await e.getTeams({
          signal: z.signal
        });
        if (z.signal.aborted) return;
        S(K.some(G => G.role === k2.OWNER || G.role === k2.FREE_OWNER));
      } catch (K) {
        !z.signal.aborted && !xP(K) && S(!1);
      }
    })(), () => z.abort(xde("Privacy settings disposed"));
  }, [e, h]);
  const P = PNv(() => {
      if (f > 0) return !0;
      switch (p) {
        case uu.USAGE_CODEBASE_TRAINING_ALLOWED:
        case uu.USAGE_DATA_TRAINING_ALLOWED:
          return !0;
        default:
          return !1;
      }
    }, [f, p]),
    M = (w || T || p === uu.USAGE_CODEBASE_TRAINING_ALLOWED) && p !== uu.USAGE_DATA_TRAINING_ALLOWED,
    N = e.partnerDataShare(),
    O = arc(z => {
      const K = w,
        G = T,
        Y = e.eligibleForSnippetLearning(),
        Q = l.get(lXr, -1),
        X = l.get(cXr, -1),
        ee = {
          goneThroughNewOnboarding: K.toString(),
          goneThroughNewChangeManagement: G.toString(),
          isEligibleForSnippetLearning: Y.toString()
        };
      c.publicLogCapture("settings.privacy_mode.changed", {
        oldMode: e.configuredPrivacyModeForSettings_DO_NOT_USE_UNLESS_YOU_KNOW_WHAT_YOU_ARE_DOING(),
        newMode: z,
        ...ee
      }), r.increment({
        stat: z === "enabled" ? "settings.privacy_mode.enabled" : "settings.privacy_mode.disabled",
        tags: ee
      }), e.setServerRecordedPrivacyMode({
        privacyModeEnabled: z === "enabled",
        newOnboardingDone: K,
        newChangeManagementDone: G,
        eligibleForSnippetLearning: Y,
        timestampOfOnboarding: Q !== void 0 ? new Date(Q).getTime() : void 0,
        timestampOfChangeManagement: X !== void 0 ? new Date(X).getTime() : void 0
      });
    }, [e, r, T, w, l, c]),
    U = arc(z => {
      h || _ || k.current || (k.current = !0, b(!0), (async () => {
        try {
          if (p === uu.NO_STORAGE && z !== uu.NO_STORAGE && (await o.openDialog({
            title: "Switch Privacy Mode?",
            message: [{
              type: "callout",
              style: "background: transparent; padding: 0;",
              message: "You won\u2019t be able to switch back to Privacy Mode (Legacy).",
              icon: ni.fromId("warning"),
              iconColor: "var(--vscode-editorWarning-foreground)"
            }],
            primaryButton: {
              id: "confirm",
              label: "Switch"
            },
            cancelButton: {
              id: "cancel",
              label: "Cancel"
            }
          })) !== "confirm") return;
          const K = xi();
          if (!(await e.updateUserPrivacyMode({
            privacyMode: z,
            requestId: K
          }))) {
            o.openDialog({
              title: "Failed to update privacy settings",
              message: `Please try again. Request ID: ${K}`,
              primaryButton: {
                label: "OK",
                id: "ok"
              }
            });
            return;
          }
          g(), O(z === uu.NO_STORAGE || z === uu.NO_TRAINING ? "enabled" : "disabled");
        } finally {
          k.current = !1, b(!1);
        }
      })());
    }, [e, h, _, O, o, p, g]),
    j = PNv(() => {
      const z = [{
        value: M ? "USAGE_CODEBASE_TRAINING_ALLOWED" : "USAGE_DATA_TRAINING_ALLOWED",
        label: crc("Share Data", uEe(MNv, {
          children: ["Improve Cursor for everyone", N ? ". Prompts and limited telemetry may also be shared with model providers when you explicitly select their models" : null]
        }))
      }, {
        value: "NO_TRAINING",
        label: crc("Privacy Mode", "No training. Code may be stored for Background Agent and other features.")
      }];
      return p === uu.NO_STORAGE && z.push({
        value: "NO_STORAGE",
        label: crc("Privacy Mode (Legacy)", "No training and no storage. Background Agent and other features that require code storage will be disabled.")
      }), z;
    }, [p, N, M]),
    $ = P ? M ? "USAGE_CODEBASE_TRAINING_ALLOWED" : "USAGE_DATA_TRAINING_ALLOWED" : z7w(p),
    H = P ? uEe("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx",
      children: [aee($t, {
        "aria-hidden": !0,
        name: "check",
        size: "sm"
      }), "Data Sharing Enabled"]
    }) : uEe("span", {
      className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx",
      children: [aee($t, {
        "aria-hidden": !0,
        name: "lock",
        size: "sm"
      }), p === uu.NO_TRAINING ? "Privacy Mode" : "Privacy Mode (Legacy)"]
    }),
    W = P ? p === uu.USAGE_DATA_TRAINING_ALLOWED ? uEe("span", {
      children: ["Your prompts, edits and other usage data will be stored and trained on by Cursor to improve the product.", N ? " Prompts and limited telemetry may also be shared with model providers when you explicitly select their models." : null]
    }) : uEe("span", {
      children: ["Your codebase, prompts, edits and other usage data will be stored and trained on by Cursor to improve the product.", N ? " Prompts and limited telemetry may also be shared with model providers when you explicitly select their models." : null]
    }) : p === uu.NO_TRAINING ? aee("span", {
      children: "Your code data will not be trained on or used to improve the product. Code may be stored to provide features such as Background Agent."
    }) : aee("span", {
      children: "Your code data will not be trained on or used to improve the product. We will not store your code."
    });
  return uEe(Cg, {
    bodyBackground: "none",
    bodyStyle: urc.privacySectionBody,
    title: "Privacy",
    trailing: u === !0 && !h ? uEe("span", {
      className: "glass-1lliihq glass-wvdmqh glass-1wm8ruf glass-spwq11 glass-4b2ntj",
      children: ["You can also manage Privacy Mode in the", " ", aee("span", {
        className: "glass-1ypdohk glass-l1v4ol",
        onClick: d,
        onKeyDown: z => {
          (z.key === "Enter" || z.key === " ") && (z.preventDefault(), d());
        },
        role: "button",
        tabIndex: 0,
        children: "Unify dashboard"
      })]
    }) : void 0,
    children: [aee(Cg, {
      bodyStyle: urc.privacyCardBody,
      children: uEe(Ys.Root, {
        accessibleLabel: "Privacy",
        children: [aee(Ys.Entry, {
          description: W,
          label: H,
          labelAccessory: _ ? aee(Ig, {
            "aria-label": "Updating privacy settings",
            indeterminate: !0,
            size: "sm",
            variant: "ring"
          }) : null,
          searchAliases: ["privacy", "privacy mode", "data sharing", "training"],
          children: h ? null : aee(F1, {
            "aria-label": "Privacy Mode",
            disabled: _,
            contentWidth: 280,
            renderTrigger: (z, K) => aee(gne, {
              ...z,
              disabled: _,
              open: K.open,
              placeholder: "Configure",
              size: "md",
              children: null
            }),
            onValueChange: z => {
              if (z !== null) switch (z) {
                case "NO_STORAGE":
                  U(uu.NO_STORAGE);
                  break;
                case "NO_TRAINING":
                  U(uu.NO_TRAINING);
                  break;
                case "USAGE_CODEBASE_TRAINING_ALLOWED":
                  U(uu.USAGE_CODEBASE_TRAINING_ALLOWED);
                  break;
                case "USAGE_DATA_TRAINING_ALLOWED":
                  U(uu.USAGE_DATA_TRAINING_ALLOWED);
                  break;
              }
            },
            options: j,
            placement: "bottom-end",
            value: $
          })
        }), p === uu.NO_STORAGE ? aee(Ys.Preview, {
          children: uEe("div", {
            className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-13ly8rp glass-g31tg3 glass-1xlntvz glass-43mhey glass-19aaqeu glass-fifm61",
            children: [aee("span", {
              children: "Privacy Mode (Legacy) is enabled. Background Agent and some features not available."
            }), h ? null : aee("span", {
              className: "glass-1ypdohk glass-l1v4ol",
              onClick: () => U(uu.NO_TRAINING),
              onKeyDown: z => {
                (z.key === "Enter" || z.key === " ") && (z.preventDefault(), U(uu.NO_TRAINING));
              },
              role: "button",
              tabIndex: 0,
              children: "Switch to Privacy Mode"
            })]
          })
        }) : null]
      })
    }), h ? uEe("p", {
      className: "glass-dj266r glass-at24cr glass-exx8yu glass-1yxiud8 glass-18d9i69 glass-yab65l glass-1wm8ruf glass-19ji09o glass-4b2ntj",
      children: ["Data Sharing is controlled by ", y ? "the" : "your", " team admin.", " ", aee("span", {
        className: "glass-1ypdohk glass-l1v4ol",
        onClick: () => {
          const z = i.getCredentials().websiteUrl;
          s.open(y ? `${i.getSettingsUrl()}?tab=settings&openPrivacy=true` : `${z}/privacy`, {
            openExternal: !0
          });
        },
        role: "button",
        tabIndex: 0,
        children: y ? "Configure here." : "Learn more about Data Sharing."
      })]
    }) : null, f > 0 && !h ? uEe("p", {
      className: "glass-dj266r glass-at24cr glass-exx8yu glass-1yxiud8 glass-18d9i69 glass-yab65l glass-1wm8ruf glass-19ji09o glass-4b2ntj",
      children: [aee("strong", {
        className: "glass-1izesbo glass-1s688f",
        children: "Data Sharing is paused for your first day of usage."
      }), " ", "Sharing will activate in ", f, " hour", f === 1 ? "" : "s", ".", OQm ? uEe(MNv, {
        children: [" ", aee("span", {
          className: "glass-1ypdohk glass-l1v4ol",
          onClick: () => {
            n.executeCommand("cursorAuth.skipPrivacyModeGracePeriod");
          },
          role: "button",
          tabIndex: 0,
          children: "Share Now"
        })]
      }) : null]
    }) : null]
  });
}
function z7w(t) {
  switch (t) {
    case uu.NO_TRAINING:
      return "NO_TRAINING";
    case uu.USAGE_DATA_TRAINING_ALLOWED:
      return "USAGE_DATA_TRAINING_ALLOWED";
    case uu.USAGE_CODEBASE_TRAINING_ALLOWED:
      return "USAGE_CODEBASE_TRAINING_ALLOWED";
    default:
      return "NO_STORAGE";
  }
}
var DNv,
  urc,
  V7w = L({
    "privacy-settings-section.react.js"() {
      "use strict";

      E(), Rt(), Mu(), aI(), bi(), na(), ta(), Ja(), Hm(), zv(), Bg(), OE(), s_(), rp(), pf(), Rs(), PDe(), jDe(), Nc(), ds(), kc(), er(), IDs(), DNv = 1e3, urc = {
        privacySectionBody: {
          kOIVth: "glass-ehausa",
          $$css: !0
        },
        privacyCardBody: {
          kB7OPa: "glass-9f619",
          kpe85a: "glass-14ndyrl",
          kE3dHu: "glass-1e7ydrk",
          $$css: !0
        }
      };
    }
  });
import { c as F6n } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as K7w, useState as NNv, useSyncExternalStore as LNv } from "./react-runtime/react/esm-index-production.js";
import { jsx as JT, Fragment as Y7w, jsxs as iYe } from "./react-runtime/react/esm-jsx-runtime-production.js";
function X7w(t) {
  const e = F6n(3),
    [n, i] = NNv("unknown");
  let r, s;
  return e[0] !== t ? (r = o => {
    if (t === void 0) return;
    let a = !1;
    o.add(t.onDidChangeMenuBarVisibility(l => {
      a = !0, i(l);
    })), t.getMenuBarVisibility().then(l => {
      !o.isDisposed && !a && i(l);
    });
  }, s = [t], e[0] = t, e[1] = r, e[2] = s) : (r = e[1], s = e[2]), cx(r, s), n;
}
function Q7w(t) {
  const e = F6n(4);
  let n;
  e[0] !== t ? (n = () => t.isAuthenticated(), e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  return e[2] !== t ? (r = s => (t.addLoginChangedListener(s), () => t.removeLoginChangedListener(s)), e[2] = t, e[3] = r) : r = e[3], LNv(r, i, i);
}
function ONv(t) {
  const e = F6n(25);
  let n;
  e[0] !== t ? (n = t === void 0 ? {} : t, e[0] = t, e[1] = n) : n = e[1];
  const {
      banner: i
    } = n,
    r = Qe(ts),
    s = Qe(cs),
    o = Q7w(r),
    {
      membershipType: a
    } = c2t(),
    l = s.isGlass === !0;
  let c;
  e[2] !== a || e[3] !== o ? (c = o ? JT(J7w, {
    membershipType: a
  }) : JT(Z7w, {}), e[2] = a, e[3] = o, e[4] = c) : c = e[4];
  let u;
  e[5] !== l ? (u = l ? null : iYe(Y7w, {
    children: [JT(y7w, {}), JT(u7w, {})]
  }), e[5] = l, e[6] = u) : u = e[6];
  let d, h;
  e[7] !== l ? (d = JT(e8w, {
    isGlass: l
  }), h = JT(n8w, {
    isGlass: l
  }), e[7] = l, e[8] = d, e[9] = h) : (d = e[8], h = e[9]);
  let p;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (p = JT(zBw, {}), e[10] = p) : p = e[10];
  let f;
  e[11] !== a || e[12] !== o ? (f = o ? JT(q7w, {
    membershipType: a
  }) : null, e[11] = a, e[12] = o, e[13] = f) : f = e[13];
  let g;
  e[14] !== r || e[15] !== o ? (g = o ? JT("div", {
    className: "glass-78zum5 glass-1q0g3np glass-167g77z glass-6s0dn4 glass-1nhvcw1 glass-exx8yu glass-y13l1i glass-18d9i69 glass-163pfp",
    children: JT(Fn, {
      onClick: () => void r.logout(),
      size: "md",
      variant: "outline",
      children: "Log Out"
    })
  }) : null, e[14] = r, e[15] = o, e[16] = g) : g = e[16];
  let _;
  return e[17] !== i || e[18] !== c || e[19] !== u || e[20] !== d || e[21] !== h || e[22] !== f || e[23] !== g ? (_ = iYe(rK, {
    banner: i,
    title: "General",
    children: [c, u, d, h, p, f, g]
  }), e[17] = i, e[18] = c, e[19] = u, e[20] = d, e[21] = h, e[22] = f, e[23] = g, e[24] = _) : _ = e[24], _;
}
function Z7w() {
  const t = Qe(ts),
    e = Qe(Wf),
    n = Qe(Og),
    i = Qe(Fv),
    r = Qe($r),
    [s, o] = NNv(void 0),
    a = i.getCredentials()?.credentialsDisplayName?.toLowerCase().includes("local") === !0,
    l = K7w(c => {
      c.preventDefault();
      const {
        clientX: u,
        clientY: d
      } = c;
      (async () => {
        const h = await t.loginLink();
        if (!h) return;
        const p = new rl("copySignInLink", "Copy sign in link", void 0, !0, async () => {
          try {
            await e.writeText(h), r.info("Sign in link copied to clipboard");
          } catch (f) {
            console.error("Failed to copy to clipboard:", f), r.error("Failed to copy link to clipboard");
          }
        });
        n.showContextMenu({
          getAnchor: () => ({
            x: u,
            y: d
          }),
          getActions: () => [p]
        });
      })();
    }, [t, e, n, r]);
  return JT(Cg, {
    children: iYe(Ys.Root, {
      accessibleLabel: "Account",
      children: [JT(Ys.Entry, {
        description: "Sign in to get started with Cursor's AI features",
        label: "Sign In",
        searchAliases: ["sign in", "login", "account"],
        children: JT("div", {
          onContextMenu: l,
          children: JT(Fn, {
            onClick: () => void t.login(),
            size: "sm",
            variant: "primary",
            children: "Sign In"
          })
        })
      }), a ? _en.map(c => JT(Ys.Entry, {
        description: c.settingsDescription,
        label: c.settingsLabel,
        children: iYe(Fn, {
          disabled: s === c.mode,
          onClick: () => {
            o(c.mode), (async () => {
              try {
                await t.login(c.mode);
              } finally {
                o(void 0);
              }
            })();
          },
          size: "sm",
          variant: "outline",
          children: [c.settingsButtonTitle, s === c.mode ? JT($t, {
            "aria-hidden": !0,
            name: "loading"
          }) : null]
        })
      }, c.mode)) : null]
    })
  });
}
function J7w(t) {
  const e = F6n(26),
    {
      membershipType: n
    } = t,
    i = Qe(fb),
    r = Qe(Zr),
    s = Qe(ts),
    o = Qe(Y_),
    a = Qe(LG),
    l = orc();
  let c;
  e[0] !== s || e[1] !== l.isMerged || e[2] !== a ? (c = () => {
    if (l.isMerged) {
      a.openUnifiedDashboard();
      return;
    }
    s.settings();
  }, e[0] = s, e[1] = l.isMerged, e[2] = a, e[3] = c) : c = e[3];
  const u = c;
  let d;
  e[4] !== i ? (d = w => {
    const T = i.onDidChange(w);
    return () => T.dispose();
  }, e[4] = i, e[5] = d) : d = e[5];
  let h, p;
  e[6] !== i ? (h = () => i.getCached().viewerCanInviteMembers ?? !0, p = () => i.getCached().viewerCanInviteMembers ?? !0, e[6] = i, e[7] = h, e[8] = p) : (h = e[7], p = e[8]);
  const f = LNv(d, h, p);
  let g;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (g = ["account", "billing", "subscription"], e[9] = g) : g = e[9];
  let _;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (_ = JT($t, {
    "aria-hidden": !0,
    color: "tertiary",
    name: "link-external"
  }), e[10] = _) : _ = e[10];
  let b;
  e[11] !== u ? (b = JT(Ys.Entry, {
    description: "Manage your account and billing",
    label: "Cursor Account",
    searchAliases: g,
    children: iYe(Fn, {
      "aria-label": "Open Cursor Account",
      onClick: u,
      size: "md",
      variant: "outline",
      children: ["Open", _]
    })
  }), e[11] = u, e[12] = b) : b = e[12];
  let y;
  e[13] !== n || e[14] !== l.isMerged || e[15] !== l.nextUpgrade ? (y = n === Ur.FREE ? JT(WBw, {
    isMerged: l.isMerged,
    nextUpgrade: l.nextUpgrade
  }) : null, e[13] = n, e[14] = l.isMerged, e[15] = l.nextUpgrade, e[16] = y) : y = e[16];
  let S;
  e[17] !== r || e[18] !== f || e[19] !== n || e[20] !== o ? (S = n === Ur.ENTERPRISE && f ? JT(Ys.Entry, {
    description: "Accelerate development, shared knowledge, and context across your team",
    label: "Invite Team Members",
    searchAliases: ["invite", "team", "members"],
    children: iYe(Fn, {
      "aria-label": "Invite Team Members",
      onClick: () => {
        r.trackEvent("ide_settings.invite_teammates_clicked", {
          source: "general_tab",
          experiment_enabled: !1
        }), o.showInviteModal();
      },
      size: "md",
      variant: "primary",
      children: [JT($t, {
        "aria-hidden": !0,
        name: "link"
      }), "Invite"]
    })
  }) : null, e[17] = r, e[18] = f, e[19] = n, e[20] = o, e[21] = S) : S = e[21];
  let k;
  return e[22] !== b || e[23] !== y || e[24] !== S ? (k = JT(Cg, {
    children: iYe(Ys.Root, {
      accessibleLabel: "Account",
      children: [b, y, S]
    })
  }), e[22] = b, e[23] = y, e[24] = S, e[25] = k) : k = e[25], k;
}
function e8w(t) {
  const e = F6n(20),
    {
      isGlass: n
    } = t,
    i = Qe(Zr),
    r = Qe(yi),
    [s, o] = VX($0r, !0),
    a = gNv(-1, wDs, t8w),
    l = qO(r, "glassAutoContinueInterruptedAgents", !0) === !0;
  let c;
  e[0] !== i || e[1] !== n || e[2] !== o || e[3] !== s ? (c = n ? JT(Ys.Entry, {
    description: "Show rotating tips on the empty screen",
    label: "Tips",
    searchAliases: ["tips", "rotating tips", "new chat", "empty screen"],
    children: JT(Tv, {
      checked: s,
      onCheckedChange: g => {
        o(g), i.trackEvent("ide_settings.setting_changed", {
          settingId: "glass_empty_state_tips",
          section: "agents",
          value: String(g)
        });
      }
    })
  }) : null, e[0] = i, e[1] = n, e[2] = o, e[3] = s, e[4] = c) : c = e[4];
  let u;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (u = ["startup", "agents window", "launch", "open agents window on startup"], e[5] = u) : u = e[5];
  let d;
  e[6] !== i || e[7] !== r ? (d = g => {
    g !== null && (tNv(r, g), i.trackEvent("ide_settings.setting_changed", {
      settingId: "open_agents_window_on_startup",
      section: "agents",
      value: g
    }));
  }, e[6] = i, e[7] = r, e[8] = d) : d = e[8];
  let h;
  e[9] !== a || e[10] !== d ? (h = JT(Ys.Entry, {
    description: "Controls which windows Cursor restores on startup",
    label: "Window Restoration",
    searchAliases: u,
    children: JT(F1, {
      "aria-label": "Window Restoration",
      onValueChange: d,
      options: FNv,
      placement: "bottom-end",
      value: a
    })
  }), e[9] = a, e[10] = d, e[11] = h) : h = e[11];
  let p;
  e[12] !== l || e[13] !== n || e[14] !== r ? (p = n ? JT(Ys.Entry, {
    description: "Automatically resume working on agents and their subagents after a reload or restart",
    id: Yvl,
    label: "Continue Interrupted Agents",
    searchAliases: ["automatically resume", "continue agents", "continue working", "relaunch agents", "reload", "resume interrupted agents", "resume working", "subagents"],
    children: JT(Tv, {
      checked: l,
      onCheckedChange: g => {
        gg(r, "glassAutoContinueInterruptedAgents", g);
      }
    })
  }) : null, e[12] = l, e[13] = n, e[14] = r, e[15] = p) : p = e[15];
  let f;
  return e[16] !== c || e[17] !== h || e[18] !== p ? (f = JT(Cg, {
    title: "Startup",
    children: iYe(Ys.Root, {
      accessibleLabel: "Startup",
      children: [c, h, p]
    })
  }), e[16] = c, e[17] = h, e[18] = p, e[19] = f) : f = e[19], f;
}
function t8w(t) {
  return PBw(t);
}
function n8w(t) {
  const e = F6n(38),
    {
      isGlass: n
    } = t,
    i = Qe(ia),
    r = Qe(jTt),
    [s, o] = VX(A0r, !1),
    a = t6(i, s8w),
    l = t6(i, r8w),
    c = jh(E9i),
    u = X7w(c);
  let d;
  e[0] !== c ? (d = () => {
    c?.openMenuBarSettings();
  }, e[0] = c, e[1] = d) : d = e[1];
  const h = d,
    p = vr && l && u === "blocked",
    [f, g] = Kye("cloudAgentApprovalNotificationsWhileFocused");
  let _;
  e[2] !== i || e[3] !== r ? (_ = $ => {
    i.setApplicationUserPersistentStorage("systemNotificationsEnabled", $), !(!$ || !r.isSupported() || r.hasPermission()) && r.requestPermission().catch(i8w);
  }, e[2] = i, e[3] = r, e[4] = _) : _ = e[4];
  const b = _;
  let y;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (y = ["notifications", "system notifications"], e[5] = y) : y = e[5];
  let S;
  e[6] !== b || e[7] !== a ? (S = JT(Ys.Entry, {
    description: "Show system notifications when Agent completes or needs attention",
    label: "System Notifications",
    searchAliases: y,
    children: JT(Tv, {
      checked: a,
      onCheckedChange: b
    })
  }), e[6] = b, e[7] = a, e[8] = S) : S = e[8];
  let k;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (k = ["approval", "cloud agent", "notifications"], e[9] = k) : k = e[9];
  const w = !a;
  let T;
  e[10] !== f || e[11] !== g || e[12] !== w ? (T = JT(Ys.Entry, {
    description: "Also show the approval banner while Cursor is focused; the request card in the agent conversation always shows",
    label: "Cloud Agent Approval Banners While Focused",
    searchAliases: k,
    children: JT(Tv, {
      checked: f,
      disabled: w,
      onCheckedChange: g
    })
  }), e[10] = f, e[11] = g, e[12] = w, e[13] = T) : T = e[13];
  let I;
  e[14] !== s || e[15] !== n || e[16] !== o ? (I = n ? JT(Ys.Entry, {
    description: "Show notifications for less urgent issues",
    label: "Warning Notifications",
    searchAliases: ["warning", "toast", "notifications"],
    children: JT(Tv, {
      checked: s,
      onCheckedChange: o
    })
  }) : null, e[14] = s, e[15] = n, e[16] = o, e[17] = I) : I = e[17];
  let A;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (A = ["menu bar", "system tray", "tray icon"], e[18] = A) : A = e[18];
  let P;
  e[19] !== h || e[20] !== p ? (P = p ? iYe("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-h8yej3 glass-1l7klhg glass-1cirpnj",
    children: [JT("span", {
      className: "glass-98rzlu glass-euugli glass-fifm61 glass-19aaqeu",
      children: "Cursor is turned off in System Settings > Menu Bar > Allow in the Menu Bar"
    }), JT(Fn, {
      onClick: h,
      size: "md",
      variant: "outline",
      children: "Open Settings"
    })]
  }) : void 0, e[19] = h, e[20] = p, e[21] = P) : P = e[21];
  let M;
  e[22] !== i ? (M = $ => {
    i.setApplicationUserPersistentStorage("systemTrayEnabled", $);
  }, e[22] = i, e[23] = M) : M = e[23];
  let N;
  e[24] !== l || e[25] !== M ? (N = JT(Tv, {
    checked: l,
    onCheckedChange: M
  }), e[24] = l, e[25] = M, e[26] = N) : N = e[26];
  let O;
  e[27] !== P || e[28] !== N ? (O = JT(Ys.Entry, {
    description: vr ? "Show Cursor in menu bar" : "Show Cursor in system tray",
    label: vr ? "Menu Bar Icon" : "System Tray Icon",
    searchAliases: A,
    supplemental: P,
    children: N
  }), e[27] = P, e[28] = N, e[29] = O) : O = e[29];
  let U;
  e[30] !== n ? (U = JT(BBw, {
    isGlass: n
  }), e[30] = n, e[31] = U) : U = e[31];
  let j;
  return e[32] !== O || e[33] !== U || e[34] !== S || e[35] !== T || e[36] !== I ? (j = JT(Cg, {
    title: "Notifications",
    children: iYe(Ys.Root, {
      accessibleLabel: "Notifications",
      children: [S, T, I, O, U]
    })
  }), e[32] = O, e[33] = U, e[34] = S, e[35] = T, e[36] = I, e[37] = j) : j = e[37], j;
}
function i8w(t) {
  console.error("Failed to request notification permission", t);
}
function r8w(t) {
  return t.systemTrayEnabled ?? !0;
}
function s8w(t) {
  return t.systemNotificationsEnabled ?? !1;
}
var FNv,
  BNv = L({
    "general-config.react.js"() {
      "use strict";

      E(), Rt(), gu(), ba(), Ri(), wg(), MBw(), sVt(), VJ(), Ja(), wu(), Hm(), nNv(), UO(), LV(), Ss(), s_(), Jy(), Rs(), I9i(), Yy(), ven(), UBw(), GBw(), KBw(), b7w(), R7w(), V7w(), qye(), IDs(), vNv(), ao(), yen(), $De(), WA(), jDe(), Nc(), M_(), Gs(), er(), FNv = [{
        value: "default",
        label: "Default"
      }, {
        value: "agentWindow",
        label: "Agent Window"
      }, {
        value: "lastUsedWindows",
        label: "Last Used Windows"
      }];
    }
  });
function o8w(t) {
  return t ? "Choose Origin (cursor.com/codebase) or GitHub for GitHub pull request links on web and desktop" : "Choose Origin (cursor.com/codebase), GitHub, or Graphite for pull request links on web and desktop";
}
function a8w({
  signedIn: t,
  hasTeam: e,
  canOpenOriginReview: n
}) {
  const i = [];
  return e && i.push({
    id: "team_default",
    label: "Team Default"
  }), i.push({
    id: "reviewCursor",
    label: "Origin"
  }), i.push({
    id: "github",
    label: "GitHub"
  }), n || i.push({
    id: "graphite",
    label: "Graphite"
  }), {
    showSection: t,
    showPrLinkDestination: t,
    destinationItems: i,
    providerDescription: o8w(n)
  };
}
function l8w(t) {
  switch (t) {
    case "reviewCursor":
      return "reviewCursor";
    case "graphite":
      return "graphite";
    case "github":
      return "github";
    default:
      return null;
  }
}
function c8w(t, e) {
  if (t === "graphite" && e.canOpenGithubPrLinksInReviewCursor) return "Origin";
  switch (t) {
    case "github":
      return "GitHub";
    case "graphite":
      return "Graphite";
    case "reviewCursor":
      return "Origin";
    default:
      return e.hasTeam ? "Team Default" : e.canOpenGithubPrLinksInReviewCursor ? "Origin" : "GitHub";
  }
}
function u8w(t, e) {
  return t === "graphite" && e.canOpenGithubPrLinksInReviewCursor ? "reviewCursor" : t === null ? e.hasTeam ? "team_default" : e.canOpenGithubPrLinksInReviewCursor ? "reviewCursor" : "github" : t;
}
var UNv,
  jNv = L({
    "pullRequestPreferences.js"() {
      "use strict";

      E(), UNv = "Open pull request links inside Cursor or in the default browser";
    }
  });
function d8w({
  canConfigure: t,
  queryReady: e,
  hasTeam: n
}) {
  return {
    showRow: t && e,
    options: [...h1k({
      includeTeamDefault: n
    })],
    description: bWm
  };
}
function h8w(t, e) {
  const n = p1k(t, {
    includeTeamDefault: e.hasTeam,
    forcedOrigin: e.forcedOrigin
  });
  return {
    dropdownId: n.id,
    label: n.label,
    lockedReason: e.forcedOrigin ? "dogfood-origin" : void 0,
    disabled: e.forcedOrigin || e.controlsDisabled
  };
}
var $Nv = L({
  "creation-provider-preference.js"() {
    "use strict";

    E(), zo(), zo();
  }
});
import { c as drc } from "./react-runtime/react/esm-compiler-runtime-production.js";
function p8w(t, e) {
  return ["glass-preferred-repo-source", t, e ?? 0];
}
function HNv(t) {
  return {
    queryKey: ["glass-preferred-repo-source", t]
  };
}
function m8w(t) {
  return t === lPe.ORIGIN ? "origin" : "github";
}
function WNv(t) {
  switch (t) {
    case lPe.ORIGIN:
      return "origin";
    case lPe.GITHUB:
      return "github";
    default:
      return null;
  }
}
function f8w(t) {
  switch (t) {
    case "origin":
      return lPe.ORIGIN;
    case "github":
      return lPe.GITHUB;
    case null:
      return lPe.UNSPECIFIED;
  }
}
function g8w({
  enabled: t,
  isPending: e,
  data: n
}) {
  return t ? e ? {
    type: "loading",
    preferredRepoSource: "github",
    originRepoUnificationEnabled: !0
  } : n == null ? {
    type: "legacy",
    preferredRepoSource: void 0,
    originRepoUnificationEnabled: !1
  } : {
    type: "ready",
    preferredRepoSource: n,
    originRepoUnificationEnabled: !0
  } : {
    type: "legacy",
    preferredRepoSource: void 0,
    originRepoUnificationEnabled: !1
  };
}
function GNv(t, e) {
  return t === void 0 ? t : {
    ...t,
    userPreference: e,
    preference: e ?? t.teamPreference ?? "github"
  };
}
function v8w(t) {
  return t?.canConfigure ? t.preference : void 0;
}
function hrc() {
  const t = drc(19),
    e = Qe(Ql),
    n = Qe(ts),
    i = o5i(),
    r = Rnv(),
    s = _l("cloud_agent_origin_repos");
  let o;
  t[0] !== n || t[1] !== i || t[2] !== s ? (o = s && i !== "" && n.isAuthenticated(), t[0] = n, t[1] = i, t[2] = s, t[3] = o) : o = t[3];
  const a = o;
  let l;
  t[4] !== i || t[5] !== r ? (l = p8w(i, r), t[4] = i, t[5] = r, t[6] = l) : l = t[6];
  let c;
  t[7] !== e || t[8] !== r ? (c = async p => {
    const {
        signal: f
      } = p,
      _ = await (await e.dashboardClient()).getRepoSourcePreference(new bGa(r !== void 0 ? {
        teamId: r
      } : {}), {
        signal: f
      });
    return {
      preference: m8w(_.effectivePreference),
      userPreference: WNv(_.userPreference),
      teamPreference: WNv(_.teamPreference),
      canConfigure: _.canConfigure,
      originReposEnabled: _.originReposEnabled
    };
  }, t[7] = e, t[8] = r, t[9] = c) : c = t[9];
  let u;
  t[10] !== a || t[11] !== l || t[12] !== c ? (u = {
    queryKey: l,
    queryFn: c,
    enabled: a
  }, t[10] = a, t[11] = l, t[12] = c, t[13] = u) : u = t[13];
  const d = em(u, u2t);
  let h;
  return t[14] !== a || t[15] !== d.data || t[16] !== d.isError || t[17] !== d.isPending ? (h = {
    enabled: a,
    isPending: d.isPending,
    isError: d.isError,
    data: d.data
  }, t[14] = a, t[15] = d.data, t[16] = d.isError, t[17] = d.isPending, t[18] = h) : h = t[18], h;
}
function _8w({
  queryState: t,
  selectPreference: e
}) {
  return g8w({
    enabled: t.enabled,
    isPending: t.isPending,
    data: e(t.data)
  });
}
function b8w() {
  const t = drc(2),
    e = hrc();
  let n;
  return t[0] !== e ? (n = _8w({
    queryState: e,
    selectPreference: v8w
  }), t[0] = e, t[1] = n) : n = t[1], n;
}
function y8w() {
  return b8w().preferredRepoSource;
}
function S8w({
  enabled: t,
  isPending: e,
  originReposEnabled: n,
  canConfigure: i,
  preference: r
}) {
  return t ? e ? {
    type: "loading",
    preferredRepoSource: "github",
    originRepoUnificationEnabled: !0
  } : n !== !0 ? {
    type: "legacy",
    preferredRepoSource: void 0,
    originRepoUnificationEnabled: !1
  } : {
    type: "ready",
    preferredRepoSource: i === !0 ? r : void 0,
    originRepoUnificationEnabled: !0
  } : {
    type: "legacy",
    preferredRepoSource: void 0,
    originRepoUnificationEnabled: !1
  };
}
function B6n() {
  const t = drc(6),
    e = hrc(),
    n = e.data?.originReposEnabled,
    i = e.data?.canConfigure,
    r = e.data?.preference;
  let s;
  return t[0] !== e.enabled || t[1] !== e.isPending || t[2] !== n || t[3] !== i || t[4] !== r ? (s = S8w({
    enabled: e.enabled,
    isPending: e.isPending,
    originReposEnabled: n,
    canConfigure: i,
    preference: r
  }), t[0] = e.enabled, t[1] = e.isPending, t[2] = n, t[3] = i, t[4] = r, t[5] = s) : s = t[5], s;
}
function k8w() {
  return B6n().preferredRepoSource;
}
var u2t,
  d2t = L({
    "use-preferred-repo-source.react.js"() {
      "use strict";

      E(), xh(), Mu(), jc(), pf(), Rs(), bIs(), pN(), Nc(), u2t = new ece({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: !1,
            retry: rS(2),
            staleTime: 300 * 1e3
          }
        }
      });
    }
  });
import { c as w8w } from "./react-runtime/react/esm-compiler-runtime-production.js";
function qNv(t) {
  for (const [e, n] of t) u2t.setQueryData(e, n);
}
function C8w() {
  const t = w8w(23),
    e = Qe(ts),
    n = o5i(),
    i = Rnv() !== void 0,
    r = hrc(),
    s = r.enabled && !r.isPending && !r.isError && r.data !== void 0,
    o = r.data?.canConfigure === !0,
    a = yb(SWm, o && s);
  let l;
  t[0] !== e ? (l = {
    mutationFn: async w => {
      const {
          preference: T,
          authId: I
        } = w,
        A = await e.dashboardClient();
      return e.getCurrentAuthId() !== I ? {
        wrote: !1
      } : (await A.updateUserRepoSourcePreference(new yGa({
        preference: f8w(T)
      })), {
        wrote: !0
      });
    },
    onMutate: async w => {
      const {
        preference: T,
        authId: I
      } = w;
      if (e.getCurrentAuthId() !== I) return {
        previous: []
      };
      const A = HNv(I);
      if (await u2t.cancelQueries(A), e.getCurrentAuthId() !== I) return {
        previous: []
      };
      const P = u2t.getQueriesData(A);
      return u2t.setQueriesData(A, M => GNv(M, T)), {
        previous: P
      };
    },
    onError: E8w,
    onSuccess: T8w
  }, t[0] = e, t[1] = l) : l = t[1];
  const c = _T(l, u2t),
    {
      error: u,
      isPending: d,
      mutate: h
    } = c,
    p = d || r.isPending || r.data === void 0;
  let f;
  t[2] !== n || t[3] !== p || t[4] !== a || t[5] !== h ? (f = w => {
    a || p || h({
      preference: m1k(w),
      authId: n
    });
  }, t[2] = n, t[3] = p, t[4] = a, t[5] = h, t[6] = f) : f = t[6];
  const g = f,
    _ = r.data?.userPreference ?? null;
  let b;
  t[7] !== o || t[8] !== i || t[9] !== s ? (b = d8w({
    canConfigure: o,
    queryReady: s,
    hasTeam: i
  }), t[7] = o, t[8] = i, t[9] = s, t[10] = b) : b = t[10];
  let y;
  t[11] !== p || t[12] !== a || t[13] !== i || t[14] !== _ ? (y = h8w(_, {
    hasTeam: i,
    forcedOrigin: a,
    controlsDisabled: p
  }), t[11] = p, t[12] = a, t[13] = i, t[14] = _, t[15] = y) : y = t[15];
  let S;
  t[16] !== u ? (S = u === null || xP(u) ? null : u instanceof Error ? u.message : "Failed to save", t[16] = u, t[17] = S) : S = t[17];
  let k;
  return t[18] !== g || t[19] !== b || t[20] !== y || t[21] !== S ? (k = {
    presentation: b,
    display: y,
    saveError: S,
    selectPreference: g
  }, t[18] = g, t[19] = b, t[20] = y, t[21] = S, t[22] = k) : k = t[22], k;
}
function T8w(t, e, n) {
  const {
    preference: i,
    authId: r
  } = e;
  if (!t.wrote) {
    n !== void 0 && qNv(n.previous);
    return;
  }
  u2t.setQueriesData(HNv(r), s => GNv(s, i));
}
function E8w(t, e, n) {
  xP(t) || n === void 0 || qNv(n.previous);
}
var I8w = L({
  "use-creation-provider-preference.react.js"() {
    "use strict";

    E(), zo(), xh(), Mu(), pf(), Rs(), $Nv(), pN(), bIs(), d2t(), Nc();
  }
});
import { c as zNv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as ADs, useEffect as prc, useState as RDs, useSyncExternalStore as VNv } from "./react-runtime/react/esm-index-production.js";
function x8w(t) {
  switch (AZt(t)) {
    case rN.REVIEW_CURSOR:
      return "reviewCursor";
    case rN.GRAPHITE:
      return "graphite";
    case rN.GITHUB:
      return "github";
    default:
      return null;
  }
}
function A8w(t) {
  switch (t) {
    case "reviewCursor":
      return rN.REVIEW_CURSOR;
    case "graphite":
      return rN.GRAPHITE;
    case "github":
      return rN.GITHUB;
    default:
      return rN.UNSPECIFIED;
  }
}