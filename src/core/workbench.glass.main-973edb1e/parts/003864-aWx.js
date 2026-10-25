function aWx(t) {
  const e = Hp(),
    [n, i] = Yt(e.get(htr));
  Zn(e.sub(htr, () => i(e.get(htr))));
  const r = {
      get type() {
        return n().type;
      },
      get description() {
        return n().description;
      },
      get globs() {
        return n().globs;
      },
      get alwaysApply() {
        return n().alwaysApply;
      }
    },
    s = (w, T) => e.set(sWx, {
      [w]: T
    }),
    [o, a] = Yt(!1),
    [l, c] = Yt(null),
    [u, d] = Yt(!1),
    h = async () => {
      try {
        const w = t.model.getValue(),
          T = p(w);
        if (T) {
          const {
            description: I,
            globs: A,
            alwaysApply: P
          } = T;
          let M = "manual";
          return P ? M = "always" : A ? M = "auto" : I && (M = "agent"), Am(() => {
            s("type", M), s("description", I || ""), s("globs", A || ""), s("alwaysApply", P);
          }), !0;
        }
      } catch (w) {
        console.error("[MDCViewZone] Error reading frontmatter", w);
      }
      return !1;
    },
    p = w => {
      const T = {
        description: "",
        globs: "",
        alwaysApply: !1
      };
      try {
        const I = w.split(`
`);
        let A = !1;
        for (const P of I) {
          const M = P.trim();
          if (M === "---") {
            if (A) break;
            A = !0;
            continue;
          }
          if (!A && M.startsWith("alwaysApply:") && (A = !0), !A || !M || M.startsWith("#")) continue;
          const N = M.indexOf(":");
          if (N === -1) continue;
          const O = M.slice(0, N).trim(),
            U = M.slice(N + 1).trim();
          O && U && (O === "alwaysApply" ? T[O] = U === "true" : (O === "description" || O === "globs") && (T[O] = U));
        }
        return T;
      } catch (I) {
        return console.error("[MDCViewZone] Error parsing frontmatter:", I), null;
      }
    };
  jn(() => {
    const w = [],
      T = t.model.onDidChangeContent(() => {
        u() || h();
      });
    w.push(T), Zn(() => {
      w.forEach(I => I.dispose());
    });
  });
  let f, g;
  Zn(() => {
    g?.disconnect();
  }), tu(() => {
    if (!f) return;
    const w = () => {
      const T = f?.closest(".monaco-editor");
      if (T) {
        const A = T.querySelector(".monaco-scrollable-element")?.clientWidth ?? T.clientWidth - 24;
        f && (f.style.maxWidth = `${A}px`, f.style.width = `${A}px`);
      }
    };
    requestAnimationFrame(() => {
      w();
      const T = f?.closest(".monaco-editor");
      if (T) {
        const I = T.querySelector(".monaco-scrollable-element");
        g = new ResizeObserver(() => {
          w();
        }), I ? g.observe(I) : g.observe(T);
      }
    });
  }), tu(async () => {
    o() || (await h()) && (a(!0), setTimeout(() => {}, 10));
  });
  const _ = (w, T) => {
      s(w, T), S();
    },
    b = w => {
      Am(() => {
        s("type", w), s("alwaysApply", w === "always"), w !== "agent" && s("description", ""), w !== "auto" && s("globs", "");
      }), S();
    },
    y = () => {
      const w = [];
      return r.description && w.push(`description: ${r.description}`), r.globs && w.push(`globs: ${r.globs}`), w.push(`alwaysApply: ${r.alwaysApply.toString()}`), w.join(`
`);
    },
    S = () => {
      l() && clearTimeout(l()), c(setTimeout(() => {
        k();
      }, 800));
    };
  Zn(() => {
    l() && clearTimeout(l());
  });
  const k = async () => {
    if (o()) {
      d(!0);
      try {
        const w = y(),
          I = t.model.getValue().split(`
`);
        let A = -1,
          P = -1;
        for (let O = 0; O < I.length; O++) {
          const U = I[O].trim();
          if (U === "---") if (A === -1) A = O;else {
            P = O;
            break;
          }
          (U.startsWith("alwaysApply:") || U.startsWith("description:") || U.startsWith("globs:")) && (A === -1 && (A = O), P = Math.max(P, O));
        }
        let M, N;
        if (A >= 0 && P >= A) {
          let O = P + 1;
          for (; O < I.length && I[O].trim() === "";) O++;
          const U = I.slice(O).join(`
`);
          M = `---
${w}
---
${U.length > 0 ? U : ""}`, N = {
            startLineNumber: 1,
            startColumn: 1,
            endLineNumber: I.length + 1,
            endColumn: 1
          };
        } else M = `---
${w}
---

`, N = {
          startLineNumber: 1,
          startColumn: 1,
          endLineNumber: 1,
          endColumn: 1
        };
        t.model.pushEditOperations([], [{
          text: M,
          range: N
        }], () => null);
      } catch (w) {
        console.error("[MDCViewZone] Error applying frontmatter", w);
      } finally {
        d(!1);
      }
    }
  };
  return (() => {
    var w = YHx(),
      T = w.firstChild,
      I = T.firstChild,
      A = I.firstChild,
      P = A.nextSibling,
      M = f;
    return typeof M == "function" ? td(M, w) : f = w, je(A, Ie(dWx, {
      get value() {
        return r.type;
      },
      onChange: N => b(N)
    })), je(P, Ie(Bt, {
      get when() {
        return r.type === "manual";
      },
      get children() {
        var N = VHx(),
          O = N.firstChild;
        return O.disabled = !0, N;
      }
    }), null), je(P, Ie(Bt, {
      get when() {
        return r.type === "agent";
      },
      get children() {
        return Ie(lWx, {
          label: "",
          get value() {
            return r.description;
          },
          placeholder: "Describe the tasks this rule is helpful for...",
          onInput: N => _("description", N),
          info: ""
        });
      }
    }), null), je(P, Ie(Bt, {
      get when() {
        return r.type === "auto";
      },
      get children() {
        return Ie(cWx, {
          label: "",
          get value() {
            return r.globs;
          },
          placeholder: "*.tsx, src/config/**/*.json, *Test.cpp, ...",
          onInput: N => _("globs", N),
          info: "",
          get ruleUri() {
            return t.model.uri;
          }
        });
      }
    }), null), je(P, Ie(Bt, {
      get when() {
        return r.type === "always";
      },
      get children() {
        var N = KHx(),
          O = N.firstChild;
        return O.disabled = !0, N;
      }
    }), null), w;
  })();
}
var lWx = t => (() => {
    var e = XHx(),
      n = e.firstChild;
    return je(e, Ie(Bt, {
      get when() {
        return t.label || t.info;
      },
      get children() {
        var i = lsy();
        return je(i, Ie(Bt, {
          get when() {
            return t.label;
          },
          get children() {
            var r = osy();
            return je(r, () => t.label), r;
          }
        }), null), je(i, Ie(Bt, {
          get when() {
            return t.info;
          },
          get children() {
            return Ie(x7e, {
              get text() {
                return t.info;
              },
              get children() {
                return asy();
              }
            });
          }
        }), null), i;
      }
    }), n), n.addEventListener("input", i => t.onInput(i.target.value)), Wn(i => {
      var r = t.placeholder,
        s = t.disabled;
      return r !== i.e && So(n, "placeholder", i.e = r), s !== i.t && (n.disabled = i.t = s), i;
    }, {
      e: void 0,
      t: void 0
    }), Wn(() => n.value = t.value || ""), e;
  })(),
  cWx = t => {
    let e;
    const [n, i] = Yt([]),
      r = as();
    jn(() => {
      t.value && i(t.value.split(",").map(c => c.trim()).filter(Boolean));
    });
    const s = c => {
      const u = c.trim();
      if (u) {
        const d = [...n(), u];
        i(d), t.onInput(d.join(",")), e.value = "";
      }
    };
    jn(() => {
      const c = t.onInput,
        u = r.commandService.onWillExecuteCommand(d => {
          if (d.commandId === "workbench.action.files.save") {
            const h = n(),
              p = e?.value.trim();
            p && (c([...h, p].join(",")), e.value = "");
          }
        });
      Zn(() => {
        u.dispose();
      });
    });
    const o = c => {
        if (c.key === "Enter" && e?.value.trim() && s(e.value), c.key === "Backspace" && e?.value === "" && n().length > 0) {
          const u = n().slice(0, -1);
          i(u), t.onInput(u.join(",")), c.preventDefault();
        }
      },
      a = c => {
        const u = c.target.value;
        (u.endsWith(" ") || u.endsWith(",") || u.endsWith("	")) && (s(u.slice(0, -1)), c.preventDefault());
      },
      l = c => {
        const u = n().filter((d, h) => h !== c);
        i(u), t.onInput(u.join(","));
      };
    return (() => {
      var c = QHx(),
        u = c.firstChild,
        d = u.firstChild;
      je(c, Ie(Bt, {
        get when() {
          return t.label || t.info;
        },
        get children() {
          var p = lsy();
          return je(p, Ie(Bt, {
            get when() {
              return t.label;
            },
            get children() {
              var f = osy();
              return je(f, () => t.label), f;
            }
          }), null), je(p, Ie(Bt, {
            get when() {
              return t.info;
            },
            get children() {
              return Ie(x7e, {
                get text() {
                  return t.info;
                },
                get children() {
                  return asy();
                }
              });
            }
          }), null), p;
        }
      }), u), je(u, Ie(Nu, {
        get each() {
          return n();
        },
        children: (p, f) => Ie(uWx, {
          glob: p,
          get ruleUri() {
            return t.ruleUri;
          },
          onRemove: () => l(f())
        })
      }), d), d.addEventListener("blur", p => s(p.target.value)), d.addEventListener("input", a), d.addEventListener("keydown", o);
      var h = e;
      return typeof h == "function" ? td(h, d) : e = d, Wn(p => {
        var f = n().length > 0 ? "" : t.placeholder,
          g = t.disabled;
        return f !== p.e && So(d, "placeholder", p.e = f), g !== p.t && (d.disabled = p.t = g), p;
      }, {
        e: void 0,
        t: void 0
      }), c;
    })();
  },
  uWx = t => {
    const e = as(),
      [n, i] = Yt(!0);
    return jn(async () => {
      const r = await e.cursorRulesService.doesGlobMatchAnyFiles(t.glob, t.ruleUri);
      i(r);
    }), (() => {
      var r = JHx(),
        s = r.firstChild;
      return je(r, Ie(Bt, {
        get when() {
          return !n();
        },
        get fallback() {
          return (() => {
            var o = eWx();
            return je(o, () => t.glob), o;
          })();
        },
        get children() {
          return Ie(x7e, {
            text: "This glob pattern doesn't match any files in the workspace",
            get children() {
              var o = ZHx();
              return je(o, () => t.glob), o;
            }
          });
        }
      }), s), s.addEventListener("click", o => {
        o.stopPropagation(), t.onRemove();
      }), Wn(() => Lr(s, `mdc-view-zone__pill-close ${ni.asClassName(yt.close)}`)), r;
    })();
  },
  dWx = t => {
    const [e, n] = Yt(!1);
    let i;
    const r = [{
        value: "always",
        label: "Always Apply",
        description: "Apply to every chat and cmd-k session"
      }, {
        value: "agent",
        label: "Apply Intelligently",
        description: "When Agent decides it's relevant based on description"
      }, {
        value: "auto",
        label: "Apply to Specific Files",
        description: "When file matches a specified pattern"
      }, {
        value: "manual",
        label: "Apply Manually",
        description: "When @-mentioned"
      }],
      s = () => r.find(a => a.value === t.value);
    jn(() => {
      if (e()) {
        const a = l => {
          i && !i.contains(l.target) && n(!1);
        };
        document.addEventListener("mousedown", a), Zn(() => document.removeEventListener("mousedown", a));
      }
    });
    const o = a => {
      t.onChange(a), n(!1);
    };
    return (() => {
      var a = nWx(),
        l = a.firstChild,
        c = l.firstChild,
        u = c.nextSibling,
        d = i;
      return typeof d == "function" ? td(d, a) : i = a, l.addEventListener("click", () => n(!e())), je(c, () => s()?.label), je(a, Ie(Bt, {
        get when() {
          return e();
        },
        get children() {
          var h = tWx();
          return je(h, Ie(Nu, {
            each: r,
            children: p => (() => {
              var f = rWx(),
                g = f.firstChild,
                _ = g.firstChild,
                b = _.firstChild;
              return f.addEventListener("click", () => o(p.value)), je(b, () => p.label), je(g, Ie(Bt, {
                get when() {
                  return p.description;
                },
                get children() {
                  var y = iWx();
                  return je(y, () => p.description), y;
                }
              }), null), Wn(() => Lr(f, `mdc-custom-dropdown__option ${p.value === t.value ? "mdc-custom-dropdown__option--selected" : ""}`)), f;
            })()
          })), h;
        }
      }), null), Wn(() => Lr(u, `mdc-custom-dropdown__trigger-icon ${ni.asClassName(e() ? yt.chevronUp : yt.chevronDown)}`)), a;
    })();
  };
