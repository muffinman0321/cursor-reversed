function ZQC() {
  const t = Hp(),
    [e, n] = Yt(t.get(Vji));
  Zn(t.sub(Vji, () => n(t.get(Vji))));
  const i = a => t.set(Vji, a),
    [r, s] = Yt(t.get(Kji));
  Zn(t.sub(Kji, () => s(t.get(Kji))));
  const o = a => t.set(Kji, a);
  return Ie(gk, {
    title: "Buttons",
    style: {
      display: "flex",
      padding: "10px",
      gap: "8px",
      "flex-wrap": "wrap",
      "flex-direction": "column",
      "align-items": "flex-start"
    },
    get children() {
      return [(() => {
        var a = iC_(),
          l = a.firstChild,
          c = l.nextSibling,
          u = c.firstChild,
          d = c.nextSibling;
        return je(c, Ie(eye, {
          get value() {
            return r();
          },
          onChange: h => o(h)
        }), u), je(d, Ie(dl, {
          get isLoading() {
            return r();
          },
          get codicon() {
            return yt.sync;
          },
          children: "With Icon"
        }), null), je(d, Ie(dl, {
          get isLoading() {
            return r();
          },
          variant: "outline",
          get codicon() {
            return yt.sync;
          },
          children: "Download"
        }), null), je(d, Ie(dl, {
          get isLoading() {
            return r();
          },
          variant: "secondary",
          get codicon() {
            return yt.refresh;
          },
          children: "Refresh"
        }), null), je(d, Ie(dl, {
          get isLoading() {
            return r();
          },
          variant: "danger",
          get codicon() {
            return yt.trash;
          },
          children: "Delete"
        }), null), je(d, Ie(dl, {
          get isLoading() {
            return r();
          },
          children: "No Icon"
        }), null), a;
      })(), (() => {
        var a = rC_(),
          l = a.firstChild,
          c = l.nextSibling;
        return je(c, Ie(dl, {
          children: "Default"
        }), null), je(c, Ie(dl, {
          variant: "secondary",
          children: "Secondary"
        }), null), je(c, Ie(dl, {
          variant: "outline",
          children: "Outline"
        }), null), je(c, Ie(dl, {
          variant: "text",
          children: "Text Only"
        }), null), je(c, Ie(dl, {
          variant: "danger",
          children: "Danger"
        }), null), je(c, Ie(dl, {
          variant: "focus-outline",
          children: "Focus Outline"
        }), null), a;
      })(), (() => {
        var a = sC_(),
          l = a.firstChild,
          c = l.nextSibling;
        return je(c, Ie(dl, {
          get codicon() {
            return yt.add;
          },
          children: "Left Icon"
        }), null), je(c, Ie(dl, {
          get rightCodicon() {
            return yt.chevronDown;
          },
          children: "Right Icon"
        }), null), je(c, Ie(dl, {
          get codicon() {
            return yt.sync;
          },
          variant: "secondary",
          children: "Secondary Icon"
        }), null), je(c, Ie(dl, {
          get codicon() {
            return yt.link;
          },
          variant: "outline",
          children: "Outline Icon"
        }), null), je(c, Ie(dl, {
          get codicon() {
            return yt.symbolText;
          },
          variant: "text",
          children: "Text Icon"
        }), null), je(c, Ie(dl, {
          get codicon() {
            return yt.trash;
          },
          variant: "danger",
          children: "Delete"
        }), null), je(c, Ie(dl, {
          get codicon() {
            return yt.imageTwo;
          },
          variant: "focus-outline",
          children: "Focus Outline"
        }), null), je(c, Ie(Z_, {
          onClick: () => {},
          get codicon() {
            return yt.imageTwo;
          }
        }), null), a;
      })(), (() => {
        var a = oC_(),
          l = a.firstChild,
          c = l.nextSibling;
        return je(c, Ie(dl, {
          isLoading: !0,
          children: "Loading"
        }), null), je(c, Ie(dl, {
          isLoading: !0,
          variant: "outline",
          children: "Loading Outline"
        }), null), a;
      })(), (() => {
        var a = aC_(),
          l = a.firstChild,
          c = l.nextSibling;
        return je(c, Ie(dl, {
          keybinding: "\u2318K",
          children: "Command K"
        }), null), je(c, Ie(dl, {
          keybinding: "\u23CE",
          variant: "secondary",
          children: "Enter"
        }), null), je(c, Ie(dl, {
          keybinding: "\u2318S",
          variant: "outline",
          children: "Save"
        }), null), je(c, Ie(dl, {
          keybinding: "\u2318\u23CE",
          variant: "focus-outline",
          children: "Enter"
        }), null), a;
      })(), (() => {
        var a = lC_(),
          l = a.firstChild,
          c = l.nextSibling;
        return je(c, Ie(dl, {
          tabFocusable: !0,
          children: "Focusable"
        }), null), je(c, Ie(dl, {
          hintText: "This is a tooltip",
          children: "With Tooltip"
        }), null), je(c, Ie(dl, {
          onClick: () => {},
          get codicon() {
            return yt.bell;
          },
          tabFocusable: !0,
          hintText: "Notifications",
          children: "Interactive"
        }), null), a;
      })(), (() => {
        var a = cC_(),
          l = a.firstChild,
          c = l.nextSibling;
        return je(c, Ie(dl, {
          isPulsing: !0,
          children: "Default Pulsing"
        }), null), je(c, Ie(dl, {
          isPulsing: !0,
          variant: "outline",
          children: "Outline Pulsing"
        }), null), je(c, Ie(dl, {
          isPulsing: !0,
          variant: "secondary",
          children: "Secondary Pulsing"
        }), null), je(c, Ie(dl, {
          isPulsing: !0,
          get codicon() {
            return yt.bellDot;
          },
          children: "Notification"
        }), null), je(c, Ie(dl, {
          isPulsing: !0,
          variant: "danger",
          children: "Important Action"
        }), null), je(c, Ie(dl, {
          isPulsing: !0,
          variant: "focus-outline",
          children: "Focus Outline Pulsing"
        }), null), a;
      })(), (() => {
        var a = uC_(),
          l = a.firstChild,
          c = l.nextSibling,
          u = c.firstChild;
        return u.addEventListener("click", d => d.preventDefault()), a;
      })(), (() => {
        var a = dC_(),
          l = a.firstChild,
          c = l.nextSibling,
          u = c.nextSibling,
          d = u.firstChild,
          h = d.nextSibling;
        return je(c, Ie(Z_, {
          onClick: () => {},
          get codicon() {
            return yt.add;
          },
          hintText: "Add"
        }), null), je(c, Ie(Z_, {
          onClick: () => {},
          get codicon() {
            return yt.refresh;
          },
          hintText: "Refresh"
        }), null), je(c, Ie(Z_, {
          onClick: () => {},
          get codicon() {
            return yt.trash;
          },
          hintText: "Delete",
          iconClass: "!text-[14px] text-error-foreground"
        }), null), je(c, Ie(Z_, {
          onClick: () => {},
          get codicon() {
            return yt.settings;
          },
          hintText: "Settings"
        }), null), je(c, Ie(Z_, {
          onClick: () => {},
          get codicon() {
            return yt.check;
          },
          hintText: "Completed",
          disabled: !0
        }), null), je(c, Ie(Z_, {
          onClick: () => {},
          get codicon() {
            return yt.arrowUpTwo;
          },
          hintText: "Completed",
          get outlined() {
            return e();
          },
          variant: "background"
        }), null), je(c, Ie(Z_, {
          onClick: () => {},
          get codicon() {
            return yt.arrowUpTwo;
          },
          hintText: "Loading State",
          outlined: !0,
          variant: "background",
          isLoading: !0
        }), null), je(c, Ie(eye, {
          get value() {
            return e();
          },
          onChange: p => i(p)
        }), null), je(h, Ie(Xp, {
          title: "Basic"
        }), null), je(h, Ie(Xp, {
          title: "Icon",
          get codicon() {
            return yt.copilot;
          }
        }), null), je(h, Ie(Xp, {
          title: "Primary",
          type: "primary"
        }), null), je(h, Ie(Xp, {
          title: "Secondary",
          type: "secondary"
        }), null), je(h, Ie(Xp, {
          title: "Tertiary",
          type: "tertiary"
        }), null), je(h, Ie(Xp, {
          title: "Disabled",
          type: "disabled"
        }), null), je(h, Ie(Xp, {
          title: "Danger",
          type: "danger"
        }), null), je(h, Ie(Xp, {
          title: "Secondary w icon",
          type: "secondary",
          size: "small",
          get codicon() {
            return yt.logOut;
          }
        }), null), je(h, Ie(Xp, {
          title: "Tertiary small w icon",
          type: "tertiary",
          size: "small",
          get codicon() {
            return yt.logOut;
          }
        }), null), a;
      })()];
    }
  });
}
var iC_,
  rC_,
  sC_,
  oC_,
  aC_,
  lC_,
  cC_,
  uC_,
  dC_,
  Vji,
  Kji,
  JQC = L({
    "ButtonsSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), Fm(), _i(), vs(), W1(), BF(), vMn(), u5(), vk(), iC_ = Ct('<div class="flex flex-col gap-4"><h1>Loading State Demo (Toggle)</h1><div class="flex gap-2 flex-wrap items-center"><span>Toggle Loading State</span></div><div class="flex gap-2 flex-wrap items-center">'), rC_ = Ct('<div class="flex flex-col gap-4"><h1>Button Variants</h1><div class="flex gap-2 flex-wrap items-center">'), sC_ = Ct('<div class="flex flex-col gap-4"><h1>With Icons</h1><div class="flex gap-2 flex-wrap items-center">'), oC_ = Ct('<div class="flex flex-col gap-4"><h1>Loading States</h1><div class="flex gap-2 flex-wrap items-center">'), aC_ = Ct('<div class="flex flex-col gap-4"><h1>With Keyboard Shortcuts</h1><div class="flex gap-2 flex-wrap items-center">'), lC_ = Ct('<div class="flex flex-col gap-4"><h1>Interactive States</h1><div class="flex gap-2 flex-wrap items-center">'), cC_ = Ct('<div class="flex flex-col gap-4"><h1>Pulsing Buttons</h1><div class="flex gap-2 flex-wrap items-center">'), uC_ = Ct('<div class="flex flex-col gap-4"><h1>Anchor Tag with .btn Class</h1><div class="flex gap-2 flex-wrap items-center"><a class=btn href=#>test'), dC_ = Ct('<div class="flex flex-col gap-4"><h1>Icon Buttons</h1><div class="flex gap-4 flex-wrap items-center"></div><div class="flex flex-col gap-4"><h1>Legacy Simple Button</h1><div class="flex gap-2 flex-wrap items-center">'), Vji = ys(!1), Kji = ys(!1);
    }
  });
