var Cvs,
  pMn,
  fTl = L({
    "bridge-controller.js"() {
      "use strict";

      E(), Ve(), imn(), Cvs = class {
        constructor() {
          this._nextId = 0, this._entries = new Map(), this._listeners = new Set(), this._snapshot = [], this._isBatching = !1, this._dirty = !1, this._notifyScheduled = !1, this.subscribe = t => (this._listeners.add(t), () => {
            this._listeners.delete(t);
          }), this.getSnapshot = () => this._snapshot;
        }
        register(t, e, n, i) {
          const r = this._nextId++;
          let s = 0,
            o = i;
          return this._entries.set(r, {
            id: r,
            generation: s,
            component: t,
            props: e,
            container: n,
            portalRoot: o
          }), this._markDirty(), {
            update: (a, l, c) => {
              this._entries.has(r) && (s++, c !== void 0 && (o = c), this._entries.set(r, {
                id: r,
                generation: s,
                component: a,
                props: l,
                container: n,
                portalRoot: o
              }), this._markDirty());
            },
            dispose: () => {
              this._entries.delete(r) && this._markDirty();
            }
          };
        }
        batch(t) {
          const e = this._isBatching;
          this._isBatching = !0;
          try {
            t();
          } finally {
            this._isBatching = e, !this._isBatching && this._dirty && (this._dirty = !1, this._scheduleNotify());
          }
        }
        flushPendingUpdates() {
          return this._notifyScheduled ? (this._notifyScheduled = !1, emn("island.flush"), this._notifyListeners(), !0) : !1;
        }
        _markDirty() {
          if (this._snapshot = Array.from(this._entries.values()), this._isBatching) {
            this._dirty = !0;
            return;
          }
          this._scheduleNotify();
        }
        _scheduleNotify() {
          this._notifyScheduled || (this._notifyScheduled = !0, queueMicrotask(() => {
            this._notifyScheduled && (this._notifyScheduled = !1, emn("island.notify"), this._notifyListeners());
          }));
        }
        _notifyListeners() {
          for (const t of this._listeners) t();
        }
      }, pMn = new WeakMap();
    }
  });
import { c as XVf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as Ky0, useContext as QVf, useEffect as Yy0, useState as Xy0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as ZVf } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mMn(t) {
  const e = XVf(7),
    {
      children: n
    } = t,
    [i, r] = Xy0(Qy0),
    {
      schedule: s
    } = Q8();
  let o, a;
  e[0] !== i || e[1] !== s ? (o = () => {
    s(() => r(Date.now()), gTl - i % gTl);
  }, a = [i, s], e[0] = i, e[1] = s, e[2] = o, e[3] = a) : (o = e[2], a = e[3]), Yy0(o, a);
  let l;
  return e[4] !== n || e[5] !== i ? (l = ZVf(Ivs.Provider, {
    value: i,
    children: n
  }), e[4] = n, e[5] = i, e[6] = l) : l = e[6], l;
}
function Qy0() {
  return Date.now();
}
function cN() {
  const t = QVf(Ivs);
  if (t === null) throw new Error("useNow must be used within a NowClockProvider");
  return t;
}
function Tvs() {
  return QVf(Ivs);
}
function Evs(t) {
  const e = XVf(2),
    {
      children: n
    } = t;
  if (Tvs() !== null) return n;
  let r;
  return e[0] !== n ? (r = ZVf(mMn, {
    children: n
  }), e[0] = n, e[1] = r) : r = e[1], r;
}
var gTl,
  Ivs,
  MP = L({
    "use-now.react.js"() {
      "use strict";

      E(), Rt(), gTl = 6e4, Ivs = Ky0(null);
    }
  }),
  xvs,
  vTl = L({
    "native-app-drag-data-transfer-policy.js"() {
      "use strict";

      E(), xvs = "move-without-plain-text";
    }
  });
