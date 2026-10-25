function h30(t, e, n) {
  const i = n.get(wni, -1, "false") === "true";
  if (n.get(zFo, -1, "false") === "true" || (n.store(zFo, "true", -1, 1), !i)) return;
  const s = t.getKeybindings().find(l => l.command === JGt),
    o = [CMn, EMi];
  if (s && eNg(s, uLi)) for (const l of o) {
    const c = t.getKeybindings().find(d => d.command === l);
    if (!c) continue;
    eNg(c, nNg) && J3g(t, e, l, uLi);
  }
}
var tNg,
  uLi,
  nNg,
  iNg,
  rNg = L({
    "ComposerKeybindingPopup.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), ba(), Ri(), na(), YIt(), u30(), Bg(), tNg = Ct('<div><div class="flex justify-between items-center px-1.5 py-0.5"><div class="flex items-center gap-1 text-[12px] [color:var(--vscode-foreground)] opacity-80 min-w-0 overflow-hidden"><span>Press</span><span class="block overflow-hidden whitespace-nowrap text-ellipsis">to Stop</span></div><div class="flex items-center gap-2 shrink-0"><div class="flex items-center text-[12px] opacity-70 cursor-pointer hover:opacity-100 gap-0.5"role=button><span>Revert to <!>\u232B</span></div><div role=button aria-label="Close Hint">'), uLi = vr ? "cmd+backspace" : "ctrl+backspace", nNg = vr ? "shift+cmd+backspace" : "shift+ctrl+backspace", iNg = () => vr ? "\u2318" : "Ctrl+";
    }
  });
function p30(t) {
  const e = t.data,
    n = [];
  for (let i = e.fullConversationHeadersOnly.length - 1; i >= 0 && n.length < aNg; i--) {
    const r = e.fullConversationHeadersOnly[i];
    if (r.type !== qr.HUMAN) continue;
    const s = e.conversationMap[r.bubbleId];
    s && s.type === qr.HUMAN && s.text.trim().length === 0 || n.push(r.bubbleId);
  }
  return n.reverse();
}
function sNg(t, e) {
  const n = t.data,
    i = [],
    r = [];
  for (const s of e) {
    const o = n.conversationMap[s];
    if (!o) {
      r.push(s);
      continue;
    }
    if (o.type !== qr.HUMAN) continue;
    const a = o.text.trim();
    a.length > 0 && i.push(a);
  }
  return {
    prompts: i,
    missingHumanBubbleIds: r
  };
}
async function oNg({
  composerDataHandle: t,
  composerDataService: e
}) {
  if (!t) return [];
  const n = p30(t),
    i = sNg(t, n);
  return i.missingHumanBubbleIds.length > 0 && (await e.loadBubblesByIds(t, i.missingHumanBubbleIds)), sNg(t, n).prompts;
}
var aNg,
  lNg = L({
    "promptHistory.js"() {
      "use strict";

      E(), ju(), aNg = 10;
    }
  });
function cNg(t, e) {
  t.update(() => {
    const n = fg(),
      i = TM();
    e.trim() !== "" && i.append(tS(e));
    for (const r of n.getChildren()) r.remove();
    n.append(i), n.selectEnd();
  });
}
var uNg,
  m30 = L({
    "ComposerLexicalPlugins.js"() {
      "use strict";

      E(), _i(), ix(), D0(), Vo(), Tks(), lNg(), uNg = t => {
        const [e] = RS(),
          n = as(),
          [i, r] = Yt(-1),
          [s, o] = Yt([]),
          [a, l] = Yt("");
        let c = 0;
        const u = () => {
          c += 1, r(-1), o([]);
        };
        return jn(() => {
          const d = e.registerCommand(qja, p => ws(() => {
              if (!p.altKey) return !1;
              const f = e.getRootElement();
              if (f !== null && !(i() !== -1 && i() === s().length - 1)) if (i() === -1) {
                l(f.innerText);
                const g = c + 1;
                c = g;
                const _ = t.composerDataHandle;
                (async () => {
                  const b = await oNg({
                      composerDataHandle: _,
                      composerDataService: n.composerDataService
                    }),
                    y = b.length > 0 ? b : n.aiService.getPreviousPrompts(cAt.COMPOSER);
                  c !== g || y.length === 0 || (o(y), r(0), n.analyticsService.trackEvent("composer.load_previous_prompt"));
                })();
              } else r(g => g + 1), n.analyticsService.trackEvent("composer.load_previous_prompt");
              return !1;
            }), vR),
            h = e.registerCommand(zja, p => ws(() => {
              if (!p.altKey) return !1;
              if (e.getRootElement() !== null) {
                if (i() > 0) r(i() - 1);else if (i() === 0) {
                  const f = a();
                  u(), cNg(e, f), t.setText && t.setText(f);
                }
              }
              return !1;
            }), vR);
          Zn(() => {
            d(), h();
          });
        }), jn(() => {
          const d = s().length - 1 - i();
          if (s().length > 0 && d >= 0 && d < s().length) {
            const h = s()[d];
            cNg(e, h), t.setText && t.setText(h);
          } else i();
        }), null;
      };
    }
  });
