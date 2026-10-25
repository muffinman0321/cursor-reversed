function KMv(t) {
  const e = as(),
    n = 12,
    i = Hp();
  i.set(ZMs, !0), i.set(JMs, 19), i.set(eDs, null), i.set(tDs, void 0);
  const r = ja(i, ZMs),
    s = ja(i, JMs),
    o = S => i.set(ZMs, S),
    a = S => i.set(JMs, S),
    l = Pbt(() => (() => {
      var S = ric();
      return S.style.setProperty("width", "100%"), S.style.setProperty("height", "100%"), S.style.setProperty("box-sizing", "border-box"), S;
    })())(),
    c = vt(() => t.text.split(`
`)),
    u = vt(() => t.wrapLines ? c().length > t.wrapLines : !1),
    d = ja(i, eDs),
    h = S => i.set(eDs, S),
    p = ja(i, tDs),
    f = S => i.set(tDs, S);
  let g = 0;
  const _ = ({
    editor: S,
    override: k,
    skipLayout: w
  }) => {
    if (!S) return;
    const T = S.getDomNode();
    if (!T) return;
    const I = S.getModel()?.getLineCount() || 1,
      A = S.getBottomForLineNumber(I);
    (g !== A || k) && (f(A), g = A, T.style.height = `${A}px`, w || S.layout());
  };
  jn(() => {
    const S = d();
    if (t.autoHeightForModelChanges && S) {
      const k = S?.onDidChangeModelContent(() => {
        _({
          editor: S,
          override: !1,
          skipLayout: !1
        });
      });
      Zn(() => {
        k && k.dispose();
      });
    }
    if (t.autoHeightForWordWrap && S) {
      const k = S?.onDidLayoutChange(() => {
        _({
          editor: S,
          override: !1,
          skipLayout: !0
        });
      });
      Zn(() => {
        k && k.dispose();
      });
    }
  }), jn(q_(() => t.editable, S => {
    const k = d();
    k && k.updateOptions({
      readOnly: !S
    });
  }));
  const b = vt(() => t.isVisible ?? !0);
  jn(() => {
    if (!d() && b()) {
      let k = function () {
        let M = "abcdefghijklmnopqrstuvwxyz",
          N = "";
        for (let O = 0; O < 10; O++) N += M.charAt(Math.floor(Math.random() * M.length));
        return N;
      };
      var S = k;
      const w = {
          ...Ole.getEditorOptions(e.configurationService),
          disableLayerHinting: !0,
          ...t.nonReactiveEditorOptions,
          readOnly: !t.editable
        },
        T = e.instantiationService.createInstance(Ole, l, w, {
          overwriteIsSimpleWidget: t.isSimpleWidget
        }),
        I = e.languageService.createByLanguageNameOrFilepathOrFirstLine(t.language ?? null, t.resourceForLanguage ?? null, void 0);
      let A = st.parse(`aichat-code-block-anysphere://${k()}`);
      const P = e.modelService.createModel(c().join(`
`), I, A, !0, !0, !1);
      T.setModel(P), a(T.getOptions().get(54) + 6), h(T), t.setEditor && t.setEditor(T);
    } else if (d()) {
      const k = d()?.getModel();
      if (k) {
        const w = k.getValue(),
          T = c().join(`
`);
        T.startsWith(w) ? k.applyEdits([{
          range: {
            startLineNumber: k.getLineCount(),
            startColumn: k.getLineMaxColumn(k.getLineCount()),
            endLineNumber: k.getLineCount(),
            endColumn: k.getLineMaxColumn(k.getLineCount())
          },
          text: T.slice(w.length),
          forceMoveMarkers: !0
        }]) : k.setValue(T);
        const I = k.getLanguageId(),
          A = e.languageService.createByLanguageNameOrFilepathOrFirstLine(t.language ?? null, t.resourceForLanguage ?? null, void 0);
        I !== A.languageId && k.setLanguage(A);
      }
    }
  }), jn(() => {
    const S = d();
    S && (r() ? u() && (S.updateOptions({
      scrollbar: {
        vertical: "hidden",
        verticalScrollbarSize: 0,
        horizontal: "hidden",
        handleMouseWheel: !1,
        alwaysConsumeMouseWheel: !1,
        horizontalScrollbarSize: 0
      }
    }), S.setScrollTop(0), S.setScrollLeft(0)) : S.updateOptions({
      scrollbar: {
        vertical: "auto",
        verticalScrollbarSize: 10,
        horizontal: "auto",
        handleMouseWheel: !0,
        alwaysConsumeMouseWheel: !0,
        horizontalScrollbarSize: 10
      }
    }));
  }), jn(() => {
    const S = t.setEditor;
    Zn(() => {
      const k = d();
      k && (k.getModel()?.dispose(), k.dispose(), S && S(null));
    });
  }), jn(() => {
    const S = d(),
      k = t.highlightLines;
    if (S && k?.length) {
      const w = S.getModel();
      if (!w) return;
      const T = {
          isWholeLine: !0,
          className: "highlighted-line-background",
          description: "Highlighted line",
          stickiness: 1
        },
        I = k.map(A => ({
          range: {
            startLineNumber: A,
            startColumn: 1,
            endLineNumber: A,
            endColumn: 1
          },
          options: T
        }));
      w.deltaDecorations([], I);
    }
  }), jn(() => {
    const S = d();
    if (S && t.scrollOnlyWhenFocused) {
      const k = S.onDidFocusEditorWidget(() => {
          S.updateOptions({
            scrollbar: {
              vertical: "visible",
              horizontal: "visible",
              handleMouseWheel: !0
            }
          });
        }),
        w = S.onDidBlurEditorWidget(() => {
          S.updateOptions({
            scrollbar: {
              vertical: "hidden",
              horizontal: "hidden",
              handleMouseWheel: !1
            }
          });
        });
      S.updateOptions({
        scrollbar: {
          vertical: "hidden",
          horizontal: "hidden",
          handleMouseWheel: !1
        }
      }), Zn(() => {
        k.dispose(), w.dispose();
      });
    }
  }), jn(() => {
    const S = d();
    if (!S || !t.onFocus || !t.onBlur) return;
    const k = t.onFocus,
      w = t.onBlur,
      T = S.onDidFocusEditorWidget(() => {
        k?.();
      }),
      I = S.onDidBlurEditorWidget(() => {
        w?.();
      });
    Zn(() => {
      T.dispose(), I.dispose();
    });
  }), jn(() => {
    const S = d();
    if (!S || !t.onTextChange) return;
    const k = t.onTextChange,
      w = () => {
        const I = S.getValue();
        k?.(I);
      },
      T = S.onDidChangeModelContent(w);
    Zn(() => {
      T.dispose();
    });
  }), jn(() => {
    const S = d();
    if (!S || !t.onKeyDown) return;
    const k = t.onKeyDown,
      w = S.onKeyDown(T => {
        k?.(T, S);
      });
    Zn(() => {
      w.dispose();
    });
  });
  const y = vt(() => {
    if (d()) return t.style && "height" in t.style ? t.style.height : p() ? `${p()}px` : t.wrapLines ? u() ? r() ? `${s() * n}px` : `${s() * Math.min(c().length + 1, t.wrapLines) + 10}px` : `${s() * c().length + 10}px` : `${s() * (c().length + 1) + 10}px`;
    const k = c().length || 1,
      w = s(),
      P = Math.round(w * 1.2) * k + 8;
    return t.wrapLines ? u() ? r() ? `${Math.round(s() * 1.2 * n + 8)}px` : `${Math.round(s() * 1.2 * Math.min(k + 1, t.wrapLines) + 8)}px` : `${P}px` : `${P}px`;
  });
  return (() => {
    var S = ric();
    S.addEventListener("mouseleave", () => t.onMouseLeave?.()), S.addEventListener("mouseenter", () => t.onMouseEnter?.());
    var k = t.setContainerRef;
    return typeof k == "function" ? td(k, S) : t.setContainerRef = S, je(S, l, null), je(S, Ie(Bt, {
      get when() {
        return u();
      },
      get children() {
        var w = YMv();
        return w.addEventListener("click", () => {
          o(!r());
        }), je(w, Ie(o2, {
          get children() {
            return [Ie(Up, {
              get when() {
                return r();
              },
              get children() {
                var T = sic();
                return Wn(() => Lr(T, ni.asClassName(yt.chevronDown))), T;
              }
            }), Ie(Up, {
              get when() {
                return !r();
              },
              get children() {
                var T = sic();
                return Wn(() => Lr(T, ni.asClassName(yt.chevronUp))), T;
              }
            })];
          }
        })), w;
      }
    }), null), je(S, () => t.children, null), Wn(w => {
      var T = `simple-code-render ${t.class}`,
        I = {
          position: "relative",
          "text-align": "left",
          ...t.style,
          height: y()
        };
      return T !== w.e && Lr(S, w.e = T), w.t = Ka(S, I, w.t), w;
    }, {
      e: void 0,
      t: void 0
    }), S;
  })();
}
var ric,
  sic,
  YMv,
  ZMs,
  JMs,
  eDs,
  tDs,
  XMv = L({
    "simpleCodeRender.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), vs(), na(), Sn(), Vo(), sxt(), o_(), F5w(), ric = Ct("<div>"), sic = Ct("<span>"), YMv = Ct("<div class=input-box-code-selection-collapse-toggle>"), ZMs = ys(!0), JMs = ys(19), eDs = ys(null), tDs = ys(void 0);
    }
  });
