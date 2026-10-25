var Ywc,
  TC_,
  EC_,
  IC_,
  xC_,
  AC_,
  RC_,
  PC_,
  MC_,
  DC_,
  NC_,
  LC_,
  OC_,
  FC_,
  BC_,
  UC_,
  jC_,
  $C_,
  HC_,
  WC_,
  GC_,
  qC_,
  pZC = L({
    "ComposerDataHandleSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), Vo(), W1(), lNn(), XD(), vk(), Xk(), uye(), Ywc = Ct("<tr><td> </td><td></td><td></td><td></td><td></td><td></td><td>"), TC_ = Ct("<span class=badge>Filtered by: <span>\u2715"), EC_ = Ct("<span class=badge> handles match filters<span>\u2715"), IC_ = Ct("<table><thead><tr><th>Handle ID</th><th>Composer ID</th><th>Type</th><th>Created</th><th>Disposed</th><th>Lifetime</th><th>Stack Trace</th></tr></thead><tbody>"), xC_ = Ct("<table><thead><tr><th>Composer ID</th><th>Strong Handles</th><th>Weak Handles</th><th>Total Handles</th></tr></thead><tbody>"), AC_ = Ct("<span>(Clear Filter)"), RC_ = Ct("<div><div><h2>Composer Data Handles</h2><div></div></div><div><div><div><div><span class=badge>Total Handles: </span><span class=badge>Active Handles: </span></div><div><span><strong>Filtered:</strong> </span></div></div><div class=filter-row><div class=filter-group><span class=filter-label>Handle Type:</span><label class=filter-option><input type=radio name=handleType>All</label><label class=filter-option><input type=radio name=handleType>Strong</label><label class=filter-option><input type=radio name=handleType>Weak</label></div><div class=filter-group><span class=filter-label>Parent:</span><label class=filter-option><input type=radio name=parentStatus>All</label><label class=filter-option><input type=radio name=parentStatus>Has Parent (Cloned)</label><label class=filter-option><input type=radio name=parentStatus>No Parent</label></div><div class=filter-group><span class=filter-label>Status:</span><label class=filter-option><input type=radio name=disposalStatus>All</label><label class=filter-option><input type=radio name=disposalStatus>Active</label><label class=filter-option><input type=radio name=disposalStatus>Disposed</label></div></div></div><div><div><span>Handle Details</span></div></div></div><div><div><span>Active Handles by Composer ID</span></div></div><div><h3>Leak Risk Analysis</h3><div></div></div><div><h3>Composer Lifetime Overview</h3><div>"), PC_ = Ct("<div><div>Data handle debugging is not enabled."), MC_ = Ct("<div>Select a handle to view details"), DC_ = Ct("<div><strong>ID:</strong> "), NC_ = Ct("<div><strong>Composer ID:</strong> "), LC_ = Ct("<div><strong>Type:</strong> "), OC_ = Ct("<div><strong>Created:</strong> "), FC_ = Ct("<div><strong>Status:</strong> "), BC_ = Ct("<div><strong>Lifetime:</strong> "), UC_ = Ct("<div><strong>Parent:</strong> "), jC_ = Ct("<div><strong>Stack Trace:</strong><pre>"), $C_ = Ct("<div>"), HC_ = Ct("<tr><td></td><td></td><td></td><td>"), WC_ = Ct("<div class=risk-analysis-card><div><strong></strong><div>Risk: <!>%</div></div><div><div><div>Active: </div><div>Total: </div></div><div><div>Avg Lifetime: <!>s</div><div>Peak Active: "), GC_ = Ct("<div><div><div></div><div> active</div></div><div><div></div></div><div><div>\u{1F465} </div><div>\u23F1 <!>s"), qC_ = Ct("<div><p>No data handle tracking information found.</p><p>This may be because no handles have been created yet.");
    }
  });
