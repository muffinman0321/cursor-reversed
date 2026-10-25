var qnp,
  znp,
  Knp,
  Ynp,
  r6o,
  qEe = W({
    "pureIcon.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), mi(), ti(), Si(), Ar(), VD(), Wi(), ho(), qnp = Et('<span class="absolute bottom-1 right-0"title="Partial context included"><svg width=11 height=10 viewBox="0 0 10 9"fill=none xmlns=http://www.w3.org/2000/svg><path d="M9.61328 6.84668C9.61321 7.17996 9.5358 7.50855 9.37012 7.81152C9.20254 8.11782 8.9616 8.36395 8.66504 8.54004L8.66406 8.53906C8.34012 8.73265 7.98688 8.81048 7.64258 8.81055H2.3584C2.01117 8.81055 1.6558 8.73286 1.33105 8.54004C1.07165 8.38599 0.854774 8.17843 0.692383 7.92383L0.625977 7.81152L0.620117 7.80078C0.460184 7.49973 0.387768 7.17502 0.387695 6.84668C0.387695 6.48999 0.482666 6.15336 0.65625 5.85254L3.30176 1.24219C3.47483 0.933563 3.7243 0.673642 4.0498 0.496094L4.27246 0.390625C4.50131 0.29932 4.74574 0.250977 5 0.250977C5.33475 0.250977 5.65293 0.335725 5.94141 0.493164L5.94727 0.495117C5.94925 0.496208 5.95114 0.497925 5.95312 0.499023C6.28005 0.677612 6.5245 0.939917 6.69727 1.24219L9.34375 5.85254C9.40862 5.96408 9.46249 6.08125 9.50488 6.2041L9.54395 6.33203L9.57324 6.45801C9.59894 6.58483 9.61328 6.71495 9.61328 6.84668Z"fill=var(--vscode-input-background)></path><path d="M2.35791 7.81006C2.15967 7.81006 1.98763 7.76676 1.8418 7.68018C1.69596 7.59359 1.58317 7.47738 1.50342 7.33154C1.42594 7.18571 1.38721 7.02393 1.38721 6.84619C1.38721 6.67301 1.43278 6.50781 1.52393 6.35059L4.16943 1.73975C4.2583 1.57796 4.37793 1.45605 4.52832 1.37402C4.67871 1.29199 4.83594 1.25098 5 1.25098C5.16406 1.25098 5.32015 1.29199 5.46826 1.37402C5.61637 1.45378 5.73714 1.57568 5.83057 1.73975L8.47607 6.35059C8.52165 6.42806 8.55583 6.50895 8.57861 6.59326C8.6014 6.67757 8.61279 6.76188 8.61279 6.84619C8.61279 7.02393 8.57292 7.18571 8.49316 7.33154C8.41341 7.47738 8.30062 7.59359 8.15479 7.68018C8.01123 7.76676 7.84033 7.81006 7.64209 7.81006H2.35791ZM5.00342 5.46875C5.20622 5.46875 5.3099 5.36279 5.31445 5.15088L5.36914 3.43506C5.3737 3.33024 5.34066 3.24479 5.27002 3.17871C5.19938 3.11035 5.10938 3.07617 5 3.07617C4.88835 3.07617 4.79834 3.11035 4.72998 3.17871C4.66162 3.24479 4.62972 3.3291 4.63428 3.43164L4.68213 5.1543C4.68896 5.36393 4.79606 5.46875 5.00342 5.46875ZM5.00342 6.64453C5.11735 6.64453 5.21533 6.60807 5.29736 6.53516C5.37939 6.46224 5.42041 6.36882 5.42041 6.25488C5.42041 6.14323 5.37939 6.0498 5.29736 5.97461C5.21533 5.89941 5.11735 5.86182 5.00342 5.86182C4.88721 5.86182 4.78809 5.89941 4.70605 5.97461C4.62402 6.0498 4.58301 6.14323 4.58301 6.25488C4.58301 6.36882 4.62402 6.46224 4.70605 6.53516C4.79036 6.60807 4.88949 6.64453 5.00342 6.64453Z">'), znp = Et("<div class=show-file-icons><div>"), Knp = Et("<div>"), Ynp = Et("<i aria-hidden=true>"), r6o = e => (() => {
        var t = qnp(),
          n = t.firstChild,
          i = n.firstChild,
          r = i.nextSibling;
        return Dn(s => {
          var o = {
              width: "10px",
              height: "9px",
              "pointer-events": "none",
              display: "inline-block",
              ...e.style
            },
            a = e.color;
          return s.e = Oa(t, o, s.e), a !== s.t && Bs(r, "fill", s.t = a), s;
        }, {
          e: void 0,
          t: void 0
        }), t;
      })();
    }
  }),
  Xnp = W({
    "ComposerUnifiedDropdown.css"() {}
  });
