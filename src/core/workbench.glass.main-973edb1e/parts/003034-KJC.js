function KJC() {
  const t = Hp(),
    e = ee => [ja(t, ee), se => t.set(ee, se), () => t.set(ee, null)],
    [n, i, r] = e(PEe.testMenu),
    [s, o, a] = e(PEe.testMenu2),
    [l, c, u] = e(PEe.testMenu3),
    [d, h, p] = e(PEe.testMenu4),
    [f, g, _] = e(PEe.anchorTop),
    [b, y, S] = e(PEe.anchorBottom),
    [k, w, T] = e(PEe.anchorLeft),
    [I, A, P] = e(PEe.anchorRight),
    [M, N, O] = e(PEe.anchorTopLeft),
    [U, j, $] = e(PEe.anchorTopRight),
    [H, W, z] = e(PEe.anchorBottomLeft),
    [K, G, Y] = e(PEe.anchorBottomRight),
    Q = (ee, te, ie) => {
      const re = (ee?.currentTarget).getBoundingClientRect();
      let se = re.left,
        oe = re.top;
      switch (ie) {
        case "top":
          se = re.left + re.width / 2, oe = re.bottom + 8;
          break;
        case "bottom":
          se = re.left + re.width / 2, oe = re.top - 8;
          break;
        case "left":
          se = re.right + 8, oe = re.top + re.height / 2;
          break;
        case "right":
          se = re.left - 8, oe = re.top + re.height / 2;
          break;
        case "top-left":
          se = re.left, oe = re.bottom + 8;
          break;
        case "top-right":
          se = re.right, oe = re.bottom + 8;
          break;
        case "bottom-left":
          se = re.left, oe = re.top - 8;
          break;
        case "bottom-right":
          se = re.right, oe = re.top - 8;
          break;
      }
      te({
        x: se,
        y: oe
      });
    },
    X = (ee, te, ie, re) => Ie(Bt, {
      get when() {
        return ee();
      },
      children: se => Ie(SVe, {
        get position() {
          return se();
        },
        close: te,
        width: 150,
        anchor: ie,
        nonBlockingRoot: `#${re}`,
        animationType: "fade",
        nonBlockingDirection: ie === "left" || ie === "right" ? "horizontal" : "vertical",
        isRelative: !1,
        style: {
          "box-shadow": "0px 8px 24px rgba(0, 0, 0, 0.4)",
          "border-width": "1px",
          "z-index": 3e3
        },
        get children() {
          return [(() => {
            var oe = PI_();
            return oe.style.setProperty("padding", "4px 8px"), oe;
          })(), (() => {
            var oe = MI_(),
              le = oe.firstChild,
              ce = le.nextSibling,
              ae = ce.nextSibling;
            return oe.style.setProperty("padding", "4px 8px"), oe.style.setProperty("font-weight", "bold"), je(oe, ie, ce), oe;
          })(), (() => {
            var oe = DI_();
            return oe.style.setProperty("padding", "4px 8px"), oe;
          })(), (() => {
            var oe = NI_();
            return oe.style.setProperty("padding", "4px 8px"), oe.style.setProperty("color", "var(--vscode-terminal-ansiGreen)"), oe;
          })()];
        }
      })
    });
  return Ie(gk, {
    title: "Menus",
    class: "flex flex-col gap-8",
    get children() {
      return [(() => {
        var ee = LI_(),
          te = ee.firstChild,
          ie = te.nextSibling;
        return je(ie, Ie(dl, {
          id: "open-me-button",
          onClick: re => {
            const se = (re?.currentTarget).getBoundingClientRect();
            i({
              x: se.left,
              y: se.bottom + 2
            });
          },
          children: "Open"
        }), null), je(ie, Ie(dl, {
          id: "open-me-button-2",
          onClick: re => {
            const se = (re?.currentTarget).getBoundingClientRect();
            o({
              x: se.left,
              y: se.bottom + 2
            });
          },
          children: "Open (scale)"
        }), null), je(ie, Ie(dl, {
          id: "open-me-button-3",
          onClick: re => {
            const se = (re?.currentTarget).getBoundingClientRect();
            c({
              x: se.left,
              y: se.bottom + 2
            });
          },
          children: "Open (fade)"
        }), null), ee;
      })(), (() => {
        var ee = OI_(),
          te = ee.firstChild,
          ie = te.nextSibling,
          re = ie.nextSibling,
          se = re.firstChild;
        return ie.style.setProperty("font-size", "12px"), ie.style.setProperty("opacity", "0.8"), je(re, Ie(dl, {
          id: "anchor-bottom-left",
          onClick: oe => Q(oe, W, "bottom-left"),
          style: {
            "min-width": "145px"
          },
          get codicon() {
            return yt.arrowDown;
          },
          children: 'anchor="bottom-left"'
        }), se), je(re, Ie(dl, {
          id: "anchor-bottom",
          onClick: oe => Q(oe, y, "bottom"),
          style: {
            "min-width": "145px"
          },
          get codicon() {
            return yt.chevronDown;
          },
          children: 'anchor="bottom"'
        }), se), je(re, Ie(dl, {
          id: "anchor-bottom-right",
          onClick: oe => Q(oe, G, "bottom-right"),
          style: {
            "min-width": "145px"
          },
          get codicon() {
            return yt.arrowDown;
          },
          children: 'anchor="bottom-right"'
        }), se), je(re, Ie(dl, {
          id: "anchor-right",
          onClick: oe => Q(oe, A, "right"),
          style: {
            "min-width": "145px"
          },
          get codicon() {
            return yt.chevronRight;
          },
          children: 'anchor="right"'
        }), se), se.style.setProperty("min-width", "145px"), se.style.setProperty("min-height", "32px"), se.style.setProperty("font-size", "12px"), se.style.setProperty("border-radius", "5px"), je(re, Ie(dl, {
          id: "anchor-left",
          onClick: oe => Q(oe, w, "left"),
          style: {
            "min-width": "145px"
          },
          get codicon() {
            return yt.chevronLeft;
          },
          children: 'anchor="left"'
        }), null), je(re, Ie(dl, {
          id: "anchor-top-left",
          onClick: oe => Q(oe, N, "top-left"),
          style: {
            "min-width": "145px"
          },
          get codicon() {
            return yt.arrowUp;
          },
          children: 'anchor="top-left"'
        }), null), je(re, Ie(dl, {
          id: "anchor-top",
          onClick: oe => Q(oe, g, "top"),
          style: {
            "min-width": "145px"
          },
          get codicon() {
            return yt.chevronUp;
          },
          children: 'anchor="top"'
        }), null), je(re, Ie(dl, {
          id: "anchor-top-right",
          onClick: oe => Q(oe, j, "top-right"),
          style: {
            "min-width": "145px"
          },
          get codicon() {
            return yt.arrowUp;
          },
          children: 'anchor="top-right"'
        }), null), ee;
      })(), (() => {
        var ee = FI_(),
          te = ee.firstChild,
          ie = te.nextSibling;
        return je(ie, Ie(dl, {
          id: "open-me-button-4",
          get codicon() {
            return yt.lightBulb;
          },
          get rightCodicon() {
            return yt.chevronDown;
          },
          onClick: re => {
            const se = (re?.currentTarget).getBoundingClientRect();
            h({
              x: se.left,
              y: se.bottom + 8
            });
          },
          style: {
            padding: "1px 4px"
          },
          textStyle: {
            color: "var(--vscode-activityBarBadge-background)"
          },
          iconStyle: {
            opacity: 1
          },
          class: "!border-none !px-1 !rounded-[8px] !bg-[color-mix(in srgb, var(--vscode-rangeHighlight-background) 32.16%, transparent)] !hover:bg-[color-mix(in srgb, var(--vscode-rangeHighlight-background) 62.16%, transparent)]",
          children: "Plan"
        })), ee;
      })(), Kr(() => X(f, _, "top", "anchor-top")), Kr(() => X(b, S, "bottom", "anchor-bottom")), Kr(() => X(k, T, "left", "anchor-left")), Kr(() => X(I, P, "right", "anchor-right")), Kr(() => X(M, O, "top-left", "anchor-top-left")), Kr(() => X(U, $, "top-right", "anchor-top-right")), Kr(() => X(H, z, "bottom-left", "anchor-bottom-left")), Kr(() => X(K, Y, "bottom-right", "anchor-bottom-right")), Ie(Bt, {
        get when() {
          return n();
        },
        children: ee => Ie(SVe, {
          get position() {
            return ee();
          },
          close: r,
          width: "auto",
          nonBlockingRoot: "#open-me-button",
          nonBlockingDirection: "vertical",
          isRelative: !1,
          get children() {
            return [C7s(), jnn(), $nn(), T7s(), jnn(), $nn()];
          }
        })
      }), Ie(Bt, {
        get when() {
          return s();
        },
        children: ee => Ie(SVe, {
          get position() {
            return ee();
          },
          close: a,
          width: "auto",
          animationType: "scale",
          nonBlockingRoot: "#open-me-button-2",
          nonBlockingDirection: "vertical",
          isRelative: !1,
          get children() {
            return [C7s(), jnn(), $nn(), T7s(), jnn(), $nn()];
          }
        })
      }), Ie(Bt, {
        get when() {
          return l();
        },
        children: ee => Ie(SVe, {
          get position() {
            return ee();
          },
          close: u,
          width: "auto",
          animationType: "fade",
          nonBlockingRoot: "#open-me-button-3",
          nonBlockingDirection: "vertical",
          isRelative: !1,
          get children() {
            return [C7s(), jnn(), $nn(), T7s(), jnn(), $nn()];
          }
        })
      }), Ie(Bt, {
        get when() {
          return d();
        },
        children: ee => Ie(SVe, {
          get position() {
            return ee();
          },
          close: p,
          width: 130,
          isRelative: !1,
          style: {
            "background-color": "color-mix(in srgb, var(--vscode-input-background) 94%, var(--vscode-editor-foreground))",
            "border-radius": "6px",
            border: "1px solid var(--vscode-input-border)",
            "box-shadow": "0px 16px 23px 0px rgba(0, 0, 0, 0.10)",
            padding: "1px"
          },
          get children() {
            return Ie(Nu, {
              get each() {
                return [{
                  icon: yt.run,
                  label: "Agent",
                  keybinding: "\u2318K"
                }, {
                  icon: yt.search,
                  label: "Ask",
                  keybinding: "\u2318N"
                }, {
                  icon: yt.pencil,
                  label: "Edit",
                  keybinding: "\u2318A"
                }, {
                  icon: yt.lightBulb,
                  label: "Plan",
                  keybinding: "\u2318D"
                }];
              },
              children: te => (() => {
                var ie = BI_(),
                  re = ie.firstChild,
                  se = re.nextSibling,
                  oe = se.nextSibling;
                return ie.style.setProperty("border-radius", "4px"), ie.style.setProperty("padding", "1px 6px"), ie.style.setProperty("display", "flex"), ie.style.setProperty("align-items", "center"), ie.style.setProperty("gap", "4px"), ie.style.setProperty("font-size", "10px"), ie.style.setProperty("cursor", "pointer"), re.style.setProperty("font-size", "10px"), re.style.setProperty("margin-right", "2px"), re.style.setProperty("color", "var(--vscode-terminal-ansiWhite)"), se.style.setProperty("color", "var(--vscode-terminal-ansiWhite)"), je(se, () => te.label), oe.style.setProperty("font-size", "8px"), oe.style.setProperty("opacity", "0.7"), je(oe, () => te.keybinding), Wn(() => Lr(re, ni.asClassName(te.icon))), ie;
              })()
            });
          }
        })
      })];
    }
  });
}
var PI_,
  MI_,
  DI_,
  NI_,
  LI_,
  OI_,
  FI_,
  C7s,
  jnn,
  $nn,
  T7s,
  BI_,
  PEe,
  YJC = L({
    "MenusSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), vs(), na(), W1(), o_(), _Mn(), vk(), PI_ = Ct("<div>This menu has"), MI_ = Ct('<div>anchor="<!>"'), DI_ = Ct("<div>Try resizing this"), NI_ = Ct("<div>No flicker on height change!"), LI_ = Ct('<div class="flex gap-4 flex-col"><h1>Basic</h1><div class="flex gap-1">'), OI_ = Ct('<div class="flex gap-4 flex-col"><h1>Different Anchor Positions</h1><p>These menus use different anchor points for flicker-free positioning when height changes</p><div class="grid grid-cols-3 grid-rows-3 gap-2 w-fit"><div class="flex items-center justify-center text-center bg-[color-mix(in_srgb,var(--vscode-editor-background)_90%,var(--vscode-editor-foreground))]">Menu Anchors'), FI_ = Ct('<div class="flex gap-4 flex-col"><h1>Playground</h1><div class="flex gap-1">'), C7s = Ct("<div>Item 1"), jnn = Ct("<div>Item 2"), $nn = Ct("<div>Item 3"), T7s = Ct("<div>Item 4"), BI_ = Ct("<div><span></span><span></span><span>"), PEe = {
        testMenu: ys(null),
        testMenu2: ys(null),
        testMenu3: ys(null),
        testMenu4: ys(null),
        anchorTop: ys(null),
        anchorBottom: ys(null),
        anchorLeft: ys(null),
        anchorRight: ys(null),
        anchorTopLeft: ys(null),
        anchorTopRight: ys(null),
        anchorBottomLeft: ys(null),
        anchorBottomRight: ys(null)
      };
    }
  });