function $ce(t, e, n = 0, i = 50, r = !1) {
  return {
    total: t + n,
    used: t,
    bonus: n,
    limit: e,
    bonusRemaining: r,
    bonusTooltip: "We work with model providers to offer you free credits beyond your purchased usage. Amounts may vary.",
    usedPercentage: Math.min(t / e * 100, 100),
    displayThreshold: i,
    billingCycleEnd: Date.now() + 10080 * 60 * 1e3
  };
}
function RMt(t, e) {
  return {
    used: t,
    limit: e,
    percentage: Math.min(t / e * 100, 100)
  };
}
function mZC(t, e) {
  const n = t.limit + (e?.limit ?? 0),
    i = t.used + (e?.used ?? 0),
    r = Math.min(100, i / n * 100);
  return r >= 100 && t.bonusRemaining ? "You've reached your plan limit, bonus active" : r >= 100 ? "You've hit your usage limit" : `You've used ${Math.round(r)}% of your included usage`;
}
function fZC() {
  const t = [{
    title: "1. All plan usage spent, no bonus, no spend limit",
    planUsage: $ce(20, 20),
    spendLimitUsage: null
  }, {
    title: "2. All plan usage spent, with bonus, no spend limit",
    planUsage: $ce(20, 20, 5),
    spendLimitUsage: null
  }, {
    title: "3. All plan usage spent, with bonus, spend limit defined but not used",
    planUsage: $ce(20, 20, 3),
    spendLimitUsage: RMt(0, 50)
  }, {
    title: "4. All plan usage spent, with bonus, some spend limit used",
    planUsage: $ce(20, 20, 8),
    spendLimitUsage: RMt(15, 50)
  }, {
    title: "5. All plan usage spent, all spend limit used",
    planUsage: $ce(20, 20, 12),
    spendLimitUsage: RMt(50, 50)
  }, {
    title: "6. Some plan usage spent, with spend limit defined but not used",
    planUsage: $ce(15, 20),
    spendLimitUsage: RMt(0, 30)
  }, {
    title: "7. No usage spent at all",
    planUsage: $ce(0, 20),
    spendLimitUsage: null
  }, {
    title: "8. Approaching limit (80-100%)",
    planUsage: $ce(18, 20),
    spendLimitUsage: null
  }, {
    title: "9. Just above display threshold (50-80%)",
    planUsage: $ce(12, 20),
    spendLimitUsage: null
  }, {
    title: "10. Below display threshold (won't show)",
    planUsage: $ce(8, 20),
    spendLimitUsage: null
  }, {
    title: "11. Approaching spend limit (80-100%)",
    planUsage: $ce(20, 20, 5),
    spendLimitUsage: RMt(45, 50)
  }, {
    title: "12. Custom display threshold (30%)",
    planUsage: $ce(7, 20, 0, 30),
    spendLimitUsage: null
  }, {
    title: "13. Some plan usage, some bonus",
    planUsage: $ce(0, 20, 8.37, 0),
    spendLimitUsage: null
  }, {
    title: "14. Some plan usage, some spend, limit (won't show due to combined threshold)",
    planUsage: $ce(12, 20, 5, 50),
    spendLimitUsage: RMt(20, 50)
  }, {
    title: "15. Some plan usage, some spend, limit (shows due to combined threshold)",
    planUsage: $ce(12, 20, 5, 75),
    spendLimitUsage: RMt(42, 50)
  }, {
    title: "16. Ryan Florence tweet scenario",
    planUsage: $ce(52.53, 70, 37.78, 75),
    spendLimitUsage: RMt(500.26, 500)
  }];
  return Ie(gk, {
    title: "Composer Usage Limit Bar",
    style: {
      display: "flex",
      padding: "20px",
      gap: "24px",
      "flex-direction": "column",
      "align-items": "stretch",
      "max-width": "800px"
    },
    get children() {
      return [(() => {
        var e = zC_(),
          n = e.firstChild,
          i = n.nextSibling;
        return e.style.setProperty("margin-bottom", "20px"), n.style.setProperty("margin-bottom", "8px"), n.style.setProperty("font-size", "16px"), n.style.setProperty("font-weight", "600"), i.style.setProperty("color", "var(--cursor-text-secondary)"), i.style.setProperty("font-size", "14px"), e;
      })(), Ie(Nu, {
        each: t,
        children: e => {
          const n = mZC(e.planUsage, e.spendLimitUsage);
          return (() => {
            var i = KC_(),
              r = i.firstChild,
              s = r.firstChild,
              o = s.nextSibling,
              a = o.firstChild,
              l = a.nextSibling,
              c = l.nextSibling,
              u = r.nextSibling;
            return i.style.setProperty("border", "1px solid var(--cursor-stroke-tertiary)"), i.style.setProperty("border-radius", "8px"), i.style.setProperty("padding", "16px"), i.style.setProperty("background-color", "var(--cursor-background-secondary)"), r.style.setProperty("margin-bottom", "12px"), s.style.setProperty("font-size", "14px"), s.style.setProperty("font-weight", "600"), s.style.setProperty("margin-bottom", "4px"), je(s, () => e.title), o.style.setProperty("font-size", "12px"), o.style.setProperty("color", "var(--cursor-text-tertiary)"), je(o, () => e.planUsage.used, l), je(o, () => e.planUsage.limit, null), je(o, () => e.planUsage.bonus > 0 && ` (+$${e.planUsage.bonus} bonus)`, null), je(o, () => e.spendLimitUsage && ` | Spend Limit: $${e.spendLimitUsage.used}/$${e.spendLimitUsage.limit}`, null), u.style.setProperty("min-height", "40px"), u.style.setProperty("display", "flex"), u.style.setProperty("align-items", "center"), u.style.setProperty("background-color", "var(--vscode-input-background)"), u.style.setProperty("border-radius", "4px"), u.style.setProperty("padding", "8px"), je(u, Ie(p8g, {
              get planUsage() {
                return e.planUsage;
              },
              get spendLimitUsage() {
                return e.spendLimitUsage;
              },
              autoBucketModels: [],
              displayMessage: n,
              style: {
                width: "100%",
                margin: "0"
              }
            })), i;
          })();
        }
      }), (() => {
        var e = VC_(),
          n = e.firstChild,
          i = n.nextSibling;
        return e.style.setProperty("margin-top", "20px"), e.style.setProperty("padding", "16px"), e.style.setProperty("background-color", "var(--cursor-background-tertiary)"), e.style.setProperty("border-radius", "8px"), n.style.setProperty("font-size", "14px"), n.style.setProperty("font-weight", "600"), n.style.setProperty("margin-bottom", "8px"), i.style.setProperty("font-size", "12px"), i.style.setProperty("color", "var(--cursor-text-secondary)"), i.style.setProperty("line-height", "1.4"), i.style.setProperty("margin", "0"), i.style.setProperty("padding-left", "16px"), e;
      })()];
    }
  });
}
var zC_,
  VC_,
  KC_,
  gZC = L({
    "ComposerUsageLimitBarSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), _i(), f8g(), vk(), zC_ = Ct("<div><h2>Usage Limit Bar Variations</h2><p>This component shows usage limit information with different states and configurations. The bar only appears when usage is above the display threshold (default 50%)."), VC_ = Ct(`<div><h3>Usage Logic</h3><ul><li>Bar appears when usage \u2265 display threshold (default 50%)</li><li>50-80%: "You've used X% of your included usage"</li><li>80-100%: "You're approaching your usage limit"</li><li>100%+: "You've hit your usage limit" (or spend limit messages)</li><li>Hover shows detailed breakdown with progress bars</li><li>Spend limit takes priority when plan limit is fully used`), KC_ = Ct("<div><div><h3></h3><div>Plan: $<!>/$</div></div><div>");
    }
  });