import { Component as Zy0, Fragment as Jy0 } from "./react-runtime/react/esm-index-production.js";
import { jsx as e10 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function JVf(t) {
  return t instanceof Error ? t : new Error(String(t));
}
var UJ,
  Jbe = L({
    "glass-error-boundary.react.js"() {
      "use strict";

      E(), g_(), UJ = class extends Zy0 {
        constructor(t) {
          super(t), this.handleReset = () => {
            this.setState(e => ({
              hasError: !1,
              error: null,
              componentStack: null,
              resetVersion: e.resetVersion + 1
            }));
          }, this.state = {
            hasError: !1,
            error: null,
            componentStack: null,
            resetVersion: 0
          };
        }
        static getDerivedStateFromError(t) {
          return {
            hasError: !0,
            error: JVf(t)
          };
        }
        componentDidCatch(t, e) {
          const n = JVf(t);
          Pke({
            category: "glass.error-boundary",
            level: "error",
            message: `Glass boundary crashed: ${this.props.boundaryName}`,
            data: {
              boundaryName: this.props.boundaryName,
              componentStack: e.componentStack
            }
          }), M3(n), console.error(`[GlassErrorBoundary:${this.props.boundaryName}]`, n, e), this.setState({
            componentStack: e.componentStack ?? null
          }), this.props.onError?.(n, e, this.props.boundaryName);
        }
        render() {
          return this.state.hasError ? this.props.fallback ? this.props.fallback({
            boundaryName: this.props.boundaryName,
            error: this.state.error,
            componentStack: this.state.componentStack,
            reset: this.handleReset
          }) : null : e10(Jy0, {
            children: this.props.children
          }, this.state.resetVersion);
        }
      };
    }
  });
import { c as eKf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createElement as t10, memo as n10, useSyncExternalStore as i10 } from "./react-runtime/react/esm-index-production.js";
import { createPortal as r10 } from "./react-runtime/react-dom/esm-index-production.js";
import { jsx as Avs, Fragment as s10 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _Tl(t) {
  const e = eKf(4),
    {
      controller: n
    } = t,
    i = i10(n.subscribe, n.getSnapshot);
  let r;
  e[0] !== i ? (r = i.map(o10), e[0] = i, e[1] = r) : r = e[1];
  let s;
  return e[2] !== r ? (s = Avs(s10, {
    children: r
  }), e[2] = r, e[3] = s) : s = e[3], s;
}
function o10(t) {
  return Avs(tKf, {
    entry: t
  }, t.id);
}
var tKf,
  bTl = L({
    "bridge-portal-renderer.react.js"() {
      "use strict";

      E(), Rt(), Jbe(), tKf = n10(function (e) {
        const n = eKf(11),
          {
            entry: i
          } = e;
        let r;
        n[0] !== i.component || n[1] !== i.props ? (r = t10(i.component, i.props), n[0] = i.component, n[1] = i.props, n[2] = r) : r = n[2];
        const s = r,
          o = i.portalRoot !== void 0 ? i.portalRoot : null;
        let a;
        n[3] !== s ? (a = Avs(UJ, {
          boundaryName: "BridgePortalSlot",
          children: s
        }), n[3] = s, n[4] = a) : a = n[4];
        let l;
        n[5] !== o || n[6] !== a ? (l = Avs(mF, {
          root: o,
          children: a
        }), n[5] = o, n[6] = a, n[7] = l) : l = n[7];
        const c = l;
        let u;
        return n[8] !== i.container || n[9] !== c ? (u = r10(c, i.container), n[8] = i.container, n[9] = c, n[10] = u) : u = n[10], u;
      }, (t, e) => t.entry.id === e.entry.id && t.entry.generation === e.entry.generation);
    }
  });
function as() {
  const t = DT(u9e),
    e = kTl.get(t);
  if (e) return e;
  const n = new Proxy(t, {
    get(i, r, s) {
      if (typeof r == "symbol" || r in i) return Reflect.get(i, r, s);
      const o = r,
        a = i;
      if (!a[yTl]?.has(o)) return;
      if (a[mMi]?.has(o)) return a[mMi].get(o);
      const c = a[STl]?.(o);
      return a[mMi]?.set(o, c), c;
    }
  });
  return kTl.set(t, n), n;
}
function fMn() {
  return as();
}
var nKf,
  yTl,
  mMi,
  STl,
  kTl,
  u9e,
  iKf,
  Vo = L({
    "solidContext.js"() {
      "use strict";

      E(), _i(), ut(), gnl.clear(), nKf = ["queryBuilder", "symbolsQuickAccessProvider", "editorQuickAccessProvider", "quickAccessController", "anythingQuickAccessProvider"], yTl = Symbol("allowedServices"), mMi = Symbol("serviceCache"), STl = Symbol("resolveService"), kTl = new WeakMap(), u9e = L3(), iKf = L3();
    }
  }),
  a10 = L({
    "cursor-icons-font-vscode.css"() {}
  }),
  l10 = L({
    "cursorIconStyles.js"() {
      "use strict";

      E(), a10();
    }
  }),
  c10 = L({
    "katex.css"() {}
  });
function u10() {
  try {
    const t = VYp(),
      e = Ut.document.getElementById(Rvs);
    if (e) {
      e.textContent = t;
      return;
    }
    mP(Ut.document.head, n => {
      n.id = Rvs, n.textContent = t;
    });
  } catch (t) {
    console.error("[uiPackageStyles] Failed to generate token CSS:", t);
  }
}
function d10() {
  Ut.document.getElementById(Rvs) || u10();
}
function h10() {
  if (!Ut.document.getElementById(wTl)) try {
    mP(Ut.document.head, t => {
      t.id = wTl, t.textContent = K7a;
    });
  } catch (t) {
    console.error("[uiPackageStyles] Failed to inject component styles:", t);
  }
}
function p10() {
  if (!Ut.document.getElementById(CTl)) try {
    mP(Ut.document.head, t => {
      t.id = CTl, t.textContent = Ivf;
    });
  } catch (t) {
    console.error("[uiPackageStyles] Failed to inject cursor-ui component styles:", t);
  }
}
function m10() {
  if (!Ut.document.getElementById(TTl)) try {
    mP(Ut.document.head, t => {
      t.id = TTl, t.textContent = ".monaco-workbench :is(.ui-button, .ui-icon-button):focus{outline:none;}.monaco-workbench :is(.ui-button, .ui-icon-button):focus-visible{outline:2px solid var(--cursor-stroke-focused);outline-offset:2px;}.monaco-workbench .ui-input-group :is(.ui-input-group__input, .ui-input-group__textarea):focus{outline:none;}";
    });
  } catch {}
}
function f10() {
  if (!Ut.document.getElementById(ETl)) try {
    mP(Ut.document.head, t => {
      t.id = ETl, t.textContent = rKf;
    });
  } catch {}
}
function g10() {
  const t = Ut.document.documentElement;
  t.style.getPropertyValue(ITl).trim().length === 0 && t.style.setProperty(ITl, `${Date.now() % 6e4}ms`);
}
function fMi() {
  xTl || (xTl = !0, g10(), h10(), p10(), d10(), f10(), m10());
}
function v10(t, e) {
  let n,
    i = -1;
  for (const r of t) {
    if (!r.settings?.foreground) continue;
    const s = Array.isArray(r.scope) ? r.scope : typeof r.scope == "string" ? r.scope.split(",").map(o => o.trim()) : [];
    for (const o of s) (e === o || e.startsWith(o + ".")) && o.length > i && (i = o.length, n = r.settings.foreground);
  }
  return n;
}
function _10(t) {
  const e = t.tokenColors ?? [],
    n = t.getColor("editor.foreground")?.toString(),
    i = t.getColor("editor.background")?.toString(),
    r = new Map();
  for (const [o, a] of ATl) for (const l of a) {
    const c = v10(e, l);
    if (c) {
      r.set(o, c);
      break;
    }
  }
  const s = [":root {"];
  n && s.push(`  --cursor-syntax-foreground: ${n};`), i && s.push(`  --cursor-syntax-background: ${i};`);
  for (const [o] of ATl) {
    const a = r.get(o);
    if (a) s.push(`  --cursor-syntax-${o}: ${a};`);else if (sKf.has(o)) {
      const l = r.get("constant") ?? n;
      l && s.push(`  --cursor-syntax-${o}: ${l};`);
    }
  }
  return s.push("}"), s.join(`
`);
}
function b10(t) {
  const e = new Pt(),
    n = e.add(lXd()),
    i = () => {
      const r = t.getColorTheme();
      r.tokenColors && n.setStyle(_10(r));
    };
  return i(), e.add(t.onDidColorThemeChange(i)), e;
}
function y10(t) {
  const e = t.getValue("editor.fontFamily"),
    n = W3.fontFamily;
  return e && e !== n ? `${e}, ${n}` : n;
}
function S10(t) {
  const e = t.getValue(e6e);
  if (!(typeof e != "number" || !Number.isFinite(e) || e <= 0)) return `${Math.round(e)}px`;
}
function k10(t) {
  const e = new Pt(),
    n = () => {
      const i = y10(t);
      Ut.document.documentElement.style.setProperty("--cursor-font-family-mono", i);
    };
  return n(), e.add(t.onDidChangeConfiguration(i => {
    i.affectsConfiguration("editor.fontFamily") && n();
  })), e.add({
    dispose: () => Ut.document.documentElement.style.removeProperty("--cursor-font-family-mono")
  }), e;
}
function w10(t) {
  const e = new Pt(),
    n = () => {
      const i = S10(t),
        r = Ut.document.querySelector(".monaco-workbench");
      Vc(r) && (i === void 0 ? r.style.removeProperty("--composer-max-width") : r.style.setProperty("--composer-max-width", i));
    };
  return n(), e.add(t.onDidChangeConfiguration(i => {
    i.affectsConfiguration(e6e) && n();
  })), e.add({
    dispose: () => {
      const i = Ut.document.querySelector(".monaco-workbench");
      Vc(i) && i.style.removeProperty("--composer-max-width");
    }
  }), e;
}
var wTl,
  CTl,
  Rvs,
  TTl,
  ETl,
  ITl,
  xTl,
  rKf,
  ATl,
  sKf,
  gMn = L({
    "uiPackageStyles.js"() {
      "use strict";

      E(), lp(), Rt(), qn(), B3(), Ns(), ba(), Ve(), u2(), l10(), c10(), wTl = "anysphere-ui-styles", CTl = "anysphere-cursor-ui-styles", Rvs = "anysphere-ui-tokens", TTl = "cursor-ui-button-focus", ETl = "cursor-icon-base", ITl = "--cursor-spinner-sync-epoch-ms", xTl = !1, rKf = `@layer anysphere.scss {
	.cursor-icon {
		font: normal normal normal 16px / 1 cursor-icons;
		display: inline-block;
		text-decoration: none;
		text-rendering: auto;
		text-align: center;
		text-transform: none;
		-webkit-font-smoothing: var(--cursor-font-smoothing-webkit, antialiased);
		-moz-osx-font-smoothing: var(--cursor-font-smoothing-moz, grayscale);
		user-select: none;
		-webkit-user-select: none;
	}
	.cursor-icon::before { content: var(--cursor-icon-content); }
	.cursor-icon-modifier-spin { animation: cursor-icon-spin var(--cursor-spinner-sync-duration, 1s) linear infinite; }
	.cursor-icon-modifier-disabled { opacity: 0.4; }
	.cursor-icon-modifier-hidden { visibility: hidden; }
	@keyframes cursor-icon-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
	.ui-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		color: inherit;
		line-height: 1;
		vertical-align: middle;
		width: var(--icon-size);
		height: var(--icon-size);
		--icon-size: 0.75rem;
		--icon-weight: 400;
	}
	.ui-icon[data-size="xs"] { --icon-size: 0.625rem; }
	.ui-icon[data-size="sm"] { --icon-size: 0.75rem; }
	.ui-icon[data-size="base"] { --icon-size: 0.875rem; }
	.ui-icon[data-size="lg"] { --icon-size: 1rem; }
	.ui-icon[data-size="xl"] { --icon-size: 1.25rem; }
	.ui-icon[data-size="2xl"] { --icon-size: 1.5rem; }
	.ui-icon.cursor-icon { font-size: var(--icon-size); font-weight: var(--icon-weight); }
	.ui-icon[data-color="primary"] { color: var(--cursor-icon-primary); }
	.ui-icon[data-color="secondary"] { color: var(--cursor-icon-secondary); }
	.ui-icon[data-color="tertiary"] { color: var(--cursor-icon-tertiary); }
	.ui-icon[data-color="quaternary"] { color: var(--cursor-icon-quaternary); }
	.ui-icon[data-color="cyan"] { color: var(--cursor-icon-cyan-primary); }
	.ui-icon[data-color="blue"] { color: var(--cursor-icon-blue-primary); }
	.ui-icon[data-color="red"] { color: var(--cursor-icon-red-primary); }
	.ui-icon[data-color="green"] { color: var(--cursor-icon-green-primary); }
	.ui-icon[data-color="yellow"] { color: var(--cursor-icon-yellow-primary); }
	.ui-icon[data-color="magenta"] { color: var(--cursor-icon-magenta-primary); }
	.ui-icon[data-color="purple"] { color: var(--cursor-icon-purple-primary); }
	.ui-icon[data-color="accent"] { color: var(--cursor-icon-accent-primary); }
}`, ATl = [["keyword", ["keyword"]], ["string", ["string"]], ["function", ["entity.name.function", "support.function", "variable.function"]], ["number", ["constant.numeric"]], ["comment", ["comment"]], ["constant", ["constant"]], ["parameter", ["variable.parameter", "variable"]], ["punctuation", ["punctuation", "punctuation.definition", "meta.brace"]], ["link", ["markup.underline.link"]], ["string-expression", ["string"]], ["tag", ["entity.name.tag"]], ["attribute", ["entity.other.attribute-name"]], ["property", ["variable.other.property", "support.variable.property"]], ["type", ["entity.name.type", "support.type"]], ["variable", ["variable.other.readwrite", "variable"]], ["class", ["entity.name.class", "support.class"]], ["language-variable", ["variable.language"]], ["constant-variable", ["variable.other.constant"]]], sKf = new Set(["parameter", "punctuation"]);
    }
  });
import uXt from "./react-runtime/react/esm-index-production.js";
import { flushSync as C10 } from "./react-runtime/react-dom/esm-index-production.js";
import oKf from "./react-runtime/react-dom/esm-client-production.js";
function RTl(t) {
  if (Pvs) {
    t();
    return;
  }
  Pvs = !0;
  try {
    C10(t);
  } finally {
    Pvs = !1;
  }
}
function PTl(t) {
  for (let e = 0; e < dKf; e++) {
    let n = !1;
    if (RTl(() => {
      n = t.flushPendingUpdates();
    }), !n) return;
  }
}
function T10(t, e) {
  if (t === e) return !0;
  if (!t || !e) return !1;
  const n = Object.keys(t),
    i = Object.keys(e);
  if (n.length !== i.length) return !1;
  for (const r of n) if (!(typeof t[r] == "function" && typeof e[r] == "function") && t[r] !== e[r]) return !1;
  return !0;
}
function tx(t, e) {
  return n => {
    const [i, r] = Us1(n, ["style", "class", "portalRoot", "deferStandaloneInitialRenderUntilMount"]);
    return Ie(FV, {
      reactComponent: t,
      get reactProps() {
        return {
          ...r
        };
      },
      get class() {
        return i.class;
      },
      get style() {
        return i.style;
      },
      get portalRoot() {
        return i.portalRoot;
      },
      get sharedRoot() {
        return e?.sharedRoot;
      },
      get deferStandaloneInitialRenderUntilMount() {
        return i.deferStandaloneInitialRenderUntilMount;
      }
    });
  };
}
function E10(t) {
  if (t === void 0) return;
  let e = MTl.get(t);
  return e === void 0 && (e = I10(t), e !== void 0 && MTl.set(t, e)), e;
}
function I10(t) {
  let e;
  try {
    t.invokeFunction(n => {
      e = {
        workspace: n.get(yvs).workbenchWorkspace,
        workspaceCollectionService: n.get(i0)
      };
    });
  } catch {
    return;
  }
  return e;
}
function x10(t) {
  if (t === void 0) return;
  let e = DTl.get(t);
  if (e === void 0) {
    try {
      t.invokeFunction(n => {
        e = n.get(Dh);
      });
    } catch {
      return;
    }
    e !== void 0 && DTl.set(t, e);
  }
  return e;
}
function aKf(t, e) {
  Sr(t), M3(t, {
    extra: {
      componentStack: e.componentStack
    }
  });
}
function lKf(t, e, n) {
  const i = x10(e),
    r = i !== void 0 ? uXt.createElement(pTl, {
      languageService: i,
      children: t
    }) : t,
    s = uXt.createElement(mMn, {
      children: r
    }),
    o = E10(e),
    a = o !== void 0 ? uXt.createElement($It, {
      services: o,
      children: s
    }) : s,
    l = n !== void 0 ? uXt.createElement(mF, {
      root: n,
      children: a
    }) : a;
  return Lpn ? uXt.createElement(f7r, {
    policy: xvs,
    children: l
  }) : l;
}
function cKf(t, e) {
  const n = Mvs.get(t);
  if (n !== void 0) return n;
  const i = new Cvs();
  Mvs.set(t, i);
  const r = oKf.createRoot(t.document.createElement("div"), {
    onUncaughtError: aKf
  });
  RTl(() => r.render(lKf(uXt.createElement(_Tl, {
    controller: i
  }), e, void 0)));
  const s = nF(NIr(o => {
    o === t && (s.dispose(), Mvs.delete(t), r.unmount());
  }));
  return i;
}
function A10(t, e, n, i) {
  const r = Qr(n),
    s = pMn.get(r),
    o = s ?? cKf(r, i),
    a = o.register(t, e, n);
  return s === void 0 && PTl(o), On(() => a.dispose());
}
var uKf,
  Pvs,
  dKf,
  MTl,
  DTl,
  Mvs,
  FV,
  Pw = L({
    "react-bridge.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), Rt(), _i(), qn(), Cbe(), Ns(), bi(), Ve(), Ri(), Vp(), g_(), lXt(), uTl(), zd(), wvs(), fTl(), MP(), vTl(), bTl(), Vo(), gMn(), uKf = Ct("<div>"), fMi(), Pvs = !1, dKf = 8, MTl = new WeakMap(), DTl = new WeakMap(), Mvs = new WeakMap(), FV = t => {
        const e = DT(u9e),
          n = e?.window;
        let i,
          r,
          s,
          o,
          a = !1,
          l,
          c,
          u;
        const d = () => lKf(uXt.createElement(t.reactComponent, t.reactProps), e?.instantiationService, t.portalRoot),
          h = () => {
            if (!i) return;
            const f = i,
              g = d();
            RTl(() => {
              f.render(g);
            });
          },
          p = f => {
            const g = n ?? f.ownerDocument.defaultView ?? Ut,
              _ = pMn.get(g),
              b = _ ?? (t.sharedRoot === !0 ? cKf(g, e?.instantiationService) : void 0);
            b ? (o = b, a = _ === void 0, ws(() => {
              s = b.register(t.reactComponent, t.reactProps, f, t.portalRoot), l = t.reactProps, c = t.reactComponent, u = t.portalRoot;
            }), a && PTl(b)) : (i = oKf.createRoot(f, {
              onUncaughtError: aKf
            }), t.deferStandaloneInitialRenderUntilMount === !0 ? r = f : ws(() => {
              h(), l = t.reactProps, c = t.reactComponent, u = t.portalRoot;
            }));
          };
        return tu(() => {
          !i || !r || ws(() => {
            h(), l = t.reactProps, c = t.reactComponent, u = t.portalRoot;
          });
        }), jn(q_(() => [t.reactComponent, t.reactProps, t.portalRoot], () => {
          const f = t.reactComponent !== c,
            g = !T10(t.reactProps, l),
            _ = t.portalRoot !== u;
          if (f || g || _) if (c = t.reactComponent, l = t.reactProps, u = t.portalRoot, s && o) {
            const b = s,
              y = t.reactComponent,
              S = t.reactProps,
              k = t.portalRoot;
            o.batch(() => {
              b.update(y, S, k);
            }), a && PTl(o);
          } else h();
        }, {
          defer: !0
        })), Zn(() => {
          if (s) s.dispose(), s = void 0, o = void 0;else if (i) {
            const f = i;
            i = void 0, r = void 0, queueMicrotask(() => {
              f.unmount();
            });
          }
          l = void 0, c = void 0, u = void 0;
        }), (() => {
          var f = uKf();
          return td(g => p(g), f), Wn(g => {
            var _ = t.class,
              b = {
                display: "contents",
                ...t.style
              };
            return _ !== g.e && Lr(f, g.e = _), g.t = Ka(f, b, g.t), g;
          }, {
            e: void 0,
            t: void 0
          }), f;
        })();
      };
    }
  }),
  UA = L({
    "api.js"() {
      "use strict";

      E(), D0(), D0(), D0(), D0(), D0(), D0(), D0(), D0(), D0(), D0(), D0(), D0(), D0(), D0(), D0(), D0();
    }
  });