function s6o(e) {
  return e.toLowerCase().replace(/-/g, ".");
}
function tV_(e) {
  const t = new Set([e]),
    n = [e];
  for (; n.length > 0;) {
    const r = n.shift();
    for (const s of Znp) {
      if (!r.endsWith(s) || r.length <= s.length) continue;
      const o = r.slice(0, -s.length);
      t.has(o) || (t.add(o), n.push(o));
    }
  }
  const i = [...t];
  return i.sort((r, s) => s.length - r.length), i;
}
function nV_(e, t) {
  const n = tV_(e);
  for (const i of n) {
    const r = t.find(s => s.name === i || s.serverModelName === i);
    if (r) return r;
  }
  for (const i of n) {
    const r = s6o(i),
      s = t.filter(o => {
        const a = s6o(o.name),
          c = o.serverModelName ? s6o(o.serverModelName) : void 0;
        return a === r || c === r;
      });
    if (s.length === 1) return s[0];
  }
}
function iV_({
  preferredModels: e,
  fallbackModels: t
}) {
  const n = [],
    i = new Map();
  for (const r of [e, t]) for (const s of r) {
    const o = i.get(s.name);
    if (o !== void 0) {
      const a = n[o],
        c = a.clientDisplayName !== void 0 && a.clientDisplayName !== a.name,
        l = s.clientDisplayName !== void 0 && s.clientDisplayName !== s.name;
      n[o] = {
        ...a,
        clientDisplayName: c || !l ? a.clientDisplayName : s.clientDisplayName,
        serverModelName: a.serverModelName ?? s.serverModelName
      };
      continue;
    }
    i.set(s.name, n.length), n.push(s);
  }
  return n;
}
function IXt(e, t, n) {
  if (e.includes(",")) {
    const r = e.split(",").map(a => a.trim()),
      s = [...new Set(r)];
    let o = "";
    for (const a of s) {
      const c = r.filter(u => u === a).length,
        l = IXt(a, t);
      o += c > 1 ? `${c}\xD7${l}` : l, a !== s[s.length - 1] && (o += ", ");
    }
    return o;
  }
  if (e === "default") return "Auto";
  const i = n ?? e;
  if (t) {
    const r = nV_(i, t);
    if (r?.clientDisplayName) return r.clientDisplayName;
  }
  return e === "gpt-3.5-turbo" ? "gpt-3.5" : i.replace("(MAX)", "").trim();
}
var Znp,
  cur = W({
    "modelNameDisplayLookup.js"() {
      "use strict";

      I(), Znp = ["-high-thinking", "-xhigh-fast", "-high-fast", "-low-fast", "-thinking", "-text", "-fast", "-xhigh", "-high", "-low", "-medium"];
    }
  });