function eZC() {
  const t = (n, i = ko.UNSPECIFIED) => new Mb({
      error: i
    }),
    e = {
      border: "1px solid var(--vscode-editorWidget-border)",
      borderRadius: "6px",
      padding: "16px",
      marginBottom: "20px",
      backgroundColor: "var(--vscode-editorWidget-background)"
    };
  return (() => {
    var n = hC_(),
      i = n.firstChild,
      r = i.nextSibling,
      s = r.nextSibling,
      o = s.nextSibling,
      a = o.nextSibling,
      l = a.nextSibling,
      c = l.nextSibling,
      u = c.nextSibling,
      d = u.nextSibling,
      h = d.nextSibling,
      p = h.nextSibling,
      f = p.nextSibling,
      g = f.nextSibling,
      _ = g.nextSibling,
      b = _.nextSibling;
    return n.style.setProperty("display", "flex"), n.style.setProperty("flex-direction", "column"), n.style.setProperty("gap", "20px"), je(s, Ie(Cct, {
      generationUUID: "example-uuid-1",
      get error() {
        return t("An error occurred during the chat.");
      },
      message: "An error occurred during the chat.",
      rerun: () => console.log("Retry clicked")
    })), je(a, Ie(Cct, {
      generationUUID: "example-uuid-2",
      get error() {
        return t("Failed to connect to the server.");
      },
      message: "Failed to connect to the server.",
      rerun: () => console.log("Retry clicked")
    })), je(c, Ie(Cct, {
      generationUUID: "example-uuid-3",
      get error() {
        return t("API key is invalid or expired.");
      },
      message: "API key is invalid or expired.",
      extraDetail: "Update API Key",
      rerun: () => console.log("Retry clicked"),
      resume: () => console.log("Update API Key clicked")
    })), je(d, Ie(Cct, {
      generationUUID: "example-uuid-4",
      get error() {
        return t("An unexpected error occurred.");
      },
      message: "An unexpected error occurred.",
      rerun: () => console.log("Retry clicked"),
      extraDetail: "Report Issue",
      resume: () => console.log("Report Issue clicked")
    })), je(p, Ie(Cct, {
      generationUUID: "example-uuid-5",
      get error() {
        return t("Your client is outdated.", ko.OUTDATED_CLIENT);
      },
      message: "Your client is outdated.",
      rerun: () => console.log("Retry clicked"),
      extraDetail: "Please update your Cursor application"
    })), je(g, Ie(Cct, {
      generationUUID: "example-uuid-6",
      get error() {
        return new Mb({
          error: ko.CUSTOM,
          details: new O$e({
            title: "Custom Error with Buttons",
            detail: "This error demonstrates custom buttons rendered from error details.",
            buttons: [new F$e({
              label: "Open Documentation",
              action: {
                case: "url",
                value: new Pwr({
                  url: "https://cursor.com/docs"
                })
              }
            }), new F$e({
              label: "Report Issue",
              action: {
                case: "url",
                value: new Pwr({
                  url: "https://github.com/getcursor/cursor/issues"
                })
              }
            })]
          })
        });
      },
      message: "This error demonstrates custom buttons.",
      rerun: () => console.log("Retry clicked")
    })), je(b, Ie(Cct, {
      generationUUID: "example-uuid-7",
      get error() {
        return new Mb({
          error: ko.CUSTOM_MESSAGE,
          details: new O$e({
            title: "Update Required",
            detail: "This feature requires a newer version of Cursor. Please update to continue.",
            isRetryable: !1,
            showRequestId: !1,
            buttons: [new F$e({
              label: "Check for Updates",
              action: {
                case: "clientAction",
                value: new Jii({
                  commandId: "update.checkForUpdate"
                })
              }
            })]
          })
        });
      },
      message: "Client action buttons execute VS Code commands.",
      rerun: () => console.log("Retry clicked")
    })), Wn(y => {
      var S = e,
        k = e,
        w = e,
        T = e,
        I = e,
        A = e,
        P = e;
      return y.e = Ka(s, S, y.e), y.t = Ka(a, k, y.t), y.a = Ka(c, w, y.a), y.o = Ka(d, T, y.o), y.i = Ka(p, I, y.i), y.n = Ka(g, A, y.n), y.s = Ka(b, P, y.s), y;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0
    }), n;
  })();
}
var hC_,
  tZC = L({
    "ChatErrorSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), qu(), mRl(), hC_ = Ct("<div><h2>Chat Error Examples</h2><h3>Default Error</h3><div></div><h3>Error with Retry Button</h3><div></div><h3>Error with Custom Action</h3><div></div><h3>Error with Both Retry and Custom Action</h3><div></div><h3>Outdated Client Error</h3><div></div><h3>Error with Custom Buttons</h3><div></div><h3>Error with Client Action Buttons</h3><div>");
    }
  });