function f30() {
  const t = as(),
    e = vt(() => " \u23CE");
  return Ie(dl, {
    get keybinding() {
      return e();
    },
    onClick: () => {
      t.cursorAuthenticationService.login();
    },
    hintText: "Log in to use Cursor AI features",
    variant: "secondary",
    style: {
      "margin-left": "auto"
    },
    children: "Log in"
  });
}
var g30 = L({
  "ComposerLoginButton.js"() {
    "use strict";

    E(), ut(), _i(), Vo(), W1();
  }
});
function v30(t) {
  return /mode$/i.test(t) ? t : `${t} Mode`;
}
function _30(t) {
  return dNg.find(e => e.id === t);
}
var dNg,
  o0s,
  a0s = L({
    "modeConfig.js"() {
      "use strict";

      E(), dNg = [{
        id: "plan",
        label: "Plan",
        icon: "list-todo",
        color: "yellow",
        placeholder: "Plan changes",
        description: "Generate an implementation plan"
      }, {
        id: "debug",
        label: "Debug",
        icon: "bugbot",
        color: "red",
        placeholder: "Debug issues",
        description: "Pinpoint the root cause of an issue"
      }, {
        id: "chat",
        label: "Ask",
        icon: "chat-bubble-question",
        color: "green",
        placeholder: "Ask questions",
        description: "Answer questions without making edits"
      }], o0s = {
        id: "multitask",
        label: "Multitask",
        icon: "circles",
        color: "purple",
        placeholder: "Coordinate tasks",
        description: "Orchestrate multiple subagents in parallel"
      };
    }
  });
function b30(t) {
  return t.developmentTooling && !t.subagent;
}
function hNg(t) {
  return t.developmentTooling ? t.lastTurnRuntime === "managed-local" ? "local" : t.agentHostLocalLoopEnabled ? t.hostLoop === "backend" ? "local-reload-required" : t.lastTurnRuntime === "connect" ? "backend-routed" : t.lastTurnRuntime === "unknown" ? "none" : t.hostLoop === void 0 ? t.cursorAgentHostEnabled ? "local" : "none" : "local" : "none" : "none";
}
var k6l = L({
  "localLoopChrome.js"() {
    "use strict";

    E();
  }
});
function pNg(t, e, n) {
  const i = t.getComposerDataIfLoaded(e);
  return !i || t.selectedComposerId !== e ? !1 : i.lastFocusedBubbleId === n;
}
function w6l(t, e) {
  return `classic:${t}:${e ?? "main"}`;
}
function mNg(t) {
  return {
    ownerId: w6l(t.composerId, t.bubbleId),
    keywordDetectionEnabled: !0
  };
}
var C6l = L({
    "classicVoiceOwnerId.js"() {
      "use strict";

      E();
    }
  }),
  y30 = L({
    "TokenRing.css"() {}
  });
