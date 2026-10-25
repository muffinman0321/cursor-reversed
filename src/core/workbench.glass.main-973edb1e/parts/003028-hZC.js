function hZC() {
  const t = as(),
    [e, n] = HXt(t.composerStorageService.enableDataHandleDebugging),
    i = async () => {
      (await t.prettyDialogService.openDialog({
        title: "Enable Data Handle Debugging",
        message: "Enabling data handle debugging requires a window reload. Would you like to proceed?",
        primaryButton: {
          id: "enable",
          label: "Enable & Reload"
        },
        cancelButton: {
          id: "cancel",
          label: "Cancel"
        }
      })) === "enable" && (n(!0), t.hostService.reload());
    };
  jn(() => {
    const G = document.createElement("style");
    return G.textContent = `
			.risk-analysis-card:hover {
				transform: translateY(-2px);
				box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
			}
			.filter-option {
				display: flex;
				align-items: center;
				margin-right: 12px;
				cursor: pointer;
			}
			.filter-option input {
				margin-right: 4px;
			}
			.filter-row {
				display: flex;
				flex-wrap: wrap;
				gap: 8px;
				margin: 8px 0;
				padding: 8px;
				background-color: var(--vscode-editorWidget-background);
				border-radius: 4px;
			}
			.filter-group {
				display: flex;
				align-items: center;
				border-right: 1px solid var(--vscode-input-border);
				padding-right: 8px;
				margin-right: 8px;
			}
			.filter-group:last-child {
				border-right: none;
			}
			.filter-label {
				margin-right: 8px;
				font-weight: bold;
				font-size: 0.9em;
			}
		`, document.head.appendChild(G), () => {
      document.head.removeChild(G);
    };
  });
  const [r, s] = Yt([]),
    [o, a] = Yt([]),
    [l, c] = Yt(null),
    [u, d] = Yt(!1),
    [h, p] = Yt(0),
    [f, g] = Yt(new Map()),
    [_, b] = Yt(null),
    [y, S] = lBe("composer-data-handle-type-filter", "all", {
      scope: 0,
      target: 0
    }),
    [k, w] = lBe("composer-data-handle-parent-filter", "all", {
      scope: 0,
      target: 0
    }),
    [T, I] = lBe("composer-data-handle-disposal-filter", "all", {
      scope: 0,
      target: 0
    }),
    A = vt(() => {
      let G = r();
      const Y = _();
      return Y && (G = G.filter(Q => Q.composerId === Y)), y() !== "all" && (G = G.filter(Q => y() === "weak" ? Q.isWeak : !Q.isWeak)), k() !== "all" && (G = G.filter(Q => k() === "hasParent" ? !!Q.parentId : !Q.parentId)), T() !== "all" && (G = G.filter(Q => T() === "active" ? !Q.isDisposed : Q.isDisposed)), G;
    }),
    P = vt(() => A().filter(G => !G.parentId)),
    M = () => {
      b(null), S("all"), w("all"), I("all");
    },
    N = () => {
      b(null);
    },
    O = G => {
      const Y = new Map();
      return G.forEach(Q => {
        Y.set(Q.id, {
          ...Q,
          children: []
        });
      }), G.forEach(Q => {
        if (Q.parentId && Y.has(Q.parentId)) {
          const X = Y.get(Q.parentId);
          X && X.children.push(Q.id);
        }
      }), Y;
    },
    U = (G, Y, Q = 0) => {
      const X = G.get(Y);
      if (!X) return null;
      const ee = "  ".repeat(Q),
        te = l() === Y;
      return [(() => {
        var ie = Ywc(),
          re = ie.firstChild,
          se = re.firstChild,
          oe = re.nextSibling,
          le = oe.nextSibling,
          ce = le.nextSibling,
          ae = ce.nextSibling,
          de = ae.nextSibling,
          ue = de.nextSibling;
        return ie.addEventListener("click", () => c(Y)), ie.style.setProperty("cursor", "pointer"), re.style.setProperty("padding", "8px"), re.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), je(re, ee, se), je(re, () => X.isDisposed ? "\u{1F5D1}" : "\u{1F7E2}", se), je(re, () => X.id.substring(0, 8), null), oe.style.setProperty("padding", "8px"), oe.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), je(oe, () => X.composerId.substring(0, 8)), le.style.setProperty("padding", "8px"), le.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), je(le, () => X.isWeak ? "Weak" : "Strong"), ce.style.setProperty("padding", "8px"), ce.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), je(ce, () => v7s(X.createdAt)), ae.style.setProperty("padding", "8px"), ae.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), je(ae, (() => {
          var pe = Kr(() => !!X.disposedAt);
          return () => pe() ? v7s(X.disposedAt) : "Active";
        })()), de.style.setProperty("padding", "8px"), de.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), je(de, () => Kwc(X.createdAt, X.disposedAt)), ue.style.setProperty("padding", "8px"), ue.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), ue.style.setProperty("max-width", "300px"), ue.style.setProperty("text-overflow", "ellipsis"), ue.style.setProperty("white-space", "nowrap"), ue.style.setProperty("overflow", "hidden"), je(ue, () => W(X.stackTrace)), Wn(pe => {
          var me = te ? "var(--vscode-list-activeSelectionBackground)" : X.isDisposed ? "var(--vscode-editor-inactiveSelectionBackground)" : void 0,
            fe = X.stackTrace;
          return me !== pe.e && ((pe.e = me) != null ? ie.style.setProperty("color", me) : ie.style.removeProperty("color")), fe !== pe.t && So(ue, "title", pe.t = fe), pe;
        }, {
          e: void 0,
          t: void 0
        }), ie;
      })(), Ie(Nu, {
        get each() {
          return X.children;
        },
        children: ie => U(G, ie, Q + 1)
      })];
    },
    j = xC(t.composerStorageService.dataHandleTracker);
  jn(() => {
    const G = h(),
      Y = j();
    if (Y?.handleHistory) {
      const Q = Y.handleHistory;
      s(Q), g(O(Q));
      const X = Q.filter(ee => !ee.isDisposed);
      a(X);
    } else s([]), a([]), g(new Map());
  });
  const $ = setInterval(() => {
    p(G => G + 1);
  }, 3e3);
  Zn(() => {
    clearInterval($);
  });
  const H = () => {
      const G = l();
      return G ? r().find(Y => Y.id === G) : null;
    },
    W = G => G && G.split(`
`)[0] || "No stack trace available",
    z = vt(() => {
      const G = new Map();
      return r().forEach(Y => {
        const Q = G.get(Y.composerId) || {
          totalHandles: 0,
          disposedHandles: 0,
          avgLifetime: 0,
          currentActive: 0,
          maxActive: 0
        };
        Q.totalHandles++, Y.isDisposed && Q.disposedHandles++, Q.avgLifetime += (Y.disposedAt || Date.now()) - Y.createdAt, Y.isDisposed || (Q.currentActive++, Q.maxActive = Math.max(Q.maxActive, Q.currentActive)), G.set(Y.composerId, Q);
      }), Array.from(G.entries()).map(([Y, Q]) => ({
        composerId: Y,
        ...Q,
        avgLifetime: Q.avgLifetime / Q.totalHandles,
        leakRiskScore: Q.currentActive / (Q.maxActive || 1) * (Q.currentActive / (Q.totalHandles || 1))
      })).sort((Y, Q) => Q.leakRiskScore - Y.leakRiskScore);
    }),
    K = vt(() => {
      const G = new Map();
      for (const Y of o()) {
        let Q = G.get(Y.composerId);
        Q || (Q = {
          strong: 0,
          weak: 0
        }, G.set(Y.composerId, Q)), Y.isWeak ? Q.weak++ : Q.strong++;
      }
      return G;
    });
  return Ie(gk, {
    title: "Composer Data Handles",
    style: {
      padding: 0
    },
    get children() {
      return Ie(gI, {
        style: {
          height: "100%",
          width: "100%",
          "box-sizing": "border-box"
        },
        scrollingDirection: "both",
        innerContainerStyle: {
          width: "100%",
          "box-sizing": "border-box"
        },
        get children() {
          return Ie(Bt, {
            get when() {
              return e();
            },
            get fallback() {
              return (() => {
                var G = PC_(),
                  Y = G.firstChild;
                return G.style.setProperty("padding", "20px"), G.style.setProperty("color", "var(--vscode-descriptionForeground)"), G.style.setProperty("display", "flex"), G.style.setProperty("flex-direction", "column"), G.style.setProperty("align-items", "center"), G.style.setProperty("justify-content", "center"), G.style.setProperty("width", "100%"), G.style.setProperty("box-sizing", "border-box"), G.style.setProperty("gap", "10px"), je(G, Ie(dl, {
                  onClick: i,
                  children: "Enable Data Handle Debugging"
                }), null), G;
              })();
            },
            get children() {
              var G = RC_(),
                Y = G.firstChild,
                Q = Y.firstChild,
                X = Q.nextSibling,
                ee = Y.nextSibling,
                te = ee.firstChild,
                ie = te.firstChild,
                re = ie.firstChild,
                se = re.firstChild,
                oe = se.firstChild,
                le = se.nextSibling,
                ce = le.firstChild,
                ae = re.nextSibling,
                de = ae.firstChild,
                ue = de.firstChild,
                pe = ue.nextSibling,
                me = ie.nextSibling,
                fe = me.firstChild,
                be = fe.firstChild,
                ge = be.nextSibling,
                _e = ge.firstChild,
                Ee = ge.nextSibling,
                ye = Ee.firstChild,
                Te = Ee.nextSibling,
                Ce = Te.firstChild,
                De = fe.nextSibling,
                Re = De.firstChild,
                Me = Re.nextSibling,
                Fe = Me.firstChild,
                we = Me.nextSibling,
                $e = we.firstChild,
                Le = we.nextSibling,
                qe = Le.firstChild,
                Ue = De.nextSibling,
                Pe = Ue.firstChild,
                Oe = Pe.nextSibling,
                Je = Oe.firstChild,
                it = Oe.nextSibling,
                rt = it.firstChild,
                Ke = it.nextSibling,
                nt = Ke.firstChild,
                ze = te.nextSibling,
                ct = ze.firstChild,
                ht = ct.firstChild,
                xe = ee.nextSibling,
                lt = xe.firstChild,
                He = lt.firstChild,
                Ne = xe.nextSibling,
                tt = Ne.firstChild,
                ot = tt.firstChild,
                gt = tt.nextSibling,
                pt = Ne.nextSibling,
                mt = pt.firstChild,
                bt = mt.nextSibling;
              return G.style.setProperty("display", "flex"), G.style.setProperty("flex-direction", "column"), G.style.setProperty("height", "100%"), G.style.setProperty("gap", "10px"), G.style.setProperty("padding", "16px"), G.style.setProperty("box-sizing", "border-box"), G.style.setProperty("width", "100%"), Y.style.setProperty("display", "flex"), Y.style.setProperty("justify-content", "space-between"), Y.style.setProperty("align-items", "center"), Y.style.setProperty("width", "100%"), Y.style.setProperty("box-sizing", "border-box"), Q.style.setProperty("margin", "0"), X.style.setProperty("display", "flex"), X.style.setProperty("gap", "8px"), je(X, Ie(dl, {
                onClick: () => p(It => It + 1),
                variant: "secondary",
                children: "Refresh"
              }), null), je(X, Ie(dl, {
                onClick: () => d(!u()),
                variant: "secondary",
                get children() {
                  return u() ? "List View" : "Tree View";
                }
              }), null), ee.style.setProperty("display", "flex"), ee.style.setProperty("gap", "10px"), ee.style.setProperty("width", "100%"), ee.style.setProperty("box-sizing", "border-box"), te.style.setProperty("flex", "1.5"), te.style.setProperty("width", "100%"), te.style.setProperty("box-sizing", "border-box"), ie.style.setProperty("margin-bottom", "8px"), ie.style.setProperty("display", "flex"), ie.style.setProperty("justify-content", "space-between"), ie.style.setProperty("width", "100%"), ie.style.setProperty("box-sizing", "border-box"), se.style.setProperty("margin-right", "8px"), se.style.setProperty("color", "var(--vscode-terminal-ansiGreen)"), je(se, () => r().length, null), le.style.setProperty("margin-right", "8px"), le.style.setProperty("color", "var(--vscode-terminal-ansiBlue)"), je(le, () => o().length, null), je(re, Ie(Bt, {
                get when() {
                  return _();
                },
                get children() {
                  var It = TC_(),
                    Et = It.firstChild,
                    Tt = Et.nextSibling;
                  return It.style.setProperty("margin-right", "8px"), It.style.setProperty("color", "var(--vscode-focusBorder)"), It.style.setProperty("display", "flex"), It.style.setProperty("align-items", "center"), It.style.setProperty("gap", "4px"), je(It, () => _()?.slice(0, 8), Tt), Tt.addEventListener("click", Gt => {
                    Gt.stopPropagation(), N();
                  }), Tt.style.setProperty("cursor", "pointer"), Tt.style.setProperty("font-weight", "bold"), It;
                }
              }), null), je(re, Ie(Bt, {
                get when() {
                  return y() !== "all" || k() !== "all" || T() !== "all";
                },
                get children() {
                  var It = EC_(),
                    Et = It.firstChild,
                    Tt = Et.nextSibling;
                  return It.style.setProperty("margin-right", "8px"), It.style.setProperty("color", "var(--vscode-gitDecoration-modifiedResourceForeground)"), It.style.setProperty("display", "flex"), It.style.setProperty("align-items", "center"), It.style.setProperty("gap", "4px"), je(It, () => A().length, Et), Tt.addEventListener("click", Gt => {
                    Gt.stopPropagation(), M();
                  }), Tt.style.setProperty("cursor", "pointer"), Tt.style.setProperty("font-weight", "bold"), It;
                }
              }), null), de.style.setProperty("margin-right", "8px"), je(de, () => A().length, null), _e.addEventListener("change", () => S("all")), ye.addEventListener("change", () => S("strong")), Ce.addEventListener("change", () => S("weak")), Fe.addEventListener("change", () => w("all")), $e.addEventListener("change", () => w("hasParent")), qe.addEventListener("change", () => w("noParent")), Je.addEventListener("change", () => I("all")), rt.addEventListener("change", () => I("active")), nt.addEventListener("change", () => I("disposed")), je(te, Ie(gI, {
                style: {
                  height: "300px",
                  width: "100%",
                  "box-sizing": "border-box"
                },
                scrollingDirection: "both",
                innerContainerStyle: {
                  width: "100%",
                  "box-sizing": "border-box"
                },
                get children() {
                  var It = IC_(),
                    Et = It.firstChild,
                    Tt = Et.firstChild,
                    Gt = Tt.firstChild,
                    jt = Gt.nextSibling,
                    Ft = jt.nextSibling,
                    Wt = Ft.nextSibling,
                    nn = Wt.nextSibling,
                    tn = nn.nextSibling,
                    gn = tn.nextSibling,
                    Tn = Et.nextSibling;
                  return It.style.setProperty("width", "100%"), It.style.setProperty("border-collapse", "collapse"), It.style.setProperty("box-sizing", "border-box"), Gt.style.setProperty("text-align", "left"), Gt.style.setProperty("padding", "8px"), Gt.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), jt.style.setProperty("text-align", "left"), jt.style.setProperty("padding", "8px"), jt.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), Ft.style.setProperty("text-align", "left"), Ft.style.setProperty("padding", "8px"), Ft.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), Wt.style.setProperty("text-align", "left"), Wt.style.setProperty("padding", "8px"), Wt.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), nn.style.setProperty("text-align", "left"), nn.style.setProperty("padding", "8px"), nn.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), tn.style.setProperty("text-align", "left"), tn.style.setProperty("padding", "8px"), tn.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), gn.style.setProperty("text-align", "left"), gn.style.setProperty("padding", "8px"), gn.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), je(Tn, Ie(Bt, {
                    get when() {
                      return u();
                    },
                    get fallback() {
                      return Ie(Nu, {
                        get each() {
                          return A();
                        },
                        children: In => (() => {
                          var en = Ywc(),
                            wn = en.firstChild,
                            fn = wn.firstChild,
                            xn = wn.nextSibling,
                            di = xn.nextSibling,
                            Vn = di.nextSibling,
                            Ti = Vn.nextSibling,
                            hi = Ti.nextSibling,
                            Ai = hi.nextSibling;
                          return en.addEventListener("click", () => c(In.id)), en.style.setProperty("cursor", "pointer"), wn.style.setProperty("padding", "8px"), wn.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), je(wn, () => In.isDisposed ? "\u{1F5D1}" : "\u{1F7E2}", fn), je(wn, () => In.id.substring(0, 8), null), xn.style.setProperty("padding", "8px"), xn.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), je(xn, () => In.composerId.substring(0, 8)), di.style.setProperty("padding", "8px"), di.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), je(di, () => In.isWeak ? "Weak" : "Strong"), Vn.style.setProperty("padding", "8px"), Vn.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), je(Vn, () => v7s(In.createdAt)), Ti.style.setProperty("padding", "8px"), Ti.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), je(Ti, (() => {
                            var Ci = Kr(() => !!In.disposedAt);
                            return () => Ci() ? v7s(In.disposedAt) : "Active";
                          })()), hi.style.setProperty("padding", "8px"), hi.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), je(hi, () => Kwc(In.createdAt, In.disposedAt)), Ai.style.setProperty("padding", "8px"), Ai.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), Ai.style.setProperty("max-width", "300px"), Ai.style.setProperty("text-overflow", "ellipsis"), Ai.style.setProperty("white-space", "nowrap"), Ai.style.setProperty("overflow", "hidden"), je(Ai, () => W(In.stackTrace)), Wn(Ci => {
                            var un = l() === In.id ? "var(--vscode-list-activeSelectionBackground)" : In.isDisposed ? "var(--vscode-editor-inactiveSelectionBackground)" : void 0,
                              Ln = In.stackTrace;
                            return un !== Ci.e && ((Ci.e = un) != null ? en.style.setProperty("background-color", un) : en.style.removeProperty("background-color")), Ln !== Ci.t && So(Ai, "title", Ci.t = Ln), Ci;
                          }, {
                            e: void 0,
                            t: void 0
                          }), en;
                        })()
                      });
                    },
                    get children() {
                      return Ie(Nu, {
                        get each() {
                          return P();
                        },
                        children: In => U(f(), In.id)
                      });
                    }
                  })), It;
                }
              }), null), ze.style.setProperty("flex", "1"), ze.style.setProperty("width", "100%"), ze.style.setProperty("box-sizing", "border-box"), ze.style.setProperty("display", "flex"), ze.style.setProperty("flex-direction", "column"), ct.style.setProperty("margin-bottom", "8px"), ht.style.setProperty("font-weight", "bold"), je(ze, Ie(Bt, {
                get when() {
                  return H();
                },
                get fallback() {
                  return (() => {
                    var It = MC_();
                    return It.style.setProperty("padding", "10px"), It.style.setProperty("background-color", "var(--vscode-editorWidget-background)"), It.style.setProperty("border-radius", "4px"), It.style.setProperty("max-height", "300px"), It.style.setProperty("overflow-y", "auto"), It.style.setProperty("width", "100%"), It.style.setProperty("box-sizing", "border-box"), It;
                  })();
                },
                children: It => (() => {
                  var Et = $C_();
                  return Et.style.setProperty("padding", "10px"), Et.style.setProperty("background-color", "var(--vscode-editorWidget-background)"), Et.style.setProperty("border-radius", "4px"), Et.style.setProperty("flex", "1"), Et.style.setProperty("overflow", "hidden"), Et.style.setProperty("width", "100%"), Et.style.setProperty("box-sizing", "border-box"), je(Et, Ie(gI, {
                    scrollingDirection: "both",
                    style: {
                      height: "100%"
                    },
                    get children() {
                      return [(() => {
                        var Tt = DC_(),
                          Gt = Tt.firstChild,
                          jt = Gt.nextSibling;
                        return Tt.style.setProperty("margin-bottom", "8px"), je(Tt, () => It().id, null), Tt;
                      })(), (() => {
                        var Tt = NC_(),
                          Gt = Tt.firstChild,
                          jt = Gt.nextSibling;
                        return Tt.style.setProperty("margin-bottom", "8px"), je(Tt, () => It().composerId, null), Tt;
                      })(), (() => {
                        var Tt = LC_(),
                          Gt = Tt.firstChild,
                          jt = Gt.nextSibling;
                        return Tt.style.setProperty("margin-bottom", "8px"), je(Tt, () => It().isWeak ? "Weak" : "Strong", null), Tt;
                      })(), (() => {
                        var Tt = OC_(),
                          Gt = Tt.firstChild,
                          jt = Gt.nextSibling;
                        return Tt.style.setProperty("margin-bottom", "8px"), je(Tt, () => new Date(It().createdAt).toLocaleString(), null), Tt;
                      })(), (() => {
                        var Tt = FC_(),
                          Gt = Tt.firstChild,
                          jt = Gt.nextSibling;
                        return Tt.style.setProperty("margin-bottom", "8px"), je(Tt, (() => {
                          var Ft = Kr(() => !!It().isDisposed);
                          return () => Ft() ? `Disposed at ${new Date(It().disposedAt || 0).toLocaleString()}` : "Active";
                        })(), null), Tt;
                      })(), (() => {
                        var Tt = BC_(),
                          Gt = Tt.firstChild,
                          jt = Gt.nextSibling;
                        return Tt.style.setProperty("margin-bottom", "8px"), je(Tt, () => Kwc(It().createdAt, It().disposedAt), null), Tt;
                      })(), (() => {
                        var Tt = UC_(),
                          Gt = Tt.firstChild,
                          jt = Gt.nextSibling;
                        return Tt.style.setProperty("margin-bottom", "8px"), je(Tt, () => It().parentId || "None", null), Tt;
                      })(), (() => {
                        var Tt = jC_(),
                          Gt = Tt.firstChild,
                          jt = Gt.nextSibling;
                        return Tt.style.setProperty("margin-bottom", "8px"), jt.style.setProperty("font-size", "12px"), jt.style.setProperty("background-color", "var(--vscode-editor-background)"), jt.style.setProperty("padding", "8px"), jt.style.setProperty("border-radius", "4px"), jt.style.setProperty("overflow-x", "auto"), jt.style.setProperty("max-height", "250px"), jt.style.setProperty("overflow-y", "auto"), jt.style.setProperty("width", "100%"), jt.style.setProperty("box-sizing", "border-box"), je(jt, () => It().stackTrace || "No stack trace available"), Tt;
                      })()];
                    }
                  })), Et;
                })()
              }), null), xe.style.setProperty("margin-top", "10px"), xe.style.setProperty("width", "100%"), xe.style.setProperty("box-sizing", "border-box"), lt.style.setProperty("margin-bottom", "8px"), He.style.setProperty("font-weight", "bold"), je(xe, Ie(gI, {
                style: {
                  height: "120px",
                  width: "100%",
                  "box-sizing": "border-box"
                },
                scrollingDirection: "both",
                innerContainerStyle: {
                  width: "100%",
                  "box-sizing": "border-box"
                },
                get children() {
                  var It = xC_(),
                    Et = It.firstChild,
                    Tt = Et.firstChild,
                    Gt = Tt.firstChild,
                    jt = Gt.nextSibling,
                    Ft = jt.nextSibling,
                    Wt = Ft.nextSibling,
                    nn = Et.nextSibling;
                  return It.style.setProperty("width", "100%"), It.style.setProperty("border-collapse", "collapse"), It.style.setProperty("box-sizing", "border-box"), Gt.style.setProperty("text-align", "left"), Gt.style.setProperty("padding", "8px"), Gt.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), jt.style.setProperty("text-align", "left"), jt.style.setProperty("padding", "8px"), jt.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), Ft.style.setProperty("text-align", "left"), Ft.style.setProperty("padding", "8px"), Ft.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), Wt.style.setProperty("text-align", "left"), Wt.style.setProperty("padding", "8px"), Wt.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), je(nn, Ie(Nu, {
                    get each() {
                      return Array.from(K().keys());
                    },
                    children: tn => {
                      const gn = () => K().get(tn) ?? {
                        strong: 0,
                        weak: 0
                      };
                      return (() => {
                        var Tn = HC_(),
                          In = Tn.firstChild,
                          en = In.nextSibling,
                          wn = en.nextSibling,
                          fn = wn.nextSibling;
                        return In.style.setProperty("padding", "8px"), In.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), je(In, tn), en.style.setProperty("padding", "8px"), en.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), je(en, () => gn().strong), wn.style.setProperty("padding", "8px"), wn.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), je(wn, () => gn().weak), fn.style.setProperty("padding", "8px"), fn.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), je(fn, () => gn().strong + gn().weak), Tn;
                      })();
                    }
                  })), It;
                }
              }), null), Ne.style.setProperty("margin-top", "20px"), Ne.style.setProperty("width", "100%"), tt.style.setProperty("margin-bottom", "10px"), je(tt, Ie(Bt, {
                get when() {
                  return _();
                },
                get children() {
                  var It = AC_();
                  return It.addEventListener("click", Et => {
                    Et.stopPropagation(), N();
                  }), It.style.setProperty("font-size", "0.8em"), It.style.setProperty("margin-left", "10px"), It.style.setProperty("color", "var(--vscode-descriptionForeground)"), It.style.setProperty("cursor", "pointer"), It;
                }
              }), null), gt.style.setProperty("display", "grid"), gt.style.setProperty("grid-template-columns", "repeat(auto-fill, minmax(300px, 1fr))"), gt.style.setProperty("gap", "16px"), je(gt, Ie(Nu, {
                get each() {
                  return z().slice(0, 5);
                },
                children: It => (() => {
                  var Et = WC_(),
                    Tt = Et.firstChild,
                    Gt = Tt.firstChild,
                    jt = Gt.nextSibling,
                    Ft = jt.firstChild,
                    Wt = Ft.nextSibling,
                    nn = Wt.nextSibling,
                    tn = Tt.nextSibling,
                    gn = tn.firstChild,
                    Tn = gn.firstChild,
                    In = Tn.firstChild,
                    en = Tn.nextSibling,
                    wn = en.firstChild,
                    fn = gn.nextSibling,
                    xn = fn.firstChild,
                    di = xn.firstChild,
                    Vn = di.nextSibling,
                    Ti = Vn.nextSibling,
                    hi = xn.nextSibling,
                    Ai = hi.firstChild;
                  return Et.addEventListener("click", () => b(_() === It.composerId ? null : It.composerId)), Et.style.setProperty("padding", "16px"), Et.style.setProperty("background-color", "var(--vscode-editorWidget-background)"), Et.style.setProperty("border-radius", "4px"), Et.style.setProperty("cursor", "pointer"), Et.style.setProperty("transition", "transform 0.1s ease-in-out, box-shadow 0.1s ease-in-out"), Tt.style.setProperty("margin-bottom", "8px"), Tt.style.setProperty("display", "flex"), Tt.style.setProperty("justify-content", "space-between"), Tt.style.setProperty("align-items", "center"), je(Gt, () => It.composerId.slice(0, 8)), jt.style.setProperty("padding", "2px 6px"), jt.style.setProperty("border-radius", "10px"), jt.style.setProperty("font-size", "0.9em"), jt.style.setProperty("color", "#000"), jt.style.setProperty("font-weight", "bold"), je(jt, () => (It.leakRiskScore * 100).toFixed(0), Wt), tn.style.setProperty("display", "flex"), tn.style.setProperty("justify-content", "space-between"), je(Tn, () => It.currentActive, null), je(en, () => It.totalHandles, null), je(xn, () => (It.avgLifetime / 1e3).toFixed(1), Vn), je(hi, () => It.maxActive, null), Wn(Ci => {
                    var un = `2px solid ${It.leakRiskScore > .7 ? "var(--vscode-terminal-ansiRed)" : It.leakRiskScore > .4 ? "var(--vscode-terminal-ansiYellow)" : "var(--vscode-terminal-ansiGreen)"}`,
                      Ln = _() === It.composerId ? "2px dashed var(--vscode-focusBorder)" : "none",
                      Jn = _() === It.composerId ? "0 0 8px rgba(0, 0, 0, 0.2)" : "none",
                      Pi = It.leakRiskScore > .7 ? "var(--vscode-terminal-ansiRed)" : It.leakRiskScore > .4 ? "var(--vscode-terminal-ansiYellow)" : "var(--vscode-terminal-ansiGreen)";
                    return un !== Ci.e && ((Ci.e = un) != null ? Et.style.setProperty("border", un) : Et.style.removeProperty("border")), Ln !== Ci.t && ((Ci.t = Ln) != null ? Et.style.setProperty("outline", Ln) : Et.style.removeProperty("outline")), Jn !== Ci.a && ((Ci.a = Jn) != null ? Et.style.setProperty("box-shadow", Jn) : Et.style.removeProperty("box-shadow")), Pi !== Ci.o && ((Ci.o = Pi) != null ? jt.style.setProperty("background", Pi) : jt.style.removeProperty("background")), Ci;
                  }, {
                    e: void 0,
                    t: void 0,
                    a: void 0,
                    o: void 0
                  }), Et;
                })()
              })), pt.style.setProperty("margin-top", "20px"), pt.style.setProperty("width", "100%"), mt.style.setProperty("margin-bottom", "10px"), bt.style.setProperty("display", "grid"), bt.style.setProperty("grid-template-columns", "repeat(auto-fill, minmax(250px, 1fr))"), bt.style.setProperty("gap", "8px"), je(bt, Ie(Nu, {
                get each() {
                  return z();
                },
                children: It => (() => {
                  var Et = GC_(),
                    Tt = Et.firstChild,
                    Gt = Tt.firstChild,
                    jt = Gt.nextSibling,
                    Ft = jt.firstChild,
                    Wt = Tt.nextSibling,
                    nn = Wt.firstChild,
                    tn = Wt.nextSibling,
                    gn = tn.firstChild,
                    Tn = gn.firstChild,
                    In = gn.nextSibling,
                    en = In.firstChild,
                    wn = en.nextSibling,
                    fn = wn.nextSibling;
                  return Et.addEventListener("click", () => b(It.composerId)), Et.style.setProperty("padding", "12px"), Et.style.setProperty("background-color", "var(--vscode-editorWidget-background)"), Et.style.setProperty("border-radius", "4px"), Et.style.setProperty("cursor", "pointer"), Tt.style.setProperty("display", "flex"), Tt.style.setProperty("justify-content", "space-between"), je(Gt, () => It.composerId.slice(0, 8)), je(jt, () => It.currentActive, Ft), Wt.style.setProperty("height", "4px"), Wt.style.setProperty("background-color", "var(--vscode-editor-background)"), Wt.style.setProperty("margin", "8px 0"), nn.style.setProperty("height", "100%"), nn.style.setProperty("background-color", "var(--vscode-terminal-ansiGreen)"), tn.style.setProperty("display", "flex"), tn.style.setProperty("justify-content", "space-between"), tn.style.setProperty("font-size", "0.9em"), je(gn, () => It.totalHandles, null), je(In, () => (It.avgLifetime / 1e3).toFixed(1), wn), Wn(xn => {
                    var di = _() === It.composerId ? "2px solid var(--vscode-focusBorder)" : "none",
                      Vn = It.currentActive > 0 ? "var(--vscode-terminal-ansiRed)" : "var(--vscode-terminal-ansiGreen)",
                      Ti = `${It.disposedHandles / It.totalHandles * 100}%`;
                    return di !== xn.e && ((xn.e = di) != null ? Et.style.setProperty("border", di) : Et.style.removeProperty("border")), Vn !== xn.t && ((xn.t = Vn) != null ? jt.style.setProperty("color", Vn) : jt.style.removeProperty("color")), Ti !== xn.a && ((xn.a = Ti) != null ? nn.style.setProperty("width", Ti) : nn.style.removeProperty("width")), xn;
                  }, {
                    e: void 0,
                    t: void 0,
                    a: void 0
                  }), Et;
                })()
              })), je(G, (() => {
                var It = Kr(() => r().length === 0);
                return () => It() && (() => {
                  var Et = qC_();
                  return Et.style.setProperty("padding", "20px"), Et.style.setProperty("text-align", "center"), Et.style.setProperty("color", "var(--vscode-descriptionForeground)"), Et.style.setProperty("width", "100%"), Et.style.setProperty("box-sizing", "border-box"), Et;
                })();
              })(), null), Wn(() => _e.checked = y() === "all"), Wn(() => ye.checked = y() === "strong"), Wn(() => Ce.checked = y() === "weak"), Wn(() => Fe.checked = k() === "all"), Wn(() => $e.checked = k() === "hasParent"), Wn(() => qe.checked = k() === "noParent"), Wn(() => Je.checked = T() === "all"), Wn(() => rt.checked = T() === "active"), Wn(() => nt.checked = T() === "disposed"), G;
            }
          });
        }
      });
    }
  });
}