function vZC() {
  const t = Hp(),
    e = ja(t, Xwc),
    n = o => t.set(Xwc, o),
    i = as(),
    r = {
      OUTDATED_CLIENT: {
        error: ko.OUTDATED_CLIENT,
        details: {
          title: "Outdated Client",
          detail: "Please upgrade to the latest version of Cursor.",
          isRetryable: !1,
          showRequestId: !0
        }
      },
      UPGRADE_CHOICE: {
        error: ko.RATE_LIMITED_CHANGEABLE,
        details: {
          title: "You've hit your rate limit on your current plan",
          detail: "Please upgrade to continue using premium models.",
          isRetryable: !1,
          showRequestId: !0,
          planChoices: [{
            label: "Pro",
            sublabel: "$20/mo",
            description: "$20 usage credits",
            value: "pro"
          }, {
            label: "Pro+",
            sublabel: "$60/mo",
            description: "$70 usage credits",
            value: "pro_plus"
          }, {
            label: "Ultra",
            sublabel: "$200/mo",
            description: "$400 usage credits",
            value: "ultra"
          }],
          buttons: [{
            label: "Upgrade to Pro",
            action: {
              case: "upgradeChoice",
              value: {}
            }
          }]
        }
      },
      USAGE_PRICING_REQUIRED: {
        error: ko.USAGE_PRICING_REQUIRED,
        details: {
          title: "Usage Pricing Required",
          detail: "Please contact an administrator in your organization to enable usage-based pricing",
          isRetryable: !1,
          showRequestId: !1
        }
      },
      USAGE_PRICING_REQUIRED_CHANGEABLE: {
        error: ko.USAGE_PRICING_REQUIRED_CHANGEABLE,
        details: {
          title: "Usage Pricing Required",
          detail: "Please enable usage-based pricing to use this model",
          isRetryable: !1,
          showRequestId: !1
        }
      },
      USAGE_LIMIT: {
        error: ko.USAGE_PRICING_REQUIRED,
        details: {
          title: "You've hit your hard limit",
          detail: "Please contact an administrator in your organization to increase your spending limit",
          isRetryable: !1,
          showRequestId: !0
        }
      },
      CONVERSATION_TOO_LONG: {
        error: ko.CONVERSATION_TOO_LONG,
        details: {
          title: "Conversation Too Long",
          detail: "The conversation history is too long. Start a new thread to continue.",
          isRetryable: !1,
          showRequestId: !0
        }
      },
      PRO_USER_ONLY: {
        error: ko.PRO_USER_ONLY,
        details: {
          title: "Cursor Pro Required",
          detail: "Please upgrade to Cursor Pro to continue."
        }
      },
      GENERIC_ERROR: {
        error: ko.UNSPECIFIED,
        details: {
          title: "Error",
          detail: "Connection failed. If the problem persists, please check your internet connection or VPN",
          isRetryable: !0,
          showRequestId: !0,
          allowCommandLinksPotentiallyUnsafe: !1
        }
      },
      WITH_UTILITY_BUTTONS: {
        error: ko.UNSPECIFIED,
        details: {
          title: "Custom Error with Utility Buttons",
          detail: 'This example demonstrates the buttons prop with utility buttons like "more menu" and "Copy Request Info".',
          isRetryable: !1,
          showRequestId: !0
        }
      }
    },
    s = () => {
      alert("Starting new chat with summary");
    };
  return (() => {
    var o = YC_(),
      a = o.firstChild,
      l = a.firstChild,
      c = l.nextSibling,
      u = c.nextSibling,
      d = a.nextSibling,
      h = d.firstChild,
      p = h.firstChild,
      f = p.nextSibling,
      g = f.firstChild,
      _ = g.firstChild,
      b = h.nextSibling,
      y = b.firstChild,
      S = y.nextSibling;
    return je(u, Ie(Nu, {
      get each() {
        return Object.keys(r);
      },
      children: k => (() => {
        var w = XC_();
        return w.addEventListener("click", () => n(k)), je(w, () => k.replace(/_/g, " ")), Wn(() => Lr(w, `px-2 py-1 rounded text-sm ${e() === k ? "bg-button-background text-button-foreground" : "border border-input-border hover:bg-button-hover-background"}`)), w;
      })()
    })), je(p, () => r[e()].details.title), f.style.setProperty("height", "150px"), je(_, Ie(_ZC, {
      get errorType() {
        return e();
      },
      errorExamples: r,
      generationUUID: "sample-gen-123456",
      vsContext: i,
      startNewChatWithSummary: s
    })), je(S, () => JSON.stringify(r[e()], null, 2)), o;
  })();
}
function _ZC(t) {
  const e = vt(() => t.errorExamples[t.errorType]),
    n = vt(() => t.errorType === "CONVERSATION_TOO_LONG"),
    i = vt(() => t.errorType === "WITH_UTILITY_BUTTONS"),
    {
      icon: r,
      title: s,
      detail: o,
      primaryButton: a,
      secondaryButton: l,
      tertiaryButton: c,
      allowCommandLinksPotentiallyUnsafe: u,
      children: d
    } = hRl({
      error: e,
      generationUUID: () => t.generationUUID,
      startNewChatWithSummary: ws(() => n() ? t.startNewChatWithSummary : void 0),
      errorTitle: () => t.errorExamples[t.errorType]?.details?.title,
      connectCode: () => {}
    }),
    h = vt(() => {
      const _ = r();
      return _ ? `${ni.asClassName(_)} text-[var(--vscode-editorWarning-foreground)]` : null;
    }),
    p = vt(() => {
      if (!i()) return a();
    }),
    f = vt(() => {
      if (!i()) return l();
    }),
    g = vt(() => c());
  return Ie(TAt, {
    get icon() {
      return h();
    },
    get title() {
      return s();
    },
    get message() {
      return o();
    },
    get primaryButton() {
      return p();
    },
    get secondaryButton() {
      return f();
    },
    get tertiaryButton() {
      return g();
    },
    get allowCommandLinksPotentiallyUnsafe() {
      return u();
    },
    showBackdrop: !1,
    positionBottom: !1,
    isInputFocused: !0,
    get children() {
      return d();
    }
  });
}
var YC_,
  XC_,
  Xwc,
  bZC = L({
    "ComposerWarningPopupSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), qu(), na(), h4l(), Vo(), pRl(), o_(), YC_ = Ct('<div class="p-4 flex flex-col gap-6 h-full overflow-auto"><div class="flex flex-col gap-2"><h2 class="text-lg font-semibold">ComposerWarningPopup Gallery</h2><p class="text-sm opacity-80">Displays examples of warning popups for different error types using the useErrorInfo hook.</p><div class="flex gap-2 mt-2 flex-wrap"></div></div><div class="flex flex-col gap-6 mt-2"><div class="border border-input-border rounded-md p-6 relative"><h3 class="text-sm font-medium mb-1"></h3><div class="w-full mt-4 relative"><div class="relative h-full flex items-center justify-center"><div class="w-full max-w-md relative"></div></div></div></div><div class="border border-input-border rounded-md p-4"><h3 class="text-sm font-medium mb-2">Error Details</h3><pre class="text-xs p-2 bg-[var(--vscode-editor-background)] overflow-auto max-h-60 rounded">'), XC_ = Ct("<button>"), Xwc = ys("OUTDATED_CLIENT");
    }
  });
