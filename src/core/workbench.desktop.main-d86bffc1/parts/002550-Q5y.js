function Q5y(e) {
  const t = xr();
  let n, i;
  const [r, s] = $t({
      status: "waiting",
      currentKeys: null,
      currentKeysUserSetting: null,
      finalKeybinding: null,
      finalKeybindingUserSetting: null
    }),
    o = a => {
      if (!a) return null;
      try {
        const c = t.keybindingService.lookupKeybinding(a);
        if (c) return c.getLabel() || a;
        const l = Di ? Wl.Macintosh : Ho ? Wl.Windows : Wl.Linux,
          u = a.split("+").map(g => g.trim()),
          h = {
            ctrlKey: u.some(g => g.toLowerCase() === "ctrl"),
            shiftKey: u.some(g => g.toLowerCase() === "shift"),
            altKey: u.some(g => g.toLowerCase() === "alt" || g.toLowerCase() === "opt"),
            metaKey: u.some(g => g.toLowerCase() === "cmd" || g.toLowerCase() === "win" || g.toLowerCase() === "meta")
          },
          p = u.find(g => !["ctrl", "shift", "alt", "opt", "cmd", "win", "meta"].includes(g.toLowerCase())) || "";
        return evt.toLabel(l, [{
          ...h,
          keyCode: 0,
          key: p
        }], g => g.key);
      } catch (c) {
        return console.error("Error converting keybinding:", c), a;
      }
    };
  return il(() => {
    if (n) {
      i = t.instantiationService.createInstance(WIe, n, {
        confirmOnBlur: e.confirmOnBlur
      });
      const a = {
        ...r(),
        status: "recording"
      };
      if (s(a), i) {
        const c = "_keybindingInputWidget";
        if (c in i) {
          const u = i[c],
            h = u.onKeybinding(p => {
              if (p && p.length > 0) {
                const g = p.map(b => b.getLabel()).filter(Boolean).join(" "),
                  f = p.map(b => b.getUserSettingsLabel()).filter(Boolean).join(" "),
                  v = {
                    ...r(),
                    currentKeys: g || null,
                    currentKeysUserSetting: f || null
                  };
                s(v);
              }
            });
          if (Rn(() => {
            h.dispose();
          }), u.onEscape) {
            const p = u.onEscape(() => {
              if (r().currentKeys === null && r().currentKeysUserSetting === null) s({
                status: "waiting",
                currentKeys: null,
                currentKeysUserSetting: null,
                finalKeybinding: null,
                finalKeybindingUserSetting: null
              }), e.onCancel && e.onCancel();else {
                const g = {
                  ...r(),
                  currentKeys: null,
                  currentKeysUserSetting: null
                };
                s(g), u.clear && u.clear();
              }
            });
            Rn(() => {
              p.dispose();
            });
          }
        }
        if ("onDidChange" in i) {
          const u = i.onDidChange(h => {
            if (!h) {
              const p = {
                ...r(),
                currentKeys: null,
                currentKeysUserSetting: null
              };
              s(p);
            }
          });
          Rn(() => {
            u.dispose();
          });
        }
        let l = !0;
        Rn(() => {
          l = !1;
        }), i.define().then(u => {
          if (!l) return;
          const p = {
            status: "complete",
            currentKeys: null,
            currentKeysUserSetting: null,
            finalKeybinding: o(u),
            finalKeybindingUserSetting: u
          };
          s(p), e.onKeybindingRecorded && e.onKeybindingRecorded(p);
        }, () => {
          l && (s({
            status: "waiting",
            currentKeys: null,
            currentKeysUserSetting: null,
            finalKeybinding: null,
            finalKeybindingUserSetting: null
          }), e.onCancel && e.onCancel());
        }).catch(u => {
          l && console.error("Error in keybinding recording:", u);
        });
      }
    }
  }), Rn(() => {
    i?.dispose();
  }), [(() => {
    var a = Z5y(),
      c = n;
    return typeof c == "function" ? ou(c, a) : n = a, a.style.setProperty("position", "absolute"), a.style.setProperty("width", "0"), a.style.setProperty("height", "0"), a.style.setProperty("overflow", "hidden"), a.style.setProperty("opacity", "0"), a;
  })(), Wr(() => e.children(r()))];
}
var J5y = Et('<div class="flex items-center whitespace-nowrap gap-1 flex-nowrap text-nowrap"><span class="cursor-pointer text-foreground inline-flex items-center justify-center"><i aria-label=Cancel>'),
  e9y = Et("<div>"),
  t9y = Et("<span>");