E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), Fm(), vs(), Gl(), Da(), na(), nx(), E(), ut(), ut(), ut(), Rt(), _i(), WLv(), R6l(), Pw(), Vo(), _0s(), Kle();
var hWx = Ct("<div class=subagent-model-picker__shell>");
function pWx(t, e) {
  for (const n of t) for (const i of n.variants ?? []) if (i.variantStringRepresentation === e) return {
    modelId: n.name,
    count: 1,
    parameters: i.parameterValues.map(r => ({
      id: r.id,
      value: r.value
    }))
  };
}
function mWx(t, e) {
  const n = e.trim();
  if (n === "" || n.toLowerCase() === WDe) return {
    modelId: WDe,
    count: 1,
    parameters: []
  };
  const i = pWx(t, n);
  if (i !== void 0) return i;
  const r = zup(n);
  return r.ok ? {
    modelId: r.modelId,
    count: 1,
    parameters: r.parameterValues
  } : {
    modelId: n,
    count: 1,
    parameters: []
  };
}
function fWx(t, e) {
  if (e.modelId === WDe) return WDe;
  const n = t.find(r => r.name === e.modelId);
  return !n || n.parameterDefinitions.length === 0 ? e.modelId : n?.variants?.find(r => r.parameterValues.length !== e.parameters.length ? !1 : r.parameterValues.every(s => e.parameters.some(o => o.id === s.id && o.value === s.value)))?.variantStringRepresentation ?? qup(e.modelId, e.parameters);
}
function gWx(t) {
  const e = t.clientDisplayName ?? t.name,
    n = t.inputboxShortModelName ?? e;
  return {
    name: t.name,
    defaultOn: !0,
    clientDisplayName: e,
    inputboxShortModelName: n,
    namedModelSectionIndex: t.namedModelSectionIndex,
    parameterDefinitions: [],
    tooltipData: t.tooltipData,
    tooltipDataForMaxMode: t.tooltipDataForMaxMode,
    variants: [{
      parameterValues: [],
      displayName: e,
      displayNameOutsidePicker: n,
      isMaxMode: !1,
      isDefaultNonMaxConfig: !0
    }],
    supportsMaxMode: t.supportsMaxMode
  };
}
function vWx(t) {
  const e = as(),
    {
      seenNewParameterValueKeys: n,
      onMarkNewParameterValueSeen: i,
      selectedDismissibleModelBadgeKeys: r,
      onMarkDismissibleModelBadgeSelected: s
    } = A6l(e.storageService),
    o = vt(() => {
      const d = e.aiSettingsService.getAvailableModelsReactiveWithStatus({
          filterBlockedModels: !0
        }),
        h = new Map(d.map(b => [b.name, b])),
        f = e.modelConfigService.getAvailableDefaultModels().filter(b => b.name !== "default" && h.has(b.name)),
        g = new Set(f.map(b => b.name)),
        _ = d.filter(b => b.name !== "default" && !g.has(b.name)).map(gWx);
      return [Erc, ...f, ..._];
    }),
    a = vt(() => [mWx(o(), t.value)]),
    l = vt(() => {
      const [d] = a();
      if (!d) return WDe;
      const h = d.parameters.map(p => `${p.id}=${p.value}`).join("|");
      return `${d.modelId}:${h}`;
    }),
    c = vt(() => {
      const d = e.modelConfigService.getAllModelParameterPreferences(),
        h = {};
      for (const [p, f] of Object.entries(d)) h[p] = f?.parameters;
      return h;
    }),
    u = d => {
      const [h] = d;
      if (!h) return;
      const p = fWx(o(), h);
      p !== t.value && t.onChange(p);
    };
  return (() => {
    var d = hWx();
    return je(d, Ie(FV, {
      reactComponent: v0s,
      get reactProps() {
        return {
          models: o(),
          initialSelections: a(),
          initialAutoMode: !1,
          initialMaxMode: !1,
          onSelectionChange: u,
          onAutoModeChange: () => {},
          onMaxModeChange: () => {},
          onParameterPreferencesChange: (h, p) => e.modelConfigService.setModelParameterPreferences(h, p),
          savedModelParameters: c(),
          seenNewParameterValueKeys: n(),
          onMarkNewParameterValueSeen: i,
          selectedDismissibleModelBadgeKeys: r(),
          onMarkDismissibleModelBadgeSelected: s,
          placement: t.placement ?? "bottom-start",
          enableMultiModel: !1,
          initialMultiModelMode: !1,
          maxModelCount: 1,
          pickerResetKey: l(),
          onClearParameterPreferences: h => e.modelConfigService.clearModelParameterPreferences(h),
          hideAutoToggle: !0,
          maxModeControlPolicy: UQt({
            hideMaxToggle: !0,
            isLocalMode: !1,
            isMaxModeRequired: !1,
            shouldConfirmMaxMode: !1
          }),
          showMaxBadgeInTrigger: !1,
          triggerAppearance: "input-shell",
          displayConfiguration: e.modelConfigService.getModelPickerDisplayConfiguration()
        };
      },
      style: {
        display: "contents"
      },
      get portalRoot() {
        return e.portalElement;
      }
    })), d;
  })();
}
FF(), T6l();
var _Wx = Ct("<span class=subagent-view-zone__help-icon><span>"),
  bWx = Ct('<div class=subagent-view-zone><div class=subagent-view-zone__content><div class=subagent-view-zone__row><div class="subagent-view-zone__field subagent-view-zone__field--name"><label class=subagent-view-zone__label>Name</label><input type=text class=subagent-view-zone__input placeholder="Subagent name"></div><div class="subagent-view-zone__field subagent-view-zone__field--model"><label class=subagent-view-zone__label>Model</label></div></div><div class=subagent-view-zone__row><div class="subagent-view-zone__field subagent-view-zone__field--description"><label class=subagent-view-zone__label>Description</label><input type=text class=subagent-view-zone__input placeholder="What this subagent specializes in..."></div></div><div class="subagent-view-zone__row subagent-view-zone__row--toggles"><label class=subagent-view-zone__toggle-label><span>Read-only</span></label><label class=subagent-view-zone__toggle-label><span>Background'),
  ptr = ys({
    name: "",
    description: "",
    model: "inherit",
    readonly: !1,
    isBackground: !1
  }),
  yWx = ys(null, (t, e, n) => {
    const i = t(ptr);
    Object.entries(n).every(([r, s]) => Object.is(i[r], s)) || e(ptr, {
      ...i,
      ...n
    });
  }),
  csy = {
    readonly: "When enabled, this subagent cannot modify files. Useful for analysis or review tasks.",
    isBackground: "When enabled, this subagent runs in the background by default unless overridden in the Task tool call."
  };