function o6o(e) {
  const t = xr(),
    n = He(() => {
      if (!e.modelDetails?.modelName) return "";
      const c = iV_({
        preferredModels: t.aiSettingsService.getAvailableModelsWithStatus({
          specificModelField: "background-composer"
        }),
        fallbackModels: t.aiSettingsService.getAllPotentialModelsWithStatus()
      });
      return IXt(e.modelDetails.modelName, c, e.baseModelId);
    }),
    i = He(() => e.modelDetails?.maxMode === !0),
    r = He(() => e.modelDetails?.modelName ? t.modelConfigService.doesModelSupportThinking(e.modelDetails.modelName) : !1),
    s = Oe.brain,
    o = {
      "font-size": "10px",
      "flex-shrink": 0,
      "vertical-align": "middle",
      position: "relative",
      top: "-1px",
      "margin-right": "1px",
      display: "inline-flex",
      "align-items": "center",
      "justify-content": "center",
      "align-self": "center"
    },
    a = {
      "white-space": "nowrap",
      overflow: "hidden",
      "text-overflow": "ellipsis",
      "line-height": "normal",
      "max-width": "100%",
      "font-size": "12px",
      color: "var(--cursor-text-secondary)"
    };
  return (() => {
    var c = Jnp();
    return Fe(c, _e(Dt, {
      get when() {
        return r();
      },
      get fallback() {
        return (() => {
          var l = c6o(),
            u = l.firstChild;
          return l.style.setProperty("overflow", "hidden"), l.style.setProperty("text-overflow", "ellipsis"), l.style.setProperty("white-space", "nowrap"), l.style.setProperty("max-width", "100%"), l.style.setProperty("display", "flex"), l.style.setProperty("align-items", "baseline"), l.style.setProperty("gap", "2px"), Fe(u, n), Fe(l, _e(Dt, {
            get when() {
              return i() && n() !== "Auto" && !e.hideMaxBadge;
            },
            get children() {
              return a6o();
            }
          }), null), Dn(h => Oa(u, {
            ...a
          }, h)), l;
        })();
      },
      get children() {
        var l = c6o(),
          u = l.firstChild;
        return l.style.setProperty("overflow", "hidden"), l.style.setProperty("display", "inline-flex"), l.style.setProperty("gap", "2px"), l.style.setProperty("align-items", "baseline"), Fe(l, _e(Dt, {
          get when() {
            return !e.hideMaxBadge;
          },
          get children() {
            var h = Qnp();
            return Oa(h, o), Dn(() => Ki(h, `${Ft.asClassName(s)}`)), h;
          }
        }), u), Fe(u, n), Fe(l, _e(Dt, {
          get when() {
            return Wr(() => !!(i() && !e.hideMaxBadge))() && n() !== "Auto";
          },
          get children() {
            return a6o();
          }
        }), null), Dn(h => Oa(u, {
          ...a
        }, h)), l;
      }
    })), Dn(l => {
      var u = `model-name-display ${e.class || ""}`,
        h = {
          display: "inline-flex",
          "align-items": "baseline",
          gap: "2px",
          "min-width": 0,
          "max-width": "100%",
          overflow: "hidden",
          ...e.style
        };
      return u !== l.e && Ki(c, l.e = u), l.t = Oa(c, h, l.t), l;
    }, {
      e: void 0,
      t: void 0
    }), c;
  })();
}
var Qnp,
  a6o,
  c6o,
  Jnp,
  v8n = W({
    "ModelNameDisplay.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Ar(), Xnp(), ho(), cur(), cur(), Qnp = Et("<span>"), a6o = Et('<span class="max-badge !text-[9px]">MAX'), c6o = Et("<div><span class=truncate-x>"), Jnp = Et("<div>");
    }
  });
function SEt() {
  const e = xr(),
    t = Ug(),
    n = o => {
      t.set(l6o, o);
    },
    i = () => {
      const o = e.themeService.getFileIconTheme();
      n(o.hasFileIcons);
    };
  i();
  const r = $a(t, l6o),
    s = e.themeService.onDidFileIconThemeChange(() => {
      i();
    });
  return Rn(() => s.dispose()), r;
}
var l6o,
  kEt = W({
    "useIsUsingFileIconTheme.js"() {
      "use strict";

      I(), Hf(), ti(), ho(), b_(), l6o = To(!1);
    }
  }),
  rV_ = W({
    "vsMarkdown.css"() {}
  }),
  eip,
  u6o,
  tip = W({
    "vsMarkdown.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), P5(), ho(), rV_(), eip = Et("<div>"), u6o = e => {
        const t = xr();
        let n,
          i = null;
        const [r, s] = $t(!1),
          o = () => {
            if (!n) return;
            s(!0), i && (i.dispose(), i = null), n.replaceChildren();
            const a = typeof e.content == "string" ? {
                value: e.content,
                supportThemeIcons: e.supportThemeIcons ?? !0,
                supportHtml: e.supportHtml ?? !1,
                isTrusted: e.isTrusted ?? !1
              } : e.content,
              l = t.instantiationService.createInstance(b2, e.rendererOptions ?? {}).render(a);
            i = l, n.appendChild(l.element), e.onRenderComplete?.(l.element), s(!1);
          };
        return sn(() => {
          e.content, e.rendererOptions, e.isTrusted, e.supportThemeIcons, e.supportHtml, o();
        }), Rn(() => {
          i && (i.dispose(), i = null);
        }), (() => {
          var a = eip(),
            c = n;
          return typeof c == "function" ? ou(c, a) : n = a, Dn(l => {
            var u = `vs-markdown-container ${e.class ?? ""}`,
              h = e.style,
              p = r();
            return u !== l.e && Ki(a, l.e = u), l.t = Oa(a, h, l.t), p !== l.a && Bs(a, "data-rendering", l.a = p), l;
          }, {
            e: void 0,
            t: void 0,
            a: void 0
          }), a;
        })();
      };
    }
  });