function S30(t) {
  const e = () => t.size || 16,
    n = () => t.strokeWidth || 2,
    i = () => (e() - n()) / 2 - 1,
    r = () => 2 * Math.PI * i(),
    s = () => r() - t.percentage / 100 * r(),
    o = () => e() / 2;
  return (() => {
    var a = fNg(),
      l = a.firstChild,
      c = l.firstChild,
      u = c.nextSibling;
    return Wn(d => {
      var h = `${e()}px`,
        p = `${e()}px`,
        f = e(),
        g = e(),
        _ = o(),
        b = o(),
        y = i(),
        S = n(),
        k = o(),
        w = o(),
        T = i(),
        I = n(),
        A = r().toString(),
        P = s().toString(),
        M = `rotate(-90 ${o()} ${o()})`,
        N = t.color ? {
          stroke: t.color
        } : void 0;
      return h !== d.e && ((d.e = h) != null ? a.style.setProperty("width", h) : a.style.removeProperty("width")), p !== d.t && ((d.t = p) != null ? a.style.setProperty("height", p) : a.style.removeProperty("height")), f !== d.a && So(l, "width", d.a = f), g !== d.o && So(l, "height", d.o = g), _ !== d.i && So(c, "cx", d.i = _), b !== d.n && So(c, "cy", d.n = b), y !== d.s && So(c, "r", d.s = y), S !== d.h && So(c, "stroke-width", d.h = S), k !== d.r && So(u, "cx", d.r = k), w !== d.d && So(u, "cy", d.d = w), T !== d.l && So(u, "r", d.l = T), I !== d.u && So(u, "stroke-width", d.u = I), A !== d.c && So(u, "stroke-dasharray", d.c = A), P !== d.w && So(u, "stroke-dashoffset", d.w = P), M !== d.m && So(u, "transform", d.m = M), d.f = Ka(u, N, d.f), d;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0,
      h: void 0,
      r: void 0,
      d: void 0,
      l: void 0,
      u: void 0,
      c: void 0,
      w: void 0,
      m: void 0,
      f: void 0
    }), a;
  })();
}
var fNg,
  k30 = L({
    "TokenRing.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), y30(), fNg = Ct('<div class="inline-flex items-center justify-center"><svg class=absolute><circle class=token-ring-background fill=none></circle><circle class=token-ring-progress fill=none stroke-linecap=round>');
    }
  });
function w30(t) {
  const e = as(),
    {
      composerDataHandle: n
    } = Q9e(t);
  return {
    mode: vt(() => e.composerModesService.getComposerUnifiedMode(n().composerId)),
    onSelectMode: s => {
      e.composerModesService.setComposerUnifiedMode(n(), s);
    }
  };
}
var C30 = L({
    "useComposerMode.js"() {
      "use strict";

      E(), _i(), Vo(), gme();
    }
  }),
  T30 = L({
    "ComposerUnifiedBottomBar.css"() {}
  });
function E30(t) {
  const e = as(),
    n = vt(() => t.specificModelField?.() ?? "composer"),
    i = vt(() => e.aiSettingsService.getAvailableModelsReactiveWithStatus({
      specificModelField: n(),
      filterBlockedModels: !0
    })),
    r = vt(() => e.modelConfigService.getModelConfig(n())),
    s = vt(() => r().modelName),
    o = vt(() => r().maxMode);
  return {
    availableModels: i,
    currentPersistentModel: s,
    currentMaxMode: o
  };
}
var I30 = L({
  "modelToggle.js"() {
    "use strict";

    E(), _i(), Vo();
  }
});
function dLi(t) {
  const e = () => ({
      background: "white",
      transition: "all 500ms cubic-bezier(0.34, 1.56, 0.64, 1)",
      left: t.isSelected() ? "calc(100% - 12px)" : "2px"
    }),
    n = () => t.useGradient && t.isSelected() ? {
      background: "linear-gradient(to right, var(--vscode-terminal-ansiMagenta), var(--vscode-terminal-ansiBlue), var(--vscode-terminal-ansiMagenta))",
      backgroundSize: "200% 100%",
      opacity: 1
    } : t.isSelected() ? {
      background: t.selectedColor ?? "var(--cursor-bg-green-primary)",
      opacity: 1
    } : {
      background: "var(--cursor-bg-primary)",
      opacity: 1
    },
    i = () => {
      const s = {
          height: "100%",
          position: "absolute",
          left: "0px"
        },
        o = t.useGradient && t.isSelected();
      return {
        ...s,
        background: o ? "linear-gradient(to right, var(--vscode-terminal-ansiMagenta), var(--vscode-terminal-ansiBlue), var(--vscode-terminal-ansiMagenta))" : t.selectedColor ?? "var(--cursor-bg-green-primary)",
        opacity: t.isSelected() ? 1 : 0,
        width: t.isSelected() ? "100%" : "0%",
        transition: t.isSelected() ? "all 300ms cubic-bezier(0.4, 0, 0.2, 1)" : "all 150ms cubic-bezier(0.4, 0, 0.2, 1)"
      };
    },
    r = vt(() => t.onClick);
  return (() => {
    var s = gNg(),
      o = s.firstChild,
      a = o.nextSibling;
    return xM(s, "click", r()), Wn(l => {
      var c = `w-6 h-3.5 rounded-full relative flex items-center ${t.isDisabled ? "cursor-default" : "cursor-pointer"} transition-all duration-300 overflow-hidden`,
        u = n(),
        d = i(),
        h = e();
      return c !== l.e && Lr(s, l.e = c), l.t = Ka(s, u, l.t), l.a = Ka(o, d, l.a), l.o = Ka(a, h, l.o), l;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0
    }), s;
  })();
}
var gNg,
  T6l = L({
    "ToggleSwitch.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), _i(), gNg = Ct('<div><div class="rounded-full absolute top-0 bottom-0"></div><div class="w-2.5 h-2.5 rounded-full absolute">');
    }
  }),
  x30 = L({
    "ComposerDropdownMaxTooltip.css"() {}
  });