function yZC() {
  return QC_();
}
function SZC() {
  const t = as();
  return Ie(Bt, {
    get when() {
      return t.composerDataService.selectedComposer;
    },
    get children() {
      return Ie(yZC, {});
    }
  });
}
var QC_,
  kZC = L({
    "ComposerWIPSection.js"() {
      "use strict";

      E(), ut(), ut(), _i(), Vo(), QC_ = Ct("<div>hi");
    }
  }),
  wZC = L({
    "ConversationDensityPreviewGallery.css"() {}
  });
import { jsx as PMt, jsxs as e$i } from "./react-runtime/react/esm-jsx-runtime-production.js";
function CZC() {
  return e$i("div", {
    className: "conversation-density-preview-gallery",
    children: [e$i("header", {
      className: "conversation-density-preview-gallery__header",
      children: [PMt("h2", {
        className: "conversation-density-preview-gallery__title",
        children: "Conversation Density Preview"
      }), PMt("p", {
        className: "conversation-density-preview-gallery__description",
        children: "Static previews for each tool-call density preset (no hover required)."
      })]
    }), PMt("div", {
      className: "conversation-density-preview-gallery__grid",
      children: uvc.map(t => e$i("article", {
        className: "conversation-density-preview-gallery__card",
        "data-density-mode": t.value,
        children: [e$i("header", {
          className: "conversation-density-preview-gallery__card-header",
          children: [e$i("div", {
            className: "conversation-density-preview-gallery__card-title-row",
            children: [PMt("h3", {
              className: "conversation-density-preview-gallery__card-title",
              children: t.label
            }), PMt("code", {
              className: "conversation-density-preview-gallery__mode",
              children: t.value
            })]
          }), PMt("p", {
            className: "conversation-density-preview-gallery__card-description",
            children: t.ariaLabel
          })]
        }), PMt("div", {
          className: "conversation-density-preview-gallery__preview-frame",
          children: PMt(vo_, {
            option: t
          })
        })]
      }, t.value))
    })]
  });
}
var TZC = L({
    "ConversationDensityPreviewGallery.react.js"() {
      "use strict";

      E(), So_(), wZC();
    }
  }),
  ZC_,
  JC_,
  EZC = L({
    "ControlledTerminalSection.js"() {
      "use strict";

      E(), ut(), ut(), vk(), ZC_ = Ct("<div>deprecated"), JC_ = () => Ie(gk, {
        title: "Controlled Terminal",
        get children() {
          return ZC_();
        }
      });
    }
  });