function usy(t) {
  const {
    showHover: e,
    hideHover: n
  } = OF(0);
  let i;
  const r = () => {
    i && e({
      content: t.tooltip,
      target: i,
      appearance: {
        compact: !0
      },
      persistence: {
        hideOnHover: !0
      }
    });
  };
  return (() => {
    var s = _Wx(),
      o = s.firstChild;
    xM(s, "mouseleave", n), s.addEventListener("mouseenter", r);
    var a = i;
    return typeof a == "function" ? td(a, s) : i = s, Wn(() => Lr(o, ni.asClassName(yt.question))), s;
  })();
}
function SWx(t, e, n, i) {
  return mC(() => Ie(Bt, {
    when: i,
    children: r => Ie(kWx, {
      get model() {
        return r();
      }
    })
  }), t, e);
}
function kWx(t) {
  const e = Hp(),
    [n, i] = Yt(e.get(ptr));
  Zn(e.sub(ptr, () => i(e.get(ptr))));
  const r = {
      get name() {
        return n().name;
      },
      get description() {
        return n().description;
      },
      get model() {
        return n().model;
      },
      get readonly() {
        return n().readonly;
      },
      get isBackground() {
        return n().isBackground;
      }
    },
    s = (w, T) => e.set(yWx, {
      [w]: T
    }),
    [o, a] = Yt(!1),
    [l, c] = Yt(null),
    [u, d] = Yt(!1),
    h = () => {
      const w = t.model.uri.path.replace(/\\/g, "/"),
        T = Yu(w);
      return T.endsWith(".md") ? T.slice(0, -3) : T.endsWith(".mdc") ? T.slice(0, -4) : T.endsWith(".markdown") ? T.slice(0, -9) : T;
    },
    p = w => {
      const T = w.trim();
      return T.startsWith('"') && T.endsWith('"') || T.startsWith("'") && T.endsWith("'") ? T.slice(1, -1) : T;
    },
    f = w => {
      try {
        const T = C0(w);
        let I = !1,
          A = !1;
        const P = {
          name: "",
          description: "",
          model: "",
          readonly: !1,
          isBackground: !1
        };
        for (let M = 0; M < T.length; M++) {
          const N = T[M].trim();
          if (N === "---") {
            if (!A) {
              A = !0, I = !0;
              continue;
            }
            break;
          }
          if (!I || !N || N.startsWith("#")) continue;
          const O = N.indexOf(":");
          if (O === -1) continue;
          const U = N.slice(0, O).trim().toLowerCase(),
            j = p(N.slice(O + 1));
          U && (U === "name" ? P.name = j : U === "description" ? P.description = j : U === "model" ? P.model = j : U === "readonly" ? P.readonly = j.toLowerCase() === "true" : U === "is_background" && (P.isBackground = j.toLowerCase() === "true"));
        }
        return P;
      } catch {
        return null;
      }
    },
    g = () => {
      try {
        const w = t.model.getValue(),
          T = f(w);
        if (T) return Am(() => {
          s("name", T.name || h()), s("description", T.description || ""), s("model", T.model || "inherit"), s("readonly", T.readonly), s("isBackground", T.isBackground);
        }), !0;
      } catch (w) {
        console.error("[SubagentViewZone] Error reading frontmatter", w);
      }
      return !1;
    };
  jn(() => {
    const w = [],
      T = t.model.onDidChangeContent(() => {
        u() || g();
      });
    w.push(T), Zn(() => {
      w.forEach(I => I.dispose());
    });
  });
  let _, b;
  Zn(() => {
    b?.disconnect();
  }), tu(() => {
    if (!_) return;
    const w = () => {
      const T = _?.closest(".monaco-editor");
      if (T) {
        const A = T.querySelector(".monaco-scrollable-element")?.clientWidth ?? T.clientWidth - 24;
        _ && (_.style.maxWidth = `${A}px`, _.style.width = `${A}px`);
      }
    };
    requestAnimationFrame(() => {
      w();
      const T = _?.closest(".monaco-editor");
      if (T) {
        const I = T.querySelector(".monaco-scrollable-element");
        b = new ResizeObserver(() => {
          w();
        }), I ? b.observe(I) : b.observe(T);
      }
    });
  }), o() || (g() || s("name", h()), a(!0));
  const y = () => {
    l() && clearTimeout(l()), c(setTimeout(() => {
      k();
    }, 800));
  };
  Zn(() => {
    l() && clearTimeout(l());
  });
  function S(w, T) {
    s(w, T), y();
  }
  const k = async () => {
    if (o()) {
      d(!0);
      try {
        const w = t.model.getValue(),
          T = t.model.getEOL(),
          I = C0(w),
          A = I[0]?.trim() === "---";
        let P = -1;
        if (A) {
          for (let W = 1; W < I.length; W++) if (I[W].trim() === "---") {
            P = W;
            break;
          }
        }
        const M = r.name || h(),
          N = r.model || "inherit",
          O = r.description || "",
          U = r.readonly,
          j = r.isBackground,
          $ = W => {
            const z = W.filter(K => {
              const G = K.trim();
              if (!G || G.startsWith("#")) return !0;
              const Y = G.split(":", 1)[0]?.trim().toLowerCase();
              return Y !== "name" && Y !== "model" && Y !== "description" && Y !== "readonly" && Y !== "is_background";
            });
            return z.push(`name: ${M}`), z.push(`model: ${N}`), O.trim().length > 0 && z.push(`description: ${O.trim()}`), U && z.push("readonly: true"), j && z.push("is_background: true"), z;
          };
        let H;
        if (A && P !== -1) {
          const W = I.slice(1, P),
            z = $(W),
            K = I.slice(P + 1).join(T);
          H = `---${T}${z.join(T)}${T}---${T}${K}`;
        } else {
          const W = [`name: ${M}`, `model: ${N}`];
          O.trim().length > 0 && W.push(`description: ${O.trim()}`), U && W.push("readonly: true"), j && W.push("is_background: true"), H = `${`---${T}${W.join(T)}${T}---${T}${T}`}${w}`;
        }
        t.model.pushEditOperations([], [{
          text: H,
          range: {
            startLineNumber: 1,
            startColumn: 1,
            endLineNumber: I.length + 1,
            endColumn: 1
          }
        }], () => null);
      } catch (w) {
        console.error("[SubagentViewZone] Error applying frontmatter", w);
      } finally {
        d(!1);
      }
    }
  };
  return (() => {
    var w = bWx(),
      T = w.firstChild,
      I = T.firstChild,
      A = I.firstChild,
      P = A.firstChild,
      M = P.nextSibling,
      N = A.nextSibling,
      O = N.firstChild,
      U = I.nextSibling,
      j = U.firstChild,
      $ = j.firstChild,
      H = $.nextSibling,
      W = U.nextSibling,
      z = W.firstChild,
      K = z.firstChild,
      G = z.nextSibling,
      Y = G.firstChild,
      Q = _;
    return typeof Q == "function" ? td(Q, w) : _ = w, M.addEventListener("input", X => S("name", X.currentTarget.value)), je(N, Ie(vWx, {
      get value() {
        return r.model;
      },
      onChange: X => S("model", X)
    }), null), H.addEventListener("input", X => S("description", X.currentTarget.value)), je(z, Ie(dLi, {
      isSelected: () => r.readonly,
      onClick: () => S("readonly", !r.readonly)
    }), K), je(z, Ie(usy, {
      get tooltip() {
        return csy.readonly;
      }
    }), null), je(G, Ie(dLi, {
      isSelected: () => r.isBackground,
      onClick: () => S("isBackground", !r.isBackground)
    }), Y), je(G, Ie(usy, {
      get tooltip() {
        return csy.isBackground;
      }
    }), null), Wn(() => M.value = r.name), Wn(() => H.value = r.description), w;
  })();
}
xw();
var YWn = class extends at {
  constructor(t, e, n) {
    super(), this._instantiationService = e, this.workspaceContextService = n, this._originalWordWrapSetting = null, this.viewZones = [{
      key: "environmentJson",
      render: OHx,
      when: i => i ? this.workspaceContextService.asRelativePath(i, !1) === ".cursor/environment.json" : !1,
      viewZone: (i, r) => {
        const s = this.getHeightWithResizeObserver(i, "environmentJson", r);
        return {
          afterLineNumber: 0,
          domNode: i,
          afterColumnAffinity: 1,
          get heightInPx() {
            return s();
          }
        };
      }
    }, {
      key: "permissionsJson",
      render: HHx,
      when: i => i ? this.workspaceContextService.asRelativePath(i, !1) === ".cursor/permissions.json" : !1,
      viewZone: (i, r) => {
        const s = this.getHeightWithResizeObserver(i, "permissionsJson", r);
        return {
          afterLineNumber: 0,
          domNode: i,
          afterColumnAffinity: 1,
          get heightInPx() {
            return s();
          }
        };
      }
    }, {
      key: "worktreesJson",
      render: qHx,
      when: i => i ? this.workspaceContextService.asRelativePath(i, !1) === ".cursor/worktrees.json" : !1,
      viewZone: (i, r) => {
        const s = this.getHeightWithResizeObserver(i, "worktreesJson", r);
        return {
          afterLineNumber: 0,
          domNode: i,
          afterColumnAffinity: 1,
          get heightInPx() {
            return s();
          }
        };
      }
    }, {
      key: "mdc",
      render: oWx,
      when: i => !i || vhl(i.path) ? !1 : i.path.endsWith(".mdc"),
      viewZone: (i, r) => {
        const s = this.getHeightWithResizeObserver(i, "mdc", r);
        return {
          afterLineNumber: 0,
          minWidthInPx: 0,
          domNode: i,
          afterColumnAffinity: 1,
          get heightInPx() {
            return s();
          }
        };
      }
    }, {
      key: "subagent",
      render: SWx,
      when: i => {
        if (!i || !vhl(i.path)) return !1;
        const r = i.path.toLowerCase();
        return r.endsWith(".md") || r.endsWith(".mdc") || r.endsWith(".markdown");
      },
      viewZone: (i, r) => {
        const s = this.getHeightWithResizeObserver(i, "subagent", r);
        return {
          afterLineNumber: 0,
          minWidthInPx: 0,
          domNode: i,
          afterColumnAffinity: 1,
          get heightInPx() {
            return s();
          }
        };
      }
    }, {
      key: "cursorDockerfile",
      render: UHx,
      when: i => i ? this.workspaceContextService.asRelativePath(i, !1) === ".cursor/Dockerfile" : !1,
      viewZone: (i, r) => {
        const s = this.getHeightWithResizeObserver(i, "cursorDockerfile", r);
        return {
          afterLineNumber: 0,
          domNode: i,
          afterColumnAffinity: 1,
          get heightInPx() {
            return s();
          }
        };
      }
    }], this.renderDisposables = new Map(), this._editor = t, this._register(this._editor.onDidChangeModel(i => {
      this.onDidChangeModel(i);
    })), this.onDidChangeModel({
      oldModelUrl: null,
      newModelUrl: this._editor.getModel()?.uri ?? null
    });
  }
  static get(t) {
    return t.getContribution(YWn.ID);
  }
  getHeightWithResizeObserver(t, e, n) {
    let i = 0;
    const r = new ResizeObserver(s => {
      for (const o of s) {
        const a = Math.round(o.contentRect.height);
        i !== a && (i = a, this._editor.changeViewZones(l => {
          const c = this.renderDisposables.get(e);
          c && l.layoutZone(c.id);
        }));
      }
    });
    return t.firstElementChild?.firstElementChild && r.observe(t.firstElementChild.firstElementChild), n.add({
      dispose: () => {
        r.disconnect();
      }
    }), () => i + 2;
  }
  dispose() {
    super.dispose(), this.renderDisposables.forEach(t => t.disposableStore.dispose()), this.renderDisposables.clear(), this._originalWordWrapSetting !== null && this._editor.updateOptions({
      wordWrap: this._originalWordWrapSetting
    });
  }
  onDidChangeModel(t) {
    this.handleWordWrapForMdc(t.newModelUrl);
    for (const e of this.viewZones) if (e.when(t.newModelUrl)) {
      const n = this.renderDisposables.get(e.key);
      n && (this._editor.changeViewZones(a => {
        a.removeZone(n.id);
      }), n.disposableStore.dispose(), this.renderDisposables.delete(e.key));
      const i = wi("div.globalEditorViewZone"),
        r = new Pt(),
        s = e.render(i, this._instantiationService, this._editor, this._editor.getModel());
      r.add(s);
      const o = e.viewZone(i, r);
      this._editor.changeViewZones(a => {
        const l = a.addZone(o);
        this.renderDisposables.set(e.key, {
          vz: o,
          disposableStore: r,
          id: l
        });
      });
    } else {
      const n = this.renderDisposables.get(e.key);
      n && (this._editor.changeViewZones(i => {
        i.removeZone(n.id);
      }), n.disposableStore.dispose(), this.renderDisposables.delete(e.key));
    }
  }
  handleWordWrapForMdc(t) {
    const e = t?.path.endsWith(".mdc"),
      n = this._editor.getOption(137);
    e ? (this._originalWordWrapSetting === null && (this._originalWordWrapSetting = n), n !== "on" && this._editor.updateOptions({
      wordWrap: "on"
    })) : this._originalWordWrapSetting !== null && n === "on" && (this._editor.updateOptions({
      wordWrap: this._originalWordWrapSetting
    }), this._originalWordWrapSetting = null);
  }
};
YWn.ID = "globalEditorController", YWn = Ae([F(1, _n), F(2, kr)], YWn), nv(YWn.ID, YWn, 3), sa(), To(), wr(), Iv(), er(), ds(), Ja(), ED(), kt(), jl(), E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), Gd(), Qke(), gsc(), vs(), na(), Sn(), ta(), Xk(), Hm(), RJ(), E(), ut(), Fm(), _i(), Vo(), o_(), E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), Qke(), vs(), na(), Vo(), iCc(), W1(), o_(), E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), Iyt(), vs(), na(), iCc();
var wWx = Ct("<div class=fullscreen-ad-preview-svg>"),
  CWx = Ct("<div class=fullscreen-ad-preview>"),
  TWx = Ct("<img alt class=fullscreen-ad-preview-image>"),
  EWx = Ct("<h2 class=fullscreen-ad-title>"),
  IWx = Ct("<p class=fullscreen-ad-description>"),
  xWx = Ct('<button class=fullscreen-ad-primary><svg width=8 height=8 viewBox="0 0 8 8"fill=none aria-hidden=true><path d="M7.19984 8.79765e-05C7.33318 8.79765e-05 7.43984 0.0534213 7.51984 0.160088C7.62651 0.240088 7.67984 0.346754 7.67984 0.480088V6.08009C7.67984 6.21342 7.62651 6.33342 7.51984 6.44009C7.43984 6.52009 7.33318 6.56009 7.19984 6.56009C7.09318 6.56009 6.98651 6.52009 6.87984 6.44009C6.79984 6.33342 6.75984 6.21342 6.75984 6.08009V1.60009L0.799844 7.56009C0.693177 7.64009 0.573177 7.68009 0.439844 7.68009C0.333177 7.68009 0.22651 7.64009 0.119844 7.56009C0.0398438 7.45342 -0.000156164 7.34675 -0.000156164 7.24009C-0.000156164 7.10675 0.0398438 6.98675 0.119844 6.88009L6.07984 0.920088H1.59984C1.46651 0.920088 1.34651 0.880088 1.23984 0.800088C1.15984 0.693421 1.11984 0.586754 1.11984 0.480088C1.11984 0.346754 1.15984 0.240088 1.23984 0.160088C1.34651 0.0534213 1.46651 8.79765e-05 1.59984 8.79765e-05H7.19984Z"fill=currentColor>'),
  AWx = Ct("<div class=fullscreen-ad-backdrop><div role=dialog aria-modal=true><button class=announcement-modal-close-button aria-label=Close><div></div></button><div class=fullscreen-ad-content><div class=fullscreen-ad-body><div class=fullscreen-ad-actions>"),
  RWx = Ct("<button class=fullscreen-ad-link>");