function _8n(e, t, n, i) {
  if (!t || !e || i !== void 0 && i <= 0) return [];
  let r;
  n.isRegex ? r = t : r = KC(t), n.isWholeWord && (r = `\\b${r}\\b`);
  const s = n.isCaseSensitive ? "g" : "gi";
  let o;
  try {
    o = new RegExp(r, s);
  } catch {
    return [];
  }
  const a = [];
  let c,
    l = 0;
  for (; (c = o.exec(e)) !== null;) {
    const u = c[0];
    if (a.push({
      matchIndex: l,
      matchText: u,
      matchLength: u.length,
      start: c.index,
      end: c.index + u.length
    }), l++, i !== void 0 && a.length >= i) break;
    u.length === 0 && o.lastIndex++;
  }
  return a;
}
function sV_(e) {
  const t = e.parentElement;
  if (!t) return !1;
  try {
    const s = Ii(t).getComputedStyle(t);
    if (s.display === "none" || s.visibility === "hidden") return !1;
  } catch {}
  if (t.getRootNode() instanceof ShadowRoot ? null : t.closest("input, textarea, .monaco-editor, .simple-find-part, .html-find-widget-container")) return !1;
  const r = t.tagName.toLowerCase();
  return !(r === "script" || r === "style");
}
function nip(e, t, n, i, r) {
  const s = document.createTreeWalker(e, NodeFilter.SHOW_ALL, {
    acceptNode(a) {
      if (a.nodeType === Node.ELEMENT_NODE) return r !== void 0 && a.matches(r) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      if (a.nodeType === Node.TEXT_NODE) {
        const c = a;
        return n.has(c) || !sV_(c) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
      return NodeFilter.FILTER_SKIP;
    }
  });
  let o;
  for (; o = s.nextNode();) if (o.nodeType === Node.TEXT_NODE) {
    const a = o,
      c = a.textContent ?? "";
    c.length > 0 && !n.has(a) && (n.add(a), t.push({
      node: a,
      start: i.value.length,
      end: i.value.length + c.length
    }), i.value += c);
  } else if (o.nodeType === Node.ELEMENT_NODE) {
    const a = o;
    a.shadowRoot && nip(a.shadowRoot, t, n, i, r);
  }
}
function d6o(e, t, n) {
  const i = [],
    r = {
      value: ""
    },
    s = new Set(),
    o = [];
  if (t) {
    const a = e.querySelectorAll(t);
    a.length > 0 ? o.push(...Array.from(a)) : o.push(e);
  } else o.push(e);
  for (const a of o) nip(a, i, s, r, n);
  return {
    text: r.value,
    textNodes: i
  };
}
function lur(e, t) {
  const {
    start: n,
    end: i
  } = e;
  let r = null,
    s = 0,
    o = null,
    a = 0;
  for (const {
    node: c,
    start: l,
    end: u
  } of t) if (n >= l && n < u && (r = c, s = n - l), i > l && i <= u) {
    o = c, a = i - l;
    break;
  }
  if (!r || !o) return null;
  try {
    const c = document.createRange();
    return c.setStart(r, s), c.setEnd(o, a), c;
  } catch {
    return null;
  }
}
function iip(e, t) {
  return e.bottom > t.top && e.top < t.bottom && e.right > t.left && e.left < t.right;
}
function oV_(e) {
  const t = e.overflowY;
  return t === "hidden" || t === "clip";
}
function rip(e, t) {
  const n = e.getBoundingClientRect(),
    i = t.getBoundingClientRect();
  if (n.width === 0 && n.height === 0) return i.width === 0 && i.height === 0;
  if (!iip(n, i)) return !1;
  const r = Ii(t),
    s = e.startContainer;
  let o = cu(s) ? s : s.parentElement;
  for (; o !== null;) {
    if (oV_(r.getComputedStyle(o)) && !iip(n, o.getBoundingClientRect())) return !1;
    if (o === t || !t.contains(o)) break;
    o = o.parentElement;
  }
  return !0;
}
var xXt = W({
    "htmlSearchUtils.js"() {
      "use strict";

      I(), Jt(), Ls();
    }
  }),
  wEt,
  sip,
  AXt = W({
    "terminalCapabilityStore.js"() {
      "use strict";

      I(), Ct(), we(), wEt = class extends Ee {
        constructor() {
          super(...arguments), this._map = new Map(), this._onDidRemoveCapabilityType = this._register(new be()), this.onDidRemoveCapabilityType = this._onDidRemoveCapabilityType.event, this._onDidAddCapabilityType = this._register(new be()), this.onDidAddCapabilityType = this._onDidAddCapabilityType.event, this._onDidRemoveCapability = this._register(new be()), this.onDidRemoveCapability = this._onDidRemoveCapability.event, this._onDidAddCapability = this._register(new be()), this.onDidAddCapability = this._onDidAddCapability.event;
        }
        get items() {
          return this._map.keys();
        }
        add(e, t) {
          this._map.set(e, t), this._onDidAddCapabilityType.fire(e), this._onDidAddCapability.fire({
            id: e,
            capability: t
          });
        }
        get(e) {
          return this._map.get(e);
        }
        remove(e) {
          const t = this._map.get(e);
          t && (this._map.delete(e), this._onDidRemoveCapabilityType.fire(e), this._onDidRemoveCapability.fire({
            id: e,
            capability: t
          }));
        }
        has(e) {
          return this._map.has(e);
        }
      }, sip = class extends Ee {
        constructor() {
          super(...arguments), this._stores = [], this._onDidRemoveCapabilityType = this._register(new be()), this.onDidRemoveCapabilityType = this._onDidRemoveCapabilityType.event, this._onDidAddCapabilityType = this._register(new be()), this.onDidAddCapabilityType = this._onDidAddCapabilityType.event, this._onDidRemoveCapability = this._register(new be()), this.onDidRemoveCapability = this._onDidRemoveCapability.event, this._onDidAddCapability = this._register(new be()), this.onDidAddCapability = this._onDidAddCapability.event;
        }
        get items() {
          return this._items();
        }
        *_items() {
          for (const e of this._stores) for (const t of e.items) yield t;
        }
        has(e) {
          for (const t of this._stores) for (const n of t.items) if (n === e) return !0;
          return !1;
        }
        get(e) {
          for (const t of this._stores) {
            const n = t.get(e);
            if (n) return n;
          }
        }
        add(e) {
          this._stores.push(e);
          for (const t of e.items) this._onDidAddCapabilityType.fire(t), this._onDidAddCapability.fire({
            id: t,
            capability: e.get(t)
          });
          this._register(e.onDidAddCapabilityType(t => this._onDidAddCapabilityType.fire(t))), this._register(e.onDidAddCapability(t => this._onDidAddCapability.fire(t))), this._register(e.onDidRemoveCapabilityType(t => this._onDidRemoveCapabilityType.fire(t))), this._register(e.onDidRemoveCapability(t => this._onDidRemoveCapability.fire(t)));
        }
      };
    }
  });
function Dye(e, t = {}) {
  let n = "";
  return t.excludeLeadingNewLine || (n += `\r
`), n += "\x1B[0m\x1B[7m * ", t.loudFormatting ? n += "\x1B[0;104m" : n += "\x1B[0m", n += ` ${e} \x1B[0m
\r`, n;
}
var b8n = W({
  "terminalStrings.js"() {
    "use strict";

    I();
  }
});
function eHe(e, t, n = f1) {
  if (n === f1 || n === cb) return n;
  let i = e.getGroups(2)[n];
  if (!i && n < 9) {
    for (let r = 0; r <= n; r++) {
      const s = e.getGroups(2);
      s[r] || e.addGroup(s[r - 1], cDe(t));
    }
    i = e.getGroups(2)[n];
  }
  return i?.id ?? cb;
}
function tHe(e, t) {
  const n = typeof t == "number" ? e.getGroup(t) : t;
  return e.getGroups(2).indexOf(n ?? e.activeGroup);
}
var zEe = W({
    "editorGroupColumn.js"() {
      "use strict";

      I(), Gc(), $i();
    }
  }),
  h6o,
  p6o,
  m6o,
  uur,
  g6o,
  CEt,
  f6o,
  oip,
  aip,
  v6o = W({
    "extHostStartupTimings.js"() {
      "use strict";

      I(), Ct(), we(), h6o = "code/timeOrigin", p6o = "code/extHost/willConnectToRenderer", m6o = "code/extHost/didWaitForInitData", uur = "code/extHost/ready", g6o = "code/extHost/didActivateEagerExtensions", CEt = "localExtHost:", f6o = "user", oip = `${CEt}${f6o}`, aip = class extends Ee {
        constructor(e) {
          super(), this._marks = e, this._onDidObserveActivationMark = this._register(new be()), this.onDidObserveActivationMark = this._onDidObserveActivationMark.event, this._observedRoles = new Set();
        }
        observe(e) {
          if (!e.startsWith(CEt) || this._marks.getStartTimeForSource(e, g6o) === -1) return;
          const t = e.slice(CEt.length);
          this._observedRoles.has(t) || (this._observedRoles.add(t), this._onDidObserveActivationMark.fire(t));
        }
        getTimingsByRole() {
          const e = [],
            t = new Set();
          for (const [n] of this._marks.getEntries()) {
            if (!n.startsWith(CEt) || t.has(n)) continue;
            t.add(n);
            const i = this._computeForSource(n);
            Object.values(i).some(r => r !== void 0) && e.push({
              role: n.slice(CEt.length),
              ...i
            });
          }
          return e;
        }
        getUserHostTimings() {
          return this._computeForSource(oip);
        }
        _computeForSource(e) {
          const t = n => n === void 0 ? void 0 : Math.round(n);
          return {
            boot: t(this._marks.getDurationIfPresentForSource(e, h6o, uur)),
            bundleLoad: t(this._marks.getDurationIfPresentForSource(e, h6o, p6o)),
            waitForInit: this._marks.getDurationIfPresentForSource(e, p6o, m6o),
            init: this._marks.getDurationIfPresentForSource(e, m6o, uur),
            eagerActivation: this._marks.getDurationIfPresentForSource(e, uur, g6o)
          };
        }
      };
    }
  });
function _6o(e) {
  Fl && (y6o || (y6o = !0, console.warn("Could not create web worker(s). Falling back to loading web worker code in main thread, which might cause UI freezes. Please see https://github.com/microsoft/monaco-editor#faq")), console.warn(e.message));
}
function cip(e) {
  return e[0] === "o" && e[1] === "n" && $fe(e.charCodeAt(2));
}
function lip(e) {
  return /^onDynamic/.test(e) && $fe(e.charCodeAt(9));
}
var b6o,
  uip,
  y6o,
  dip,
  S6o,
  hip,
  pip,
  mip,
  gip,
  fip,
  vip = W({
    "webWorker.js"() {
      "use strict";

      I(), ii(), Ct(), we(), qn(), Ls(), b6o = "default", uip = "$initialize", y6o = !1, dip = class {
        constructor(e, t, n, i, r) {
          this.vsWorker = e, this.req = t, this.channel = n, this.method = i, this.args = r, this.type = 0;
        }
      }, S6o = class {
        constructor(e, t, n, i) {
          this.vsWorker = e, this.seq = t, this.res = n, this.err = i, this.type = 1;
        }
      }, hip = class {
        constructor(e, t, n, i, r) {
          this.vsWorker = e, this.req = t, this.channel = n, this.eventName = i, this.arg = r, this.type = 2;
        }
      }, pip = class {
        constructor(e, t, n) {
          this.vsWorker = e, this.req = t, this.event = n, this.type = 3;
        }
      }, mip = class {
        constructor(e, t) {
          this.vsWorker = e, this.req = t, this.type = 4;
        }
      }, gip = class {
        constructor(e) {
          this._workerId = -1, this._handler = e, this._lastSentReq = 0, this._pendingReplies = Object.create(null), this._pendingEmitters = new Map(), this._pendingEvents = new Map();
        }
        setWorkerId(e) {
          this._workerId = e;
        }
        sendMessage(e, t, n) {
          const i = String(++this._lastSentReq);
          return new Promise((r, s) => {
            this._pendingReplies[i] = {
              resolve: r,
              reject: s
            }, this._send(new dip(this._workerId, i, e, t, n));
          });
        }
        listen(e, t, n) {
          let i = null;
          const r = new be({
            onWillAddFirstListener: () => {
              i = String(++this._lastSentReq), this._pendingEmitters.set(i, r), this._send(new hip(this._workerId, i, e, t, n));
            },
            onDidRemoveLastListener: () => {
              this._pendingEmitters.delete(i), this._send(new mip(this._workerId, i)), i = null;
            }
          });
          return r.event;
        }
        handleMessage(e) {
          !e || !e.vsWorker || this._workerId !== -1 && e.vsWorker !== this._workerId || this._handleMessage(e);
        }
        createProxyToRemoteChannel(e, t) {
          const n = {
            get: (i, r) => (typeof r == "string" && !i[r] && (lip(r) ? i[r] = s => this.listen(e, r, s) : cip(r) ? i[r] = this.listen(e, r, void 0) : r.charCodeAt(0) === 36 && (i[r] = async (...s) => (await t?.(), this.sendMessage(e, r, s)))), i[r])
          };
          return new Proxy(Object.create(null), n);
        }
        _handleMessage(e) {
          switch (e.type) {
            case 1:
              return this._handleReplyMessage(e);
            case 0:
              return this._handleRequestMessage(e);
            case 2:
              return this._handleSubscribeEventMessage(e);
            case 3:
              return this._handleEventMessage(e);
            case 4:
              return this._handleUnsubscribeEventMessage(e);
          }
        }
        _handleReplyMessage(e) {
          if (!this._pendingReplies[e.seq]) {
            console.warn("Got reply to unknown seq");
            return;
          }
          const t = this._pendingReplies[e.seq];
          if (delete this._pendingReplies[e.seq], e.err) {
            let n = e.err;
            e.err.$isError && (n = new Error(), n.name = e.err.name, n.message = e.err.message, n.stack = e.err.stack), t.reject(n);
            return;
          }
          t.resolve(e.res);
        }
        _handleRequestMessage(e) {
          const t = e.req;
          this._handler.handleMessage(e.channel, e.method, e.args).then(i => {
            this._send(new S6o(this._workerId, t, i, void 0));
          }, i => {
            i.detail instanceof Error && (i.detail = $bi(i.detail)), this._send(new S6o(this._workerId, t, void 0, $bi(i)));
          });
        }
        _handleSubscribeEventMessage(e) {
          const t = e.req,
            n = this._handler.handleEvent(e.channel, e.eventName, e.arg)(i => {
              this._send(new pip(this._workerId, t, i));
            });
          this._pendingEvents.set(t, n);
        }
        _handleEventMessage(e) {
          if (!this._pendingEmitters.has(e.req)) {
            console.warn("Got event for unknown req");
            return;
          }
          this._pendingEmitters.get(e.req).fire(e.event);
        }
        _handleUnsubscribeEventMessage(e) {
          if (!this._pendingEvents.has(e.req)) {
            console.warn("Got unsubscribe for unknown req");
            return;
          }
          this._pendingEvents.get(e.req).dispose(), this._pendingEvents.delete(e.req);
        }
        _send(e) {
          const t = [];
          if (e.type === 0) for (let n = 0; n < e.args.length; n++) {
            const i = e.args[n];
            (i instanceof ArrayBuffer || typeof MessagePort < "u" && i instanceof MessagePort) && t.push(i);
          } else e.type === 1 && e.res instanceof ArrayBuffer && t.push(e.res);
          this._handler.sendMessage(e, t);
        }
      }, fip = class extends Ee {
        constructor(e) {
          super(), this._localChannels = new Map(), this._remoteChannels = new Map(), this._worker = this._register(e), this._register(this._worker.onMessage(t => {
            this._protocol.handleMessage(t);
          })), this._register(this._worker.onError(t => {
            _6o(t), Vr(t);
          })), this._protocol = new gip({
            sendMessage: (t, n) => {
              this._worker.postMessage(t, n);
            },
            handleMessage: (t, n, i) => this._handleMessage(t, n, i),
            handleEvent: (t, n, i) => this._handleEvent(t, n, i)
          }), this._protocol.setWorkerId(this._worker.getId()), this._onModuleLoaded = Promise.race([this._protocol.sendMessage(b6o, uip, [this._worker.getId()]), new Promise((t, n) => this._register(It.once(this._worker.onError)(n)))]), this.proxy = this._protocol.createProxyToRemoteChannel(b6o, async () => {
            await this._onModuleLoaded;
          }), this._onModuleLoaded.catch(t => {
            this._onError("Worker failed to load ", t);
          });
        }
        _handleMessage(e, t, n) {
          const i = this._localChannels.get(e);
          if (!i) return Promise.reject(new Error(`Missing channel ${e} on main thread`));
          if (typeof i[t] != "function") return Promise.reject(new Error(`Missing method ${t} on main thread channel ${e}`));
          try {
            return Promise.resolve(i[t].apply(i, n));
          } catch (r) {
            return Promise.reject(r);
          }
        }
        _handleEvent(e, t, n) {
          const i = this._localChannels.get(e);
          if (!i) throw new Error(`Missing channel ${e} on main thread`);
          if (lip(t)) {
            const r = i[t].call(i, n);
            if (typeof r != "function") throw new Error(`Missing dynamic event ${t} on main thread channel ${e}.`);
            return r;
          }
          if (cip(t)) {
            const r = i[t];
            if (typeof r != "function") throw new Error(`Missing event ${t} on main thread channel ${e}.`);
            return r;
          }
          throw new Error(`Malformed event name ${t}`);
        }
        setChannel(e, t) {
          this._localChannels.set(e, t);
        }
        getChannel(e) {
          if (!this._remoteChannels.has(e)) {
            const t = this._protocol.createProxyToRemoteChannel(e, async () => {
              await this._onModuleLoaded;
            });
            this._remoteChannels.set(e, t);
          }
          return this._remoteChannels.get(e);
        }
        _onError(e, t) {
          console.error(e), console.info(t);
        }
      };
    }
  });
function _ip(e, t) {
  if (!e.startsWith("blob:")) throw new URIError("Not a blob-url: " + e);
  return new Worker(RXt ? RXt.createScriptURL(e) : e, {
    ...t,
    type: "module"
  });
}
function aV_(e, t) {
  const n = e.label || "anonymous" + t,
    i = globalThis.MonacoEnvironment;
  if (i) {
    if (typeof i.getWorker == "function") return i.getWorker("workerMain.js", n);
    if (typeof i.getWorkerUrl == "function") {
      const s = i.getWorkerUrl("workerMain.js", n);
      return new Worker(RXt ? RXt.createScriptURL(s) : s, {
        name: n,
        type: "module"
      });
    }
  }
  const r = e.esmModuleLocation;
  if (r) {
    const s = cV_(n, r.toString(!0));
    try {
      const o = _ip(s, {
        name: n,
        type: "module"
      });
      return lV_(o).finally(() => URL.revokeObjectURL(s));
    } catch (o) {
      throw URL.revokeObjectURL(s), o;
    }
  }
  throw new Error("You must define a function MonacoEnvironment.getWorkerUrl or MonacoEnvironment.getWorker");
}
function cV_(e, t) {
  if (!(/^((http:)|(https:)|(file:))/.test(t) && t.substring(0, globalThis.origin.length) !== globalThis.origin)) {
    const i = t.lastIndexOf("?"),
      r = t.lastIndexOf("#", i),
      s = i > 0 ? new URLSearchParams(t.substring(i + 1, ~r ? r : void 0)) : new URLSearchParams();
    Qvn.addSearchParam(s, !0, !0), s.toString() ? t = `${t}?${s.toString()}#${e}` : t = `${t}#${e}`;
  }
  const n = new Blob([id([`/*${e}*/`, `globalThis._VSCODE_NLS_MESSAGES = ${JSON.stringify(dts())};`, `globalThis._VSCODE_NLS_LANGUAGE = ${JSON.stringify(cyi())};`, `globalThis._VSCODE_FILE_ROOT = ${JSON.stringify(globalThis._VSCODE_FILE_ROOT)};`, "const ttPolicy = globalThis.trustedTypes?.createPolicy('defaultWorkerFactory', { createScriptURL: value => value });", "globalThis.workerttPolicy = ttPolicy;", `await import(ttPolicy?.createScriptURL(${JSON.stringify(t)}) ?? ${JSON.stringify(t)});`, "globalThis.postMessage({ type: 'vscode-worker-ready' });", `/*${e}*/`]).join("")], {
    type: "application/javascript"
  });
  return URL.createObjectURL(n);
}
function lV_(e) {
  return new Promise((t, n) => {
    e.onmessage = function (i) {
      i.data.type === "vscode-worker-ready" && (e.onmessage = null, e.onerror = null, t(e));
    }, e.onerror = i => {
      i.preventDefault(), e.onmessage = null, e.terminate(), n(i);
    };
  });
}
function uV_(e) {
  return typeof e.then == "function";
}
function TEt(e, t) {
  const n = Ae.isUri(e) ? new w6o(e, t) : e;
  return new fip(new bip(n));
}
var RXt,
  k6o,
  bip,
  w6o,
  nHe = W({
    "webWorkerFactory.js"() {
      "use strict";

      I(), r0e(), ii(), hi(), Qt(), vip(), we(), br(), ut(), Ct(), typeof self == "object" && self.constructor && self.constructor.name === "DedicatedWorkerGlobalScope" && globalThis.workerttPolicy !== void 0 ? RXt = globalThis.workerttPolicy : RXt = i0e("defaultWorkerFactory", {
        createScriptURL: e => e
      }), k6o = class mZm extends Ee {
        constructor(t) {
          super(), this._onMessage = this._register(new be()), this.onMessage = this._onMessage.event, this._onError = this._register(new be()), this.onError = this._onError.event, this.id = ++mZm.LAST_WORKER_ID;
          const n = t instanceof Worker ? t : aV_(t, this.id);
          uV_(n) ? this.worker = Promise.resolve(n).catch(r => (this._onError.fire(r), new Promise(() => {}))) : this.worker = Promise.resolve(n), this.postMessage("-please-ignore-", []);
          const i = r => {
            this._onError.fire(r);
          };
          this.worker.then(r => {
            r.onmessage = s => {
              this._onMessage.fire(s.data);
            }, r.onmessageerror = s => {
              this._onError.fire(s);
            }, typeof r.addEventListener == "function" && r.addEventListener("error", i);
          }), this._register(en(() => {
            this.worker?.then(r => {
              r.onmessage = null, r.onmessageerror = null, r.removeEventListener("error", i), r.terminate();
            }), this.worker = null;
          }));
        }
        getId() {
          return this.id;
        }
        postMessage(t, n) {
          this.worker?.then(i => {
            try {
              i.postMessage(t, n);
            } catch (r) {
              Vr(r), Vr(new Error("FAILED to post message to worker", {
                cause: r
              }));
            }
          });
        }
      }, k6o.LAST_WORKER_ID = 0, bip = k6o, w6o = class {
        constructor(e, t) {
          this.esmModuleLocation = e, this.label = t;
        }
      };
    }
  });
function dV_(e) {
  const t = new Map();
  for (const n of e) t.delete(n.name), t.set(n.name, n);
  return [...t.values()];
}