function A30(t) {
  const e = n => {
    n.preventDefault(), n.stopPropagation(), t.openerService.open("https://cursor.com/docs/account/pricing", {
      openExternal: !0
    });
  };
  return (() => {
    var n = vNg(),
      i = n.firstChild,
      r = i.nextSibling,
      s = r.nextSibling,
      o = s.nextSibling,
      a = o.firstChild,
      l = a.nextSibling;
    return o.addEventListener("mousedown", e), Wn(() => Lr(l, ni.asClassName(yt.arrowUpRight))), n;
  })();
}
function R30(t) {
  const e = document.createElement("div");
  return rrs(() => Ie(A30, {
    openerService: t
  }), e), e.firstChild;
}
var vNg,
  P30 = L({
    "ComposerDropdownMaxTooltip.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), vs(), na(), x30(), vNg = Ct("<div class=max-tooltip-container><span class=max-tooltip-badge>MAX MODE</span><div class=max-tooltip-primary-text>Enables maximum context windows. For advanced users that are cost insensitive.</div><div class=max-tooltip-divider></div><div class=max-tooltip-link>View Pricing<span>");
    }
  });
function M30(t) {
  return e => {
    const {
        isMaxOnly: n,
        isMaxModeActive: i,
        modelName: r,
        vsContext: s,
        displayMode: o,
        setPendingMaxOnlyModel: a,
        setShowConfirmation: l,
        onSelectModel: c,
        onSelectMaxMode: u,
        close: d
      } = t,
      h = o();
    if (h) {
      if (n && !i) {
        if (!s.reactiveStorageService.applicationUserPersistentStorage.oneTimeSettings.hasAcceptedMaxModeConfirmation) {
          a(r), l(!0);
          return;
        }
        c(r), u?.(!0), h.type === "models" && d();
        return;
      }
      c(r), h.type === "models" && d();
    }
  };
}
var _Ng,
  bNg,
  yNg,
  SNg,
  kNg,
  l0s,
  wNg,
  CNg,
  D30 = L({
    "ComposerDropdownItems.js"() {
      "use strict";

      E(), ut(), ut(), _i(), x0(), vs(), na(), Coe(), Vo(), jTl(), T6l(), rye(), P30(), _Ng = Ct('<span class="text-[12px] py-1">Auto'), bNg = Ct('<span class="text-[12px] py-1">MAX Mode'), yNg = (t, e, n, i, r) => {
        const s = as(),
          {
            showMenuHover: o,
            hideMenuHover: a
          } = Nvs({
            delay: 20,
            position: $u.LEFT,
            compact: !0
          }),
          {
            showHover: l,
            hideHover: c
          } = Nle({
            position: $u.LEFT,
            delay: 200
          }),
          u = vt(() => t() ? i : !1),
          d = vt(() => n.some(f => f !== "default")),
          h = vt(() => t() && !d()),
          p = "No additional models available. Add a non-thinking model in Settings.";
        return {
          id: "use-default-model",
          title: "default",
          customTitle: (() => {
            var f = _Ng();
            return f.style.setProperty("color", "var(--composer-unified-context-menu-stateful-color)"), f;
          })(),
          _serializableTitle: () => "Auto",
          titleRightIcon: () => h() ? null : Ie(dLi, {
            isSelected: t
          }),
          class: "cursor-pointer",
          onFocus: f => {
            if (u() || h()) return;
            const g = f.currentTarget.closest(".composer-unified-context-menu-item");
            o(g || f.currentTarget, "Cursor helps you select the best premium model, based on performance and speed.");
          },
          onBlur: u() || h() ? void 0 : a,
          onMouseEnter: f => {
            h() && l(f, p);
          },
          onMouseLeave: () => {
            h() && c();
          },
          onClick: () => {
            if (!t()) {
              e("default");
              return;
            }
            if (h()) return;
            const f = r || "composer",
              g = s.modelConfigService.getPreviousNonDefaultModel(f);
            let _;
            g && n.includes(g) ? _ = g : _ = n.find(b => b !== "default"), _ && e(_);
          },
          description: u() ? "Balanced quality and speed, recommended for most tasks" : void 0,
          doNotShowSelected: u() ? !0 : void 0
        };
      }, SNg = (t, e) => {
        const n = document.querySelectorAll(".composer-unified-context-menu-item");
        let i = 1 / 0,
          r = null;
        return n.forEach(s => {
          const o = s.getBoundingClientRect(),
            a = o.left + o.width / 2,
            l = o.top + o.height / 2,
            c = Math.sqrt(Math.pow(t - a, 2) + Math.pow(e - l, 2));
          c < i && (i = c, r = s);
        }), r;
      }, kNg = (t, e, n) => i => {
        let r = i.target;
        for (; r && !r.classList.contains("composer-unified-context-menu-item");) r = r.parentElement;
        if (!r) {
          const o = SNg(i.clientX, i.clientY);
          o && (r = o);
        }
        const s = r || i.currentTarget;
        e(s, t);
      }, l0s = (t, e, n) => {
        const i = wNg(e);
        return kNg(i, t, n);
      }, wNg = t => {
        const e = as(),
          n = document.createElement("div"),
          i = t.markdownContent;
        if (i !== void 0) {
          const u = {
              value: i,
              supportThemeIcons: !0,
              supportHtml: !0,
              isTrusted: !0
            },
            d = e.openerService,
            p = e.instantiationService.createInstance(FY, {}).render(u);
          p.dispose();
          const f = g => {
            g.tagName.toLowerCase() === "a" && g.addEventListener("mousedown", _ => {
              _.preventDefault(), _.stopPropagation();
              const b = g.getAttribute("data-href");
              b && d.open(b, {
                openExternal: !0
              });
            });
            for (const _ of g.children) f(_);
          };
          return f(p.element), n.appendChild(p.element), n;
        }
        const r = document.createElement("div"),
          s = document.createElement("div"),
          o = document.createElement("div"),
          a = t.primaryText !== "",
          l = t.secondaryText !== "",
          c = t.secondaryWarningText;
        if (a && (r.textContent = t.primaryText), l && !a ? (r.textContent = t.secondaryText ?? null, c && (r.style.color = "var(--vscode-editorWarning-foreground)")) : l && (s.textContent = t.secondaryText ?? null, s.style.fontSize = "10px", s.style.whiteSpace = "pre-line", c ? (s.style.color = "var(--vscode-editorWarning-foreground)", s.style.lineHeight = "1.2") : s.style.opacity = "0.5"), t.tertiaryText) {
          const u = t.tertiaryTextUrl;
          if (u) {
            const d = document.createElement("div");
            d.className = "max-tooltip-link", d.style.cursor = "pointer", d.style.display = "inline-flex", d.style.alignItems = "center", d.textContent = t.tertiaryText ?? "", d.onmousedown = p => {
              p.preventDefault(), p.stopPropagation(), e.openerService.open(u, {
                openExternal: !0
              });
            };
            const h = document.createElement("span");
            h.className = ni.asClassName(yt.arrowUpRight), d.appendChild(h), o.appendChild(d);
          } else o.textContent = t.tertiaryText ?? "", o.style.fontSize = "10px", o.style.whiteSpace = "pre-line", o.style.opacity = "0.5";
        }
        return n.appendChild(r), n.appendChild(s), n.appendChild(o), n;
      }, CNg = t => {
        const e = vt(() => t.isMaxEnabled),
          n = vt(() => t.isDisabled || t.enforceMaxMode && e()),
          {
            showMenuHover: i,
            hideMenuHover: r
          } = Nvs({
            delay: 20,
            position: $u.LEFT,
            compact: !0
          });
        let s;
        return jn(() => {
          s = R30(t.openerService);
        }), {
          id: "max-models",
          title: "MAX Mode",
          customTitle: (() => {
            var o = bNg();
            return o.style.setProperty("color", "var(--composer-unified-context-menu-stateful-color)"), o;
          })(),
          _serializableTitle: () => "MAX Mode",
          titleRightIcon: () => Ie(dLi, {
            isSelected: e,
            useGradient: !0
          }),
          class: "cursor-pointer",
          isDisabled: n(),
          onClick: o => {
            if (n()) return;
            const a = t.reactiveStorageService?.applicationUserPersistentStorage.oneTimeSettings.hasAcceptedMaxModeConfirmation;
            if (!e() && !a && t.setShowConfirmation) {
              o?.stopPropagation(), o?.preventDefault(), t.setShowConfirmation(!0);
              return;
            }
            t.onMaxChange(!e());
          },
          onFocus: o => {
            const a = o.currentTarget.closest(".composer-unified-context-menu-item");
            i(a || o.currentTarget, s);
          },
          onBlur: r
        };
      };
    }
  }),
  N30 = L({
    "ComposerDropdownMaxModeConfirmation.css"() {}
  });
