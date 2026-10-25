function Raw(e) {
  const t = Ug(),
    [n, i] = $t(t.get(zti));
  Rn(t.sub(zti, () => i(t.get(zti))));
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
    s = (A, M) => t.set(xaw, {
      [A]: M
    }),
    [o, a] = $t(!1),
    [c, l] = $t(null),
    [u, h] = $t(!1),
    p = async () => {
      try {
        const A = e.model.getValue(),
          M = g(A);
        if (M) {
          const {
            description: D,
            globs: L,
            alwaysApply: O
          } = M;
          let F = "manual";
          return O ? F = "always" : L ? F = "auto" : D && (F = "agent"), bh(() => {
            s("type", F), s("description", D || ""), s("globs", L || ""), s("alwaysApply", O);
          }), !0;
        }
      } catch (A) {
        console.error("[MDCViewZone] Error reading frontmatter", A);
      }
      return !1;
    },
    g = A => {
      const M = {
        description: "",
        globs: "",
        alwaysApply: !1
      };
      try {
        const D = A.split(`
`);
        let L = !1;
        for (const O of D) {
          const F = O.trim();
          if (F === "---") {
            if (L) break;
            L = !0;
            continue;
          }
          if (!L && F.startsWith("alwaysApply:") && (L = !0), !L || !F || F.startsWith("#")) continue;
          const H = F.indexOf(":");
          if (H === -1) continue;
          const B = F.slice(0, H).trim(),
            G = F.slice(H + 1).trim();
          B && G && (B === "alwaysApply" ? M[B] = G === "true" : (B === "description" || B === "globs") && (M[B] = G));
        }
        return M;
      } catch (D) {
        return console.error("[MDCViewZone] Error parsing frontmatter:", D), null;
      }
    };
  sn(() => {
    const A = [],
      M = e.model.onDidChangeContent(() => {
        u() || p();
      });
    A.push(M), Rn(() => {
      A.forEach(D => D.dispose());
    });
  });
  let f, v;
  Rn(() => {
    v?.disconnect();
  }), il(() => {
    if (!f) return;
    const A = () => {
      const M = f?.closest(".monaco-editor");
      if (M) {
        const L = M.querySelector(".monaco-scrollable-element")?.clientWidth ?? M.clientWidth - 24;
        f && (f.style.maxWidth = `${L}px`, f.style.width = `${L}px`);
      }
    };
    requestAnimationFrame(() => {
      A();
      const M = f?.closest(".monaco-editor");
      if (M) {
        const D = M.querySelector(".monaco-scrollable-element");
        v = new ResizeObserver(() => {
          A();
        }), D ? v.observe(D) : v.observe(M);
      }
    });
  }), il(async () => {
    o() || (await p()) && (a(!0), setTimeout(() => {}, 10));
  });
  const b = (A, M) => {
      s(A, M), E();
    },
    y = A => {
      bh(() => {
        s("type", A), s("alwaysApply", A === "always"), A !== "agent" && s("description", ""), A !== "auto" && s("globs", "");
      }), E();
    },
    w = () => {
      const A = [];
      return r.description && A.push(`description: ${r.description}`), r.globs && A.push(`globs: ${r.globs}`), A.push(`alwaysApply: ${r.alwaysApply.toString()}`), A.join(`
`);
    },
    E = () => {
      c() && clearTimeout(c()), l(setTimeout(() => {
        x();
      }, 800));
    };
  Rn(() => {
    c() && clearTimeout(c());
  });
  const x = async () => {
    if (o()) {
      h(!0);
      try {
        const A = w(),
          D = e.model.getValue().split(`
`);
        let L = -1,
          O = -1;
        for (let B = 0; B < D.length; B++) {
          const G = D[B].trim();
          if (G === "---") if (L === -1) L = B;else {
            O = B;
            break;
          }
          (G.startsWith("alwaysApply:") || G.startsWith("description:") || G.startsWith("globs:")) && (L === -1 && (L = B), O = Math.max(O, B));
        }
        let F, H;
        if (L >= 0 && O >= L) {
          let B = O + 1;
          for (; B < D.length && D[B].trim() === "";) B++;
          const G = D.slice(B).join(`
`);
          F = `---
${A}
---
${G.length > 0 ? G : ""}`, H = {
            startLineNumber: 1,
            startColumn: 1,
            endLineNumber: D.length + 1,
            endColumn: 1
          };
        } else F = `---
${A}
---

`, H = {
          startLineNumber: 1,
          startColumn: 1,
          endLineNumber: 1,
          endColumn: 1
        };
        e.model.pushEditOperations([], [{
          text: F,
          range: H
        }], () => null);
      } catch (A) {
        console.error("[MDCViewZone] Error applying frontmatter", A);
      } finally {
        h(!1);
      }
    }
  };
  return (() => {
    var A = _aw(),
      M = A.firstChild,
      D = M.firstChild,
      L = D.firstChild,
      O = L.nextSibling,
      F = f;
    return typeof F == "function" ? ou(F, A) : f = A, Fe(L, _e(Law, {
      get value() {
        return r.type;
      },
      onChange: H => y(H)
    })), Fe(O, _e(Dt, {
      get when() {
        return r.type === "manual";
      },
      get children() {
        var H = faw(),
          B = H.firstChild;
        return B.disabled = !0, H;
      }
    }), null), Fe(O, _e(Dt, {
      get when() {
        return r.type === "agent";
      },
      get children() {
        return _e(Maw, {
          label: "",
          get value() {
            return r.description;
          },
          placeholder: "Describe the tasks this rule is helpful for...",
          onInput: H => b("description", H),
          info: ""
        });
      }
    }), null), Fe(O, _e(Dt, {
      get when() {
        return r.type === "auto";
      },
      get children() {
        return _e(Daw, {
          label: "",
          get value() {
            return r.globs;
          },
          placeholder: "*.tsx, src/config/**/*.json, *Test.cpp, ...",
          onInput: H => b("globs", H),
          info: "",
          get ruleUri() {
            return e.model.uri;
          }
        });
      }
    }), null), Fe(O, _e(Dt, {
      get when() {
        return r.type === "always";
      },
      get children() {
        var H = vaw(),
          B = H.firstChild;
        return B.disabled = !0, H;
      }
    }), null), A;
  })();
}
var Maw = e => (() => {
    var t = baw(),
      n = t.firstChild;
    return Fe(t, _e(Dt, {
      get when() {
        return e.label || e.info;
      },
      get children() {
        var i = Ijm();
        return Fe(i, _e(Dt, {
          get when() {
            return e.label;
          },
          get children() {
            var r = Tjm();
            return Fe(r, () => e.label), r;
          }
        }), null), Fe(i, _e(Dt, {
          get when() {
            return e.info;
          },
          get children() {
            return _e(a9a, {
              get text() {
                return e.info;
              },
              get children() {
                return Ejm();
              }
            });
          }
        }), null), i;
      }
    }), n), n.addEventListener("input", i => e.onInput(i.target.value)), Dn(i => {
      var r = e.placeholder,
        s = e.disabled;
      return r !== i.e && Bs(n, "placeholder", i.e = r), s !== i.t && (n.disabled = i.t = s), i;
    }, {
      e: void 0,
      t: void 0
    }), Dn(() => n.value = e.value || ""), t;
  })(),
  Daw = e => {
    let t;
    const [n, i] = $t([]),
      r = xr();
    sn(() => {
      e.value && i(e.value.split(",").map(l => l.trim()).filter(Boolean));
    });
    const s = l => {
      const u = l.trim();
      if (u) {
        const h = [...n(), u];
        i(h), e.onInput(h.join(",")), t.value = "";
      }
    };
    sn(() => {
      const l = e.onInput,
        u = r.commandService.onWillExecuteCommand(h => {
          if (h.commandId === "workbench.action.files.save") {
            const p = n(),
              g = t?.value.trim();
            g && (l([...p, g].join(",")), t.value = "");
          }
        });
      Rn(() => {
        u.dispose();
      });
    });
    const o = l => {
        if (l.key === "Enter" && t?.value.trim() && s(t.value), l.key === "Backspace" && t?.value === "" && n().length > 0) {
          const u = n().slice(0, -1);
          i(u), e.onInput(u.join(",")), l.preventDefault();
        }
      },
      a = l => {
        const u = l.target.value;
        (u.endsWith(" ") || u.endsWith(",") || u.endsWith("	")) && (s(u.slice(0, -1)), l.preventDefault());
      },
      c = l => {
        const u = n().filter((h, p) => p !== l);
        i(u), e.onInput(u.join(","));
      };
    return (() => {
      var l = yaw(),
        u = l.firstChild,
        h = u.firstChild;
      Fe(l, _e(Dt, {
        get when() {
          return e.label || e.info;
        },
        get children() {
          var g = Ijm();
          return Fe(g, _e(Dt, {
            get when() {
              return e.label;
            },
            get children() {
              var f = Tjm();
              return Fe(f, () => e.label), f;
            }
          }), null), Fe(g, _e(Dt, {
            get when() {
              return e.info;
            },
            get children() {
              return _e(a9a, {
                get text() {
                  return e.info;
                },
                get children() {
                  return Ejm();
                }
              });
            }
          }), null), g;
        }
      }), u), Fe(u, _e(Nm, {
        get each() {
          return n();
        },
        children: (g, f) => _e(Paw, {
          glob: g,
          get ruleUri() {
            return e.ruleUri;
          },
          onRemove: () => c(f())
        })
      }), h), h.addEventListener("blur", g => s(g.target.value)), h.addEventListener("input", a), h.addEventListener("keydown", o);
      var p = t;
      return typeof p == "function" ? ou(p, h) : t = h, Dn(g => {
        var f = n().length > 0 ? "" : e.placeholder,
          v = e.disabled;
        return f !== g.e && Bs(h, "placeholder", g.e = f), v !== g.t && (h.disabled = g.t = v), g;
      }, {
        e: void 0,
        t: void 0
      }), l;
    })();
  },
  Paw = e => {
    const t = xr(),
      [n, i] = $t(!0);
    return sn(async () => {
      const r = await t.cursorRulesService.doesGlobMatchAnyFiles(e.glob, e.ruleUri);
      i(r);
    }), (() => {
      var r = kaw(),
        s = r.firstChild;
      return Fe(r, _e(Dt, {
        get when() {
          return !n();
        },
        get fallback() {
          return (() => {
            var o = waw();
            return Fe(o, () => e.glob), o;
          })();
        },
        get children() {
          return _e(a9a, {
            text: "This glob pattern doesn't match any files in the workspace",
            get children() {
              var o = Saw();
              return Fe(o, () => e.glob), o;
            }
          });
        }
      }), s), s.addEventListener("click", o => {
        o.stopPropagation(), e.onRemove();
      }), Dn(() => Ki(s, `mdc-view-zone__pill-close ${Ft.asClassName(Oe.close)}`)), r;
    })();
  },
  Law = e => {
    const [t, n] = $t(!1);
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
      s = () => r.find(a => a.value === e.value);
    sn(() => {
      if (t()) {
        const a = c => {
          i && !i.contains(c.target) && n(!1);
        };
        document.addEventListener("mousedown", a), Rn(() => document.removeEventListener("mousedown", a));
      }
    });
    const o = a => {
      e.onChange(a), n(!1);
    };
    return (() => {
      var a = Taw(),
        c = a.firstChild,
        l = c.firstChild,
        u = l.nextSibling,
        h = i;
      return typeof h == "function" ? ou(h, a) : i = a, c.addEventListener("click", () => n(!t())), Fe(l, () => s()?.label), Fe(a, _e(Dt, {
        get when() {
          return t();
        },
        get children() {
          var p = Caw();
          return Fe(p, _e(Nm, {
            each: r,
            children: g => (() => {
              var f = Iaw(),
                v = f.firstChild,
                b = v.firstChild,
                y = b.firstChild;
              return f.addEventListener("click", () => o(g.value)), Fe(y, () => g.label), Fe(v, _e(Dt, {
                get when() {
                  return g.description;
                },
                get children() {
                  var w = Eaw();
                  return Fe(w, () => g.description), w;
                }
              }), null), Dn(() => Ki(f, `mdc-custom-dropdown__option ${g.value === e.value ? "mdc-custom-dropdown__option--selected" : ""}`)), f;
            })()
          })), p;
        }
      }), null), Dn(() => Ki(u, `mdc-custom-dropdown__trigger-icon ${Ft.asClassName(t() ? Oe.chevronUp : Oe.chevronDown)}`)), a;
    })();
  };
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Hf(), Si(), ga(), Ls(), Ar(), _0(), I(), Ve(), Ve(), Ve(), mi(), ti(), v0(), ho(), nIe();
var Naw = Et("<div class=subagent-model-picker__shell>");
function Oaw(e, t) {
  for (const n of e) for (const i of n.variants ?? []) if (i.variantStringRepresentation === t) return {
    modelId: n.name,
    count: 1,
    parameters: i.parameterValues.map(r => ({
      id: r.id,
      value: r.value
    }))
  };
}
function Faw(e, t) {
  const n = t.trim();
  if (n === "" || n.toLowerCase() === Lxe) return {
    modelId: Lxe,
    count: 1,
    parameters: []
  };
  const i = Oaw(e, n);
  if (i !== void 0) return i;
  const r = nQf(n);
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
function Baw(e, t) {
  if (t.modelId === Lxe) return Lxe;
  const n = e.find(r => r.name === t.modelId);
  return !n || n.parameterDefinitions.length === 0 ? t.modelId : n?.variants?.find(r => r.parameterValues.length !== t.parameters.length ? !1 : r.parameterValues.every(s => t.parameters.some(o => o.id === s.id && o.value === s.value)))?.variantStringRepresentation ?? tQf(t.modelId, t.parameters);
}
function Uaw(e) {
  const t = e.clientDisplayName ?? e.name,
    n = e.inputboxShortModelName ?? t;
  return {
    name: e.name,
    defaultOn: !0,
    clientDisplayName: t,
    inputboxShortModelName: n,
    namedModelSectionIndex: e.namedModelSectionIndex,
    parameterDefinitions: [],
    tooltipData: e.tooltipData,
    tooltipDataForMaxMode: e.tooltipDataForMaxMode,
    variants: [{
      parameterValues: [],
      displayName: t,
      displayNameOutsidePicker: n,
      isMaxMode: !1,
      isDefaultNonMaxConfig: !0
    }],
    supportsMaxMode: e.supportsMaxMode
  };
}
function $aw(e) {
  const t = xr(),
    {
      seenNewParameterValueKeys: n,
      onMarkNewParameterValueSeen: i,
      selectedDismissibleModelBadgeKeys: r,
      onMarkDismissibleModelBadgeSelected: s
    } = ksa(t.storageService),
    o = He(() => {
      const h = t.aiSettingsService.getAvailableModelsReactiveWithStatus({
          filterBlockedModels: !0
        }),
        p = new Map(h.map(y => [y.name, y])),
        f = t.modelConfigService.getAvailableDefaultModels().filter(y => y.name !== "default" && p.has(y.name)),
        v = new Set(f.map(y => y.name)),
        b = h.filter(y => y.name !== "default" && !v.has(y.name)).map(Uaw);
      return [G6m, ...f, ...b];
    }),
    a = He(() => [Faw(o(), e.value)]),
    c = He(() => {
      const [h] = a();
      if (!h) return Lxe;
      const p = h.parameters.map(g => `${g.id}=${g.value}`).join("|");
      return `${h.modelId}:${p}`;
    }),
    l = He(() => {
      const h = t.modelConfigService.getAllModelParameterPreferences(),
        p = {};
      for (const [g, f] of Object.entries(h)) p[g] = f?.parameters;
      return p;
    }),
    u = h => {
      const [p] = h;
      if (!p) return;
      const g = Baw(o(), p);
      g !== e.value && e.onChange(g);
    };
  return (() => {
    var h = Naw();
    return Fe(h, _e(aj, {
      reactComponent: KSr,
      get reactProps() {
        return {
          models: o(),
          initialSelections: a(),
          initialAutoMode: !1,
          initialMaxMode: !1,
          onSelectionChange: u,
          onAutoModeChange: () => {},
          onMaxModeChange: () => {},
          onParameterPreferencesChange: (p, g) => t.modelConfigService.setModelParameterPreferences(p, g),
          savedModelParameters: l(),
          seenNewParameterValueKeys: n(),
          onMarkNewParameterValueSeen: i,
          selectedDismissibleModelBadgeKeys: r(),
          onMarkDismissibleModelBadgeSelected: s,
          placement: e.placement ?? "bottom-start",
          enableMultiModel: !1,
          initialMultiModelMode: !1,
          maxModelCount: 1,
          pickerResetKey: c(),
          onClearParameterPreferences: p => t.modelConfigService.clearModelParameterPreferences(p),
          hideAutoToggle: !0,
          maxModeControlPolicy: g7n({
            hideMaxToggle: !0,
            isLocalMode: !1,
            isMaxModeRequired: !1,
            shouldConfirmMaxMode: !1
          }),
          showMaxBadgeInTrigger: !1,
          triggerAppearance: "input-shell",
          displayConfiguration: t.modelConfigService.getModelPickerDisplayConfiguration()
        };
      },
      style: {
        display: "contents"
      },
      get portalRoot() {
        return t.portalElement;
      }
    })), h;
  })();
}
kB();
var Haw = Et("<span class=subagent-view-zone__help-icon><span>"),
  Waw = Et('<div class=subagent-view-zone><div class=subagent-view-zone__content><div class=subagent-view-zone__row><div class="subagent-view-zone__field subagent-view-zone__field--name"><label class=subagent-view-zone__label>Name</label><input type=text class=subagent-view-zone__input placeholder="Subagent name"></div><div class="subagent-view-zone__field subagent-view-zone__field--model"><label class=subagent-view-zone__label>Model</label></div></div><div class=subagent-view-zone__row><div class="subagent-view-zone__field subagent-view-zone__field--description"><label class=subagent-view-zone__label>Description</label><input type=text class=subagent-view-zone__input placeholder="What this subagent specializes in..."></div></div><div class="subagent-view-zone__row subagent-view-zone__row--toggles"><label class=subagent-view-zone__toggle-label><span>Read-only</span></label><label class=subagent-view-zone__toggle-label><span>Background'),
  Kti = To({
    name: "",
    description: "",
    model: "inherit",
    readonly: !1,
    isBackground: !1
  }),
  Gaw = To(null, (e, t, n) => {
    const i = e(Kti);
    Object.entries(n).every(([r, s]) => Object.is(i[r], s)) || t(Kti, {
      ...i,
      ...n
    });
  }),
  xjm = {
    readonly: "When enabled, this subagent cannot modify files. Useful for analysis or review tasks.",
    isBackground: "When enabled, this subagent runs in the background by default unless overridden in the Task tool call."
  };
function Ajm(e) {
  const {
    showHover: t,
    hideHover: n
  } = SB(0);
  let i;
  const r = () => {
    i && t({
      content: e.tooltip,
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
    var s = Haw(),
      o = s.firstChild;
    MA(s, "mouseleave", n), s.addEventListener("mouseenter", r);
    var a = i;
    return typeof a == "function" ? ou(a, s) : i = s, Dn(() => Ki(o, Ft.asClassName(Oe.question))), s;
  })();
}
function jaw(e, t, n, i) {
  return IS(() => _e(Dt, {
    when: i,
    children: r => _e(Vaw, {
      get model() {
        return r();
      }
    })
  }), e, t);
}
function Vaw(e) {
  const t = Ug(),
    [n, i] = $t(t.get(Kti));
  Rn(t.sub(Kti, () => i(t.get(Kti))));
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
    s = (A, M) => t.set(Gaw, {
      [A]: M
    }),
    [o, a] = $t(!1),
    [c, l] = $t(null),
    [u, h] = $t(!1),
    p = () => {
      const A = e.model.uri.path.replace(/\\/g, "/"),
        M = du(A);
      return M.endsWith(".md") ? M.slice(0, -3) : M.endsWith(".mdc") ? M.slice(0, -4) : M.endsWith(".markdown") ? M.slice(0, -9) : M;
    },
    g = A => {
      const M = A.trim();
      return M.startsWith('"') && M.endsWith('"') || M.startsWith("'") && M.endsWith("'") ? M.slice(1, -1) : M;
    },
    f = A => {
      try {
        const M = ry(A);
        let D = !1,
          L = !1;
        const O = {
          name: "",
          description: "",
          model: "",
          readonly: !1,
          isBackground: !1
        };
        for (let F = 0; F < M.length; F++) {
          const H = M[F].trim();
          if (H === "---") {
            if (!L) {
              L = !0, D = !0;
              continue;
            }
            break;
          }
          if (!D || !H || H.startsWith("#")) continue;
          const B = H.indexOf(":");
          if (B === -1) continue;
          const G = H.slice(0, B).trim().toLowerCase(),
            j = g(H.slice(B + 1));
          G && (G === "name" ? O.name = j : G === "description" ? O.description = j : G === "model" ? O.model = j : G === "readonly" ? O.readonly = j.toLowerCase() === "true" : G === "is_background" && (O.isBackground = j.toLowerCase() === "true"));
        }
        return O;
      } catch {
        return null;
      }
    },
    v = () => {
      try {
        const A = e.model.getValue(),
          M = f(A);
        if (M) return bh(() => {
          s("name", M.name || p()), s("description", M.description || ""), s("model", M.model || "inherit"), s("readonly", M.readonly), s("isBackground", M.isBackground);
        }), !0;
      } catch (A) {
        console.error("[SubagentViewZone] Error reading frontmatter", A);
      }
      return !1;
    };
  sn(() => {
    const A = [],
      M = e.model.onDidChangeContent(() => {
        u() || v();
      });
    A.push(M), Rn(() => {
      A.forEach(D => D.dispose());
    });
  });
  let b, y;
  Rn(() => {
    y?.disconnect();
  }), il(() => {
    if (!b) return;
    const A = () => {
      const M = b?.closest(".monaco-editor");
      if (M) {
        const L = M.querySelector(".monaco-scrollable-element")?.clientWidth ?? M.clientWidth - 24;
        b && (b.style.maxWidth = `${L}px`, b.style.width = `${L}px`);
      }
    };
    requestAnimationFrame(() => {
      A();
      const M = b?.closest(".monaco-editor");
      if (M) {
        const D = M.querySelector(".monaco-scrollable-element");
        y = new ResizeObserver(() => {
          A();
        }), D ? y.observe(D) : y.observe(M);
      }
    });
  }), o() || (v() || s("name", p()), a(!0));
  const w = () => {
    c() && clearTimeout(c()), l(setTimeout(() => {
      x();
    }, 800));
  };
  Rn(() => {
    c() && clearTimeout(c());
  });
  function E(A, M) {
    s(A, M), w();
  }
  const x = async () => {
    if (o()) {
      h(!0);
      try {
        const A = e.model.getValue(),
          M = e.model.getEOL(),
          D = ry(A),
          L = D[0]?.trim() === "---";
        let O = -1;
        if (L) {
          for (let Y = 1; Y < D.length; Y++) if (D[Y].trim() === "---") {
            O = Y;
            break;
          }
        }
        const F = r.name || p(),
          H = r.model || "inherit",
          B = r.description || "",
          G = r.readonly,
          j = r.isBackground,
          q = Y => {
            const Z = Y.filter(X => {
              const K = X.trim();
              if (!K || K.startsWith("#")) return !0;
              const Q = K.split(":", 1)[0]?.trim().toLowerCase();
              return Q !== "name" && Q !== "model" && Q !== "description" && Q !== "readonly" && Q !== "is_background";
            });
            return Z.push(`name: ${F}`), Z.push(`model: ${H}`), B.trim().length > 0 && Z.push(`description: ${B.trim()}`), G && Z.push("readonly: true"), j && Z.push("is_background: true"), Z;
          };
        let z;
        if (L && O !== -1) {
          const Y = D.slice(1, O),
            Z = q(Y),
            X = D.slice(O + 1).join(M);
          z = `---${M}${Z.join(M)}${M}---${M}${X}`;
        } else {
          const Y = [`name: ${F}`, `model: ${H}`];
          B.trim().length > 0 && Y.push(`description: ${B.trim()}`), G && Y.push("readonly: true"), j && Y.push("is_background: true"), z = `${`---${M}${Y.join(M)}${M}---${M}${M}`}${A}`;
        }
        e.model.pushEditOperations([], [{
          text: z,
          range: {
            startLineNumber: 1,
            startColumn: 1,
            endLineNumber: D.length + 1,
            endColumn: 1
          }
        }], () => null);
      } catch (A) {
        console.error("[SubagentViewZone] Error applying frontmatter", A);
      } finally {
        h(!1);
      }
    }
  };
  return (() => {
    var A = Waw(),
      M = A.firstChild,
      D = M.firstChild,
      L = D.firstChild,
      O = L.firstChild,
      F = O.nextSibling,
      H = L.nextSibling,
      B = H.firstChild,
      G = D.nextSibling,
      j = G.firstChild,
      q = j.firstChild,
      z = q.nextSibling,
      Y = G.nextSibling,
      Z = Y.firstChild,
      X = Z.firstChild,
      K = Z.nextSibling,
      Q = K.firstChild,
      te = b;
    return typeof te == "function" ? ou(te, A) : b = A, F.addEventListener("input", ee => E("name", ee.currentTarget.value)), Fe(H, _e($aw, {
      get value() {
        return r.model;
      },
      onChange: ee => E("model", ee)
    }), null), z.addEventListener("input", ee => E("description", ee.currentTarget.value)), Fe(Z, _e(Vjn, {
      isSelected: () => r.readonly,
      onClick: () => E("readonly", !r.readonly)
    }), X), Fe(Z, _e(Ajm, {
      get tooltip() {
        return xjm.readonly;
      }
    }), null), Fe(K, _e(Vjn, {
      isSelected: () => r.isBackground,
      onClick: () => E("isBackground", !r.isBackground)
    }), Q), Fe(K, _e(Ajm, {
      get tooltip() {
        return xjm.isBackground;
      }
    }), null), Dn(() => F.value = r.name), Dn(() => z.value = r.description), A;
  })();
}
NC();
var man = class extends Ee {
  constructor(e, t, n) {
    super(), this._instantiationService = t, this.workspaceContextService = n, this._originalWordWrapSetting = null, this.viewZones = [{
      key: "environmentJson",
      render: raw,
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
      render: uaw,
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
      render: paw,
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
      render: Aaw,
      when: i => !i || XIo(i.path) ? !1 : i.path.endsWith(".mdc"),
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
      render: jaw,
      when: i => {
        if (!i || !XIo(i.path)) return !1;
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
      render: aaw,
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
    }], this.renderDisposables = new Map(), this._editor = e, this._register(this._editor.onDidChangeModel(i => {
      this.onDidChangeModel(i);
    })), this.onDidChangeModel({
      oldModelUrl: null,
      newModelUrl: this._editor.getModel()?.uri ?? null
    });
  }
  static get(e) {
    return e.getContribution(man.ID);
  }
  getHeightWithResizeObserver(e, t, n) {
    let i = 0;
    const r = new ResizeObserver(s => {
      for (const o of s) {
        const a = Math.round(o.contentRect.height);
        i !== a && (i = a, this._editor.changeViewZones(c => {
          const l = this.renderDisposables.get(t);
          l && c.layoutZone(l.id);
        }));
      }
    });
    return e.firstElementChild?.firstElementChild && r.observe(e.firstElementChild.firstElementChild), n.add({
      dispose: () => {
        r.disconnect();
      }
    }), () => i + 2;
  }
  dispose() {
    super.dispose(), this.renderDisposables.forEach(e => e.disposableStore.dispose()), this.renderDisposables.clear(), this._originalWordWrapSetting !== null && this._editor.updateOptions({
      wordWrap: this._originalWordWrapSetting
    });
  }
  onDidChangeModel(e) {
    this.handleWordWrapForMdc(e.newModelUrl);
    for (const t of this.viewZones) if (t.when(e.newModelUrl)) {
      const n = this.renderDisposables.get(t.key);
      n && (this._editor.changeViewZones(a => {
        a.removeZone(n.id);
      }), n.disposableStore.dispose(), this.renderDisposables.delete(t.key));
      const i = ze("div.globalEditorViewZone"),
        r = new We(),
        s = t.render(i, this._instantiationService, this._editor, this._editor.getModel());
      r.add(s);
      const o = t.viewZone(i, r);
      this._editor.changeViewZones(a => {
        const c = a.addZone(o);
        this.renderDisposables.set(t.key, {
          vz: o,
          disposableStore: r,
          id: c
        });
      });
    } else {
      const n = this.renderDisposables.get(t.key);
      n && (this._editor.changeViewZones(i => {
        i.removeZone(n.id);
      }), n.disposableStore.dispose(), this.renderDisposables.delete(t.key));
    }
  }
  handleWordWrapForMdc(e) {
    const t = e?.path.endsWith(".mdc"),
      n = this._editor.getOption(137);
    t ? (this._originalWordWrapSetting === null && (this._originalWordWrapSetting = n), n !== "on" && this._editor.updateOptions({
      wordWrap: "on"
    })) : this._originalWordWrapSetting !== null && n === "on" && (this._editor.updateOptions({
      wordWrap: this._originalWordWrapSetting
    }), this._originalWordWrapSetting = null);
  }
};
man.ID = "globalEditorController", man = re([C(1, wt), C(2, ei)], man), vp(man.ID, man, 3), ms(), pr(), di(), ep(), Vn(), wi(), Na(), DI(), nt(), us(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), fm(), LTe(), Si(), Ar(), Qt(), eo(), Yy(), qp(), fz(), I(), Ve(), Hf(), ti(), ho(), b_(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), LTe(), Si(), Ar(), ho(), I(), Ve(), Ve(), Ve(), Ve();
var qaw = Et("<span>"),
  Rjm = e => (() => {
    var t = qaw();
    return Boe(t, Fk(e, {
      get class() {
        return `cursor-badge cursor-badge-${e.type ?? "default"} cursor-badge-${e.size ?? "medium"} ${e.class}`;
      },
      get style() {
        return e.style;
      }
    }), !1, !0), Fe(t, () => e.text, null), Fe(t, () => e.children, null), t;
  })();
Jw(), b_(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), t3t(), Si(), Ar();
var zaw = Et("<div class=fullscreen-ad-preview-svg>"),
  Kaw = Et("<div class=fullscreen-ad-preview>"),
  Yaw = Et("<img alt class=fullscreen-ad-preview-image>"),
  Xaw = Et("<h2 class=fullscreen-ad-title>"),
  Zaw = Et("<p class=fullscreen-ad-description>"),
  Qaw = Et('<button class=fullscreen-ad-primary><svg width=8 height=8 viewBox="0 0 8 8"fill=none aria-hidden=true><path d="M7.19984 8.79765e-05C7.33318 8.79765e-05 7.43984 0.0534213 7.51984 0.160088C7.62651 0.240088 7.67984 0.346754 7.67984 0.480088V6.08009C7.67984 6.21342 7.62651 6.33342 7.51984 6.44009C7.43984 6.52009 7.33318 6.56009 7.19984 6.56009C7.09318 6.56009 6.98651 6.52009 6.87984 6.44009C6.79984 6.33342 6.75984 6.21342 6.75984 6.08009V1.60009L0.799844 7.56009C0.693177 7.64009 0.573177 7.68009 0.439844 7.68009C0.333177 7.68009 0.22651 7.64009 0.119844 7.56009C0.0398438 7.45342 -0.000156164 7.34675 -0.000156164 7.24009C-0.000156164 7.10675 0.0398438 6.98675 0.119844 6.88009L6.07984 0.920088H1.59984C1.46651 0.920088 1.34651 0.880088 1.23984 0.800088C1.15984 0.693421 1.11984 0.586754 1.11984 0.480088C1.11984 0.346754 1.15984 0.240088 1.23984 0.160088C1.34651 0.0534213 1.46651 8.79765e-05 1.59984 8.79765e-05H7.19984Z"fill=currentColor>'),
  Jaw = Et("<div class=fullscreen-ad-backdrop><div role=dialog aria-modal=true><button class=announcement-modal-close-button aria-label=Close><div></div></button><div class=fullscreen-ad-content><div class=fullscreen-ad-body><div class=fullscreen-ad-actions>"),
  ecw = Et("<button class=fullscreen-ad-link>");
function Mjm() {
  return _e(Rjm, {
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
function tcw(e) {
  try {
    return new URL(e).pathname.endsWith(".svg");
  } catch {
    return !1;
  }
}
var c9a = new Map();
function ncw(e) {
  const t = c9a.get(e);
  if (t) return t;
  const n = (async () => {
    try {
      const i = await fetch(e, {
        credentials: "omit",
        mode: "cors"
      });
      if (!i.ok) throw new Error(`Failed to fetch SVG: ${i.status}`);
      return i.text();
    } catch (i) {
      throw c9a.delete(e), i;
    }
  })();
  return c9a.set(e, n), n;
}
function icw(e) {
  if (e instanceof SVGSVGElement) return e;
  const t = e.querySelector("svg");
  return t instanceof SVGSVGElement ? t : null;
}
function rcw(e) {
  let t;
  return sn(() => {
    const n = e.url;
    let i = !1;
    t?.replaceChildren(), (async () => {
      try {
        const r = await ncw(n);
        if (i) return;
        const s = aue.sanitize(r, {
            USE_PROFILES: {
              svg: !0,
              svgFilters: !0
            },
            RETURN_DOM: !0
          }),
          o = icw(s);
        if (!o || i) return;
        o.setAttribute("width", "100%"), o.setAttribute("height", "auto"), o.style.display = "block", o.style.userSelect = "text", o.style.pointerEvents = "all", t.replaceChildren(o);
      } catch {
        return;
      }
    })(), Rn(() => {
      i = !0;
    });
  }), (() => {
    var n = zaw(),
      i = t;
    return typeof i == "function" ? ou(i, n) : t = n, n;
  })();
}