function R10(t) {
  const e = t.textContent;
  if (e !== null) {
    const n = t.getAttribute("data-mention-key") || void 0,
      i = t.getAttribute("data-typeahead-type"),
      r = t.getAttribute("data-mention-metadata");
    let s = t.getAttribute("data-mention-name");
    s || (s = e.startsWith("@") ? e.slice(1) : e);
    let o = e;
    const a = i;
    o.startsWith("@") && (a === ro.folder || a === ro.file || a === ro.terminal || a === ro.terminal_selection || a === ro.git_diff || a === ro.link || a === ro.mcp_attachment || a === ro.browser || a === ro.agent_store) && (o = o.slice(1));
    let l;
    if (r) try {
      l = JSON.parse(r);
    } catch {
      l = void 0;
    }
    const c = new WIt(s, void 0, o, void 0, a, l, n);
    return c.setMode("segmented").toggleDirectionless(), {
      node: c
    };
  }
  return null;
}
function hKf(t) {
  return typeof t == "object" && t !== null && "case" in t ? t.case : t;
}
function P10(t) {
  if (t === ro.link || t === ro.file || t === ro.cursor_command || t === ro.pr_diff || t === ro.git_pr || t === ro.current_pr || t === ro.mcp_attachment || t === "cursor_skill" || t === "subagent") return {
    cursor: "pointer"
  };
}
function pKf() {
  const t = document.createElement("i");
  return t.className = "codicon codicon-close", t.setAttribute("data-mention-remove", "true"), t.setAttribute("role", "button"), t.setAttribute("tabindex", "0"), t.setAttribute("aria-label", D(11406, null)), t;
}
function Dle(t, e, n) {
  const i = document.createDocumentFragment(),
    r = document.createElement("span");
  r.className = n ? `mention-codicon-wrapper ${n}` : "mention-codicon-wrapper";
  const s = document.createElement("i");
  s.className = `codicon ${t}`;
  const o = document.createElement("span");
  return o.textContent = e, r.appendChild(s), r.appendChild(o), r.appendChild(pKf()), i.appendChild(r), i;
}
function mKf(t, e) {
  const n = document.createElement("span");
  n.className = "show-file-icons";
  const i = document.createElement("span");
  i.className = "mention-file-wrapper";
  const r = document.createElement("span");
  r.className = "mention-file-icon-container", r.appendChild(t);
  const s = document.createElement("span");
  return s.textContent = e, i.appendChild(r), i.appendChild(s), i.appendChild(pKf()), n.appendChild(i), n;
}
function M10({
  fileName: t,
  iconName: e,
  iconStyle: n,
  iconColor: i
}) {
  const r = document.createElement("i");
  return r.className = "cursor-icon ui-icon mention-file-icon", r.dataset.iconName = e, r.style.setProperty("--cursor-icon-content", `"${ane(e, n)}"`), r.style.setProperty("--icon-size", "12px"), r.style.color = NSn(i), r.setAttribute("aria-hidden", "true"), mKf(r, t);
}
function D10() {
  const t = al(),
    e = t.document.querySelector(".monaco-workbench");
  if (e && e instanceof t.HTMLElement) return e.classList.contains("file-icons-enabled");
  const n = t.document.createElement("span");
  n.className = "show-file-icons", n.style.position = "absolute", n.style.width = "0", n.style.height = "0", n.style.overflow = "hidden";
  const i = t.document.createElement("span");
  i.className = "monaco-icon-label file-icon", n.appendChild(i), t.document.body.appendChild(n);
  const r = t.getComputedStyle(i, "::before"),
    s = r.getPropertyValue("background-image"),
    o = r.getPropertyValue("-webkit-mask-image") || r.getPropertyValue("mask-image"),
    a = s !== "" && s !== "none" || o !== "" && o !== "none";
  return t.document.body.removeChild(n), a;
}
function d9e(t, e, n, i, r, s, o, a, l) {
  const c = {
      selection: r || void 0,
      selectedOption: o || void 0
    },
    u = new WIt(t, e, l, n, i, c, s, a);
  return u.setMode("segmented").toggleDirectionless(), u;
}
function HIt(t) {
  return t instanceof WIt;
}