function QMv(t) {
  return t.activeTab === "general" && !t.dismissedGeneralCustomizeBanner;
}
var ZMv = L({
    "generalCustomizeBannerVisibility.js"() {
      "use strict";

      E();
    }
  }),
  see,
  oee,
  QKe,
  d9i = L({
    "agentAppearanceSettings.js"() {
      "use strict";

      E(), ba(), see = {
        label: "Code Block Word Wrap",
        description: "Wrap long lines in Agent conversation code blocks",
        searchAliases: ["word wrap", "code blocks", "conversation"],
        defaultValue: S0r
      }, oee = {
        label: "Themed Diff Backgrounds",
        description: "Use themed background colors for inline code diffs",
        searchAliases: ["diff", "background", "inline diff", "colors"],
        defaultValue: xni
      }, QKe = {
        label: "Chat Width",
        description: "Set the maximum width of Agent conversations",
        searchAliases: ["chat width", "max width", "conversation width", "wide", "narrow", "tables", "chatMaxWidth"]
      };
    }
  });
function B5w({
  surface: t
}) {
  const e = "browser",
    n = [{
      id: `setting:${e}:browser-section`,
      label: Ume.section,
      destination: {
        kind: "tab",
        tab: e
      }
    }, {
      id: `setting:${e}:browser-automation`,
      label: Ume.automation,
      description: "Configure browser automation",
      aliases: ["browser mode", "browser tools"],
      destination: {
        kind: "element",
        id: Xvl,
        tab: e
      }
    }, {
      id: `setting:${e}:browser-protection`,
      label: Ume.protection,
      description: Ume.protectionDescription,
      destination: {
        kind: "element",
        id: Jvl,
        tab: e
      }
    }, {
      id: `setting:${e}:show-localhost-links`,
      label: Ume.showLocalhostLinks,
      description: "Automatically open localhost links in the Browser Tab",
      destination: {
        kind: "label",
        fullText: Ume.showLocalhostLinks,
        tab: e
      }
    }];
  return t === "glass" && n.push({
    id: `setting:${e}:open-web-links`,
    label: Ume.openWebLinks,
    description: "Automatically open http and https links in the Browser Tab",
    destination: {
      kind: "label",
      fullText: Ume.openWebLinks,
      tab: e
    }
  }), n;
}
var Ume,
  JMv = L({
    "browserIntegrationSettings.js"() {
      "use strict";

      E(), UO(), Ume = {
        section: "Browser",
        automation: "Browser Automation",
        protection: "Browser Protection",
        protectionDescription: "Prevent Agent from automatically running Browser tools",
        showLocalhostLinks: "Open Local Links in Cursor Browser",
        openWebLinks: "Open Web Links in Cursor Browser"
      };
    }
  });
