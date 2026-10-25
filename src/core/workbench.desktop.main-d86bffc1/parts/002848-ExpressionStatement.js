tKn.ID = "composer.effortFirstModelPickerAssignment", tKn = re([C(0, TUn)], tKn), vp(bpa.ID, bpa, 1), ls("composer.startupContribution", TGe, ds.BlockRestore, {
  disableInGlass: !0
}), ls(tKn.ID, tKn, ds.BlockRestore), ls(Xzn.ID, Xzn, ds.BlockRestore, {
  disableInGlass: !0
}), ls(Zzn.ID, Zzn, ds.BlockRestore, {
  disableInGlass: !0
}), ls(Gzn.ID, Gzn, ds.AfterRestored), ls(jzn.ID, jzn, ds.AfterRestored), ls(Vzn.ID, Vzn, ds.BlockRestore), ls("composer.localMetadataSyncContribution", Rva, ds.AfterRestored), ls(Jzn.ID, Jzn, ds.AfterRestored), ls(qzn.ID, qzn, ds.Eventually), ls("composer.sharedChatUrlHandler", $va, ds.BlockRestore, {
  disableInGlass: !0
}), ls("workbench.contrib.codebaseTelemetry", Vva, ds.AfterRestored, {
  disableInGlass: !0
}), un(vLe, Gva, 1, 1), un(WWi, jva, 1, 1), Frt(), I(), WR(), I(), Si(), Mn(), Na(), fv(), WR(), we(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Ar(), _0(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Ve(), ho(), b_();
var QHS = Et("<div><div>"),
  wkm = To(!1);
function JHS(e) {
  const t = xr(),
    n = Ug(),
    i = $a(n, wkm),
    r = c => n.set(wkm, c);
  let s;
  Rn(() => {
    s && clearTimeout(s);
  });
  const o = () => {
      i() || e.onClose();
    },
    a = _e(Dt, {
      get when() {
        return e.isOpen;
      },
      children: c => (() => {
        var l = QHS(),
          u = l.firstChild;
        return l.addEventListener("click", o), l.addEventListener("mouseup", () => {
          s && clearTimeout(s), s = window.setTimeout(() => {
            r(!1), s = void 0;
          }, 10);
        }), u.addEventListener("click", h => h.stopPropagation()), u.addEventListener("mousedown", h => {
          r(!0), h.stopPropagation();
        }), Fe(u, () => e.children), Dn(h => {
          var p = {
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              "background-color": "rgba(0, 0, 0, 0.5)",
              display: "flex",
              "flex-direction": "column",
              "justify-content": "center",
              "align-items": "center",
              "z-index": 2551,
              ...e.parentStyle
            },
            g = e.parentClass,
            f = e.class,
            v = {
              "background-color": "var(--vscode-editor-background)",
              padding: "12px",
              "border-radius": "4px",
              "box-shadow": "0 4px 20px rgba(0, 0, 0, 0.15)",
              width: "400px",
              display: "flex",
              "flex-direction": "column",
              gap: "12px",
              "z-index": 2552,
              ...e.style
            };
          return h.e = Oa(l, p, h.e), g !== h.t && Ki(l, h.t = g), f !== h.a && Ki(u, h.a = f), h.o = Oa(u, v, h.o), h;
        }, {
          e: void 0,
          t: void 0,
          a: void 0,
          o: void 0
        }), l;
      })()
    });
  return _e(Dt, {
    get when() {
      return e.shouldMountInPortal;
    },
    fallback: a,
    get children() {
      return _e(y0t, {
        get mount() {
          return t.portalElement;
        },
        children: a
      });
    }
  });
}
Yy(), v0(), Jw(), Elr();
var nKn = Et("<div>"),
  eWS = Et('<div class="pretty-dialog-message w-full">'),
  tWS = Et('<div class="flex flex-col gap-2 w-full">'),
  nWS = Et('<div><div class="flex flex-col gap-1 flex-1 w-full"><h1 class="pretty-dialog-title select-text">'),
  iWS = Et("<button type=button><span class=pretty-dialog-copyable-value-text></span><span>"),
  rWS = Et("<input class=pretty-dialog-input>"),
  n_a = Et('<div class="pretty-dialog-dont-ask-again cursor-pointer"><label>'),
  sWS = Et('<div class="pretty-dialog-dont-ask-again cursor-pointer mr-auto"><label>'),
  oWS = VI(fIe),
  aWS = e => {
    const t = xr(),
      [n, i] = $t(!1),
      [r, s] = $t(!1),
      [o, a] = $t(e.dialogData.checkbox?.checked ?? !1),
      [c, l] = $t(e.dialogData.inputs?.map(H => H.value ?? "") ?? []),
      u = H => H.type === "callout",
      h = H => H.type === "markdown",
      p = H => H.type === "copyableValue",
      g = H => u(H) && H.icon ? {
        icon: H.icon,
        iconColor: H.iconColor
      } : null,
      f = () => {
        t.prettyDialogService.closeDialog();
      },
      v = () => ({
        checkboxChecked: e.dialogData.checkbox ? o() : void 0,
        values: e.dialogData.inputs ? c() : void 0
      });
    let b;
    const y = (H, B) => {
        const G = !B || e.dialogData.saveDontAskAgainOnCancel === !0;
        if (n() && e.dialogData.dialogKey && G) {
          const j = t.reactiveStorageService.applicationUserPersistentStorage.dialogDontAskAgainPreferences || {};
          t.reactiveStorageService.setApplicationUserPersistentStorage("dialogDontAskAgainPreferences", {
            ...j,
            [e.dialogData.dialogKey]: H
          });
        }
        t.uiOverlayService.dialogResolve?.(H);
      },
      w = async () => {
        const H = e.dialogData;
        if (H?.onCancel && (await H.onCancel(v())), H?.cancelButton) {
          y(H.cancelButton.id, !0);
          return;
        }
        f();
      },
      E = () => e.dialogData.extraButtons?.find(H => H.keybinding === "\u21E7\u23CE"),
      x = H => {
        const B = H.target;
        return B instanceof HTMLElement && B.closest('button, a, input, textarea, select, [role="button"], [contenteditable="true"]') !== null;
      };
    il(() => {
      const H = setTimeout(() => {
          b && !e.dialogData.noEnterToSubmit && b.focus();
        }),
        B = G => {
          if (G.key === "Escape") {
            w();
            return;
          }
          if (G.key === "Enter" && G.shiftKey) {
            const j = E();
            j && (G.preventDefault(), (async () => {
              try {
                j.onClick && (await j.onClick(v())), y(j.id);
              } catch (z) {
                console.error(`Error in button ${j.id} onClick:`, z);
              }
            })());
            return;
          }
          x(G) || G.key === "Enter" && !G.ctrlKey && !G.altKey && !G.metaKey && !e.dialogData.noEnterToSubmit && !O() && !e.dialogData.primaryButton.isLoading && (G.preventDefault(), (async () => {
            try {
              e.dialogData.onAccept && (await e.dialogData.onAccept(v())), y(e.dialogData.primaryButton.id);
            } catch (q) {
              console.error("Error in dialog onAccept:", q);
            }
          })());
        };
      t.window.addEventListener("keydown", B), Rn(() => {
        clearTimeout(H), t.window.removeEventListener("keydown", B);
      });
    });
    const A = H => {
        b = H;
      },
      M = () => e.dialogData.width ?? "300px",
      D = () => "min(560px, 92vw)",
      L = (H, B) => {
        const G = [...c()];
        G[H] = B, l(G);
      },
      O = () => !!((() => {
        const B = e.dialogData.requireConfirmationCheckbox;
        if (!B) return !1;
        const G = B.appliesToButtonIds;
        return !G || G.length === 0 ? !0 : G.includes(e.dialogData.primaryButton.id);
      })() && !r() || e.dialogData.primaryButton.isLoading),
      F = (H, B) => {
        H.stopPropagation(), B.onCopy?.();
      };
    return _e(JHS, {
      isOpen: !0,
      onClose: () => {
        w();
      },
      shouldMountInPortal: !0,
      get class() {
        return ["pretty-dialog-modal mt-[200px] bg-dropdown-background border-dropdown-border border border-solid", "rounded-lg shadow-md pretty-dialog-fade-in", e.dialogData.dialogClass].join(" ");
      },
      get style() {
        return {
          "background-color": "var(--vscode-dropdown-background)",
          "border-color": "var(--vscode-dropdown-border)",
          "border-radius": "0.5rem",
          padding: "0px",
          gap: "0px",
          "min-width": M(),
          "max-width": D(),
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
        return `${e.dialogData.dialogParentClass ?? ""} pretty-dialog-parent-fade-in`;
      },
      get children() {
        return [(() => {
          var H = nWS(),
            B = H.firstChild,
            G = B.firstChild;
          return H.addEventListener("click", () => {
            b?.focus();
          }), Fe(H, _e(Dt, {
            get when() {
              return e.dialogData.dialogIcon;
            },
            get children() {
              var j = nKn();
              return Dn(q => {
                var z = `pretty-dialog-icon ${Ft.asClassName(e.dialogData.dialogIcon)} ${e.dialogData.dialogIconClass}`,
                  Y = e.dialogData.dialogIconColor ?? "var(--vscode-editorWarning-foreground)";
                return z !== q.e && Ki(j, q.e = z), Y !== q.t && ((q.t = Y) != null ? j.style.setProperty("color", Y) : j.style.removeProperty("color")), q;
              }, {
                e: void 0,
                t: void 0
              }), j;
            }
          }), B), Fe(G, () => e.dialogData.title), Fe(B, _e(Dt, {
            get when() {
              return e.dialogData.message;
            },
            get children() {
              var j = eWS();
              return Fe(j, _e(Dt, {
                get when() {
                  return typeof e.dialogData.message == "string";
                },
                get fallback() {
                  return _e(Nm, {
                    get each() {
                      return e.dialogData.message;
                    },
                    children: q => _e(Dt, {
                      get when() {
                        return p(q) ? q : void 0;
                      },
                      get fallback() {
                        return (() => {
                          var z = nKn();
                          return Fe(z, _e(Dt, {
                            get when() {
                              return g(q);
                            },
                            children: Y => (() => {
                              var Z = nKn();
                              return Dn(X => {
                                var K = `pretty-dialog-message-icon ${Ft.asClassName(Y().icon)}`,
                                  Q = Y().iconColor || "var(--vscode-notificationsInfoIcon-foreground)";
                                return K !== X.e && Ki(Z, X.e = K), Q !== X.t && ((X.t = Q) != null ? Z.style.setProperty("color", Q) : Z.style.removeProperty("color")), X;
                              }, {
                                e: void 0,
                                t: void 0
                              }), Z;
                            })()
                          }), null), Fe(z, _e(Dt, {
                            get when() {
                              return h(q);
                            },
                            get fallback() {
                              return q.message;
                            },
                            get children() {
                              return _e(oWS, {
                                get rawText() {
                                  return q.message;
                                },
                                finished: !0
                              });
                            }
                          }), null), Dn(Y => {
                            var Z = [q.isDeemphasized ? "deemphasized" : "", q.type === "callout" ? "pretty-dialog-message-callout" : "", q.className || ""].filter(Boolean).join(" "),
                              X = typeof q.style == "string" ? q.style : q.style || {};
                            return Z !== Y.e && Ki(z, Y.e = Z), Y.t = Oa(z, X, Y.t), Y;
                          }, {
                            e: void 0,
                            t: void 0
                          }), z;
                        })();
                      },
                      children: z => (() => {
                        var Y = iWS(),
                          Z = Y.firstChild,
                          X = Z.nextSibling;
                        return Y.addEventListener("click", K => {
                          F(K, z());
                        }), Fe(Z, () => z().value), Dn(K => {
                          var Q = ["pretty-dialog-copyable-value", z().isCopied ? "pretty-dialog-copyable-value--copied" : "", z().className || ""].filter(Boolean).join(" "),
                            te = z().value,
                            ee = z().copyAriaLabel ?? "Copy value",
                            ne = ["pretty-dialog-copyable-value-icon", Ft.asClassName(z().isCopied ? Oe.check : Oe.copyTwo)].join(" ");
                          return Q !== K.e && Ki(Y, K.e = Q), te !== K.t && Bs(Y, "title", K.t = te), ee !== K.a && Bs(Y, "aria-label", K.a = ee), ne !== K.o && Ki(X, K.o = ne), K;
                        }, {
                          e: void 0,
                          t: void 0,
                          a: void 0,
                          o: void 0
                        }), Y;
                      })()
                    })
                  });
                },
                get children() {
                  return _e(Nm, {
                    get each() {
                      return e.dialogData.message.split(`
`);
                    },
                    children: q => (() => {
                      var z = nKn();
                      return Fe(z, q), z;
                    })()
                  });
                }
              })), j;
            }
          }), null), Fe(B, _e(Dt, {
            get when() {
              return e.dialogData.inputs?.length;
            },
            get children() {
              var j = tWS();
              return Fe(j, _e(Nm, {
                get each() {
                  return e.dialogData.inputs;
                },
                children: (q, z) => (() => {
                  var Y = rWS();
                  return Y.addEventListener("input", Z => {
                    L(z(), Z.currentTarget.value);
                  }), Dn(Z => {
                    var X = z() === 0,
                      K = q.placeholder,
                      Q = q.type ?? "text";
                    return X !== Z.e && (Y.autofocus = Z.e = X), K !== Z.t && Bs(Y, "placeholder", Z.t = K), Q !== Z.a && Bs(Y, "type", Z.a = Q), Z;
                  }, {
                    e: void 0,
                    t: void 0,
                    a: void 0
                  }), Dn(() => Y.value = c()[z()] ?? ""), Y;
                })()
              })), j;
            }
          }), null), Fe(B, (() => {
            var j = Wr(() => !!e.dialogData.checkbox);
            return () => j() && (() => {
              var q = n_a(),
                z = q.firstChild;
              return q.addEventListener("click", () => {
                a(!o());
              }), Fe(q, _e(z$e, {
                get value() {
                  return o();
                },
                onChange: Y => {
                  a(Y);
                },
                size: "small"
              }), z), Fe(z, () => e.dialogData.checkbox.label), q;
            })();
          })(), null), Fe(B, (() => {
            var j = Wr(() => !!e.dialogData.requireConfirmationCheckbox);
            return () => j() && (() => {
              var q = n_a(),
                z = q.firstChild;
              return q.addEventListener("click", () => {
                s(!r());
              }), Fe(q, _e(z$e, {
                get value() {
                  return r();
                },
                onChange: Y => {
                  s(Y);
                },
                size: "small"
              }), z), Fe(z, () => e.dialogData.requireConfirmationCheckbox.label), q;
            })();
          })(), null), Fe(B, (() => {
            var j = Wr(() => !!(e.dialogData.shouldShowDontAskAgain && !e.dialogData.checkboxAtBottom));
            return () => j() && (() => {
              var q = n_a(),
                z = q.firstChild;
              return q.addEventListener("click", () => {
                i(!n());
              }), Fe(q, _e(z$e, {
                get value() {
                  return n();
                },
                onChange: Y => {
                  i(Y);
                },
                size: "small"
              }), z), Fe(z, () => e.dialogData.dontAskAgainLabel ?? "Don't ask again"), Dn(() => Bs(q, "title", e.dialogData.dontAskAgainTooltip)), q;
            })();
          })(), null), Dn(() => Ki(H, `${e.dialogData.dialogIcon ? "pl-2 pr-3" : "px-3"} py-3 flex gap-1.5 min-w-0`)), H;
        })(), (() => {
          var H = nKn();
          return H.addEventListener("click", B => B.stopImmediatePropagation()), Fe(H, (() => {
            var B = Wr(() => !!(e.dialogData.shouldShowDontAskAgain && e.dialogData.checkboxAtBottom));
            return () => B() && (() => {
              var G = sWS(),
                j = G.firstChild;
              return G.addEventListener("click", () => {
                i(!n());
              }), G.style.setProperty("margin-top", "0"), G.style.setProperty("margin-bottom", "0"), Fe(G, _e(z$e, {
                get value() {
                  return n();
                },
                onChange: q => {
                  i(q);
                },
                size: "small"
              }), j), Fe(j, () => e.dialogData.dontAskAgainLabel ?? "Don't ask again"), Dn(() => Bs(G, "title", e.dialogData.dontAskAgainTooltip)), G;
            })();
          })(), null), Fe(H, _e(Dt, {
            get when() {
              return e.dialogData.cancelButton;
            },
            get children() {
              return _e(Od, {
                variant: "text",
                onClick: () => {
                  (async () => {
                    try {
                      await w();
                    } catch (G) {
                      console.error("Error in cancel button onClick:", G);
                    }
                  })();
                },
                class: "pretty-dialog-button h-fit",
                get style() {
                  return {
                    "margin-left": e.dialogData.placeCancelButtonOnLeft ? "auto" : "0px"
                  };
                },
                tabFocusable: !0,
                get hintText() {
                  return e.dialogData.cancelButton?.hoverTooltip;
                },
                get children() {
                  return [Wr(() => e.dialogData.cancelButton.label), " (esc)"];
                }
              });
            }
          }), null), Fe(H, _e(Nm, {
            get each() {
              return e.dialogData.extraButtons;
            },
            children: B => _e(Od, {
              tabFocusable: !0,
              get variant() {
                return B.align === "left" ? "text" : B.type ?? "secondary";
              },
              onClick: () => {
                (async () => {
                  try {
                    B.onClick && (await B.onClick(v())), y(B.id);
                  } catch (j) {
                    console.error(`Error in button ${B.id} onClick:`, j);
                  }
                })();
              },
              class: "pretty-dialog-button h-fit",
              get style() {
                return {
                  "margin-right": B.align === "left" ? "auto" : void 0
                };
              },
              get isLoading() {
                return B.isLoading;
              },
              get disabled() {
                const G = e.dialogData.requireConfirmationCheckbox;
                if (!G) return !1;
                const j = G.appliesToButtonIds;
                return !j || j.length === 0 ? !1 : j.includes(B.id) && !r();
              },
              get hintText() {
                return B.hoverTooltip;
              },
              get keybinding() {
                return B.keybinding;
              },
              get children() {
                return B.label;
              }
            })
          }), null), Fe(H, _e(Od, {
            variant: "primary",
            onClick: () => {
              (async () => {
                try {
                  e.dialogData.onAccept && (await e.dialogData.onAccept(v())), y(e.dialogData.primaryButton.id);
                } catch (G) {
                  console.error("Error in dialog onAccept:", G);
                }
              })();
            },
            class: "pretty-dialog-button pretty-dialog-button-primary h-fit",
            setRef: A,
            tabFocusable: !0,
            get keybinding() {
              return e.dialogData.noEnterToSubmit || e.dialogData.primaryButton.isLoading || O() ? void 0 : "\u23CE";
            },
            get isLoading() {
              return e.dialogData.primaryButton.isLoading;
            },
            get disabled() {
              return O();
            },
            get hintText() {
              return e.dialogData.primaryButton.hoverTooltip;
            },
            get children() {
              return e.dialogData.primaryButton.label;
            }
          }), null), Dn(() => Ki(H, `p-3 flex justify-end items-center ${e.dialogData.checkboxAtBottom && e.dialogData.shouldShowDontAskAgain ? "gap-2 pt-3" : "gap-1 pt-[2px] h-[25px]"}`)), H;
        })()];
      }
    });
  };
function cWS(e, t) {
  return IS(() => {
    const n = xr(),
      i = Bk(n.uiOverlayService.dialogData);
    return _e(Dt, {
      get when() {
        return i();
      },
      children: r => _e(aWS, {
        get dialogData() {
          return r();
        }
      })
    });
  }, e, t);
}
nt(), Jt(), DI(), Ct(), aT(), qn(), Zp(), Lp(), Xa(), vR(), $Z();
var f7 = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this._reactiveStorageService = e, this._instantiationService = t, this._layoutService = n, this._uiOverlayService = i, this._environmentService = r, this._clipboardService = s, this._productService = o, this._onDidCloseDialog = this._register(new be()), this.onDidCloseDialog = this._onDidCloseDialog.event, this._environmentService.isGlass || (this._container = ze(".pretty-dialog"), Ze(this._layoutService.mainContainer, this._container), this._solidDisposable = cWS(this._container, this._instantiationService));
  }
  dispose() {
    this._solidDisposable?.dispose(), super.dispose();
  }
  closeDialog() {
    const e = this._uiOverlayService.dialogData.value;
    if (!e) return;
    const t = this._uiOverlayService.dialogResolve;
    if (this._uiOverlayService.clearDialogData(), !t) return;
    const n = e.cancelButton;
    t(n ? n.id : XBh);
  }
  isDialogOpen() {
    return !!this._uiOverlayService.dialogData.value;
  }
  async openDialog(e) {
    if (e.dialogKey && e.shouldShowDontAskAgain) {
      const r = (this._reactiveStorageService.applicationUserPersistentStorage.dialogDontAskAgainPreferences || {})[e.dialogKey];
      if (r) {
        const s = typeof r == "string" ? r : e.primaryButton.id;
        return s === e.primaryButton.id && e.doNotCallOnAcceptOnDontShowAgain !== !0 && e.onAccept?.({
          checkboxChecked: e.checkbox?.checked,
          values: e.inputs?.map(a => a.value ?? "")
        }), s;
      }
    }
    const n = await new Promise(i => {
      this._uiOverlayService.setDialogData(e, i);
    });
    return this._uiOverlayService.clearDialogData(), this._onDidCloseDialog.fire(), n;
  }
  updateDialog(e) {
    const t = this._uiOverlayService.dialogData.value;
    if (!t) return;
    const n = {
      ...t,
      ...e,
      primaryButton: e.primaryButton ? {
        ...t.primaryButton,
        ...e.primaryButton,
        id: e.primaryButton.id || t.primaryButton?.id || "primary",
        label: e.primaryButton.label || t.primaryButton?.label || "OK"
      } : t.primaryButton,
      cancelButton: e.cancelButton === void 0 ? t.cancelButton : e.cancelButton === null ? void 0 : {
        ...t.cancelButton,
        ...e.cancelButton,
        id: e.cancelButton.id || t.cancelButton?.id || "default",
        label: e.cancelButton.label || t.cancelButton?.label || "Cancel"
      },
      extraButtons: e.extraButtons === void 0 ? t.extraButtons : e.extraButtons === null ? void 0 : e.extraButtons
    };
    this._uiOverlayService.setDialogData(n, this._uiOverlayService.dialogResolve);
  }
  async confirm(e) {
    const {
      buttonId: t,
      context: n
    } = await this.openDialogWithContext({
      title: e.title ?? e.message,
      message: this.toDialogMessage(e, e.title ? e.message : void 0),
      checkbox: e.checkbox,
      cancelButton: {
        id: f7.CANCEL_BUTTON_ID,
        label: this.toPrettyButtonLabel(e.cancelButton ?? "Cancel")
      },
      dialogIcon: this.toDialogIcon(typeof e.custom == "object" ? e.custom.icon : void 0, e.type ?? "question"),
      primaryButton: {
        id: f7.PRIMARY_BUTTON_ID,
        label: this.toPrettyButtonLabel(e.primaryButton ?? "&&Yes"),
        hoverTooltip: typeof e.custom == "object" ? e.custom.buttonDetails?.[0] : void 0
      },
      placeCancelButtonOnLeft: this.shouldPlaceCancelButtonOnLeft()
    });
    return {
      confirmed: t === f7.PRIMARY_BUTTON_ID,
      checkboxChecked: n.checkboxChecked
    };
  }
  async prompt(e) {
    const t = e.buttons ?? [],
      n = t[0],
      i = t.slice(1),
      r = this.toPromptCancelButton(e),
      {
        buttonId: s,
        context: o
      } = await this.openDialogWithContext({
        title: e.title ?? e.message,
        message: this.toDialogMessage(e, e.title ? e.message : void 0),
        checkbox: e.checkbox,
        cancelButton: r,
        dialogIcon: this.toDialogIcon(typeof e.custom == "object" ? e.custom.icon : void 0, e.type),
        extraButtons: i.map((c, l) => ({
          id: this.toPromptButtonId(l + 1),
          label: this.toPrettyButtonLabel(c.label),
          hoverTooltip: typeof e.custom == "object" ? e.custom.buttonDetails?.[l + 1] : void 0
        })),
        primaryButton: {
          id: this.toPromptButtonId(0),
          label: this.toPrettyButtonLabel(n?.label ?? "&&OK"),
          hoverTooltip: typeof e.custom == "object" ? e.custom.buttonDetails?.[0] : void 0
        },
        placeCancelButtonOnLeft: this.shouldPlaceCancelButtonOnLeft()
      });
    return await this.toPromptResult(e, s, o.checkboxChecked);
  }
  async input(e) {
    const {
      buttonId: t,
      context: n
    } = await this.openDialogWithContext({
      title: e.title ?? e.message,
      message: this.toDialogMessage(e, e.title ? e.message : void 0),
      checkbox: e.checkbox,
      inputs: e.inputs,
      cancelButton: {
        id: f7.CANCEL_BUTTON_ID,
        label: this.toPrettyButtonLabel(e.cancelButton ?? "Cancel")
      },
      dialogIcon: this.toDialogIcon(typeof e.custom == "object" ? e.custom.icon : void 0, e.type ?? "question"),
      primaryButton: {
        id: f7.PRIMARY_BUTTON_ID,
        label: this.toPrettyButtonLabel(e.primaryButton ?? "&&OK"),
        hoverTooltip: typeof e.custom == "object" ? e.custom.buttonDetails?.[0] : void 0
      },
      placeCancelButtonOnLeft: this.shouldPlaceCancelButtonOnLeft()
    });
    return {
      confirmed: t === f7.PRIMARY_BUTTON_ID,
      checkboxChecked: n.checkboxChecked,
      values: n.values
    };
  }
  async info(e, t) {
    await this.prompt({
      type: Ws.Info,
      message: e,
      detail: t
    });
  }
  async warn(e, t) {
    await this.prompt({
      type: Ws.Warning,
      message: e,
      detail: t
    });
  }
  async error(e, t) {
    await this.prompt({
      type: Ws.Error,
      message: e,
      detail: t
    });
  }
  async customError(e, t) {
    await this.prompt({
      type: Ws.Error,
      message: e,
      detail: t
    });
  }
  async about() {
    const e = `Version: ${this._productService.version || "Unknown"}
Commit: ${this._productService.commit || "Unknown"}
Date: ${this._productService.date || "Unknown"}
Browser: ${navigator.userAgent}`,
      {
        buttonId: t
      } = await this.openDialogWithContext({
        title: this._productService.nameLong,
        message: e,
        primaryButton: {
          id: "ok",
          label: "OK"
        },
        extraButtons: [{
          id: f7.PRIMARY_BUTTON_ID,
          label: "Copy"
        }],
        dialogIcon: Oe.dialogInfo
      });
    t === f7.PRIMARY_BUTTON_ID && (await this._clipboardService.writeText(e));
  }
  async openDialogWithContext(e) {
    let t = {
      checkboxChecked: e.checkbox?.checked,
      values: e.inputs?.map(r => r.value ?? "")
    };
    const n = async (r, s) => {
      t = r, await s?.(r);
    };
    return {
      buttonId: await this.openDialog({
        ...e,
        onAccept: r => n(r, e.onAccept),
        onCancel: r => n(r, e.onCancel),
        extraButtons: e.extraButtons?.map(r => ({
          ...r,
          onClick: s => n(s, r.onClick)
        }))
      }),
      context: t
    };
  }
  async toPromptResult(e, t, n) {
    const i = [...(e.buttons ?? [])],
      r = {
        checkboxChecked: n
      };
    if (t === f7.CANCEL_BUTTON_ID) return e.cancelButton && typeof e.cancelButton != "boolean" && typeof e.cancelButton != "string" ? {
      result: await e.cancelButton.run(r),
      checkboxChecked: n
    } : {
      result: void 0,
      checkboxChecked: n
    };
    const s = this.fromPromptButtonId(t),
      o = i[s];
    return {
      result: o ? await o.run(r) : void 0,
      checkboxChecked: n
    };
  }
  toPromptCancelButton(e) {
    if (e.cancelButton) return e.cancelButton === !0 ? {
      id: f7.CANCEL_BUTTON_ID,
      label: "Cancel"
    } : typeof e.cancelButton == "string" ? {
      id: f7.CANCEL_BUTTON_ID,
      label: this.toPrettyButtonLabel(e.cancelButton)
    } : {
      id: f7.CANCEL_BUTTON_ID,
      label: this.toPrettyButtonLabel(e.cancelButton.label ?? "Cancel")
    };
  }
  toDialogMessage(e, t) {
    const n = typeof e.custom == "object" ? e.custom : void 0,
      i = [];
    t && i.push({
      message: t
    }), e.detail && i.push({
      message: e.detail
    });
    for (const r of n?.markdownDetails ?? []) i.push({
      type: "markdown",
      message: r.markdown.value,
      className: r.classes?.join(" ")
    });
    if (i.length !== 0) return i.length === 1 && i[0].type !== "markdown" && !i[0].className && !i[0].style ? i[0].message : i;
  }
  toDialogIcon(e, t) {
    if (e) return e;
    switch (t) {
      case Ws.Error:
      case "error":
        return Oe.dialogError;
      case Ws.Warning:
      case "warning":
        return Oe.dialogWarning;
      case Ws.Info:
      case "question":
      case "info":
      case void 0:
        return Oe.dialogInfo;
      default:
        return;
    }
  }
  shouldPlaceCancelButtonOnLeft() {
    return Di || ff;
  }
  toPrettyButtonLabel(e) {
    return ALn(e, !0);
  }
  toPromptButtonId(e) {
    return `pretty-dialog-prompt-${e}`;
  }
  fromPromptButtonId(e) {
    return Number.parseInt(e.replace("pretty-dialog-prompt-", ""), 10);
  }
};
f7.PRIMARY_BUTTON_ID = "pretty-dialog-primary", f7.CANCEL_BUTTON_ID = "pretty-dialog-cancel", re([Zs("PrettyDialogService.closeDialog")], f7.prototype, "closeDialog", null), re([Zs("PrettyDialogService.openDialog")], f7.prototype, "openDialog", null), re([Zs("PrettyDialogService.updateDialog")], f7.prototype, "updateDialog", null), f7 = re([C(0, Co), C(1, wt), C(2, kC), C(3, m1), C(4, fH), C(5, Fu), C(6, Ko)], f7), un(m0, f7, 2, 1), I(), we(), ms(), Bte(), Xn(), ro(), O0(), tf(), ni(), sf(), dn(), I(), we(), ms(), Bte(), wo(), $u();
var iKn = class extends Ee {
  constructor(e, t) {
    super(), this.debugService = e, this.cursorAuthenticationService = t, this._register(this.debugService.register("testLinearIssues", async () => {
      try {
        console.log("[Linear] Fetching issues...");
        const n = await this.cursorAuthenticationService.dashboardClient(),
          i = new Olo({
            first: 25,
            orderBy: nao.UPDATED_AT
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
iKn.ID = "workbench.contrib.linearDebug", iKn = re([C(0, I8), C(1, Xs)], iKn), ls(iKn.ID, iKn, ds.AfterRestored), Bte();
var rKn = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.debugService = e, this.aiServerConfigService = t, this.environmentService = n, this.logService = i;
    const r = this.aiServerConfigService.cachedServerConfig?.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
    this.environmentService.isBuilt && !this.environmentService.isExtensionDevelopment && !r || this.exposeDebugNamespace();
  }
  exposeDebugNamespace() {
    try {
      if (rn._console !== void 0) return;
      const e = new Proxy({}, {
        get: (t, n) => {
          const i = this.debugService.getDebugFunctions().get(n);
          if (i) return (...r) => i(...r);
        },
        ownKeys: () => Array.from(this.debugService.getDebugFunctions().keys()),
        has: (t, n) => this.debugService.getDebugFunctions().has(n),
        getOwnPropertyDescriptor: (t, n) => {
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
      rn._console = e;
    } catch (e) {
      this.logService.error("[Debug] Failed to expose debug namespace:", e);
    }
  }
};
rKn.ID = "workbench.contrib.debugNamespace", rKn = re([C(0, I8), C(1, KS), C(2, rv), C(3, Gn)], rKn), ls(rKn.ID, rKn, ds.AfterRestored);
var Ckm = new Set(),
  sKn = class extends Ee {
    constructor(e, t) {
      super(), this.debugService = e, this.logService = t;
      const n = this.debugService.getDebugFunctions();
      for (const i of n.keys()) this.registerDebugAction(i);
      this._register(this.debugService.onDidRegisterFunction(({
        name: i
      }) => {
        this.registerDebugAction(i);
      }));
    }
    registerDebugAction(e) {
      if (Ckm.has(e)) return;
      Ckm.add(e);
      const t = La_(e);
      class n extends vt {
        constructor() {
          super({
            id: `debug.${e}`,
            title: {
              value: t,
              original: t
            },
            f1: !0,
            precondition: he.or(wg, sy),
            category: {
              value: "Developer",
              original: "Developer"
            }
          });
        }
        async run(r) {
          const s = r.get(rv),
            a = r.get(KS).cachedServerConfig?.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
          if (s.isBuilt && !s.isExtensionDevelopment && !a) {
            console.warn(`[Debug] ${e} is not available in production builds for non-dev users.`);
            return;
          }
          const c = r.get(I8).getDebugFunctions().get(e);
          if (!c) {
            console.warn(`[Debug] ${e} is no longer registered.`);
            return;
          }
          try {
            const l = await Promise.resolve(c());
            l !== void 0 && console.log(`[Debug] ${e} result:`, l);
          } catch (l) {
            console.error(`[Debug] Error executing ${e}:`, l);
          }
        }
      }
      Ye(n), this.logService.info(`[Debug] Registered command palette action: debug.${e}`);
    }
  };
sKn.ID = "workbench.contrib.debugActions", sKn = re([C(0, I8), C(1, Gn)], sKn), ls(sKn.ID, sKn, ds.Eventually), I(), I(), yi(), y3n(), b3n(), ro(), gn(), we(), Qt(), Mn(), nt(), Xn(), pr(), Lk(), lT(), jr(), Ks(), Nd(), OA(), Vn(), di();
var lWS = 3,
  uWS = 10;
function dWS(e) {
  return e ? uWS : lWS;
}
function hWS(e, t) {
  return e >= t;
}