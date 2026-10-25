var yx_,
  Sx_,
  kx_,
  wx_,
  Cx_,
  FeT = L({
    "ReactTranscriptGallery.react.js"() {
      "use strict";

      E(), Rt(), kAs(), LeT(), yx_ = ["detailed", "compact-shells", "compact-ungrouped", "compact-grouped", "compact-all-grouped"], Sx_ = {
        "--conversation-text-inset": "11px",
        "--conversation-block-inset": "11px",
        "--conversation-tool-card-padding-x": "10px",
        "--conversation-tool-card-padding-y": "8px",
        "--conversation-tool-card-gap": "6px",
        "--conversation-tool-card-padding-tight-x": "calc(var(--conversation-tool-card-padding-x) - 2px)",
        "--conversation-text-font-size": "var(--cursor-font-size-lg, 14px)",
        "--conversation-tool-font-size": "var(--cursor-font-size-lg, 14px)",
        "--conversation-font-size": "var(--conversation-tool-font-size)",
        "--conversation-line-height": "var(--cursor-line-height-lg, 22px)",
        "--conversation-block-gap": "16px",
        "--conversation-list-before-gap": "8px",
        "--conversation-list-after-gap": "18px",
        "--conversation-heading-after-gap": "4px",
        "--conversation-embedded-block-before-gap": "12px",
        "--conversation-list-item-gap": "8px",
        "--react-composer-transcript-row-gap": "14px",
        display: "flex",
        flexDirection: "column",
        gap: 14,
        width: "100%",
        maxWidth: 680,
        boxSizing: "border-box",
        padding: 16,
        borderRadius: 8,
        border: "1px solid var(--vscode-panel-border)",
        background: "var(--vscode-editor-background)"
      }, kx_ = () => ({
        copyMessage: () => {},
        replyToMessage: () => {},
        forkChat: () => {},
        timestampLabel: "2m ago",
        timestampTitle: "Today at 2:14 PM",
        timestampSubtitle: "Worked for 2m 15s",
        moreSections: [{
          id: "dev",
          items: [{
            id: "copy-request-id",
            label: "Copy request ID",
            icon: "copy",
            onSelect: () => {}
          }]
        }]
      }), wx_ = () => DEe("span", {
        style: {
          fontSize: 12,
          color: "var(--vscode-descriptionForeground)"
        },
        children: "3 files changed \xB7 +48 \u221212"
      }), Cx_ = {
        autorunMode: t0.SMART_AUTO,
        sandboxAutoRunSettingEnabled: !0,
        availableAutorunModes: [{
          mode: t0.SMART_AUTO,
          label: "Auto-review (with Sandbox)",
          sandboxBacked: !0
        }, {
          mode: t0.SMART_AUTO,
          label: "Auto-review",
          sandboxBacked: !1
        }, {
          mode: t0.ASK_EVERY_TIME,
          label: "Ask Every Time"
        }, {
          mode: t0.USE_ALLOWLIST,
          label: "Use Allowlist"
        }],
        onSetAutorunMode: () => {},
        onApprovalDecision: () => {},
        onAddToAllowlist: () => {}
      };
    }
  });