function nZC() {
  const t = Hp(),
    [e, n] = Yt(t.get(Yji)),
    [i, r] = Yt(t.get(Xji)),
    [s, o] = Yt(t.get(Qji));
  Zn(t.sub(Yji, () => n(t.get(Yji)))), Zn(t.sub(Xji, () => r(t.get(Xji)))), Zn(t.sub(Qji, () => o(t.get(Qji))));
  const a = u => t.set(Yji, u),
    l = u => t.set(Xji, u),
    c = u => t.set(Qji, u);
  return Ie(gk, {
    title: "Checkboxes",
    get children() {
      return [(() => {
        var u = pC_(),
          d = u.firstChild;
        return u.style.setProperty("display", "flex"), u.style.setProperty("gap", "10px"), u.style.setProperty("align-items", "center"), je(u, Ie(eye, {
          get value() {
            return e();
          },
          onChange: a,
          size: "small"
        }), d), u;
      })(), (() => {
        var u = mC_(),
          d = u.firstChild;
        return u.style.setProperty("display", "flex"), u.style.setProperty("gap", "10px"), u.style.setProperty("align-items", "center"), je(u, Ie(eye, {
          get value() {
            return i();
          },
          onChange: l,
          size: "medium"
        }), d), u;
      })(), (() => {
        var u = fC_(),
          d = u.firstChild;
        return u.style.setProperty("display", "flex"), u.style.setProperty("gap", "10px"), u.style.setProperty("align-items", "center"), je(u, Ie(eye, {
          get value() {
            return s();
          },
          onChange: c,
          size: "large"
        }), d), u;
      })()];
    }
  });
}