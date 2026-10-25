var IKi = Ct("<div>"),
  AaI = Ct('<div class="pretty-dialog-message w-full">'),
  RaI = Ct('<div class="flex flex-col gap-2 w-full">'),
  PaI = Ct('<div><div class="flex flex-col gap-1 flex-1 w-full"><h1 class="pretty-dialog-title select-text">'),
  MaI = Ct("<button type=button><span class=pretty-dialog-copyable-value-text></span><span>"),
  DaI = Ct("<input class=pretty-dialog-input>"),
  Sqc = Ct('<div class="pretty-dialog-dont-ask-again cursor-pointer"><label>'),
  NaI = Ct('<div class="pretty-dialog-dont-ask-again cursor-pointer mr-auto"><label>'),
  LaI = tx(PMe),
  OaI = t => {
    const e = as(),
      [n, i] = Yt(!1),
      [r, s] = Yt(!1),
      [o, a] = Yt(t.dialogData.checkbox?.checked ?? !1),
      [l, c] = Yt(t.dialogData.inputs?.map(N => N.value ?? "") ?? []),
      u = N => N.type === "callout",
      d = N => N.type === "markdown",
      h = N => N.type === "copyableValue",
      p = N => u(N) && N.icon ? {
        icon: N.icon,
        iconColor: N.iconColor
      } : null,
      f = () => {
        e.prettyDialogService.closeDialog();
      },
      g = () => ({
        checkboxChecked: t.dialogData.checkbox ? o() : void 0,
        values: t.dialogData.inputs ? l() : void 0
      });
    let _;
    const b = (N, O) => {
        const U = !O || t.dialogData.saveDontAskAgainOnCancel === !0;
        if (n() && t.dialogData.dialogKey && U) {
          const j = e.reactiveStorageService.applicationUserPersistentStorage.dialogDontAskAgainPreferences || {};
          e.reactiveStorageService.setApplicationUserPersistentStorage("dialogDontAskAgainPreferences", {
            ...j,
            [t.dialogData.dialogKey]: N
          });
        }
        e.uiOverlayService.dialogResolve?.(N);
      },
      y = async () => {
        const N = t.dialogData;
        if (N?.onCancel && (await N.onCancel(g())), N?.cancelButton) {
          b(N.cancelButton.id, !0);
          return;
        }
        f();
      },
      S = () => t.dialogData.extraButtons?.find(N => N.keybinding === "\u21E7\u23CE"),
      k = N => {
        const O = N.target;
        return O instanceof HTMLElement && O.closest('button, a, input, textarea, select, [role="button"], [contenteditable="true"]') !== null;
      };
    tu(() => {
      const N = setTimeout(() => {
          _ && !t.dialogData.noEnterToSubmit && _.focus();
        }),
        O = U => {
          if (U.key === "Escape") {
            y();
            return;
          }
          if (U.key === "Enter" && U.shiftKey) {
            const j = S();
            j && (U.preventDefault(), (async () => {
              try {
                j.onClick && (await j.onClick(g())), b(j.id);
              } catch (H) {
                console.error(`Error in button ${j.id} onClick:`, H);
              }
            })());
            return;
          }
          k(U) || U.key === "Enter" && !U.ctrlKey && !U.altKey && !U.metaKey && !t.dialogData.noEnterToSubmit && !P() && !t.dialogData.primaryButton.isLoading && (U.preventDefault(), (async () => {
            try {
              t.dialogData.onAccept && (await t.dialogData.onAccept(g())), b(t.dialogData.primaryButton.id);
            } catch ($) {
              console.error("Error in dialog onAccept:", $);
            }
          })());
        };
      e.window.addEventListener("keydown", O), Zn(() => {
        clearTimeout(N), e.window.removeEventListener("keydown", O);
      });
    });
    const w = N => {
        _ = N;
      },
      T = () => t.dialogData.width ?? "300px",
      I = () => "min(560px, 92vw)",
      A = (N, O) => {
        const U = [...l()];
        U[N] = O, c(U);
      },
      P = () => !!((() => {
        const O = t.dialogData.requireConfirmationCheckbox;
        if (!O) return !1;
        const U = O.appliesToButtonIds;
        return !U || U.length === 0 ? !0 : U.includes(t.dialogData.primaryButton.id);
      })() && !r() || t.dialogData.primaryButton.isLoading),
      M = (N, O) => {
        N.stopPropagation(), O.onCopy?.();
      };
    return Ie(xaI, {
      isOpen: !0,
      onClose: () => {
        y();
      },
      shouldMountInPortal: !0,
      get class() {
        return ["pretty-dialog-modal mt-[200px] bg-dropdown-background border-dropdown-border border border-solid", "rounded-lg shadow-md pretty-dialog-fade-in", t.dialogData.dialogClass].join(" ");
      },
      get style() {
        return {
          "background-color": "var(--vscode-dropdown-background)",
          "border-color": "var(--vscode-dropdown-border)",
          "border-radius": "0.5rem",
          padding: "0px",
          gap: "0px",
          "min-width": T(),
          "max-width": I(),
          width: void 0
        };
      },
      parentStyle: {
        "flex-direction": "column",
        "align-items": "center",
        "justify-content": "flex-start",
        "backdrop-filter": "none"
      },
      get parentClass() {
        return `${t.dialogData.dialogParentClass ?? ""} pretty-dialog-parent-fade-in`;
      },
      get children() {
        return [(() => {
          var N = PaI(),
            O = N.firstChild,
            U = O.firstChild;
          return N.addEventListener("click", () => {
            _?.focus();
          }), je(N, Ie(Bt, {
            get when() {
              return t.dialogData.dialogIcon;
            },
            get children() {
              var j = IKi();
              return Wn($ => {
                var H = `pretty-dialog-icon ${ni.asClassName(t.dialogData.dialogIcon)} ${t.dialogData.dialogIconClass}`,
                  W = t.dialogData.dialogIconColor ?? "var(--vscode-editorWarning-foreground)";
                return H !== $.e && Lr(j, $.e = H), W !== $.t && (($.t = W) != null ? j.style.setProperty("color", W) : j.style.removeProperty("color")), $;
              }, {
                e: void 0,
                t: void 0
              }), j;
            }
          }), O), je(U, () => t.dialogData.title), je(O, Ie(Bt, {
            get when() {
              return t.dialogData.message;
            },
            get children() {
              var j = AaI();
              return je(j, Ie(Bt, {
                get when() {
                  return typeof t.dialogData.message == "string";
                },
                get fallback() {
                  return Ie(Nu, {
                    get each() {
                      return t.dialogData.message;
                    },
                    children: $ => Ie(Bt, {
                      get when() {
                        return h($) ? $ : void 0;
                      },
                      get fallback() {
                        return (() => {
                          var H = IKi();
                          return je(H, Ie(Bt, {
                            get when() {
                              return p($);
                            },
                            children: W => (() => {
                              var z = IKi();
                              return Wn(K => {
                                var G = `pretty-dialog-message-icon ${ni.asClassName(W().icon)}`,
                                  Y = W().iconColor || "var(--vscode-notificationsInfoIcon-foreground)";
                                return G !== K.e && Lr(z, K.e = G), Y !== K.t && ((K.t = Y) != null ? z.style.setProperty("color", Y) : z.style.removeProperty("color")), K;
                              }, {
                                e: void 0,
                                t: void 0
                              }), z;
                            })()
                          }), null), je(H, Ie(Bt, {
                            get when() {
                              return d($);
                            },
                            get fallback() {
                              return $.message;
                            },
                            get children() {
                              return Ie(LaI, {
                                get rawText() {
                                  return $.message;
                                },
                                finished: !0
                              });
                            }
                          }), null), Wn(W => {
                            var z = [$.isDeemphasized ? "deemphasized" : "", $.type === "callout" ? "pretty-dialog-message-callout" : "", $.className || ""].filter(Boolean).join(" "),
                              K = typeof $.style == "string" ? $.style : $.style || {};
                            return z !== W.e && Lr(H, W.e = z), W.t = Ka(H, K, W.t), W;
                          }, {
                            e: void 0,
                            t: void 0
                          }), H;
                        })();
                      },
                      children: H => (() => {
                        var W = MaI(),
                          z = W.firstChild,
                          K = z.nextSibling;
                        return W.addEventListener("click", G => {
                          M(G, H());
                        }), je(z, () => H().value), Wn(G => {
                          var Y = ["pretty-dialog-copyable-value", H().isCopied ? "pretty-dialog-copyable-value--copied" : "", H().className || ""].filter(Boolean).join(" "),
                            Q = H().value,
                            X = H().copyAriaLabel ?? "Copy value",
                            ee = ["pretty-dialog-copyable-value-icon", ni.asClassName(H().isCopied ? yt.check : yt.copyTwo)].join(" ");
                          return Y !== G.e && Lr(W, G.e = Y), Q !== G.t && So(W, "title", G.t = Q), X !== G.a && So(W, "aria-label", G.a = X), ee !== G.o && Lr(K, G.o = ee), G;
                        }, {
                          e: void 0,
                          t: void 0,
                          a: void 0,
                          o: void 0
                        }), W;
                      })()
                    })
                  });
                },
                get children() {
                  return Ie(Nu, {
                    get each() {
                      return t.dialogData.message.split(`
`);
                    },
                    children: $ => (() => {
                      var H = IKi();
                      return je(H, $), H;
                    })()
                  });
                }
              })), j;
            }
          }), null), je(O, Ie(Bt, {
            get when() {
              return t.dialogData.inputs?.length;
            },
            get children() {
              var j = RaI();
              return je(j, Ie(Nu, {
                get each() {
                  return t.dialogData.inputs;
                },
                children: ($, H) => (() => {
                  var W = DaI();
                  return W.addEventListener("input", z => {
                    A(H(), z.currentTarget.value);
                  }), Wn(z => {
                    var K = H() === 0,
                      G = $.placeholder,
                      Y = $.type ?? "text";
                    return K !== z.e && (W.autofocus = z.e = K), G !== z.t && So(W, "placeholder", z.t = G), Y !== z.a && So(W, "type", z.a = Y), z;
                  }, {
                    e: void 0,
                    t: void 0,
                    a: void 0
                  }), Wn(() => W.value = l()[H()] ?? ""), W;
                })()
              })), j;
            }
          }), null), je(O, (() => {
            var j = Kr(() => !!t.dialogData.checkbox);
            return () => j() && (() => {
              var $ = Sqc(),
                H = $.firstChild;
              return $.addEventListener("click", () => {
                a(!o());
              }), je($, Ie(eye, {
                get value() {
                  return o();
                },
                onChange: W => {
                  a(W);
                },
                size: "small"
              }), H), je(H, () => t.dialogData.checkbox.label), $;
            })();
          })(), null), je(O, (() => {
            var j = Kr(() => !!t.dialogData.requireConfirmationCheckbox);
            return () => j() && (() => {
              var $ = Sqc(),
                H = $.firstChild;
              return $.addEventListener("click", () => {
                s(!r());
              }), je($, Ie(eye, {
                get value() {
                  return r();
                },
                onChange: W => {
                  s(W);
                },
                size: "small"
              }), H), je(H, () => t.dialogData.requireConfirmationCheckbox.label), $;
            })();
          })(), null), je(O, (() => {
            var j = Kr(() => !!(t.dialogData.shouldShowDontAskAgain && !t.dialogData.checkboxAtBottom));
            return () => j() && (() => {
              var $ = Sqc(),
                H = $.firstChild;
              return $.addEventListener("click", () => {
                i(!n());
              }), je($, Ie(eye, {
                get value() {
                  return n();
                },
                onChange: W => {
                  i(W);
                },
                size: "small"
              }), H), je(H, () => t.dialogData.dontAskAgainLabel ?? "Don't ask again"), Wn(() => So($, "title", t.dialogData.dontAskAgainTooltip)), $;
            })();
          })(), null), Wn(() => Lr(N, `${t.dialogData.dialogIcon ? "pl-2 pr-3" : "px-3"} py-3 flex gap-1.5 min-w-0`)), N;
        })(), (() => {
          var N = IKi();
          return N.addEventListener("click", O => O.stopImmediatePropagation()), je(N, (() => {
            var O = Kr(() => !!(t.dialogData.shouldShowDontAskAgain && t.dialogData.checkboxAtBottom));
            return () => O() && (() => {
              var U = NaI(),
                j = U.firstChild;
              return U.addEventListener("click", () => {
                i(!n());
              }), U.style.setProperty("margin-top", "0"), U.style.setProperty("margin-bottom", "0"), je(U, Ie(eye, {
                get value() {
                  return n();
                },
                onChange: $ => {
                  i($);
                },
                size: "small"
              }), j), je(j, () => t.dialogData.dontAskAgainLabel ?? "Don't ask again"), Wn(() => So(U, "title", t.dialogData.dontAskAgainTooltip)), U;
            })();
          })(), null), je(N, Ie(Bt, {
            get when() {
              return t.dialogData.cancelButton;
            },
            get children() {
              return Ie(dl, {
                variant: "text",
                onClick: () => {
                  (async () => {
                    try {
                      await y();
                    } catch (U) {
                      console.error("Error in cancel button onClick:", U);
                    }
                  })();
                },
                class: "pretty-dialog-button h-fit",
                get style() {
                  return {
                    "margin-left": t.dialogData.placeCancelButtonOnLeft ? "auto" : "0px"
                  };
                },
                tabFocusable: !0,
                get hintText() {
                  return t.dialogData.cancelButton?.hoverTooltip;
                },
                get children() {
                  return [Kr(() => t.dialogData.cancelButton.label), " (esc)"];
                }
              });
            }
          }), null), je(N, Ie(Nu, {
            get each() {
              return t.dialogData.extraButtons;
            },
            children: O => Ie(dl, {
              tabFocusable: !0,
              get variant() {
                return O.align === "left" ? "text" : O.type ?? "secondary";
              },
              onClick: () => {
                (async () => {
                  try {
                    O.onClick && (await O.onClick(g())), b(O.id);
                  } catch (j) {
                    console.error(`Error in button ${O.id} onClick:`, j);
                  }
                })();
              },
              class: "pretty-dialog-button h-fit",
              get style() {
                return {
                  "margin-right": O.align === "left" ? "auto" : void 0
                };
              },
              get isLoading() {
                return O.isLoading;
              },
              get disabled() {
                const U = t.dialogData.requireConfirmationCheckbox;
                if (!U) return !1;
                const j = U.appliesToButtonIds;
                return !j || j.length === 0 ? !1 : j.includes(O.id) && !r();
              },
              get hintText() {
                return O.hoverTooltip;
              },
              get keybinding() {
                return O.keybinding;
              },
              get children() {
                return O.label;
              }
            })
          }), null), je(N, Ie(dl, {
            variant: "primary",
            onClick: () => {
              (async () => {
                try {
                  t.dialogData.onAccept && (await t.dialogData.onAccept(g())), b(t.dialogData.primaryButton.id);
                } catch (U) {
                  console.error("Error in dialog onAccept:", U);
                }
              })();
            },
            class: "pretty-dialog-button pretty-dialog-button-primary h-fit",
            setRef: w,
            tabFocusable: !0,
            get keybinding() {
              return t.dialogData.noEnterToSubmit || t.dialogData.primaryButton.isLoading || P() ? void 0 : "\u23CE";
            },
            get isLoading() {
              return t.dialogData.primaryButton.isLoading;
            },
            get disabled() {
              return P();
            },
            get hintText() {
              return t.dialogData.primaryButton.hoverTooltip;
            },
            get children() {
              return t.dialogData.primaryButton.label;
            }
          }), null), Wn(() => Lr(N, `p-3 flex justify-end items-center ${t.dialogData.checkboxAtBottom && t.dialogData.shouldShowDontAskAgain ? "gap-2 pt-3" : "gap-1 pt-[2px] h-[25px]"}`)), N;
        })()];
      }
    });
  };