function XJC() {
  const t = [{
    modelDetails: new Ff({
      modelName: "claude-4-opus",
      maxMode: !0
    }),
    description: "Claude 4 Opus in MAX mode (with gradient)"
  }, {
    modelDetails: new Ff({
      modelName: "claude-4-sonnet",
      maxMode: !1
    }),
    description: "Claude 4 Sonnet (regular)"
  }, {
    modelDetails: new Ff({
      modelName: "claude-3.7-sonnet",
      maxMode: !1
    }),
    description: "Claude 3.7 Sonnet"
  }, {
    modelDetails: new Ff({
      modelName: "o1-preview",
      maxMode: !1
    }),
    description: "o1 Preview (with thinking)"
  }, {
    modelDetails: new Ff({
      modelName: "o1-mini",
      maxMode: !1
    }),
    description: "o1 Mini (with thinking)"
  }, {
    modelDetails: new Ff({
      modelName: "o3-mini",
      maxMode: !0
    }),
    description: "o3 Mini in MAX mode (thinking + gradient)"
  }, {
    modelDetails: new Ff({
      modelName: "o3",
      maxMode: !1
    }),
    description: "o3 model with thinking (brain icon)"
  }, {
    modelDetails: new Ff({
      modelName: "hb",
      maxMode: !1
    }),
    description: "hb model with thinking (brain icon)"
  }, {
    modelDetails: new Ff({
      modelName: "hb",
      maxMode: !0
    }),
    description: "hb model with thinking in MAX mode (brain + gradient + badge)"
  }, {
    modelDetails: new Ff({
      modelName: "gpt-4",
      maxMode: !0
    }),
    description: "GPT-4 in MAX mode (gradient + badge)"
  }, {
    modelDetails: new Ff({
      modelName: "gpt-3.5-turbo",
      maxMode: !1
    }),
    description: "GPT-3.5 Turbo"
  }, {
    modelDetails: new Ff({
      modelName: "gemini-2.5-pro",
      maxMode: !1
    }),
    description: "Gemini 2.5 Pro"
  }, {
    modelDetails: new Ff({
      modelName: "gemini-2.5-flash",
      maxMode: !1
    }),
    description: "Gemini 2.5 Flash"
  }, {
    modelDetails: new Ff({
      modelName: "grok-3",
      maxMode: !1
    }),
    description: "Grok 3"
  }, {
    modelDetails: new Ff({
      modelName: "cursor-big",
      maxMode: !0
    }),
    description: "Cursor Big in MAX mode"
  }, {
    modelDetails: new Ff({
      modelName: "llama-3.2-3b",
      maxMode: !1
    }),
    description: "Llama 3.2 3B"
  }, {
    modelDetails: new Ff({
      modelName: "mistral-large",
      maxMode: !1
    }),
    description: "Mistral Large"
  }, {
    modelDetails: void 0,
    description: "No model details (should show placeholder)"
  }, {
    modelDetails: new Ff({
      modelName: "unknown-model-xyz",
      maxMode: !1
    }),
    description: "Unknown model (fallback formatting)"
  }, {
    modelDetails: new Ff({
      modelName: "claude-3.7-sonnet-finetuned-cursor-20250514-v1",
      maxMode: !1
    }),
    description: "Long finetuned model name"
  }];
  return Ie(gk, {
    title: "Model Name Display",
    get children() {
      var e = UI_(),
        n = e.firstChild;
      return e.style.setProperty("display", "flex"), e.style.setProperty("flex-direction", "column"), e.style.setProperty("gap", "24px"), e.style.setProperty("height", "100%"), e.style.setProperty("overflow", "auto"), n.style.setProperty("display", "flex"), n.style.setProperty("flex-direction", "column"), n.style.setProperty("gap", "16px"), je(n, Ie(Nu, {
        each: t,
        children: i => (() => {
          var r = jI_(),
            s = r.firstChild,
            o = s.nextSibling;
          return r.style.setProperty("display", "flex"), r.style.setProperty("align-items", "center"), r.style.setProperty("gap", "16px"), r.style.setProperty("padding", "12px"), r.style.setProperty("background-color", "var(--vscode-editor-background)"), r.style.setProperty("border", "1px solid var(--vscode-widget-border)"), r.style.setProperty("border-radius", "4px"), s.style.setProperty("flex", "0 0 200px"), je(s, Ie(V_s, {
            get modelDetails() {
              return i.modelDetails;
            }
          })), o.style.setProperty("flex", "1"), o.style.setProperty("color", "var(--vscode-descriptionForeground)"), o.style.setProperty("font-size", "12px"), je(o, () => i.description), r;
        })()
      })), e;
    }
  });
}
var UI_,
  jI_,
  QJC = L({
    "ModelNameDisplaySection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), _i(), qu(), BMn(), vk(), UI_ = Ct("<div><div>"), jI_ = Ct("<div><div></div><div>");
    }
  });