function n9y(e) {
  const t = xr(),
    n = UN(e.actionId),
    [i, r] = $t(!1),
    [s, o] = $t(!1),
    [a, c] = $t(null),
    [l, u] = $t(!1),
    h = He(() => e.showAsButton ? "cursor-pointer text-[12px] leading-[16px] text-[var(--vscode-terminal-ansiCyan)] px-1 py-0.5 rounded border border-solid border-b-2 active:border-b hover:border-b-[3px] transition-[border-bottom-width] duration-100 ease-in-out" : "text-[12px] leading-[150%] px-1 py-0.5 rounded bg-editor-range-highlight-background text-[var(--vscode-terminal-ansiCyan)] transition-opacity duration-100"),
    p = He(() => i() ? "border-[var(--vscode-terminal-ansiCyan)]" : "border-[color-mix(in_srgb,var(--vscode-terminal-ansiCyan)_20%,var(--vscode-keybindingLabel-border)_80%)]"),
    g = He(() => n() || i() ? "opacity-80 hover:opacity-100" : "opacity-20 hover:opacity-60"),
    f = () => {
      r(w => !w), i() ? u(!1) : u(!0);
    },
    v = He(() => e.showAsButton ? f : void 0),
    b = async w => {
      o(!0);
      const E = w.finalKeybinding?.toLowerCase().replace("backspace", "\u232B").replace("enter", "\u21B5");
      c(E === "tab" ? "Tab" : E?.toUpperCase() ?? null);
      try {
        if (!t) return;
        const x = w.finalKeybindingUserSetting || w.currentKeysUserSetting;
        if (!x) {
          o(!1), c(null), r(!1);
          return;
        }
        const A = e.actionId,
          M = t.keybindingService,
          D = t.keybindingEditingService;
        if (!M || !D) {
          t.notificationService?.error("Keybinding services not available");
          return;
        }
        try {
          if (M.lookupKeybinding(A)) {
            const O = M.getKeybindings().filter(F => F.command === A);
            if (O.length > 0) {
              const F = O[0];
              await D.editKeybinding(F, x, F.when?.serialize());
            } else {
              const F = M.getKeybindings().find(H => H.command === A)?.when?.serialize();
              await D.addKeybindingRule(A, x, F);
            }
          } else await D.addKeybindingRule(A, x);
          n();
        } catch (L) {
          console.error("Error saving keybinding:", L), t.commandService && t.notificationService?.info(`Please add the keybinding manually for action: ${A} = ${x}. Error: ${L instanceof Error ? L.message : String(L)}`);
        }
      } catch (x) {
        console.error("Failed to save keybinding:", x), t.notificationService?.error(`Failed to save keybinding: ${x instanceof Error ? x.message : String(x)}`);
      } finally {
        r(!1), setTimeout(() => {
          o(!1), c(null);
        }, 300);
      }
    },
    y = async () => {
      if (!(!n() || !t)) try {
        const w = e.actionId,
          E = t.keybindingService,
          x = t.keybindingEditingService;
        if (!E || !x) {
          t.notificationService?.error("Keybinding services not available");
          return;
        }
        const A = E.getKeybindings().filter(M => M.command === w);
        A.length > 0 && (await x.removeKeybinding(A[0]), n());
      } catch (w) {
        console.error("Failed to remove keybinding:", w);
      }
    };
  return (() => {
    var w = e9y();
    return MA(w, "click", v()), w.style.setProperty("font-feature-settings", "'cv05' on"), Fe(w, _e(Dt, {
      get when() {
        return Wr(() => !i())() && !s();
      },
      get children() {
        return n() ?? (e.showAsButton ? "Keybind" : "Add");
      }
    }), null), Fe(w, _e(Dt, {
      get when() {
        return s();
      },
      get children() {
        return a();
      }
    }), null), Fe(w, _e(Dt, {
      get when() {
        return i();
      },
      get children() {
        var E = J5y(),
          x = E.firstChild,
          A = x.firstChild;
        return Fe(E, _e(Q5y, {
          get confirmOnBlur() {
            return e.confirmOnBlur ?? !0;
          },
          onKeybindingRecorded: M => {
            r(!1), u(!1), b(M);
          },
          onCancel: () => {
            r(!1), u(!1);
          },
          children: M => (M.currentKeys && l() ? u(!1) : !M.currentKeys && !l() && i() && u(!0), (() => {
            var D = t9y();
            return Fe(D, _e(XT, {
              get children() {
                return [_e(Gd, {
                  get when() {
                    return !n() && !M.currentKeys;
                  },
                  children: "Press"
                }), _e(Gd, {
                  when: !0,
                  get children() {
                    return M.currentKeys ?? n();
                  }
                })];
              }
            })), Dn(() => Ki(D, l() ? "hard-pulse" : "")), D;
          })())
        }), x), x.addEventListener("mousedown", M => {
          M.stopImmediatePropagation(), i() && n() && y(), r(!1), u(!1);
        }), Dn(() => Ki(A, `${Ft.asClassName(Oe.xTwo)} !text-[10px]`)), E;
      }
    }), null), Dn(() => Ki(w, `${h()} ${p()} ${g()} ${e.class || ""} relative`)), w;
  })();
}
Tg();
var i9y = Et('<div><div class="flex justify-between items-center px-1.5 py-0.5"><div class="flex items-center gap-1 text-[12px] [color:var(--vscode-foreground)] opacity-80 min-w-0 overflow-hidden"><span>Press</span><span class="block overflow-hidden whitespace-nowrap text-ellipsis">to Stop</span></div><div class="flex items-center gap-2 shrink-0"><div class="flex items-center text-[12px] opacity-70 cursor-pointer hover:opacity-100 gap-0.5"role=button><span>Revert to <!>\u232B</span></div><div role=button aria-label="Close Hint">'),
  WSr = Di ? "cmd+backspace" : "ctrl+backspace",
  r9y = Di ? "shift+cmd+backspace" : "shift+ctrl+backspace";