function IZC() {
  const t = as(),
    e = async () => {
      const n = await t.cppService.getCppReport();
      console.log("[ian] report", n);
    };
  return Ie(gk, {
    title: "Cpp Report",
    get children() {
      return Ie(Xp, {
        onClick: e,
        children: "Get Cpp Report"
      });
    }
  });
}
var xZC = L({
  "CppSection.js"() {
    "use strict";

    E(), ut(), Vo(), u5(), vk();
  }
});
function AZC() {
  const t = as(),
    e = Hp(),
    n = ja(e, Pnn),
    i = d => e.set(Pnn, d),
    r = ja(e, Qwc),
    s = d => e.set(Qwc, d),
    o = ja(e, Zwc),
    a = d => e.set(Zwc, d),
    l = async () => {
      const d = n();
      if (d) try {
        const h = await t.storageService.cursorDiskKVGet(d);
        if (e.get(Pnn) !== d) return;
        a(`Value for key "${d}": ${h}`);
      } catch (h) {
        if (e.get(Pnn) !== d) return;
        a(`Error: ${h.message}`);
      }
    },
    c = async () => {
      const d = n(),
        h = r();
      if (!(!d || !h)) try {
        if (await t.storageService.cursorDiskKVSet(d, h), e.get(Pnn) !== d) return;
        a(`Successfully set value for key "${d}"`);
      } catch (p) {
        if (e.get(Pnn) !== d) return;
        a(`Error: ${p.message}`);
      }
    },
    u = () => ({
      ...Rxt(),
      namespace: "dbkv",
      onError: d => {
        console.error(d);
      }
    });
  return (() => {
    var d = eT_(),
      h = d.firstChild,
      p = h.nextSibling,
      f = p.firstChild,
      g = f.nextSibling,
      _ = g.nextSibling;
    return p.style.setProperty("display", "flex"), p.style.setProperty("flex-direction", "column"), p.style.setProperty("gap", "10px"), f.style.setProperty("display", "flex"), f.style.setProperty("gap", "10px"), f.style.setProperty("align-items", "center"), je(f, Ie(NQt, p1(ait, {
      maxHeight: 50,
      scrollableStyle: {
        border: "1px solid var(--vscode-input-border)",
        "border-radius": "6px",
        width: "300px"
      },
      innerContainerStyle: {
        padding: "0px 0.5rem"
      },
      placeholder: "Enter key...",
      setText: i,
      onSubmit: () => {
        l().catch(console.error);
      },
      supportsGit: !1,
      supportsLink: !1,
      useArrowsForHistory: !1,
      source: "simple_input_box",
      editorConfig: u
    })), null), je(f, Ie(Xp, {
      title: "Get",
      get disabled() {
        return !n();
      },
      onClick: l
    }), null), g.style.setProperty("display", "flex"), g.style.setProperty("gap", "10px"), g.style.setProperty("align-items", "center"), je(g, Ie(NQt, p1(ait, {
      maxHeight: 50,
      scrollableStyle: {
        border: "1px solid var(--vscode-input-border)",
        "border-radius": "6px",
        width: "300px"
      },
      innerContainerStyle: {
        padding: "0px 0.5rem"
      },
      placeholder: "Enter value...",
      setText: s,
      onSubmit: () => {
        c().catch(console.error);
      },
      supportsGit: !1,
      supportsLink: !1,
      useArrowsForHistory: !1,
      source: "simple_input_box",
      editorConfig: u
    })), null), je(g, Ie(Xp, {
      title: "Set",
      get disabled() {
        return !n() || !r();
      },
      onClick: c
    }), null), _.style.setProperty("padding", "10px"), _.style.setProperty("border", "1px solid var(--vscode-input-border)"), _.style.setProperty("border-radius", "6px"), _.style.setProperty("min-height", "50px"), je(_, o), d;
  })();
}
var eT_,
  Pnn,
  Qwc,
  Zwc,
  RZC = L({
    "CursorDiskKVSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), Fm(), Vo(), Pxt(), UY(), ZNi(), o_(), u5(), eT_ = Ct("<div class=section><h2>Database Key-Value Store</h2><div><div></div><div></div><div>"), Pnn = ys(""), Qwc = ys(""), Zwc = ys("");
    }
  });