function L30(t) {
  const e = as(),
    n = () => {
      e.openerService.open("https://cursor.com/docs/models", {
        openExternal: !0
      });
    },
    i = () => {
      t.onClose();
    },
    r = () => {
      e.reactiveStorageService.setApplicationUserPersistentStorage("oneTimeSettings", "hasAcceptedMaxModeConfirmation", !0), t.onConfirm(), i();
    },
    s = o => {
      const a = r,
        l = i;
      o.key === "Enter" ? a() : o.key === "Backspace" && l();
    };
  return jn(() => {
    window.addEventListener("keydown", s), Zn(() => {
      window.removeEventListener("keydown", s);
    });
  }), (() => {
    var o = TNg(),
      a = o.firstChild,
      l = a.firstChild,
      c = l.firstChild,
      u = a.nextSibling,
      d = u.nextSibling,
      h = d.firstChild,
      p = h.firstChild,
      f = p.nextSibling;
    return l.addEventListener("click", i), je(d, Ie(dl, {
      onClick: r,
      class: "max-mode-enable-button",
      children: "Enable MAX Mode"
    }), h), h.addEventListener("click", n), Wn(g => {
      var _ = ni.asClassName(yt.arrowLeft),
        b = ni.asClassName(yt.arrowUpRight);
      return _ !== g.e && Lr(c, g.e = _), b !== g.t && Lr(f, g.t = b), g;
    }, {
      e: void 0,
      t: void 0
    }), o;
  })();
}
var TNg,
  O30 = L({
    "ComposerDropdownMaxModeConfirmation.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), Vo(), W1(), N30(), TNg = Ct("<div class=max-mode-confirmation-container><div class=max-mode-header><div class=max-mode-back><i></i></div><div class=max-mode-label><span class=max-mode-label-text>MAX MODE</span></div></div><div class=max-mode-confirmation-content>Maxes out context windows and tool calls. For advanced users that are cost insensitive.<br>Billed at API-pricing.</div><div class=max-mode-confirmation-footer><div class=max-mode-pricing-button>View Pricing <i>");
    }
  });
function E6l(t) {
  if (t.includes(",")) {
    const n = t.split(","),
      i = [...new Set(n)];
    let r = "";
    for (const s of i) {
      const o = n.filter(l => l === s).length,
        a = E6l(s);
      r += o > 1 ? `${o}\xD7 ${a}` : a, s !== i[i.length - 1] && (r += ", ");
    }
    return r;
  }
  if (t === GV) return "Auto";
  if (t === "gpt-3.5-turbo") return "gpt-3.5";
  let e = t;
  return e.includes("-thinking") && (e = e.replace("-thinking", "")), e;
}
function F30(t) {
  switch (t) {
    case "background-conversation":
      return "Switching modes is unavailable in background conversations";
    case "background-agent-conversation":
      return "Switching modes is unavailable in conversations created from a background agent";
    case "plan-execution":
      return "Mode used to build this plan";
    default:
      return t;
  }
}