function BeT() {
  const t = as(),
    e = t.reactiveStorageService,
    n = t.storageService,
    [i, r] = Yt("applicationUserPersistent"),
    [s, o] = Yt("{}"),
    [a, l] = Yt(null),
    [c, u] = Yt(""),
    [d, h] = Yt(0),
    [p, f] = Yt(""),
    [g, _] = Yt(""),
    [b, y] = Yt(-1),
    [S, k] = Yt(0),
    [w, T] = Yt([]);
  let I, A, P;
  jn(() => {
    const G = i(),
      Y = b(),
      Q = S();
    let X;
    switch (G) {
      case "applicationUserPersistent":
        X = e.applicationUserPersistentStorage;
        break;
      case "storageService":
        {
          const te = {},
            ie = n.keys(Y, Q);
          for (const re of ie) {
            const se = n.get(re, Y);
            if (se !== void 0) try {
              te[re] = JSON.parse(se);
            } catch {
              te[re] = se;
            }
          }
          X = te;
          break;
        }
    }
    const ee = JSON.stringify(X, null, 2);
    o(ee);
  });
  const M = () => {
      const G = p().trim(),
        Y = g().trim();
      if (!G) {
        l("Key cannot be empty");
        return;
      }
      try {
        const Q = i();
        let X;
        try {
          X = JSON.parse(Y);
        } catch {
          X = Y;
        }
        const ee = G.split(".");
        if (ee.length === 1) switch (Q) {
          case "applicationUserPersistent":
            e.setApplicationUserPersistentStorage(G, X);
            break;
          case "storageService":
            n.store(G, X, b(), S());
            break;
        } else {
          const ie = ee[0];
          let re;
          switch (Q) {
            case "applicationUserPersistent":
              re = e.applicationUserPersistentStorage[ie];
              break;
            case "storageService":
              if (re = n.get(ie, b()), re) try {
                re = JSON.parse(re);
              } catch {}
              break;
          }
          if (re && typeof re == "object") {
            const se = JSON.parse(JSON.stringify(re));
            let oe = se;
            for (let le = 1; le < ee.length - 1; le++) oe[ee[le]] === void 0 && (oe[ee[le]] = {}), oe = oe[ee[le]];
            switch (oe[ee[ee.length - 1]] = X, Q) {
              case "applicationUserPersistent":
                e.setApplicationUserPersistentStorage(ie, se);
                break;
              case "storageService":
                n.store(ie, se, b(), S());
                break;
            }
          } else throw new Error(`Cannot set nested property "${G}" - parent object does not exist or is not an object`);
        }
        T(ie => [...ie, {
          key: G,
          value: Y,
          action: "set",
          timestamp: new Date().toLocaleTimeString()
        }]), f(""), _(""), l(null);
        const te = i();
        r("applicationUserPersistent"), r(te);
      } catch (Q) {
        l(Q.message);
      }
    },
    N = () => {
      const G = p().trim();
      if (!G) {
        l("Key cannot be empty");
        return;
      }
      try {
        switch (i()) {
          case "applicationUserPersistent":
            e.setApplicationUserPersistentStorage(G, void 0);
            break;
          case "storageService":
            n.remove(G, b());
            break;
        }
        T(X => [...X, {
          key: G,
          value: "",
          action: "delete",
          timestamp: new Date().toLocaleTimeString()
        }]), f(""), _(""), l(null);
        const Q = i();
        r("applicationUserPersistent"), r(Q);
      } catch (Y) {
        l(Y.message);
      }
    },
    O = () => {
      const G = c().toLowerCase().trim();
      if (!G) return null;
      const Y = s(),
        Q = [];
      return Y.split(`
`).forEach((ee, te) => {
        const ie = ee.toLowerCase();
        let re = 0,
          se = ie.indexOf(G, re);
        for (; se !== -1;) Q.push({
          line: te,
          column: se,
          length: G.length,
          text: ee.substring(se, se + G.length)
        }), re = se + 1, se = ie.indexOf(G, re);
      }), Q.length > 0 && d() >= Q.length && h(0), {
        matches: Q,
        total: Q.length
      };
    },
    U = () => {
      const G = O();
      if (!G || G.total === 0) return;
      const Y = (d() + 1) % G.total;
      h(Y), $();
    },
    j = () => {
      const G = O();
      if (!G || G.total === 0) return;
      const Y = d() === 0 ? G.total - 1 : d() - 1;
      h(Y), $();
    },
    $ = () => {
      setTimeout(() => {
        const G = document.querySelector(".current-search-match");
        if (G && I) {
          const Y = I.getBoundingClientRect(),
            Q = G.offsetTop,
            X = Y.height,
            ee = Q - X / 2;
          I.scrollTo({
            top: Math.max(0, ee),
            behavior: "smooth"
          });
        }
      }, 100);
    },
    H = (G, Y) => {
      const Q = typeof Y == "string" ? Y : JSON.stringify(Y);
      f(G), _(Q), setTimeout(() => {
        P && (P.focus(), P.select());
      }, 10);
    },
    W = () => {
      const G = s(),
        Y = c().toLowerCase().trim(),
        Q = d();
      try {
        const X = JSON.parse(G);
        return z(X, 0, "", Y, Q, {
          count: 0
        });
      } catch {
        return Y ? K(G, Y) : (() => {
          var X = Eht();
          return je(X, G), X;
        })();
      }
    },
    z = (G, Y, Q, X, ee, te = {
      count: 0
    }) => {
      const ie = "  ".repeat(Y);
      if (G === null) return (() => {
        var re = Tx_();
        return re.style.setProperty("color", "var(--vscode-debugTokenExpression-number)"), re;
      })();
      if (typeof G == "boolean") return (() => {
        var re = Eht();
        return re.style.setProperty("color", "var(--vscode-debugTokenExpression-boolean)"), je(re, () => String(G)), re;
      })();
      if (typeof G == "number") return (() => {
        var re = Eht();
        return re.style.setProperty("color", "var(--vscode-debugTokenExpression-number)"), je(re, () => String(G)), re;
      })();
      if (typeof G == "string") return (() => {
        var re = Ex_(),
          se = re.firstChild,
          oe = se.nextSibling,
          le = oe.nextSibling;
        return re.style.setProperty("color", "var(--vscode-debugTokenExpression-string)"), je(re, G, oe), re;
      })();
      if (Array.isArray(G)) return G.length === 0 ? Ix_() : [xx_(), `
`, Ie(Nu, {
        each: G,
        children: (re, se) => [(() => {
          var oe = FCc(),
            le = oe.firstChild;
          return je(oe, ie, le), oe;
        })(), Kr(() => z(re, Y + 1, Q ? `${Q}[${se()}]` : `[${se()}]`, X, ee, te)), Kr(() => Kr(() => se() < G.length - 1)() && BCc()), `
`]
      }), (() => {
        var re = Ax_(),
          se = re.firstChild;
        return je(re, ie, se), re;
      })()];
      if (typeof G == "object") {
        const re = Object.keys(G);
        return re.length === 0 ? Rx_() : [Px_(), `
`, Ie(Nu, {
          each: re,
          children: (se, oe) => {
            const le = G[se],
              ce = `"${se}"`,
              ae = Q ? `${Q}.${se}` : se,
              de = X && (se.toLowerCase().includes(X) || ce.toLowerCase().includes(X));
            let ue = !1;
            return de && (ue = te.count === ee, te.count++), [(() => {
              var pe = FCc(),
                me = pe.firstChild;
              return je(pe, ie, me), pe;
            })(), (() => {
              var pe = Eht();
              return pe.addEventListener("mouseleave", me => {
                me.currentTarget.style.backgroundColor = de ? ue ? "var(--vscode-editor-findMatchBackground)" : "var(--vscode-editor-findMatchHighlightBackground)" : "transparent";
              }), pe.addEventListener("mouseenter", me => {
                me.currentTarget.style.backgroundColor = de ? "var(--vscode-editor-findMatchBackground)" : "var(--vscode-list-hoverBackground)";
              }), pe.addEventListener("dblclick", () => H(ae, le)), (de ? "var(--vscode-editor-findMatchBackground)" : "var(--vscode-debugTokenExpression-string)") != null ? pe.style.setProperty("color", de ? "var(--vscode-editor-findMatchBackground)" : "var(--vscode-debugTokenExpression-string)") : pe.style.removeProperty("color"), (de ? ue ? "var(--vscode-editor-findMatchBackground)" : "var(--vscode-editor-findMatchHighlightBackground)" : "transparent") != null ? pe.style.setProperty("background-color", de ? ue ? "var(--vscode-editor-findMatchBackground)" : "var(--vscode-editor-findMatchHighlightBackground)" : "transparent") : pe.style.removeProperty("background-color"), (de ? "2px" : "0") != null ? pe.style.setProperty("border-radius", de ? "2px" : "0") : pe.style.removeProperty("border-radius"), (de ? "1px 2px" : "0") != null ? pe.style.setProperty("padding", de ? "1px 2px" : "0") : pe.style.removeProperty("padding"), (ue ? "1px solid var(--vscode-editor-findMatchBorder)" : "none") != null ? pe.style.setProperty("border", ue ? "1px solid var(--vscode-editor-findMatchBorder)" : "none") : pe.style.removeProperty("border"), pe.style.setProperty("cursor", "pointer"), pe.style.setProperty("user-select", "none"), Lr(pe, ue ? "current-search-match" : ""), So(pe, "title", `Double-click to edit "${se}"`), je(pe, ce), pe;
            })(), Dx_(), Kr(() => z(le, Y + 1, ae, X, ee, te)), Kr(() => Kr(() => oe() < re.length - 1)() && BCc()), `
`];
          }
        }), (() => {
          var se = Mx_(),
            oe = se.firstChild;
          return je(se, ie, oe), se;
        })()];
      }
      return (() => {
        var re = Eht();
        return je(re, () => String(G)), re;
      })();
    },
    K = (G, Y) => {
      const Q = G.split(`
`),
        ee = O()?.matches[d()];
      return Ie(Nu, {
        each: Q,
        children: (te, ie) => {
          const re = te.toLowerCase();
          if (!re.includes(Y)) return [te, Kr(() => ie() < Q.length - 1 && `
`)];
          const se = [];
          let oe = 0,
            le = re.indexOf(Y, oe);
          for (; le !== -1;) {
            le > oe && se.push({
              text: te.substring(oe, le),
              isMatch: !1,
              isCurrentMatch: !1
            });
            const ce = !!(ee && ee.line === ie() && ee.column === le);
            se.push({
              text: te.substring(le, le + Y.length),
              isMatch: !0,
              isCurrentMatch: ce
            }), oe = le + Y.length, le = re.indexOf(Y, oe);
          }
          return oe < te.length && se.push({
            text: te.substring(oe),
            isMatch: !1,
            isCurrentMatch: !1
          }), [Ie(Nu, {
            each: se,
            children: ce => ce.isMatch ? (() => {
              var ae = Eht();
              return ae.style.setProperty("border-radius", "2px"), ae.style.setProperty("padding", "1px 2px"), ae.style.setProperty("color", "var(--vscode-editor-foreground)"), je(ae, () => ce.text), Wn(de => {
                var ue = ce.isCurrentMatch ? "var(--vscode-editor-findMatchBackground)" : "var(--vscode-editor-findMatchHighlightBackground)",
                  pe = ce.isCurrentMatch ? "1px solid var(--vscode-editor-findMatchBorder)" : "none",
                  me = ce.isCurrentMatch ? "current-search-match" : "";
                return ue !== de.e && ((de.e = ue) != null ? ae.style.setProperty("background-color", ue) : ae.style.removeProperty("background-color")), pe !== de.t && ((de.t = pe) != null ? ae.style.setProperty("border", pe) : ae.style.removeProperty("border")), me !== de.a && Lr(ae, de.a = me), de;
              }, {
                e: void 0,
                t: void 0,
                a: void 0
              }), ae;
            })() : (() => {
              var ae = Eht();
              return je(ae, () => ce.text), ae;
            })()
          }), Kr(() => ie() < Q.length - 1 && `
`)];
        }
      });
    };
  return Ie(gk, {
    title: "Reactive Storage Devtool",
    style: {
      display: "flex",
      "flex-direction": "column",
      gap: "16px",
      padding: "16px",
      height: "100%"
    },
    get children() {
      return [(() => {
        var G = Nx_(),
          Y = G.firstChild;
        return G.style.setProperty("margin-bottom", "8px"), Y.style.setProperty("opacity", "0.7"), Y.style.setProperty("font-size", "13px"), G;
      })(), (() => {
        var G = UCc();
        return G.style.setProperty("display", "flex"), G.style.setProperty("gap", "8px"), G.style.setProperty("flex-wrap", "wrap"), je(G, Ie(Nu, {
          each: P7s,
          children: Y => Ie(dl, {
            onClick: () => r(Y.type),
            get variant() {
              return i() === Y.type ? "primary" : "secondary";
            },
            get children() {
              return Y.label;
            }
          })
        })), G;
      })(), Ie(Bt, {
        get when() {
          return i() === "storageService";
        },
        get children() {
          var G = Lx_(),
            Y = G.firstChild,
            Q = Y.firstChild,
            X = Q.nextSibling,
            ee = X.firstChild,
            te = ee.nextSibling,
            ie = te.nextSibling,
            re = Y.nextSibling,
            se = re.firstChild,
            oe = se.nextSibling,
            le = oe.firstChild,
            ce = le.nextSibling;
          return G.style.setProperty("display", "flex"), G.style.setProperty("gap", "12px"), Y.style.setProperty("flex", "1"), Q.style.setProperty("display", "block"), Q.style.setProperty("margin-bottom", "4px"), Q.style.setProperty("font-size", "12px"), Q.style.setProperty("font-weight", "bold"), X.addEventListener("change", ae => y(parseInt(ae.currentTarget.value))), X.style.setProperty("width", "100%"), X.style.setProperty("padding", "6px 8px"), X.style.setProperty("background-color", "var(--vscode-dropdown-background)"), X.style.setProperty("color", "var(--vscode-dropdown-foreground)"), X.style.setProperty("border", "1px solid var(--vscode-dropdown-border)"), X.style.setProperty("border-radius", "2px"), X.style.setProperty("font-family", "var(--vscode-font-family)"), X.style.setProperty("font-size", "13px"), X.style.setProperty("box-sizing", "border-box"), X.style.setProperty("cursor", "pointer"), re.style.setProperty("flex", "1"), se.style.setProperty("display", "block"), se.style.setProperty("margin-bottom", "4px"), se.style.setProperty("font-size", "12px"), se.style.setProperty("font-weight", "bold"), oe.addEventListener("change", ae => k(parseInt(ae.currentTarget.value))), oe.style.setProperty("width", "100%"), oe.style.setProperty("padding", "6px 8px"), oe.style.setProperty("background-color", "var(--vscode-dropdown-background)"), oe.style.setProperty("color", "var(--vscode-dropdown-foreground)"), oe.style.setProperty("border", "1px solid var(--vscode-dropdown-border)"), oe.style.setProperty("border-radius", "2px"), oe.style.setProperty("font-family", "var(--vscode-font-family)"), oe.style.setProperty("font-size", "13px"), oe.style.setProperty("box-sizing", "border-box"), oe.style.setProperty("cursor", "pointer"), Wn(() => ee.value = -1), Wn(() => te.value = 0), Wn(() => ie.value = 1), Wn(() => X.value = b()), Wn(() => le.value = 0), Wn(() => ce.value = 1), Wn(() => oe.value = S()), G;
        }
      }), (() => {
        var G = Fx_(),
          Y = G.firstChild,
          Q = Y.firstChild;
        return G.style.setProperty("display", "flex"), G.style.setProperty("gap", "8px"), G.style.setProperty("align-items", "center"), Y.style.setProperty("flex", "1"), Y.style.setProperty("position", "relative"), Q.addEventListener("input", X => {
          u(X.currentTarget.value), h(0), setTimeout(() => {
            const ee = O();
            c() && ee && ee.total > 0 && $();
          }, 50);
        }), Q.style.setProperty("width", "100%"), Q.style.setProperty("padding", "6px 12px"), Q.style.setProperty("background-color", "var(--vscode-input-background)"), Q.style.setProperty("color", "var(--vscode-input-foreground)"), Q.style.setProperty("border", "1px solid var(--vscode-input-border)"), Q.style.setProperty("border-radius", "4px"), Q.style.setProperty("box-sizing", "border-box"), je(G, Ie(Bt, {
          get when() {
            return Kr(() => !!c())() && O();
          },
          get children() {
            var X = Ox_(),
              ee = X.firstChild;
            return X.style.setProperty("display", "flex"), X.style.setProperty("gap", "4px"), X.style.setProperty("align-items", "center"), ee.style.setProperty("font-size", "12px"), ee.style.setProperty("color", "var(--vscode-descriptionForeground)"), je(ee, (() => {
              var te = Kr(() => !!O()?.total);
              return () => te() ? `${d() + 1} of ${O()?.total}` : "0 matches";
            })()), je(X, Ie(dl, {
              onClick: j,
              variant: "secondary",
              get disabled() {
                return !O()?.total;
              },
              style: {
                padding: "2px 6px",
                "font-size": "12px"
              },
              children: "\u2191"
            }), null), je(X, Ie(dl, {
              onClick: U,
              variant: "secondary",
              get disabled() {
                return !O()?.total;
              },
              style: {
                padding: "2px 6px",
                "font-size": "12px"
              },
              children: "\u2193"
            }), null), X;
          }
        }), null), je(G, Ie(dl, {
          onClick: () => {
            u(""), h(0);
          },
          variant: "secondary",
          get disabled() {
            return !c();
          },
          children: "Clear"
        }), null), Wn(() => Q.value = c()), G;
      })(), Ie(Bt, {
        get when() {
          return a();
        },
        get children() {
          var G = UCc();
          return G.style.setProperty("padding", "8px 12px"), G.style.setProperty("background-color", "var(--vscode-inputValidation-errorBackground)"), G.style.setProperty("border", "1px solid var(--vscode-inputValidation-errorBorder)"), G.style.setProperty("border-radius", "4px"), G.style.setProperty("color", "var(--vscode-errorForeground)"), G.style.setProperty("font-size", "12px"), je(G, a), G;
        }
      }), (() => {
        var G = Bx_(),
          Y = G.firstChild,
          Q = Y.firstChild,
          X = Y.nextSibling;
        return G.style.setProperty("padding", "8px 12px"), G.style.setProperty("background-color", "var(--vscode-textBlockQuote-background)"), G.style.setProperty("border-left", "3px solid var(--vscode-textBlockQuote-border)"), G.style.setProperty("font-size", "12px"), je(Y, () => P7s.find(ee => ee.type === i())?.label, Q), je(G, () => P7s.find(ee => ee.type === i())?.description, null), G;
      })(), (() => {
        var G = jx_(),
          Y = G.firstChild,
          Q = Y.firstChild,
          X = Q.firstChild,
          ee = Y.nextSibling,
          te = ee.firstChild,
          ie = te.firstChild,
          re = ie.nextSibling,
          se = re.firstChild,
          oe = te.nextSibling,
          le = oe.firstChild,
          ce = le.firstChild,
          ae = ce.nextSibling,
          de = le.nextSibling,
          ue = de.firstChild,
          pe = ue.nextSibling,
          me = de.nextSibling,
          fe = oe.nextSibling,
          be = fe.firstChild;
        G.style.setProperty("flex", "1"), G.style.setProperty("min-height", "400px"), G.style.setProperty("display", "flex"), G.style.setProperty("gap", "16px"), Y.style.setProperty("flex", "1"), Y.style.setProperty("border", "1px solid var(--vscode-widget-border)"), Y.style.setProperty("border-radius", "4px"), Y.style.setProperty("overflow", "hidden");
        var ge = I;
        typeof ge == "function" ? td(ge, Q) : I = Q, Q.style.setProperty("height", "100%"), Q.style.setProperty("overflow", "auto"), X.style.setProperty("margin", "0"), X.style.setProperty("padding", "12px"), X.style.setProperty("font-family", "var(--vscode-editor-font-family)"), X.style.setProperty("font-size", "13px"), X.style.setProperty("line-height", "1.5"), X.style.setProperty("background-color", "var(--vscode-editor-background)"), X.style.setProperty("color", "var(--vscode-editor-foreground)"), X.style.setProperty("white-space", "pre-wrap"), X.style.setProperty("word-break", "break-word"), je(X, W), ee.style.setProperty("flex", "1"), ee.style.setProperty("border", "1px solid var(--vscode-widget-border)"), ee.style.setProperty("border-radius", "4px"), ee.style.setProperty("background-color", "var(--vscode-editor-background)"), ee.style.setProperty("display", "flex"), ee.style.setProperty("flex-direction", "column"), te.style.setProperty("padding", "12px"), te.style.setProperty("border-bottom", "1px solid var(--vscode-widget-border)"), ie.style.setProperty("margin", "0 0 8px 0"), ie.style.setProperty("font-size", "13px"), re.style.setProperty("font-size", "12px"), re.style.setProperty("opacity", "0.8"), re.style.setProperty("background-color", "var(--vscode-textBlockQuote-background)"), re.style.setProperty("padding", "6px 8px"), re.style.setProperty("border-radius", "3px"), re.style.setProperty("border-left", "3px solid var(--vscode-textBlockQuote-border)"), se.style.setProperty("margin-bottom", "4px"), se.style.setProperty("font-weight", "bold"), oe.style.setProperty("padding", "12px"), oe.style.setProperty("display", "flex"), oe.style.setProperty("flex-direction", "column"), oe.style.setProperty("gap", "12px"), ce.style.setProperty("display", "block"), ce.style.setProperty("margin-bottom", "4px"), ce.style.setProperty("font-size", "12px"), ce.style.setProperty("font-weight", "bold");
        var _e = A;
        typeof _e == "function" ? td(_e, ae) : A = ae, ae.addEventListener("input", ye => f(ye.currentTarget.value)), ae.style.setProperty("width", "100%"), ae.style.setProperty("padding", "6px 8px"), ae.style.setProperty("background-color", "var(--vscode-input-background)"), ae.style.setProperty("color", "var(--vscode-input-foreground)"), ae.style.setProperty("border", "1px solid var(--vscode-input-border)"), ae.style.setProperty("border-radius", "2px"), ae.style.setProperty("font-family", "var(--vscode-editor-font-family)"), ae.style.setProperty("font-size", "13px"), ae.style.setProperty("box-sizing", "border-box"), ue.style.setProperty("display", "block"), ue.style.setProperty("margin-bottom", "4px"), ue.style.setProperty("font-size", "12px"), ue.style.setProperty("font-weight", "bold");
        var Ee = P;
        return typeof Ee == "function" ? td(Ee, pe) : P = pe, pe.addEventListener("input", ye => _(ye.currentTarget.value)), pe.style.setProperty("width", "100%"), pe.style.setProperty("height", "80px"), pe.style.setProperty("padding", "6px 8px"), pe.style.setProperty("background-color", "var(--vscode-input-background)"), pe.style.setProperty("color", "var(--vscode-input-foreground)"), pe.style.setProperty("border", "1px solid var(--vscode-input-border)"), pe.style.setProperty("border-radius", "2px"), pe.style.setProperty("font-family", "var(--vscode-editor-font-family)"), pe.style.setProperty("font-size", "13px"), pe.style.setProperty("box-sizing", "border-box"), pe.style.setProperty("resize", "vertical"), me.style.setProperty("display", "flex"), me.style.setProperty("gap", "8px"), je(me, Ie(dl, {
          onClick: M,
          variant: "primary",
          get disabled() {
            return !p().trim();
          },
          children: "Set Value"
        }), null), je(me, Ie(dl, {
          onClick: N,
          variant: "secondary",
          get disabled() {
            return !p().trim();
          },
          children: "Delete Key"
        }), null), je(me, Ie(dl, {
          onClick: () => {
            f(""), _(""), l(null);
          },
          variant: "secondary",
          children: "Clear"
        }), null), fe.style.setProperty("flex", "1"), fe.style.setProperty("padding", "12px"), fe.style.setProperty("overflow-y", "auto"), fe.style.setProperty("min-height", "0"), fe.style.setProperty("border-top", "1px solid var(--vscode-widget-border)"), be.style.setProperty("margin", "0 0 8px 0"), be.style.setProperty("font-size", "12px"), je(fe, Ie(Bt, {
          get when() {
            return w().length === 0;
          },
          get children() {
            var ye = Ux_();
            return ye.style.setProperty("font-size", "12px"), ye.style.setProperty("opacity", "0.6"), ye.style.setProperty("font-style", "italic"), ye;
          }
        }), null), je(fe, Ie(Nu, {
          get each() {
            return w().slice(-10).reverse();
          },
          children: ye => (() => {
            var Te = Hx_(),
              Ce = Te.firstChild,
              De = Ce.firstChild,
              Re = De.nextSibling,
              Me = Ce.nextSibling;
            return Te.style.setProperty("margin-bottom", "6px"), Te.style.setProperty("font-size", "12px"), Te.style.setProperty("padding", "4px 6px"), Te.style.setProperty("background-color", "var(--vscode-textBlockQuote-background)"), Te.style.setProperty("border-radius", "2px"), Ce.style.setProperty("display", "flex"), Ce.style.setProperty("justify-content", "space-between"), Ce.style.setProperty("align-items", "center"), Ce.style.setProperty("margin-bottom", "2px"), De.style.setProperty("font-weight", "bold"), je(De, () => ye.action === "set" ? "SET" : "DELETE"), Re.style.setProperty("opacity", "0.7"), je(Re, () => ye.timestamp), Me.style.setProperty("font-family", "var(--vscode-editor-font-family)"), je(Me, () => ye.key, null), je(Me, (() => {
              var Fe = Kr(() => ye.action === "set");
              return () => Fe() && [" = ", (() => {
                var we = Eht();
                return we.style.setProperty("opacity", "0.8"), je(we, () => ye.value), we;
              })()];
            })(), null), Wn(Fe => (Fe = ye.action === "set" ? "var(--vscode-terminal-ansiGreen)" : "var(--vscode-terminal-ansiRed)") != null ? De.style.setProperty("color", Fe) : De.style.removeProperty("color")), Te;
          })()
        }), null), Wn(() => ae.value = p()), Wn(() => pe.value = g()), G;
      })(), (() => {
        var G = $x_(),
          Y = G.firstChild,
          Q = Y.firstChild,
          X = Q.nextSibling,
          ee = X.nextSibling,
          te = Y.nextSibling,
          ie = te.firstChild,
          re = te.nextSibling,
          se = re.firstChild;
        return G.style.setProperty("display", "flex"), G.style.setProperty("gap", "16px"), G.style.setProperty("font-size", "12px"), G.style.setProperty("opacity", "0.7"), je(Y, () => (s().length / 1024).toFixed(2), X), je(te, () => {
          try {
            return Object.keys(JSON.parse(s())).length;
          } catch {
            return 0;
          }
        }, null), je(re, () => i() === "applicationUserPersistent" ? "Application" : "Workspace", null), G;
      })()];
    }
  });
}
var Eht,
  Tx_,
  Ex_,
  Ix_,
  xx_,
  Ax_,
  FCc,
  BCc,
  Rx_,
  Px_,
  Mx_,
  Dx_,
  Nx_,
  UCc,
  Lx_,
  Ox_,
  Fx_,
  Bx_,
  Ux_,
  jx_,
  $x_,
  Hx_,
  P7s,
  UeT = L({
    "ReactiveStorageDevtoolSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), Vo(), W1(), vk(), Eht = Ct("<span>"), Tx_ = Ct("<span>null"), Ex_ = Ct('<span>"<!>"'), Ix_ = Ct("<span>[]"), xx_ = Ct("<span>["), Ax_ = Ct("<span>]"), FCc = Ct("<span> "), BCc = Ct("<span>,"), Rx_ = Ct("<span>{}"), Px_ = Ct("<span>{"), Mx_ = Ct("<span>}"), Dx_ = Ct("<span>: "), Nx_ = Ct("<div><p>View and modify reactive storage in real-time. Changes are immediately reflected in the application. Double-click any JSON key to prepopulate the REPL with a setStorage command for easy editing."), UCc = Ct("<div>"), Lx_ = Ct("<div><div><label>Storage Scope:</label><select><option>APPLICATION</option><option>PROFILE</option><option>WORKSPACE</option></select></div><div><label>Storage Target:</label><select><option>USER</option><option>MACHINE"), Ox_ = Ct("<div><span>"), Fx_ = Ct('<div><div><input type=text placeholder="Search in JSON content...">'), Bx_ = Ct("<div><strong>:</strong> "), Ux_ = Ct("<div>No changes yet"), jx_ = Ct('<div><div><div><pre></pre></div></div><div><div><h4>Set Storage Value</h4><div><div>\u{1F4A1} Tips:</div><div>\u2022 Use dot notation for nested keys (e.g., "composerState.unifiedMode")<br>\u2022 Values are parsed as JSON first, then as strings if parsing fails<br>\u2022 Double-click any JSON key to populate the form</div></div></div><div><div><label>Key (supports nested paths):</label><input type=text placeholder="e.g., myKey or composerState.unifiedMode"></div><div><label>Value (JSON or string):</label><textarea placeholder="e.g., &quot;hello&quot;, true, 42, {&quot;nested&quot;: &quot;object&quot;}"></textarea></div><div></div></div><div><h5>Recent Changes:'), $x_ = Ct("<div><span>Size: <!> KB</span><span>Keys: </span><span>Storage Scope: "), Hx_ = Ct("<div><div><span></span><span></span></div><div>"), P7s = [{
        type: "applicationUserPersistent",
        label: "Application User Persistent Storage",
        description: "Global storage across entire application"
      }, {
        type: "storageService",
        label: "Storage Service",
        description: "IStorageService"
      }];
    }
  });