function dsy() {
  return Ie(S7s, {
    type: "warning",
    size: "small",
    text: "DEV OVERRIDE",
    style: {
      position: "absolute",
      top: "-4px",
      left: "8px",
      transform: "translateY(-100%)",
      "z-index": 1,
      "pointer-events": "none"
    }
  });
}
function PWx(t) {
  try {
    return new URL(t).pathname.endsWith(".svg");
  } catch {
    return !1;
  }
}
var Jpu = new Map();
function MWx(t) {
  const e = Jpu.get(t);
  if (e) return e;
  const n = (async () => {
    try {
      const i = await fetch(t, {
        credentials: "omit",
        mode: "cors"
      });
      if (!i.ok) throw new Error(`Failed to fetch SVG: ${i.status}`);
      return i.text();
    } catch (i) {
      throw Jpu.delete(t), i;
    }
  })();
  return Jpu.set(t, n), n;
}
function DWx(t) {
  if (t instanceof SVGSVGElement) return t;
  const e = t.querySelector("svg");
  return e instanceof SVGSVGElement ? e : null;
}
function NWx(t) {
  let e;
  return jn(() => {
    const n = t.url;
    let i = !1;
    e?.replaceChildren(), (async () => {
      try {
        const r = await MWx(n);
        if (i) return;
        const s = ioe.sanitize(r, {
            USE_PROFILES: {
              svg: !0,
              svgFilters: !0
            },
            RETURN_DOM: !0
          }),
          o = DWx(s);
        if (!o || i) return;
        o.setAttribute("width", "100%"), o.setAttribute("height", "auto"), o.style.display = "block", o.style.userSelect = "text", o.style.pointerEvents = "all", e.replaceChildren(o);
      } catch {
        return;
      }
    })(), Zn(() => {
      i = !0;
    });
  }), (() => {
    var n = wWx(),
      i = e;
    return typeof i == "function" ? td(i, n) : e = n, n;
  })();
}
function LWx(t) {
  return (() => {
    var e = CWx();
    return je(e, Ie(Bt, {
      get when() {
        return PWx(t.url);
      },
      get fallback() {
        return (() => {
          var n = TWx();
          return So(n, "draggable", !1), Wn(() => So(n, "src", t.url)), n;
        })();
      },
      get children() {
        return Ie(NWx, {
          get url() {
            return t.url;
          }
        });
      }
    })), e;
  })();
}