async function jXp(e, t, n, i) {
  const r = e.getKeybindings().filter(s => s.command === n);
  r.length > 0 ? await t.editKeybinding(r[0], i, r[0].when?.serialize()) : await t.addKeybindingRule(n, i);
}
function VXp(e, t) {
  return e.resolvedKeybinding?.getUserSettingsLabel() === t;
}
var s9y = () => Di ? "\u2318" : "Ctrl+";
function o9y(e) {
  let t, n;
  const i = () => {
    if (!e.onHeightChange) return;
    if (e.role !== "bottom") {
      e.onHeightChange(0);
      return;
    }
    const s = t;
    if (!s) {
      e.onHeightChange(0);
      return;
    }
    const o = s.getBoundingClientRect().height,
      a = e.role === "bottom" ? 4 : 0;
    e.onHeightChange(o > 0 ? o + a : 0);
  };
  sn(() => {
    if (!e.onHeightChange) return;
    const s = e.role === "bottom";
    let o = !1;
    queueMicrotask(() => {
      if (o || !e.onHeightChange) return;
      if (!s) {
        e.onHeightChange(0);
        return;
      }
      const a = t;
      if (!a) {
        e.onHeightChange(0);
        return;
      }
      n || (n = new ResizeObserver(() => {
        i();
      })), n.observe(a), i();
    }), Rn(() => {
      o = !0, n && t && n.unobserve(t);
    });
  }), Rn(() => {
    n && n.disconnect(), e.onHeightChange?.(0);
  });
  const r = () => {
    const s = e.toolbarHeight;
    if (e.role === "bottom" && s !== void 0) return {
      "margin-bottom": `${s + 4}px`
    };
  };
  return (() => {
    var s = i9y(),
      o = s.firstChild,
      a = o.firstChild,
      c = a.firstChild,
      l = c.nextSibling,
      u = a.nextSibling,
      h = u.firstChild,
      p = h.firstChild,
      g = p.firstChild,
      f = g.nextSibling,
      v = f.nextSibling,
      b = h.nextSibling;
    return ou(y => {
      t = y ?? void 0;
    }, s), Fe(a, _e(n9y, {
      actionId: Ykt,
      showAsButton: !1
    }), l), h.addEventListener("click", y => {
      y.stopPropagation();
      const w = [Ykt, bXt, d8n];
      for (const E of w) jXp(e.keybindingService, e.keybindingEditingService, E, WSr);
      e.setShowKeybindingPopup(!1);
    }), Bs(h, "aria-label", `Revert keyboard shortcut to ${WSr}`), p.style.setProperty("margin-left", "4px"), Fe(p, s9y, f), b.addEventListener("click", y => {
      y.stopPropagation(), e.setShowKeybindingPopup(!1);
    }), b.style.setProperty("font-size", "14px"), b.style.setProperty("opacity", "0.7"), Dn(y => {
      var w = ["bg-dropdown-background border-dropdown-border border border-solid absolute -left-px -right-px z-[11]", "p-1 rounded-lg shadow-md fade-in-fast", e.role === "bottom" && e.toolbarHeight === void 0 ? "bottom-full mb-1" : e.role === "bottom" ? "bottom-full" : "top-full mt-1"].join(" "),
        E = {
          "box-shadow": "0px 36px 50px 0px rgba(0, 0, 0, 0.14), 0px 0px 3px 0px rgba(0, 0, 0, 0.25), 0px 0px 3px 0px rgba(255, 255, 255, 0.05) inset",
          ...(r() ?? {})
        },
        x = `cursor-pointer ${Ft.asClassName(Oe.close)}`;
      return w !== y.e && Ki(s, y.e = w), y.t = Oa(s, E, y.t), x !== y.a && Ki(b, y.a = x), y;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), s;
  })();
}
function a9y(e, t, n) {
  const i = n.get(f_n, -1, "false") === "true";
  if (n.get(zns, -1, "false") === "true" || (n.store(zns, "true", -1, 1), !i)) return;
  const s = e.getKeybindings().find(c => c.command === Ykt),
    o = [bXt, d8n];
  if (s && VXp(s, WSr)) for (const c of o) {
    const l = e.getKeybindings().find(h => h.command === c);
    if (!l) continue;
    VXp(l, r9y) && jXp(e, t, c, WSr);
  }
}
I(), ti(), xy(), ho(), I(), Nu();
var c9y = 10;
function l9y(e) {
  const t = e.data,
    n = [];
  for (let i = t.fullConversationHeadersOnly.length - 1; i >= 0 && n.length < c9y; i--) {
    const r = t.fullConversationHeadersOnly[i];
    if (r.type !== kr.HUMAN) continue;
    const s = t.conversationMap[r.bubbleId];
    s && s.type === kr.HUMAN && s.text.trim().length === 0 || n.push(r.bubbleId);
  }
  return n.reverse();
}
function qXp(e, t) {
  const n = e.data,
    i = [],
    r = [];
  for (const s of t) {
    const o = n.conversationMap[s];
    if (!o) {
      r.push(s);
      continue;
    }
    if (o.type !== kr.HUMAN) continue;
    const a = o.text.trim();
    a.length > 0 && i.push(a);
  }
  return {
    prompts: i,
    missingHumanBubbleIds: r
  };
}
async function u9y({
  composerDataHandle: e,
  composerDataService: t
}) {
  if (!e) return [];
  const n = l9y(e),
    i = qXp(e, n);
  return i.missingHumanBubbleIds.length > 0 && (await t.loadBubblesByIds(e, i.missingHumanBubbleIds)), qXp(e, n).prompts;
}
function zXp(e, t) {
  e.update(() => {
    const n = Qp(),
      i = Lx();
    t.trim() !== "" && i.append(q_(t));
    for (const r of n.getChildren()) r.remove();
    n.append(i), n.selectEnd();
  });
}
var d9y = e => {
  const [t] = Fb(),
    n = xr(),
    [i, r] = $t(-1),
    [s, o] = $t([]),
    [a, c] = $t("");
  let l = 0;
  const u = () => {
    l += 1, r(-1), o([]);
  };
  return sn(() => {
    const h = t.registerCommand(GZs, g => yr(() => {
        if (!g.altKey) return !1;
        const f = t.getRootElement();
        if (f !== null && !(i() !== -1 && i() === s().length - 1)) if (i() === -1) {
          c(f.innerText);
          const v = l + 1;
          l = v;
          const b = e.composerDataHandle;
          (async () => {
            const y = await u9y({
                composerDataHandle: b,
                composerDataService: n.composerDataService
              }),
              w = y.length > 0 ? y : n.aiService.getPreviousPrompts(Ijn.COMPOSER);
            l !== v || w.length === 0 || (o(w), r(0), n.analyticsService.trackEvent("composer.load_previous_prompt"));
          })();
        } else r(v => v + 1), n.analyticsService.trackEvent("composer.load_previous_prompt");
        return !1;
      }), nE),
      p = t.registerCommand(jZs, g => yr(() => {
        if (!g.altKey) return !1;
        if (t.getRootElement() !== null) {
          if (i() > 0) r(i() - 1);else if (i() === 0) {
            const f = a();
            u(), zXp(t, f), e.setText && e.setText(f);
          }
        }
        return !1;
      }), nE);
    Rn(() => {
      h(), p();
    });
  }), sn(() => {
    const h = s().length - 1 - i();
    if (s().length > 0 && h >= 0 && h < s().length) {
      const p = s()[h];
      zXp(t, p), e.setText && e.setText(p);
    } else i();
  }), null;
};
I(), Ve(), ti(), ho(), Jw();
function h9y() {
  const e = xr(),
    t = He(() => " \u23CE");
  return _e(Od, {
    get keybinding() {
      return t();
    },
    onClick: () => {
      e.cursorAuthenticationService.login();
    },
    hintText: "Log in to use Cursor AI features",
    variant: "secondary",
    style: {
      "margin-left": "auto"
    },
    children: "Log in"
  });
}
h9(), RPo(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), YD(), ti(), I();
var p9y = [{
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
  }],
  _sa = {
    id: "multitask",
    label: "Multitask",
    icon: "circles",
    color: "purple",
    placeholder: "Coordinate tasks",
    description: "Orchestrate multiple subagents in parallel"
  };
function m9y(e) {
  return /mode$/i.test(e) ? e : `${e} Mode`;
}
function g9y(e) {
  return p9y.find(t => t.id === e);
}
v0(), ho(), Nu(), qm(), Rb(), Si(), we(), xo(), qn(), Ar(), hm(), $N(), I();
function f9y(e) {
  return e.developmentTooling && !e.subagent;
}
function v9y(e) {
  return e.developmentTooling ? e.lastTurnRuntime === "managed-local" ? "local" : e.agentHostLocalLoopEnabled ? e.hostLoop === "backend" ? "local-reload-required" : e.lastTurnRuntime === "connect" ? "backend-routed" : e.lastTurnRuntime === "unknown" ? "none" : e.hostLoop === void 0 ? e.cursorAgentHostEnabled ? "local" : "none" : "local" : "none" : "none";
}
Qzt(), qjt(), vae(), bL(), I(), Ve(), Ve(), Ve(), Ve();
var _9y = Et('<div class="inline-flex items-center justify-center"><svg class=absolute><circle class=token-ring-background fill=none></circle><circle class=token-ring-progress fill=none stroke-linecap=round>');
function b9y(e) {
  const t = () => e.size || 16,
    n = () => e.strokeWidth || 2,
    i = () => (t() - n()) / 2 - 1,
    r = () => 2 * Math.PI * i(),
    s = () => r() - e.percentage / 100 * r(),
    o = () => t() / 2;
  return (() => {
    var a = _9y(),
      c = a.firstChild,
      l = c.firstChild,
      u = l.nextSibling;
    return Dn(h => {
      var p = `${t()}px`,
        g = `${t()}px`,
        f = t(),
        v = t(),
        b = o(),
        y = o(),
        w = i(),
        E = n(),
        x = o(),
        A = o(),
        M = i(),
        D = n(),
        L = r().toString(),
        O = s().toString(),
        F = `rotate(-90 ${o()} ${o()})`,
        H = e.color ? {
          stroke: e.color
        } : void 0;
      return p !== h.e && ((h.e = p) != null ? a.style.setProperty("width", p) : a.style.removeProperty("width")), g !== h.t && ((h.t = g) != null ? a.style.setProperty("height", g) : a.style.removeProperty("height")), f !== h.a && Bs(c, "width", h.a = f), v !== h.o && Bs(c, "height", h.o = v), b !== h.i && Bs(l, "cx", h.i = b), y !== h.n && Bs(l, "cy", h.n = y), w !== h.s && Bs(l, "r", h.s = w), E !== h.h && Bs(l, "stroke-width", h.h = E), x !== h.r && Bs(u, "cx", h.r = x), A !== h.d && Bs(u, "cy", h.d = A), M !== h.l && Bs(u, "r", h.l = M), D !== h.u && Bs(u, "stroke-width", h.u = D), L !== h.c && Bs(u, "stroke-dasharray", h.c = L), O !== h.w && Bs(u, "stroke-dashoffset", h.w = O), F !== h.m && Bs(u, "transform", h.m = F), h.f = Oa(u, H, h.f), h;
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
wXt(), Sae(), vz(), Tg(), Cae(), I(), ti(), ho();
function y9y(e) {
  const t = xr(),
    {
      composerDataHandle: n
    } = $Ie(e);
  return {
    mode: He(() => t.composerModesService.getComposerUnifiedMode(n().composerId)),
    onSelectMode: s => {
      t.composerModesService.setComposerUnifiedMode(n(), s);
    }
  };
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Rb(), Si(), Ube(), qn(), Ar(), tc(), ho(), Sae(), I(), ti(), ho();
function S9y(e) {
  const t = xr(),
    n = He(() => e.specificModelField?.() ?? "composer"),
    i = He(() => t.aiSettingsService.getAvailableModelsReactiveWithStatus({
      specificModelField: n(),
      filterBlockedModels: !0
    })),
    r = He(() => t.modelConfigService.getModelConfig(n())),
    s = He(() => r().modelName),
    o = He(() => r().maxMode);
  return {
    availableModels: i,
    currentPersistentModel: s,
    currentMaxMode: o
  };
}
Cae(), Xnp(), RA(), xo(), wae(), c9o(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti();
var k9y = Et('<div><div class="rounded-full absolute top-0 bottom-0"></div><div class="w-2.5 h-2.5 rounded-full absolute">');
function Vjn(e) {
  const t = () => ({
      background: "white",
      transition: "all 500ms cubic-bezier(0.34, 1.56, 0.64, 1)",
      left: e.isSelected() ? "calc(100% - 12px)" : "2px"
    }),
    n = () => e.useGradient && e.isSelected() ? {
      background: "linear-gradient(to right, var(--vscode-terminal-ansiMagenta), var(--vscode-terminal-ansiBlue), var(--vscode-terminal-ansiMagenta))",
      backgroundSize: "200% 100%",
      opacity: 1
    } : e.isSelected() ? {
      background: e.selectedColor ?? "var(--cursor-bg-green-primary)",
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
        o = e.useGradient && e.isSelected();
      return {
        ...s,
        background: o ? "linear-gradient(to right, var(--vscode-terminal-ansiMagenta), var(--vscode-terminal-ansiBlue), var(--vscode-terminal-ansiMagenta))" : e.selectedColor ?? "var(--cursor-bg-green-primary)",
        opacity: e.isSelected() ? 1 : 0,
        width: e.isSelected() ? "100%" : "0%",
        transition: e.isSelected() ? "all 300ms cubic-bezier(0.4, 0, 0.2, 1)" : "all 150ms cubic-bezier(0.4, 0, 0.2, 1)"
      };
    },
    r = He(() => e.onClick);
  return (() => {
    var s = k9y(),
      o = s.firstChild,
      a = o.nextSibling;
    return MA(s, "click", r()), Dn(c => {
      var l = `w-6 h-3.5 rounded-full relative flex items-center ${e.isDisabled ? "cursor-default" : "cursor-pointer"} transition-all duration-300 overflow-hidden`,
        u = n(),
        h = i(),
        p = t();
      return l !== c.e && Ki(s, c.e = l), c.t = Oa(s, u, c.t), c.a = Oa(o, h, c.a), c.o = Oa(a, p, c.o), c;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0
    }), s;
  })();
}
Tg(), I(), Ve(), Ve(), ti(), Rb(), Si(), Ar(), P5(), ho(), c9o(), Cae(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Si(), Ar();
var w9y = Et("<div class=max-tooltip-container><span class=max-tooltip-badge>MAX MODE</span><div class=max-tooltip-primary-text>Enables maximum context windows. For advanced users that are cost insensitive.</div><div class=max-tooltip-divider></div><div class=max-tooltip-link>View Pricing<span>");
function C9y(e) {
  const t = n => {
    n.preventDefault(), n.stopPropagation(), e.openerService.open("https://cursor.com/docs/account/pricing", {
      openExternal: !0
    });
  };
  return (() => {
    var n = w9y(),
      i = n.firstChild,
      r = i.nextSibling,
      s = r.nextSibling,
      o = s.nextSibling,
      a = o.firstChild,
      c = a.nextSibling;
    return o.addEventListener("mousedown", t), Dn(() => Ki(c, Ft.asClassName(Oe.arrowUpRight))), n;
  })();
}
function T9y(e) {
  const t = document.createElement("div");
  return qXi(() => _e(C9y, {
    openerService: e
  }), t), t.firstChild;
}
var E9y = Et('<span class="text-[12px] py-1">Auto'),
  I9y = Et('<span class="text-[12px] py-1">MAX Mode'),
  x9y = (e, t, n, i, r) => {
    const s = xr(),
      {
        showMenuHover: o,
        hideMenuHover: a
      } = xlr({
        delay: 20,
        position: Al.LEFT,
        compact: !0
      }),
      {
        showHover: c,
        hideHover: l
      } = eQ({
        position: Al.LEFT,
        delay: 200
      }),
      u = He(() => e() ? i : !1),
      h = He(() => n.some(f => f !== "default")),
      p = He(() => e() && !h()),
      g = "No additional models available. Add a non-thinking model in Settings.";
    return {
      id: "use-default-model",
      title: "default",
      customTitle: (() => {
        var f = E9y();
        return f.style.setProperty("color", "var(--composer-unified-context-menu-stateful-color)"), f;
      })(),
      _serializableTitle: () => "Auto",
      titleRightIcon: () => p() ? null : _e(Vjn, {
        isSelected: e
      }),
      class: "cursor-pointer",
      onFocus: f => {
        if (u() || p()) return;
        const v = f.currentTarget.closest(".composer-unified-context-menu-item");
        o(v || f.currentTarget, "Cursor helps you select the best premium model, based on performance and speed.");
      },
      onBlur: u() || p() ? void 0 : a,
      onMouseEnter: f => {
        p() && c(f, g);
      },
      onMouseLeave: () => {
        p() && l();
      },
      onClick: () => {
        if (!e()) {
          t("default");
          return;
        }
        if (p()) return;
        const f = r || "composer",
          v = s.modelConfigService.getPreviousNonDefaultModel(f);
        let b;
        v && n.includes(v) ? b = v : b = n.find(y => y !== "default"), b && t(b);
      },
      description: u() ? "Balanced quality and speed, recommended for most tasks" : void 0,
      doNotShowSelected: u() ? !0 : void 0
    };
  },
  A9y = (e, t) => {
    const n = document.querySelectorAll(".composer-unified-context-menu-item");
    let i = 1 / 0,
      r = null;
    return n.forEach(s => {
      const o = s.getBoundingClientRect(),
        a = o.left + o.width / 2,
        c = o.top + o.height / 2,
        l = Math.sqrt(Math.pow(e - a, 2) + Math.pow(t - c, 2));
      l < i && (i = l, r = s);
    }), r;
  },
  R9y = (e, t, n) => i => {
    let r = i.target;
    for (; r && !r.classList.contains("composer-unified-context-menu-item");) r = r.parentElement;
    if (!r) {
      const o = A9y(i.clientX, i.clientY);
      o && (r = o);
    }
    const s = r || i.currentTarget;
    t(s, e);
  },
  bsa = (e, t, n) => {
    const i = M9y(t);
    return R9y(i, e, n);
  },
  M9y = e => {
    const t = xr(),
      n = document.createElement("div"),
      i = e.markdownContent;
    if (i !== void 0) {
      const u = {
          value: i,
          supportThemeIcons: !0,
          supportHtml: !0,
          isTrusted: !0
        },
        h = t.openerService,
        g = t.instantiationService.createInstance(b2, {}).render(u);
      g.dispose();
      const f = v => {
        v.tagName.toLowerCase() === "a" && v.addEventListener("mousedown", b => {
          b.preventDefault(), b.stopPropagation();
          const y = v.getAttribute("data-href");
          y && h.open(y, {
            openExternal: !0
          });
        });
        for (const b of v.children) f(b);
      };
      return f(g.element), n.appendChild(g.element), n;
    }
    const r = document.createElement("div"),
      s = document.createElement("div"),
      o = document.createElement("div"),
      a = e.primaryText !== "",
      c = e.secondaryText !== "",
      l = e.secondaryWarningText;
    if (a && (r.textContent = e.primaryText), c && !a ? (r.textContent = e.secondaryText ?? null, l && (r.style.color = "var(--vscode-editorWarning-foreground)")) : c && (s.textContent = e.secondaryText ?? null, s.style.fontSize = "10px", s.style.whiteSpace = "pre-line", l ? (s.style.color = "var(--vscode-editorWarning-foreground)", s.style.lineHeight = "1.2") : s.style.opacity = "0.5"), e.tertiaryText) {
      const u = e.tertiaryTextUrl;
      if (u) {
        const h = document.createElement("div");
        h.className = "max-tooltip-link", h.style.cursor = "pointer", h.style.display = "inline-flex", h.style.alignItems = "center", h.textContent = e.tertiaryText ?? "", h.onmousedown = g => {
          g.preventDefault(), g.stopPropagation(), t.openerService.open(u, {
            openExternal: !0
          });
        };
        const p = document.createElement("span");
        p.className = Ft.asClassName(Oe.arrowUpRight), h.appendChild(p), o.appendChild(h);
      } else o.textContent = e.tertiaryText ?? "", o.style.fontSize = "10px", o.style.whiteSpace = "pre-line", o.style.opacity = "0.5";
    }
    return n.appendChild(r), n.appendChild(s), n.appendChild(o), n;
  },
  D9y = e => {
    const t = He(() => e.isMaxEnabled),
      n = He(() => e.isDisabled || e.enforceMaxMode && t()),
      {
        showMenuHover: i,
        hideMenuHover: r
      } = xlr({
        delay: 20,
        position: Al.LEFT,
        compact: !0
      });
    let s;
    return sn(() => {
      s = T9y(e.openerService);
    }), {
      id: "max-models",
      title: "MAX Mode",
      customTitle: (() => {
        var o = I9y();
        return o.style.setProperty("color", "var(--composer-unified-context-menu-stateful-color)"), o;
      })(),
      _serializableTitle: () => "MAX Mode",
      titleRightIcon: () => _e(Vjn, {
        isSelected: t,
        useGradient: !0
      }),
      class: "cursor-pointer",
      isDisabled: n(),
      onClick: o => {
        if (n()) return;
        const a = e.reactiveStorageService?.applicationUserPersistentStorage.oneTimeSettings.hasAcceptedMaxModeConfirmation;
        if (!t() && !a && e.setShowConfirmation) {
          o?.stopPropagation(), o?.preventDefault(), e.setShowConfirmation(!0);
          return;
        }
        e.onMaxChange(!t());
      },
      onFocus: o => {
        const a = o.currentTarget.closest(".composer-unified-context-menu-item");
        i(a || o.currentTarget, s);
      },
      onBlur: r
    };
  };
function P9y(e) {
  return t => {
    const {
        isMaxOnly: n,
        isMaxModeActive: i,
        modelName: r,
        vsContext: s,
        displayMode: o,
        setPendingMaxOnlyModel: a,
        setShowConfirmation: c,
        onSelectModel: l,
        onSelectMaxMode: u,
        close: h
      } = e,
      p = o();
    if (p) {
      if (n && !i) {
        if (!s.reactiveStorageService.applicationUserPersistentStorage.oneTimeSettings.hasAcceptedMaxModeConfirmation) {
          a(r), c(!0);
          return;
        }
        l(r), u?.(!0), p.type === "models" && h();
        return;
      }
      l(r), p.type === "models" && h();
    }
  };
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Ar(), ho(), Jw();
var L9y = Et("<div class=max-mode-confirmation-container><div class=max-mode-header><div class=max-mode-back><i></i></div><div class=max-mode-label><span class=max-mode-label-text>MAX MODE</span></div></div><div class=max-mode-confirmation-content>Maxes out context windows and tool calls. For advanced users that are cost insensitive.<br>Billed at API-pricing.</div><div class=max-mode-confirmation-footer><div class=max-mode-pricing-button>View Pricing <i>");
function N9y(e) {
  const t = xr(),
    n = () => {
      t.openerService.open("https://cursor.com/docs/models", {
        openExternal: !0
      });
    },
    i = () => {
      e.onClose();
    },
    r = () => {
      t.reactiveStorageService.setApplicationUserPersistentStorage("oneTimeSettings", "hasAcceptedMaxModeConfirmation", !0), e.onConfirm(), i();
    },
    s = o => {
      const a = r,
        c = i;
      o.key === "Enter" ? a() : o.key === "Backspace" && c();
    };
  return sn(() => {
    window.addEventListener("keydown", s), Rn(() => {
      window.removeEventListener("keydown", s);
    });
  }), (() => {
    var o = L9y(),
      a = o.firstChild,
      c = a.firstChild,
      l = c.firstChild,
      u = a.nextSibling,
      h = u.nextSibling,
      p = h.firstChild,
      g = p.firstChild,
      f = g.nextSibling;
    return c.addEventListener("click", i), Fe(h, _e(Od, {
      onClick: r,
      class: "max-mode-enable-button",
      children: "Enable MAX Mode"
    }), p), p.addEventListener("click", n), Dn(v => {
      var b = Ft.asClassName(Oe.arrowLeft),
        y = Ft.asClassName(Oe.arrowUpRight);
      return b !== v.e && Ki(l, v.e = b), y !== v.t && Ki(f, v.t = y), v;
    }, {
      e: void 0,
      t: void 0
    }), o;
  })();
}
var KXp = Et("<span>"),
  O9y = Et('<span class="!text-[10px] opacity-[0.55] max-w-[90px] truncate">'),
  F9y = Et('<span class="opacity-[0.56] !text-[9px] p-0.5 mt-0.5 tabular-nums flex items-baseline">x'),
  B9y = Et('<span class="inline-flex items-center gap-[2px] shrink-0"><span class="inline-flex items-center gap-[3px] min-w-0">'),
  U9y = Et('<div class="flex gap-1 items-center relative">'),
  ysa = Et("<div>"),
  $9y = Et("<div><div>");
function Ssa(e) {
  if (e.includes(",")) {
    const n = e.split(","),
      i = [...new Set(n)];
    let r = "";
    for (const s of i) {
      const o = n.filter(c => c === s).length,
        a = Ssa(s);
      r += o > 1 ? `${o}\xD7 ${a}` : a, s !== i[i.length - 1] && (r += ", ");
    }
    return r;
  }
  if (e === OH) return "Auto";
  if (e === "gpt-3.5-turbo") return "gpt-3.5";
  let t = e;
  return t.includes("-thinking") && (t = t.replace("-thinking", "")), t;
}
var OH = "default",
  H9y = 220;
function W9y(e) {
  switch (e) {
    case "background-conversation":
      return "Switching modes is unavailable in background conversations";
    case "background-agent-conversation":
      return "Switching modes is unavailable in conversations created from a background agent";
    case "plan-execution":
      return "Mode used to build this plan";
    default:
      return e;
  }
}