function jeT() {
  const t = () => ({
    ...Rxt(),
    namespace: "test",
    onError: e => {
      console.error(e);
    }
  });
  return Ie(gk, {
    title: "Scrollable AI Input Box",
    get children() {
      return Ie(NQt, p1(ait, {
        maxHeight: 150,
        scrollableStyle: {
          border: "1px solid var(--vscode-input-border)",
          "border-radius": "6px",
          padding: "0px"
        },
        innerContainerStyle: {
          padding: "0px 0.5rem"
        },
        placeholder: "Type a long message here...",
        onSubmit: e => console.log("Submitted:", e),
        supportsGit: !1,
        supportsLink: !1,
        useArrowsForHistory: !1,
        source: "simple_input_box",
        editorConfig: t
      }));
    }
  });
}
var $eT = L({
  "ScrollableAIInputBoxSection.js"() {
    "use strict";

    E(), ut(), ut(), Pxt(), UY(), ZNi(), vk();
  }
});
function HeT() {
  const t = kVe(),
    e = Hp(),
    [n, i] = Yt(e.get(u$i)),
    [r, s] = Yt(e.get(d$i));
  Zn(e.sub(u$i, () => i(e.get(u$i)))), Zn(e.sub(d$i, () => s(e.get(d$i))));
  const o = u => e.set(u$i, u),
    a = u => e.set(d$i, u),
    [l, c] = Yt([]);
  return Zn(() => {
    t.dispose();
  }), Ie(gk, {
    title: "Scrollable Div",
    get children() {
      return [(() => {
        var u = c$i();
        return u.style.setProperty("display", "flex"), u.style.setProperty("flex-direction", "row"), u.style.setProperty("gap", "6px"), u.style.setProperty("align-items", "center"), je(u, Ie(Xp, {
          onClick: () => o(n() + 1),
          children: "Scroll to bottom"
        }), null), je(u, Ie(Xp, {
          onClick: () => a(!r()),
          get children() {
            return r() ? "Expand" : "Shrink";
          }
        }), null), je(u, Ie(Xp, {
          onClick: () => c(l().concat(Math.floor(Math.random() * 300))),
          children: "Add new stuff"
        }), null), u;
      })(), (() => {
        var u = c$i();
        return u.style.setProperty("height", "800px"), u.style.setProperty("width", "400px"), u.style.setProperty("background-color", "red"), u.style.setProperty("overflow", "hidden"), je(u, Ie(gI, {
          scrollable: t,
          scrollingDirection: "vertical",
          style: {
            height: "100%",
            width: "100%"
          },
          get scrollToBottomTrigger() {
            return n();
          },
          autoScrollToBottom: !0,
          get children() {
            return [(() => {
              var d = c$i();
              return d.style.setProperty("width", "100%"), d.style.setProperty("background-image", "linear-gradient(to bottom, #000000, #ffffff)"), Wn(h => (h = r() ? "2000px" : "1000px") != null ? d.style.setProperty("height", h) : d.style.removeProperty("height")), d;
            })(), Ie(Nu, {
              get each() {
                return l();
              },
              children: (d, h) => (() => {
                var p = c$i();
                return `${d}px` != null ? p.style.setProperty("height", `${d}px`) : p.style.removeProperty("height"), p.style.setProperty("width", "100%"), je(p, h), Wn(f => (f = `hsl(${h() * 360 / l().length}, 100%, 50%)`) != null ? p.style.setProperty("background-color", f) : p.style.removeProperty("background-color")), p;
              })()
            }), Wx_()];
          }
        })), u;
      })()];
    }
  });
}
var c$i,
  Wx_,
  u$i,
  d$i,
  WeT = L({
    "ScrollableDivSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), _i(), Fm(), XD(), u5(), vk(), c$i = Ct("<div>"), Wx_ = Ct("<div>i'm at the bottom"), u$i = ys(0), d$i = ys(!1);
    }
  });