function _7s(t) {
  const e = as(),
    n = Hp(),
    [i, r] = Yt(n.get(j9n));
  let s;
  Zn(() => {
    s !== void 0 && (clearTimeout(s), s = void 0);
  }), Zn(n.sub(j9n, () => r(n.get(j9n))));
  const o = () => {
    e.clipboardService.writeText(`var(${t.color.variable})`), n.set(j9n, !0), s !== void 0 && clearTimeout(s), s = setTimeout(() => {
      n.set(j9n, !1), s = void 0;
    }, 2e3);
  };
  return (() => {
    var a = tT_(),
      l = a.firstChild,
      c = l.firstChild,
      u = c.nextSibling;
    return a.style.setProperty("min-width", "180px"), je(a, (() => {
      var d = Kr(() => !!t.isTextColor);
      return () => d() ? (() => {
        var h = nT_(),
          p = h.firstChild,
          f = p.nextSibling;
        return p.style.setProperty("border-right", "none"), f.style.setProperty("font-weight", "medium"), Wn(g => {
          var _ = `var(${t.color.variable})`,
            b = `inset 0 0 0 1px var(${t.color.variable})`,
            y = `var(${t.color.variable})`;
          return _ !== g.e && ((g.e = _) != null ? p.style.setProperty("background-color", _) : p.style.removeProperty("background-color")), b !== g.t && ((g.t = b) != null ? f.style.setProperty("box-shadow", b) : f.style.removeProperty("box-shadow")), y !== g.a && ((g.a = y) != null ? f.style.setProperty("color", y) : f.style.removeProperty("color")), g;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), h;
      })() : Kr(() => !!t.isStroke)() ? (() => {
        var h = iT_();
        return Wn(p => (p = `inset 0 0 0 1px var(${t.color.variable})`) != null ? h.style.setProperty("box-shadow", p) : h.style.removeProperty("box-shadow")), h;
      })() : (() => {
        var h = rT_();
        return Wn(p => (p = `var(${t.color.variable})`) != null ? h.style.setProperty("background-color", p) : h.style.removeProperty("background-color")), h;
      })();
    })(), l), je(c, () => t.color.name), u.addEventListener("click", o), u.style.setProperty("min-height", "1.5em"), je(u, () => i() ? "Copied!" : t.color.variable), Wn(() => So(u, "title", `Click to copy var(${t.color.variable})`)), a;
  })();
}
function PZC() {
  const t = [{
    title: "Text Colors",
    colors: [{
      name: "Primary (Toned)",
      variable: "--cursor-text-primary"
    }, {
      name: "Primary",
      variable: "--cursor-text-primary"
    }, {
      name: "Secondary",
      variable: "--cursor-text-secondary"
    }, {
      name: "Tertiary",
      variable: "--cursor-text-tertiary"
    }, {
      name: "Warning",
      variable: "--cursor-text-yellow-primary"
    }, {
      name: "Warning Secondary",
      variable: "--cursor-text-yellow-secondary"
    }, {
      name: "Error",
      variable: "--cursor-text-red-primary"
    }, {
      name: "Error Secondary",
      variable: "--cursor-text-red-secondary"
    }, {
      name: "Success",
      variable: "--cursor-text-green-primary"
    }, {
      name: "Success Secondary",
      variable: "--cursor-text-green-secondary"
    }]
  }, {
    title: "Icon Colors",
    colors: [{
      name: "Primary",
      variable: "--cursor-icon-primary"
    }, {
      name: "Secondary",
      variable: "--cursor-icon-secondary"
    }, {
      name: "Tertiary",
      variable: "--cursor-icon-tertiary"
    }, {
      name: "Warning",
      variable: "--cursor-icon-yellow-primary"
    }, {
      name: "Error",
      variable: "--cursor-icon-red-primary"
    }, {
      name: "Success",
      variable: "--cursor-icon-green-primary"
    }]
  }, {
    title: "Background Colors",
    colors: [{
      name: "Primary",
      variable: "--cursor-bg-primary"
    }, {
      name: "Secondary",
      variable: "--cursor-bg-secondary"
    }, {
      name: "Tertiary",
      variable: "--cursor-bg-tertiary"
    }, {
      name: "Elevated",
      variable: "--cursor-bg-elevated"
    }, {
      name: "Warning Primary",
      variable: "--cursor-bg-yellow-primary"
    }, {
      name: "Warning Secondary",
      variable: "--cursor-bg-yellow-secondary"
    }, {
      name: "Error Primary",
      variable: "--cursor-bg-red-primary"
    }, {
      name: "Error Secondary",
      variable: "--cursor-bg-red-secondary"
    }, {
      name: "Success Primary",
      variable: "--cursor-bg-green-primary"
    }, {
      name: "Success Secondary",
      variable: "--cursor-bg-green-secondary"
    }]
  }, {
    title: "Stroke Colors",
    colors: [{
      name: "Primary",
      variable: "--cursor-stroke-primary"
    }, {
      name: "Secondary",
      variable: "--cursor-stroke-secondary"
    }, {
      name: "Tertiary",
      variable: "--cursor-stroke-tertiary"
    }, {
      name: "Warning",
      variable: "--cursor-stroke-yellow-primary"
    }, {
      name: "Warning Secondary",
      variable: "--cursor-stroke-yellow-secondary"
    }, {
      name: "Error",
      variable: "--cursor-stroke-red-primary"
    }, {
      name: "Error Secondary",
      variable: "--cursor-stroke-red-secondary"
    }, {
      name: "Success",
      variable: "--cursor-stroke-green-primary"
    }, {
      name: "Success Secondary",
      variable: "--cursor-stroke-green-secondary"
    }]
  }, {
    title: "Shadow Colors",
    colors: [{
      name: "Primary",
      variable: "--cursor-shadow-primary"
    }, {
      name: "Secondary",
      variable: "--cursor-shadow-secondary"
    }, {
      name: "Tertiary",
      variable: "--cursor-shadow-tertiary"
    }]
  }];
  return Ie(gk, {
    title: "Cursor Semantic Color System",
    style: {
      flex: 1,
      height: "100%",
      overflow: "auto"
    },
    get children() {
      var e = sT_();
      return je(e, Ie(Nu, {
        each: t,
        children: n => {
          const i = n.title === "Stroke Colors",
            r = n.title === "Text Colors",
            s = n.colors.filter(c => !c.variable.includes("-warning") && !c.variable.includes("-error") && !c.variable.includes("-success")),
            o = n.colors.filter(c => c.variable.includes("-warning")),
            a = n.colors.filter(c => c.variable.includes("-error")),
            l = n.colors.filter(c => c.variable.includes("-success"));
          return (() => {
            var c = oT_(),
              u = c.firstChild;
            return je(u, () => n.title), je(c, Ie(Bt, {
              get when() {
                return s.length > 0;
              },
              get children() {
                var d = t$i();
                return je(d, Ie(Nu, {
                  each: s,
                  children: h => Ie(_7s, {
                    color: h,
                    isStroke: i,
                    isTextColor: r
                  })
                })), d;
              }
            }), null), je(c, Ie(Bt, {
              get when() {
                return o.length > 0;
              },
              get children() {
                var d = t$i();
                return je(d, Ie(Nu, {
                  each: o,
                  children: h => Ie(_7s, {
                    color: h,
                    isStroke: i,
                    isTextColor: r
                  })
                })), d;
              }
            }), null), je(c, Ie(Bt, {
              get when() {
                return a.length > 0;
              },
              get children() {
                var d = t$i();
                return je(d, Ie(Nu, {
                  each: a,
                  children: h => Ie(_7s, {
                    color: h,
                    isStroke: i,
                    isTextColor: r
                  })
                })), d;
              }
            }), null), je(c, Ie(Bt, {
              get when() {
                return l.length > 0;
              },
              get children() {
                var d = t$i();
                return je(d, Ie(Nu, {
                  each: l,
                  children: h => Ie(_7s, {
                    color: h,
                    isStroke: i,
                    isTextColor: r
                  })
                })), d;
              }
            }), null), c;
          })();
        }
      })), e;
    }
  });
}