import dq, { useCallback as vCc, useEffect as ZJC, useState as _Cc } from "./react-runtime/react/esm-index-production.js";
function JJC() {
  const [t, e] = _Cc(null),
    [n, i] = _Cc([]),
    [r, s] = _Cc(!1);
  ZJC(() => {
    const u = document.querySelector(".monaco-workbench");
    u instanceof HTMLElement && e(u);
  }, []);
  const o = vCc((u, d) => {
      i(u), s(d), console.log("Selection changed:", u, "Max mode:", d);
    }, []),
    a = vCc(u => {
      console.log("Auto mode changed:", u);
    }, []),
    l = vCc(u => {
      s(u), console.log("Max mode changed:", u);
    }, []),
    c = n.length === 1 && n[0]?.modelId === "default" ? "Auto" + (r ? " [Max]" : "") : n.length === 0 ? "None" : n.map(u => {
      const d = A0n(u, bCc);
      return u.count > 1 ? `${d} (${u.count}x)` : d;
    }).join(", ") + (r ? " [Max]" : "");
  return dq.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "16px"
    }
  }, [dq.createElement("div", {
    key: "info",
    style: {
      padding: "12px 16px",
      backgroundColor: "var(--vscode-editorWidget-background)",
      borderRadius: "6px",
      fontSize: "13px",
      lineHeight: "1.5"
    }
  }, [dq.createElement("p", {
    key: "title",
    style: {
      margin: "0 0 8px 0"
    }
  }, [dq.createElement("strong", {
    key: "strong"
  }, "What this demonstrates:")]), dq.createElement("ul", {
    key: "list",
    style: {
      margin: "0",
      paddingLeft: "20px"
    }
  }, [dq.createElement("li", {
    key: "1"
  }, ["New ", dq.createElement("strong", {
    key: "s1"
  }, "parameterized model system"), " from PR 46026"]), dq.createElement("li", {
    key: "2"
  }, [dq.createElement("code", {
    key: "c1"
  }, "parameterDefinitions"), " define available parameters (thinking, context)"]), dq.createElement("li", {
    key: "3"
  }, [dq.createElement("code", {
    key: "c2"
  }, "variants"), " define parameter combinations with display names"]), dq.createElement("li", {
    key: "4"
  }, "Edit button opens parameter submenu for fine-tuning"), dq.createElement("li", {
    key: "5"
  }, [dq.createElement("strong", {
    key: "s3"
  }, "Multi-model mode"), " allows selecting multiple models with instance counts (1-4x)"])])]), dq.createElement("div", {
    key: "status",
    style: {
      padding: "8px 12px",
      backgroundColor: "var(--vscode-inputValidation-infoBackground)",
      border: "1px solid var(--vscode-inputValidation-infoBorder)",
      borderRadius: "4px",
      fontSize: "12px"
    }
  }, [dq.createElement("strong", {
    key: "label"
  }, "Current selection: "), c]), dq.createElement("div", {
    key: "container",
    style: {
      border: "1px solid var(--vscode-panel-border)",
      borderRadius: "8px",
      overflow: "hidden"
    }
  }, [dq.createElement("div", {
    key: "header",
    style: {
      padding: "8px 12px",
      backgroundColor: "var(--vscode-sideBarSectionHeader-background)",
      borderBottom: "1px solid var(--vscode-panel-border)",
      fontSize: "11px",
      fontWeight: "600",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      color: "var(--vscode-sideBarSectionHeader-foreground)"
    }
  }, "React Component Output"), dq.createElement("div", {
    key: "content",
    style: {
      padding: "16px"
    }
  }, dq.createElement(mF, {
    root: t,
    children: dq.createElement(iX, {
      models: bCc,
      initialSelections: n,
      initialMaxMode: r,
      onSelectionChange: o,
      onAutoModeChange: a,
      onMaxModeChange: l,
      placement: "bottom-start",
      maxModelCount: fLi,
      displayConfiguration: MRi
    })
  }))])]);
}
function eeT() {
  return Ie(gk, {
    title: "Model Picker (React) - Parameterized Models",
    get children() {
      return Ie(FV, {
        reactComponent: JJC,
        reactProps: {}
      });
    }
  });
}
var bCc,
  teT = L({
    "ModelPickerSection.js"() {
      "use strict";

      E(), ut(), Rt(), k2n(), RLg(), Pw(), vk(), bCc = [{
        name: "default",
        defaultOn: !0,
        clientDisplayName: "Auto",
        parameterDefinitions: [{
          id: "kind",
          name: "Kind",
          parameterType: {
            enumParameter: {
              values: [{
                value: "default"
              }]
            }
          }
        }],
        variants: [{
          parameterValues: [{
            id: "kind",
            value: "default"
          }],
          displayName: "Auto",
          isMaxMode: !1,
          tagline: "Balanced for quality and speed"
        }, {
          parameterValues: [{
            id: "kind",
            value: "high"
          }],
          displayName: "High",
          isMaxMode: !1,
          tagline: "Best models for complex tasks"
        }]
      }, {
        name: "claude-4.5-sonnet",
        clientDisplayName: "Claude 4.5 Sonnet",
        inputboxShortModelName: "Sonnet 4.5",
        defaultOn: !0,
        supportsAgent: !0,
        supportsMaxMode: !0,
        supportsNonMaxMode: !0,
        supportsThinking: !0,
        supportsImages: !0,
        parameterDefinitions: [{
          id: "thinking",
          name: "Thinking",
          markdownTooltip: "Enable extended thinking for complex reasoning tasks",
          parameterType: {
            booleanParameter: {}
          }
        }, {
          id: "context",
          name: "Context",
          markdownTooltip: "Maximum context window size",
          parameterType: {
            enumParameter: {
              values: [{
                value: "200K",
                displayName: "200K"
              }, {
                value: "1M",
                displayName: "1M (Max)"
              }]
            }
          }
        }],
        variants: [{
          parameterValues: [{
            id: "thinking",
            value: "false"
          }, {
            id: "context",
            value: "200K"
          }],
          displayName: "Sonnet 4.5",
          isMaxMode: !1,
          isDefaultNonMaxConfig: !0,
          tooltipData: {
            markdownContent: "Claude 4.5 Sonnet with standard context (200K tokens)"
          }
        }, {
          parameterValues: [{
            id: "thinking",
            value: "false"
          }, {
            id: "context",
            value: "1M"
          }],
          displayName: "Sonnet 4.5",
          isMaxMode: !0,
          tooltipData: {
            markdownContent: "Claude 4.5 Sonnet with extended context (1M tokens)"
          }
        }, {
          parameterValues: [{
            id: "thinking",
            value: "true"
          }, {
            id: "context",
            value: "200K"
          }],
          displayName: "Sonnet 4.5 :icon-brain:",
          isMaxMode: !1,
          tooltipData: {
            markdownContent: "Claude 4.5 Sonnet with thinking mode enabled"
          }
        }, {
          parameterValues: [{
            id: "thinking",
            value: "true"
          }, {
            id: "context",
            value: "1M"
          }],
          displayName: "Sonnet 4.5 :icon-brain: 1M",
          isMaxMode: !0,
          isDefaultMaxConfig: !0,
          tooltipData: {
            markdownContent: "Claude 4.5 Sonnet with thinking mode and extended context"
          }
        }]
      }, {
        name: "gpt-5",
        clientDisplayName: "GPT-5",
        inputboxShortModelName: "GPT-5",
        defaultOn: !0,
        supportsAgent: !0,
        supportsMaxMode: !0,
        supportsNonMaxMode: !0,
        supportsThinking: !1,
        supportsImages: !0,
        parameterDefinitions: [],
        variants: [{
          parameterValues: [],
          displayName: "GPT-5",
          isMaxMode: !1,
          isDefaultNonMaxConfig: !0,
          tooltipData: {
            markdownContent: "OpenAI's most capable model for complex tasks"
          }
        }, {
          parameterValues: [],
          displayName: "GPT-5",
          isMaxMode: !0,
          isDefaultMaxConfig: !0,
          tooltipData: {
            markdownContent: "OpenAI's GPT-5 with max mode enabled"
          }
        }]
      }, {
        name: "gemini-2.5-pro",
        clientDisplayName: "Gemini 2.5 Pro",
        inputboxShortModelName: "Gemini 2.5",
        defaultOn: !0,
        supportsAgent: !0,
        supportsMaxMode: !0,
        supportsNonMaxMode: !0,
        supportsThinking: !0,
        supportsImages: !0,
        parameterDefinitions: [{
          id: "thinking",
          name: "Thinking",
          markdownTooltip: "Enable extended thinking for complex reasoning",
          parameterType: {
            booleanParameter: {}
          }
        }],
        variants: [{
          parameterValues: [{
            id: "thinking",
            value: "false"
          }],
          displayName: "Gemini 2.5 Pro",
          isMaxMode: !1,
          isDefaultNonMaxConfig: !0,
          tooltipData: {
            markdownContent: "Google's advanced reasoning model"
          }
        }, {
          parameterValues: [{
            id: "thinking",
            value: "true"
          }],
          displayName: "Gemini 2.5 Pro :icon-brain:",
          isMaxMode: !0,
          isDefaultMaxConfig: !0,
          tooltipData: {
            markdownContent: "Google's Gemini with thinking mode"
          }
        }]
      }];
    }
  });