function FaI(t, e) {
  return mC(() => {
    const n = as(),
      i = xC(n.uiOverlayService.dialogData);
    return Ie(Bt, {
      get when() {
        return i();
      },
      children: r => Ie(OaI, {
        get dialogData() {
          return r();
        }
      })
    });
  }, t, e);
}
kt(), qn(), ED(), qt(), jx(), Ri(), rb(), M_(), au(), Yy(), _le();
var TK = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this._reactiveStorageService = t, this._instantiationService = e, this._layoutService = n, this._uiOverlayService = i, this._environmentService = r, this._clipboardService = s, this._productService = o, this._onDidCloseDialog = this._register(new Ze()), this.onDidCloseDialog = this._onDidCloseDialog.event, this._environmentService.isGlass || (this._container = wi(".pretty-dialog"), gr(this._layoutService.mainContainer, this._container), this._solidDisposable = FaI(this._container, this._instantiationService));
  }
  dispose() {
    this._solidDisposable?.dispose(), super.dispose();
  }
  closeDialog() {
    const t = this._uiOverlayService.dialogData.value;
    if (!t) return;
    const e = this._uiOverlayService.dialogResolve;
    if (this._uiOverlayService.clearDialogData(), !e) return;
    const n = t.cancelButton;
    e(n ? n.id : j_l);
  }
  isDialogOpen() {
    return !!this._uiOverlayService.dialogData.value;
  }
  async openDialog(t) {
    if (t.dialogKey && t.shouldShowDontAskAgain) {
      const r = (this._reactiveStorageService.applicationUserPersistentStorage.dialogDontAskAgainPreferences || {})[t.dialogKey];
      if (r) {
        const s = typeof r == "string" ? r : t.primaryButton.id;
        return s === t.primaryButton.id && t.doNotCallOnAcceptOnDontShowAgain !== !0 && t.onAccept?.({
          checkboxChecked: t.checkbox?.checked,
          values: t.inputs?.map(a => a.value ?? "")
        }), s;
      }
    }
    const n = await new Promise(i => {
      this._uiOverlayService.setDialogData(t, i);
    });
    return this._uiOverlayService.clearDialogData(), this._onDidCloseDialog.fire(), n;
  }
  updateDialog(t) {
    const e = this._uiOverlayService.dialogData.value;
    if (!e) return;
    const n = {
      ...e,
      ...t,
      primaryButton: t.primaryButton ? {
        ...e.primaryButton,
        ...t.primaryButton,
        id: t.primaryButton.id || e.primaryButton?.id || "primary",
        label: t.primaryButton.label || e.primaryButton?.label || "OK"
      } : e.primaryButton,
      cancelButton: t.cancelButton === void 0 ? e.cancelButton : t.cancelButton === null ? void 0 : {
        ...e.cancelButton,
        ...t.cancelButton,
        id: t.cancelButton.id || e.cancelButton?.id || "default",
        label: t.cancelButton.label || e.cancelButton?.label || "Cancel"
      },
      extraButtons: t.extraButtons === void 0 ? e.extraButtons : t.extraButtons === null ? void 0 : t.extraButtons
    };
    this._uiOverlayService.setDialogData(n, this._uiOverlayService.dialogResolve);
  }
  async confirm(t) {
    const {
      buttonId: e,
      context: n
    } = await this.openDialogWithContext({
      title: t.title ?? t.message,
      message: this.toDialogMessage(t, t.title ? t.message : void 0),
      checkbox: t.checkbox,
      cancelButton: {
        id: TK.CANCEL_BUTTON_ID,
        label: this.toPrettyButtonLabel(t.cancelButton ?? "Cancel")
      },
      dialogIcon: this.toDialogIcon(typeof t.custom == "object" ? t.custom.icon : void 0, t.type ?? "question"),
      primaryButton: {
        id: TK.PRIMARY_BUTTON_ID,
        label: this.toPrettyButtonLabel(t.primaryButton ?? "&&Yes"),
        hoverTooltip: typeof t.custom == "object" ? t.custom.buttonDetails?.[0] : void 0
      },
      placeCancelButtonOnLeft: this.shouldPlaceCancelButtonOnLeft()
    });
    return {
      confirmed: e === TK.PRIMARY_BUTTON_ID,
      checkboxChecked: n.checkboxChecked
    };
  }
  async prompt(t) {
    const e = t.buttons ?? [],
      n = e[0],
      i = e.slice(1),
      r = this.toPromptCancelButton(t),
      {
        buttonId: s,
        context: o
      } = await this.openDialogWithContext({
        title: t.title ?? t.message,
        message: this.toDialogMessage(t, t.title ? t.message : void 0),
        checkbox: t.checkbox,
        cancelButton: r,
        dialogIcon: this.toDialogIcon(typeof t.custom == "object" ? t.custom.icon : void 0, t.type),
        extraButtons: i.map((l, c) => ({
          id: this.toPromptButtonId(c + 1),
          label: this.toPrettyButtonLabel(l.label),
          hoverTooltip: typeof t.custom == "object" ? t.custom.buttonDetails?.[c + 1] : void 0
        })),
        primaryButton: {
          id: this.toPromptButtonId(0),
          label: this.toPrettyButtonLabel(n?.label ?? "&&OK"),
          hoverTooltip: typeof t.custom == "object" ? t.custom.buttonDetails?.[0] : void 0
        },
        placeCancelButtonOnLeft: this.shouldPlaceCancelButtonOnLeft()
      });
    return await this.toPromptResult(t, s, o.checkboxChecked);
  }
  async input(t) {
    const {
      buttonId: e,
      context: n
    } = await this.openDialogWithContext({
      title: t.title ?? t.message,
      message: this.toDialogMessage(t, t.title ? t.message : void 0),
      checkbox: t.checkbox,
      inputs: t.inputs,
      cancelButton: {
        id: TK.CANCEL_BUTTON_ID,
        label: this.toPrettyButtonLabel(t.cancelButton ?? "Cancel")
      },
      dialogIcon: this.toDialogIcon(typeof t.custom == "object" ? t.custom.icon : void 0, t.type ?? "question"),
      primaryButton: {
        id: TK.PRIMARY_BUTTON_ID,
        label: this.toPrettyButtonLabel(t.primaryButton ?? "&&OK"),
        hoverTooltip: typeof t.custom == "object" ? t.custom.buttonDetails?.[0] : void 0
      },
      placeCancelButtonOnLeft: this.shouldPlaceCancelButtonOnLeft()
    });
    return {
      confirmed: e === TK.PRIMARY_BUTTON_ID,
      checkboxChecked: n.checkboxChecked,
      values: n.values
    };
  }
  async info(t, e) {
    await this.prompt({
      type: Wa.Info,
      message: t,
      detail: e
    });
  }
  async warn(t, e) {
    await this.prompt({
      type: Wa.Warning,
      message: t,
      detail: e
    });
  }
  async error(t, e) {
    await this.prompt({
      type: Wa.Error,
      message: t,
      detail: e
    });
  }
  async customError(t, e) {
    await this.prompt({
      type: Wa.Error,
      message: t,
      detail: e
    });
  }
  async about() {
    const t = `Version: ${this._productService.version || "Unknown"}
Commit: ${this._productService.commit || "Unknown"}
Date: ${this._productService.date || "Unknown"}
Browser: ${navigator.userAgent}`,
      {
        buttonId: e
      } = await this.openDialogWithContext({
        title: this._productService.nameLong,
        message: t,
        primaryButton: {
          id: "ok",
          label: "OK"
        },
        extraButtons: [{
          id: TK.PRIMARY_BUTTON_ID,
          label: "Copy"
        }],
        dialogIcon: yt.dialogInfo
      });
    e === TK.PRIMARY_BUTTON_ID && (await this._clipboardService.writeText(t));
  }
  async openDialogWithContext(t) {
    let e = {
      checkboxChecked: t.checkbox?.checked,
      values: t.inputs?.map(r => r.value ?? "")
    };
    const n = async (r, s) => {
      e = r, await s?.(r);
    };
    return {
      buttonId: await this.openDialog({
        ...t,
        onAccept: r => n(r, t.onAccept),
        onCancel: r => n(r, t.onCancel),
        extraButtons: t.extraButtons?.map(r => ({
          ...r,
          onClick: s => n(s, r.onClick)
        }))
      }),
      context: e
    };
  }
  async toPromptResult(t, e, n) {
    const i = [...(t.buttons ?? [])],
      r = {
        checkboxChecked: n
      };
    if (e === TK.CANCEL_BUTTON_ID) return t.cancelButton && typeof t.cancelButton != "boolean" && typeof t.cancelButton != "string" ? {
      result: await t.cancelButton.run(r),
      checkboxChecked: n
    } : {
      result: void 0,
      checkboxChecked: n
    };
    const s = this.fromPromptButtonId(e),
      o = i[s];
    return {
      result: o ? await o.run(r) : void 0,
      checkboxChecked: n
    };
  }
  toPromptCancelButton(t) {
    if (t.cancelButton) return t.cancelButton === !0 ? {
      id: TK.CANCEL_BUTTON_ID,
      label: "Cancel"
    } : typeof t.cancelButton == "string" ? {
      id: TK.CANCEL_BUTTON_ID,
      label: this.toPrettyButtonLabel(t.cancelButton)
    } : {
      id: TK.CANCEL_BUTTON_ID,
      label: this.toPrettyButtonLabel(t.cancelButton.label ?? "Cancel")
    };
  }
  toDialogMessage(t, e) {
    const n = typeof t.custom == "object" ? t.custom : void 0,
      i = [];
    e && i.push({
      message: e
    }), t.detail && i.push({
      message: t.detail
    });
    for (const r of n?.markdownDetails ?? []) i.push({
      type: "markdown",
      message: r.markdown.value,
      className: r.classes?.join(" ")
    });
    if (i.length !== 0) return i.length === 1 && i[0].type !== "markdown" && !i[0].className && !i[0].style ? i[0].message : i;
  }
  toDialogIcon(t, e) {
    if (t) return t;
    switch (e) {
      case Wa.Error:
      case "error":
        return yt.dialogError;
      case Wa.Warning:
      case "warning":
        return yt.dialogWarning;
      case Wa.Info:
      case "question":
      case "info":
      case void 0:
        return yt.dialogInfo;
      default:
        return;
    }
  }
  shouldPlaceCancelButtonOnLeft() {
    return vr || n_;
  }
  toPrettyButtonLabel(t) {
    return $Xr(t, !0);
  }
  toPromptButtonId(t) {
    return `pretty-dialog-prompt-${t}`;
  }
  fromPromptButtonId(t) {
    return Number.parseInt(t.replace("pretty-dialog-prompt-", ""), 10);
  }
};
TK.PRIMARY_BUTTON_ID = "pretty-dialog-primary", TK.CANCEL_BUTTON_ID = "pretty-dialog-cancel", Ae([la("PrettyDialogService.closeDialog")], TK.prototype, "closeDialog", null), Ae([la("PrettyDialogService.openDialog")], TK.prototype, "openDialog", null), Ae([la("PrettyDialogService.updateDialog")], TK.prototype, "updateDialog", null), TK = Ae([F(0, ia), F(1, _n), F(2, WI), F(3, Y_), F(4, wX), F(5, Wf), F(6, _c)], TK), Cn(r0, TK, 2, 1), E(), Ve(), sa(), _J(), Xi(), Ns(), Lk(), hb(), ss(), A_(), Vi(), E(), Ve(), sa(), _J(), Rs(), Mu();
var xKi = class extends at {
  constructor(t, e) {
    super(), this.debugService = t, this.cursorAuthenticationService = e, this._register(this.debugService.register("testLinearIssues", async () => {
      try {
        console.log("[Linear] Fetching issues...");
        const n = await this.cursorAuthenticationService.dashboardClient(),
          i = new Fqa({
            first: 25,
            orderBy: YHa.UPDATED_AT
          }),
          r = await n.getLinearIssues(i);
        return console.log("[Linear]Response:", r), console.log("[Linear] Issues count:", r.issues.length), console.log("[Linear] First issue:", r.issues[0]), r;
      } catch (n) {
        return console.error("Failed to fetch Linear issues:", n), {
          error: String(n)
        };
      }
    }));
  }
};
xKi.ID = "workbench.contrib.linearDebug", xKi = Ae([F(0, KB), F(1, ts)], xKi), Wo(xKi.ID, xKi, Ho.AfterRestored), _J();
var AKi = class extends at {
  constructor(t, e, n, i) {
    super(), this.debugService = t, this.aiServerConfigService = e, this.environmentService = n, this.logService = i;
    const r = this.aiServerConfigService.cachedServerConfig?.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
    this.environmentService.isBuilt && !this.environmentService.isExtensionDevelopment && !r || this.exposeDebugNamespace();
  }
  exposeDebugNamespace() {
    try {
      if (Ut._console !== void 0) return;
      const t = new Proxy({}, {
        get: (e, n) => {
          const i = this.debugService.getDebugFunctions().get(n);
          if (i) return (...r) => i(...r);
        },
        ownKeys: () => Array.from(this.debugService.getDebugFunctions().keys()),
        has: (e, n) => this.debugService.getDebugFunctions().has(n),
        getOwnPropertyDescriptor: (e, n) => {
          if (this.debugService.getDebugFunctions().has(n)) return {
            enumerable: !0,
            configurable: !0,
            value: (...i) => {
              const r = this.debugService.getDebugFunctions().get(n);
              return r ? r(...i) : void 0;
            }
          };
        }
      });
      Ut._console = t;
    } catch (t) {
      this.logService.error("[Debug] Failed to expose debug namespace:", t);
    }
  }
};
AKi.ID = "workbench.contrib.debugNamespace", AKi = Ae([F(0, KB), F(1, Fy), F(2, oy), F(3, Ni)], AKi), Wo(AKi.ID, AKi, Ho.AfterRestored);
var a2b = new Set(),
  RKi = class extends at {
    constructor(t, e) {
      super(), this.debugService = t, this.logService = e;
      const n = this.debugService.getDebugFunctions();
      for (const i of n.keys()) this.registerDebugAction(i);
      this._register(this.debugService.onDidRegisterFunction(({
        name: i
      }) => {
        this.registerDebugAction(i);
      }));
    }
    registerDebugAction(t) {
      if (a2b.has(t)) return;
      a2b.add(t);
      const e = oaf(t);
      class n extends ln {
        constructor() {
          super({
            id: `debug.${t}`,
            title: {
              value: e,
              original: e
            },
            f1: !0,
            precondition: ft.or(ch, Sm),
            category: {
              value: "Developer",
              original: "Developer"
            }
          });
        }
        async run(r) {
          const s = r.get(oy),
            a = r.get(Fy).cachedServerConfig?.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
          if (s.isBuilt && !s.isExtensionDevelopment && !a) {
            console.warn(`[Debug] ${t} is not available in production builds for non-dev users.`);
            return;
          }
          const l = r.get(KB).getDebugFunctions().get(t);
          if (!l) {
            console.warn(`[Debug] ${t} is no longer registered.`);
            return;
          }
          try {
            const c = await Promise.resolve(l());
            c !== void 0 && console.log(`[Debug] ${t} result:`, c);
          } catch (c) {
            console.error(`[Debug] Error executing ${t}:`, c);
          }
        }
      }
      Ht(n), this.logService.info(`[Debug] Registered command palette action: debug.${t}`);
    }
  };
RKi.ID = "workbench.contrib.debugActions", RKi = Ae([F(0, KB), F(1, Ni)], RKi), Wo(RKi.ID, RKi, Ho.Eventually), E(), E(), hr(), UTi(), BTi(), Ns(), Xn(), Ve(), Sn(), Un(), kt(), Xi(), To(), Zw(), cC(), ao(), bs(), jp(), aN(), er(), wr(), _L();
var BaI = 3,
  UaI = 10;
function jaI(t) {
  return t ? UaI : BaI;
}
function $aI(t, e) {
  return t >= e;
}