function oic(t, e) {
  const n = eDv[e] ?? [];
  return n.length === 0 ? void 0 : n;
}
function U5w(t) {
  const e = [];
  for (const n of t.searchableTabs) {
    const i = oic(t.surface, n);
    e.push({
      id: `tab:${n}`,
      label: t.getTabTitle(n),
      ...(i === void 0 ? {} : {
        aliases: i
      }),
      destination: {
        kind: "tab",
        tab: n
      }
    });
    for (const r of tDv) r.tab !== n || r.surface !== void 0 && r.surface !== t.surface || r.condition !== void 0 && !t.conditions[r.condition] || e.push({
      id: r.id,
      label: r.label,
      ...(r.description === void 0 ? {} : {
        description: r.description
      }),
      ...(r.aliases === void 0 ? {} : {
        aliases: r.aliases
      }),
      destination: {
        ...(r.elementId === void 0 ? {
          kind: "label",
          fullText: r.label
        } : {
          kind: "element",
          id: r.elementId
        }),
        tab: r.tab
      }
    });
    n === "browser" && e.push(...B5w({
      surface: t.surface
    }));
  }
  return e;
}
function j5w() {
  return y2n.map(t => ({
    id: `setting:customize:manage-${t.tab}`,
    label: $5w(t),
    description: "Customize",
    aliases: t.keywords,
    destination: {
      kind: "command",
      commandId: t.commandId,
      tab: "customize"
    }
  }));
}
function $5w(t) {
  return t.label.replace(/^Open /, "");
}
function Tu(t, e, n) {
  return {
    id: `setting:${t}:${e}`,
    tab: t,
    ...n
  };
}